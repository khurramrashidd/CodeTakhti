// The Go tools of CodeTakhti in one program: compile, link and format.
package main

import (
	compile "cmd/compile/entry"
	link "cmd/link/entry"
	"fmt"
	"go/ast"
	"go/format"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
)

func main() {
	if len(os.Args) < 2 {
		os.Exit(2)
	}
	tool := os.Args[1]
	os.Args = os.Args[1:]
	switch tool {
	case "compile":
		compile.Main()
	case "link":
		link.Main()
	case "format":
		tidy(os.Args[1], os.Args[2])
	case "steps", "cover":
		record(tool, os.Args[1:])
	}
}

// tidy prints a file in the usual form, with the imports it needs. known: lines "name path".
func tidy(name, known string) {
	src, err := os.ReadFile(name)
	if err != nil {
		fail(err)
	}
	src = imports(name, src, known)
	out, err := format.Source(src)
	if err != nil {
		fail(err)
	}
	os.Stdout.Write(out)
}

func fail(err error) {
	fmt.Fprintln(os.Stderr, err)
	os.Exit(1)
}

// imports adds missing packages of the standard library and drops those that are not used.
func imports(name string, src []byte, known string) []byte {
	fset := token.NewFileSet()
	f, err := parser.ParseFile(fset, name, src, parser.ParseComments)
	if err != nil {
		return src // format reports the mistake
	}
	paths := map[string]string{}
	list, _ := os.ReadFile(known)
	for _, l := range strings.Split(string(list), "\n") {
		if n, p, ok := strings.Cut(l, " "); ok {
			paths[n] = p
		}
	}
	free := map[string]bool{}
	for _, id := range f.Unresolved {
		free[id.Name] = true
	}
	used := map[string]bool{}
	ast.Inspect(f, func(n ast.Node) bool {
		if s, ok := n.(*ast.SelectorExpr); ok {
			if id, ok := s.X.(*ast.Ident); ok && free[id.Name] {
				used[id.Name] = true
			}
		}
		return true
	})
	// Names that the other files of the package declare are not packages.
	others, _ := filepath.Glob(filepath.Join(filepath.Dir(name), "*.go"))
	for _, o := range others {
		if filepath.Base(o) == filepath.Base(name) {
			continue
		}
		if g, _ := parser.ParseFile(fset, o, nil, 0); g != nil {
			for n := range g.Scope.Objects {
				delete(used, n)
			}
		}
	}
	have := map[string]bool{}
	var keep []string
	drop := false
	for _, s := range f.Imports {
		p, _ := strconv.Unquote(s.Path.Value)
		n := p[strings.LastIndex(p, "/")+1:]
		if len(n) > 1 && n[0] == 'v' && n[1] >= '0' && n[1] <= '9' {
			n = strings.TrimSuffix(p, "/"+n)
			n = n[strings.LastIndex(n, "/")+1:]
		}
		if s.Name != nil {
			n = s.Name.Name
		}
		_, std := paths[n]
		if s.Name == nil && !std && !used[n] {
			n = "" // the package may have another name than its folder
		}
		if n != "_" && n != "." && n != "" && !used[n] {
			drop = true
			continue
		}
		have[n] = true
		keep = append(keep, string(src[s.Pos()-f.FileStart:s.End()-f.FileStart]))
	}
	var add []string
	for n := range used {
		if p := paths[n]; p != "" && !have[n] && f.Scope.Lookup(n) == nil {
			add = append(add, strconv.Quote(p))
		}
	}
	if !drop && len(add) == 0 {
		return src
	}
	sort.Strings(add)
	keep = append(keep, add...)
	var out strings.Builder
	at := int(f.Name.End() - f.FileStart)
	out.Write(src[:at])
	if len(keep) == 1 {
		out.WriteString("\n\nimport " + keep[0] + "\n")
	} else if len(keep) > 1 {
		out.WriteString("\n\nimport (\n" + strings.Join(keep, "\n") + "\n)\n")
	}
	for _, d := range f.Decls { // the old lists go
		if g, ok := d.(*ast.GenDecl); ok && g.Tok == token.IMPORT {
			from, to := int(g.Pos()-f.FileStart), int(g.End()-f.FileStart)
			out.Write(src[at:from])
			at = to
		}
	}
	out.Write(src[at:])
	return []byte(out.String())
}
