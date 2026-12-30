// Writes the names of the library for the suggestions of the editor.
// usage: go run names.go <exports.txt> <packages.txt>
package main

import (
	"fmt"
	"go/importer"
	"go/token"
	"go/types"
	"io"
	"os"
	"sort"
	"strings"
)

func main() {
	files := map[string]string{}
	b, _ := os.ReadFile(os.Args[1])
	for _, l := range strings.Split(string(b), "\n") {
		if f := strings.Fields(l); len(f) > 1 {
			files[f[0]] = f[1]
		}
	}
	imp := importer.ForCompiler(token.NewFileSet(), "gc", func(p string) (io.ReadCloser, error) {
		if f := files[p]; f != "" {
			return os.Open(f)
		}
		return os.Open(files["vendor/"+p])
	})
	b, _ = os.ReadFile(os.Args[2])
	list := strings.Fields(string(b))
	sort.Strings(list)
	for _, p := range list {
		if strings.HasPrefix(p, "codetakhti/") || p == "unsafe" {
			continue
		}
		pkg, err := imp.Import(p)
		if err != nil {
			panic(err)
		}
		fmt.Printf("P %s %s\n", pkg.Name(), p)
		q := func(o *types.Package) string {
			if o == pkg {
				return ""
			}
			return o.Name()
		}
		s := pkg.Scope()
		for _, n := range s.Names() {
			o := s.Lookup(n)
			if !o.Exported() {
				continue
			}
			switch o := o.(type) {
			case *types.Func:
				fmt.Printf("F %s %s\n", n, strings.TrimPrefix(types.TypeString(o.Type(), q), "func"))
			case *types.Const:
				fmt.Printf("C %s\n", n)
			case *types.Var:
				fmt.Printf("V %s %s\n", n, types.TypeString(o.Type(), q))
			case *types.TypeName:
				kind := "type"
				switch o.Type().Underlying().(type) {
				case *types.Struct:
					kind = "struct"
				case *types.Interface:
					kind = "interface"
				}
				fmt.Printf("T %s %s\n", n, kind)
				named, ok := o.Type().(*types.Named)
				if !ok {
					continue
				}
				if st, ok := named.Underlying().(*types.Struct); ok {
					for i := range st.NumFields() {
						if f := st.Field(i); f.Exported() {
							fmt.Printf("f %s %s\n", f.Name(), types.TypeString(f.Type(), q))
						}
					}
				}
				if it, ok := named.Underlying().(*types.Interface); ok {
					for i := range it.NumMethods() {
						if m := it.Method(i); m.Exported() {
							fmt.Printf("m %s %s\n", m.Name(), strings.TrimPrefix(types.TypeString(m.Type(), q), "func"))
						}
					}
				}
				for i := range named.NumMethods() {
					if m := named.Method(i); m.Exported() {
						fmt.Printf("m %s %s\n", m.Name(), strings.TrimPrefix(types.TypeString(m.Type(), q), "func"))
					}
				}
			}
		}
	}
}
