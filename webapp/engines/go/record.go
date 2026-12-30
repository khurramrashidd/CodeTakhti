package main

import (
	"encoding/json"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"slices"
	"sort"
	"strconv"
	"strings"
)

// record writes copies of files in which every statement reports itself.
//
//	steps <folder> <file> <package> ...   for the step by step view
//	cover <folder> <file> <package> ...   for the covered lines
//
// The copies are <folder>/0.go, 1.go and so on. Everything is put on the lines that are there, so
// line numbers stay as they are. The list of statements goes to the output as JSON.
func record(how string, args []string) {
	t := &table{Files: []string{}, Fns: []fn{}, At: []place{}, Packs: []pkg{}}
	dir := args[0]
	first := map[string]int{}
	type job struct {
		f    *ast.File
		src  []byte
		w    *writer
		pack string
	}
	var jobs []*job
	vars := map[string][]string{}
	for i := 1; i+1 < len(args); i += 2 {
		src, err := os.ReadFile(args[i])
		if err != nil {
			fail(err)
		}
		fset := token.NewFileSet()
		f, err := parser.ParseFile(fset, args[i], src, parser.ParseComments|parser.SkipObjectResolution)
		if err != nil {
			fail(err)
		}
		w := &writer{t: t, set: fset, base: f.FileStart, file: len(t.Files), cover: how == "cover"}
		t.Files = append(t.Files, strings.TrimPrefix(args[i], "/project/"))
		jobs = append(jobs, &job{f, src, w, args[i+1]})
		if _, ok := first[args[i+1]]; !ok {
			first[args[i+1]] = len(jobs) - 1
		}
		for _, d := range f.Decls {
			if g, ok := d.(*ast.GenDecl); ok && g.Tok == token.VAR {
				for _, s := range g.Specs {
					for _, n := range s.(*ast.ValueSpec).Names {
						if n.Name != "_" {
							vars[args[i+1]] = append(vars[args[i+1]], n.Name)
						}
					}
				}
			}
		}
	}
	for n, j := range jobs {
		w := j.w
		w.add(j.f.Name.End(), `; import ct_ "codetakhti/trace"`)
		for _, d := range j.f.Decls {
			switch d := d.(type) {
			case *ast.FuncDecl:
				if d.Body == nil {
					continue
				}
				name := d.Name.Name
				if d.Recv != nil && len(d.Recv.List) > 0 {
					name = receiver(d.Recv.List[0].Type) + "." + name
				}
				w.function(name, d.Recv, d.Type, d.Body, nil)
			case *ast.GenDecl:
				w.name = "var"
				w.inside(d, nil)
			}
		}
		out := w.apply(j.src)
		out = append(out, "\nvar _ = ct_.C\n"...)
		if !w.cover && first[j.pack] == n {
			names := vars[j.pack]
			if len(names) > 30 {
				names = names[:30]
			}
			out = append(out, "\nfunc init() { ct_.Package("+strconv.Quote(j.pack)+", "+strconv.Itoa(len(t.Packs))...)
			for _, v := range names {
				out = append(out, ", &"+v...)
			}
			out = append(out, ") }\n"...)
			t.Packs = append(t.Packs, pkg{j.pack, append([]string{}, names...)})
		}
		if err := os.WriteFile(filepath.Join(dir, strconv.Itoa(n)+".go"), out, 0o644); err != nil {
			fail(err)
		}
	}
	json.NewEncoder(os.Stdout).Encode(t)
}

type table struct {
	Files []string `json:"files"`
	Fns   []fn     `json:"fns"`
	At    []place  `json:"at"`
	Packs []pkg    `json:"packs"`
}
type fn struct {
	Name string `json:"n"`
	File int    `json:"f"`
	Line int    `json:"l"`
}
type place struct {
	File  int      `json:"f"`
	Line  int      `json:"l"`
	To    int      `json:"to"`
	Names []string `json:"v,omitempty"`
}
type pkg struct {
	Path  string   `json:"p"`
	Names []string `json:"v"`
}

type edit struct {
	at   int
	text string
}
type name struct {
	text string
	val  bool // a variable, and not a constant or type that hides one
}
type scope struct {
	names []name
	up    *scope
}
type writer struct {
	t     *table
	set   *token.FileSet
	base  token.Pos
	file  int
	cover bool
	edits []edit
	name  string
	kids  map[string]int
	ret   int
}

func receiver(e ast.Expr) string {
	switch e := e.(type) {
	case *ast.StarExpr:
		return receiver(e.X)
	case *ast.ParenExpr:
		return receiver(e.X)
	case *ast.IndexExpr:
		return receiver(e.X)
	case *ast.IndexListExpr:
		return receiver(e.X)
	case *ast.Ident:
		return e.Name
	}
	return "?"
}

func (w *writer) add(p token.Pos, s string) { w.edits = append(w.edits, edit{int(p - w.base), s}) }
func (w *writer) line(p token.Pos) int      { return w.set.PositionFor(p, false).Line }
func (w *writer) apply(src []byte) []byte {
	sort.SliceStable(w.edits, func(i, j int) bool { return w.edits[i].at < w.edits[j].at })
	var out []byte
	at := 0
	for _, e := range w.edits {
		out = append(append(out, src[at:e.at]...), e.text...)
		at = e.at
	}
	return append(out, src[at:]...)
}

func (s *scope) put(n string, val bool) {
	if n == "_" || n == "" {
		return
	}
	for i := range s.names {
		if s.names[i].text == n {
			s.names[i].val = val
			return
		}
	}
	s.names = append(s.names, name{n, val})
}

// all variables that can be used here, outer ones first
func (s *scope) all() []string {
	var chain []*scope
	for x := s; x != nil; x = x.up {
		chain = append(chain, x)
	}
	var out []string
	for i := len(chain) - 1; i >= 0; i-- {
		for _, n := range chain[i].names {
			if j := slices.Index(out, n.text); j >= 0 {
				out = slices.Delete(out, j, j+1)
			}
			if n.val {
				out = append(out, n.text)
			}
		}
	}
	if len(out) > 24 {
		out = out[len(out)-24:]
	}
	return out
}

func (w *writer) function(name string, recv *ast.FieldList, t *ast.FuncType, body *ast.BlockStmt, outer *scope) {
	was, kids := w.name, w.kids
	w.name, w.kids = name, map[string]int{}
	defer func() { w.name, w.kids = was, kids }()
	s := &scope{up: outer}
	for _, l := range []*ast.FieldList{recv, t.Params} {
		if l != nil {
			for _, f := range l.List {
				for _, n := range f.Names {
					s.put(n.Name, true)
				}
			}
		}
	}
	if w.cover {
		w.block(body.List, s)
		return
	}
	var results []string
	if t.Results != nil && len(t.Results.List) > 0 {
		single := !t.Results.Opening.IsValid()
		for i, f := range t.Results.List {
			if len(f.Names) == 0 {
				n := "ct_r" + strconv.Itoa(i)
				if single {
					w.add(f.Type.Pos(), "("+n+" ")
					w.add(f.Type.End(), ")")
				} else {
					w.add(f.Type.Pos(), n+" ")
				}
				results = append(results, "&"+n)
			}
			for _, n := range f.Names {
				if n.Name == "_" {
					continue
				}
				s.put(n.Name, true)
				results = append(results, "&"+n.Name)
			}
		}
	}
	w.t.Fns = append(w.t.Fns, fn{name, w.file, w.line(body.Lbrace)})
	w.add(body.Lbrace+1, " ct_f := ct_.Enter("+strconv.Itoa(len(w.t.Fns)-1)+"); defer ct_f.Leave("+strings.Join(results, ", ")+"); ")
	w.block(body.List, s)
	if len(body.List) == 0 {
		w.step(body.Rbrace, body.Rbrace, s, body.Rbrace)
	}
}

// step puts a report in front of a place.
func (w *writer) step(at, from token.Pos, s *scope, to token.Pos) {
	p := place{File: w.file, Line: w.line(from), To: w.line(to)}
	id := strconv.Itoa(len(w.t.At))
	if w.cover {
		w.t.At = append(w.t.At, p)
		w.add(at, "ct_.C("+id+"); ")
		return
	}
	p.Names = s.all()
	w.t.At = append(w.t.At, p)
	var b strings.Builder
	b.WriteString("ct_f.L(" + id)
	for _, n := range p.Names {
		b.WriteString(", &" + n)
	}
	b.WriteString("); ")
	w.add(at, b.String())
}

func (w *writer) block(list []ast.Stmt, up *scope) {
	s := &scope{up: up}
	for _, x := range list {
		w.stmt(x, s, true)
	}
}

// head: where the first line of a statement ends, without the blocks in it.
func head(x ast.Stmt) token.Pos {
	switch x := x.(type) {
	case *ast.IfStmt:
		return x.Body.Lbrace
	case *ast.ForStmt:
		return x.Body.Lbrace
	case *ast.RangeStmt:
		return x.Body.Lbrace
	case *ast.SwitchStmt:
		return x.Body.Lbrace
	case *ast.TypeSwitchStmt:
		return x.Body.Lbrace
	case *ast.SelectStmt:
		return x.Body.Lbrace
	case *ast.LabeledStmt:
		return head(x.Stmt)
	}
	return x.End() - 1
}

func (w *writer) stmt(x ast.Stmt, s *scope, report bool) {
	switch d := x.(type) {
	case *ast.EmptyStmt, *ast.BlockStmt:
		report = false
	case *ast.DeclStmt:
		if d.Decl.(*ast.GenDecl).Tok != token.VAR {
			report = false
		}
	}
	if report {
		from := x.Pos()
		if l, ok := x.(*ast.LabeledStmt); ok {
			from = l.Stmt.Pos()
		}
		w.step(x.Pos(), from, s, head(x))
	}
	switch x := x.(type) {
	case *ast.BlockStmt:
		w.block(x.List, s)
	case *ast.LabeledStmt:
		w.stmt(x.Stmt, s, false)
	case *ast.IfStmt:
		in := &scope{up: s}
		w.start(x.Init, in)
		w.inside(x.Cond, in)
		w.block(x.Body.List, in)
		if x.Else != nil {
			w.stmt(x.Else, in, false)
		}
	case *ast.ForStmt:
		in := &scope{up: s}
		w.start(x.Init, in)
		if x.Cond != nil {
			w.inside(x.Cond, in)
		}
		if x.Post != nil {
			w.inside(x.Post, in)
		}
		w.loop(x.Body, x.For, in)
	case *ast.RangeStmt:
		w.inside(x.X, s)
		in := &scope{up: s}
		if x.Tok == token.DEFINE {
			for _, e := range []ast.Expr{x.Key, x.Value} {
				if id, ok := e.(*ast.Ident); ok {
					in.put(id.Name, true)
				}
			}
		}
		w.loop(x.Body, x.For, in)
	case *ast.SwitchStmt:
		in := &scope{up: s}
		w.start(x.Init, in)
		if x.Tag != nil {
			w.inside(x.Tag, in)
		}
		for _, c := range x.Body.List {
			c := c.(*ast.CaseClause)
			for _, e := range c.List {
				w.inside(e, in)
			}
			w.block(c.Body, in)
		}
	case *ast.TypeSwitchStmt:
		in := &scope{up: s}
		w.start(x.Init, in)
		bind := ""
		if a, ok := x.Assign.(*ast.AssignStmt); ok {
			bind = a.Lhs[0].(*ast.Ident).Name
			w.inside(a.Rhs[0], in)
		}
		for _, c := range x.Body.List {
			c := c.(*ast.CaseClause)
			one := &scope{up: in}
			one.put(bind, true)
			w.block(c.Body, one)
		}
	case *ast.SelectStmt:
		for _, c := range x.Body.List {
			c := c.(*ast.CommClause)
			in := &scope{up: s}
			w.start(c.Comm, in)
			w.block(c.Body, in)
		}
	default:
		w.start(x, s)
	}
}

func (w *writer) loop(b *ast.BlockStmt, at token.Pos, in *scope) {
	if !w.cover {
		w.step(b.Lbrace+1, at, in, b.Lbrace)
	}
	w.block(b.List, in)
}

// start handles a plain statement and the names that it makes.
func (w *writer) start(x ast.Stmt, s *scope) {
	if x == nil {
		return
	}
	w.inside(x, s)
	switch x := x.(type) {
	case *ast.AssignStmt:
		if x.Tok == token.DEFINE {
			for _, e := range x.Lhs {
				if id, ok := e.(*ast.Ident); ok {
					s.put(id.Name, true)
				}
			}
		}
	case *ast.DeclStmt:
		g := x.Decl.(*ast.GenDecl)
		for _, sp := range g.Specs {
			switch sp := sp.(type) {
			case *ast.ValueSpec:
				for _, n := range sp.Names {
					s.put(n.Name, g.Tok == token.VAR)
				}
			case *ast.TypeSpec:
				s.put(sp.Name.Name, false)
			}
		}
	}
}

// inside looks for functions without a name.
func (w *writer) inside(x ast.Node, s *scope) {
	ast.Inspect(x, func(n ast.Node) bool {
		l, ok := n.(*ast.FuncLit)
		if !ok {
			return true
		}
		used := map[string]bool{}
		ast.Inspect(l.Body, func(m ast.Node) bool {
			if id, ok := m.(*ast.Ident); ok {
				used[id.Name] = true
			}
			return true
		})
		outer := &scope{}
		if s != nil {
			for _, n := range s.all() {
				if used[n] {
					outer.put(n, true)
				}
			}
		}
		if w.kids == nil {
			w.kids = map[string]int{}
		}
		w.kids["func"]++
		w.function(w.name+".func"+strconv.Itoa(w.kids["func"]), nil, l.Type, l.Body, outer)
		return false
	})
}
