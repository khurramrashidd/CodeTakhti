// Package testmain runs the tests of a project, as "go test -v" does.
package testmain

import (
	"errors"
	"io"
	"os"
	"reflect"
	"regexp"
	"testing"
	"time"
)

type entry = struct {
	Parent     string
	Path       string
	Data       []byte
	Values     []any
	Generation int
	IsSeed     bool
}

type deps struct{}

var errNone = errors.New("not available in CodeTakhti")

func (deps) ImportPath() string                                      { return "" }
func (deps) ModulePath() string                                      { return "" }
func (deps) MatchString(pat, str string) (bool, error)               { return regexp.MatchString(pat, str) }
func (deps) SetPanicOnExit0(bool)                                    {}
func (deps) StartCPUProfile(io.Writer) error                         { return errNone }
func (deps) StopCPUProfile()                                         {}
func (deps) StartTestLog(io.Writer)                                  {}
func (deps) StopTestLog() error                                      { return nil }
func (deps) WriteProfileTo(string, io.Writer, int) error             { return errNone }
func (deps) RunFuzzWorker(func(entry) error) error                   { return errNone }
func (deps) ReadCorpus(string, []reflect.Type) ([]entry, error)      { return nil, nil }
func (deps) CheckCorpus([]any, []reflect.Type) error                 { return nil }
func (deps) ResetCoverage()                                          {}
func (deps) SnapshotCoverage()                                       {}
func (deps) CoordinateFuzzing(time.Duration, int64, time.Duration, int64, int, []entry, []reflect.Type, string, string) error {
	return errNone
}
func (deps) InitRuntimeCoverage() (mode string, tearDown func(string, string) (string, error), snapcov func() float64) {
	return
}

// Main is called by the program that the app writes for the test files. fallback: the TestMain function or nil.
func Main(tests []testing.InternalTest, benchmarks []testing.InternalBenchmark, examples []testing.InternalExample, own func(*testing.M)) {
	m := testing.MainStart(deps{}, tests, benchmarks, nil, examples)
	if own != nil {
		own(m)
		return
	}
	os.Exit(m.Run())
}
