// Package entry starts the compiler from the program that joins all tools.
package entry

import (
	"cmd/compile/internal/base"
	"cmd/compile/internal/gc"
	"cmd/compile/internal/wasm"
	"flag"
	"internal/buildcfg"
	"log"
	"os"
)

func Main() {
	flag.CommandLine = flag.NewFlagSet(os.Args[0], flag.ExitOnError) // the linker has registered its own
	log.SetFlags(0)
	log.SetPrefix("compile: ")
	buildcfg.Check()
	gc.Main(wasm.Init)
	base.Exit(0)
}
