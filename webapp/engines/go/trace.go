// Package trace records a program step by step. CodeTakhti writes the calls into a copy of the
// person's own files (see record.go). Every step goes out as one line of JSON.
package trace

import (
	"reflect"
	"sort"
	"strconv"
	"strings"
	"syscall"
	"time"
	"unsafe"
)

const door = 99 // the number under which the app listens

type event struct {
	what, a, b, on, kind, size uint32
	val                        [24]byte
}

func start()
func take() (p unsafe.Pointer, n uint32)
func self() (id, parent uint64)
func waiters(p unsafe.Pointer, send bool, out *[12]uint64) (n int)
func slot(p unsafe.Pointer, i uint) (v unsafe.Pointer, closed bool)

type Frame struct {
	fn, at    int
	vars      []any
	g, parent uint64
	up        *Frame
	seen      bool
}

type globals struct {
	id   int
	vars []any
}

type key struct {
	p unsafe.Pointer
	t reflect.Type
}

type region struct { // the array behind one or more slices
	lo, hi uintptr
	keep   unsafe.Pointer
	t      reflect.Type
	id     int
	used   uintptr
	step   int
}

type todo struct {
	id int
	v  reflect.Value
	r  *region
}

var (
	top     = map[uint64]*Frame{}
	pack    []globals
	own     = map[string]bool{"main": true, "": true}
	ids     = map[key]int{}
	last    int
	regions []*region
	busy    bool
	begun   bool
	count   int
	b       []byte
	queue   []todo
	sent    map[int]bool
	covered map[int]bool
)

// Package names a package of the person and its variables.
func Package(path string, id int, vars ...any) {
	own[path] = true
	if len(vars) > 0 {
		pack = append(pack, globals{id, vars})
	}
}

// Enter begins a call.
func Enter(fn int) *Frame {
	if !begun {
		begun = true
		start()
	}
	f := &Frame{fn: fn}
	f.g, f.parent = self()
	f.up = top[f.g]
	top[f.g] = f
	return f
}

// L is a step: the statement with this number is next.
func (f *Frame) L(at int, vars ...any) {
	f.at, f.vars = at, vars
	kind := "l"
	if !f.seen {
		f.seen = true
		kind = "c"
	}
	step(f, kind, nil)
}

// Leave ends a call.
func (f *Frame) Leave(results ...any) {
	if f.seen {
		step(f, "r", results)
	}
	if f.up == nil {
		delete(top, f.g)
	} else {
		top[f.g] = f.up
	}
}

// C notes that a statement has run, for the covered lines.
func C(id int) {
	if covered == nil {
		covered = map[int]bool{}
	}
	if !covered[id] {
		covered[id] = true
		syscall.Write(door, []byte(`{"c":`+strconv.Itoa(id)+"}\n"))
	}
}

func step(f *Frame, kind string, results []any) {
	if busy {
		return
	}
	busy = true
	defer func() { busy = false }()
	if count++; count > 2000 {
		syscall.Write(door, []byte("{\"over\":1}\n"))
		return
	}
	b = b[:0]
	sent = map[int]bool{}
	queue = queue[:0]
	put(`{"k":"`, kind, `","g":`)
	num(int(f.g))
	put(`,"p":`)
	num(int(f.parent))
	put(`,"e":[`)
	events()
	put(`],"f":[`)
	var chain []*Frame
	for x := f; x != nil && len(chain) < 60; x = x.up {
		chain = append(chain, x)
	}
	for i := len(chain) - 1; i >= 0; i-- {
		x := chain[i]
		put("[")
		num(x.fn)
		put(",")
		num(x.at)
		put(",[")
		list(x.vars)
		put("]]")
		if i > 0 {
			put(",")
		}
	}
	put(`],"a":[`)
	for i, p := range pack {
		if i > 0 {
			put(",")
		}
		put("[")
		num(p.id)
		put(",[")
		list(p.vars)
		put("]]")
	}
	put("]")
	if results != nil {
		put(`,"r":[`)
		for i, r := range results {
			if i > 0 {
				put(",")
			}
			text(short(reflect.ValueOf(r).Elem(), 0))
		}
		put("]")
	}
	put(`,"n":{`)
	for i := 0; i < len(queue) && i < 120; i++ {
		if i > 0 {
			put(",")
		}
		put(`"`)
		num(queue[i].id)
		put(`":`)
		node(queue[i])
	}
	put("}}\n")
	syscall.Write(door, b)
}

func put(s ...string) {
	for _, x := range s {
		b = append(b, x...)
	}
}
func num(n int) { b = strconv.AppendInt(b, int64(n), 10) }

func text(s string) {
	b = append(b, '"')
	for _, r := range s {
		switch {
		case r == '"' || r == '\\':
			b = append(b, '\\', byte(r))
		case r < 32:
			b = append(b, `\u00`...)
			b = append(b, "0123456789abcdef"[r>>4], "0123456789abcdef"[r&15])
		default:
			b = append(b, string(r)...)
		}
	}
	b = append(b, '"')
}

func events() {
	p, n := take()
	if p == nil {
		return
	}
	all := (*[1 << 12]event)(p)
	for i := range n {
		e := &all[i]
		if i > 0 {
			put(",")
		}
		put("[")
		for j, x := range [...]uint32{e.what, e.a, e.b, e.on} {
			if j > 0 {
				put(",")
			}
			b = strconv.AppendUint(b, uint64(x), 10)
		}
		if e.kind != 0 {
			put(",")
			v := unsafe.Pointer(&e.val)
			switch reflect.Kind(e.kind) {
			case reflect.String:
				s := string(e.val[:min(e.size, 24)])
				if e.size > 24 {
					s += "..."
				}
				text(strconv.Quote(strings.ToValidUTF8(s, "")))
			case reflect.Bool:
				text(strconv.FormatBool(*(*bool)(v)))
			case reflect.Int, reflect.Int64:
				text(strconv.FormatInt(*(*int64)(v), 10))
			case reflect.Int8:
				text(strconv.Itoa(int(*(*int8)(v))))
			case reflect.Int16:
				text(strconv.Itoa(int(*(*int16)(v))))
			case reflect.Int32:
				text(strconv.Itoa(int(*(*int32)(v))))
			case reflect.Uint8:
				text(strconv.Itoa(int(*(*uint8)(v))))
			case reflect.Uint16:
				text(strconv.Itoa(int(*(*uint16)(v))))
			case reflect.Uint32:
				text(strconv.FormatUint(uint64(*(*uint32)(v)), 10))
			case reflect.Uint, reflect.Uint64, reflect.Uintptr:
				text(strconv.FormatUint(*(*uint64)(v), 10))
			case reflect.Float32:
				text(strconv.FormatFloat(float64(*(*float32)(v)), 'g', -1, 32))
			case reflect.Float64:
				text(strconv.FormatFloat(*(*float64)(v), 'g', -1, 64))
			default:
				text(reflect.Kind(e.kind).String())
			}
		}
		put("]")
	}
}

// list writes the variables: [type, value, own number].
func list(vars []any) {
	for i, p := range vars {
		if i > 0 {
			put(",")
		}
		v := reflect.ValueOf(p).Elem()
		put("[")
		text(name(v.Type()))
		put(",")
		value(v)
		if k := v.Kind(); k != reflect.Struct && k != reflect.Array {
			put(",")
			num(number(v.Addr().UnsafePointer(), v.Type()))
		}
		put("]")
	}
}

func name(t reflect.Type) string { return strings.ReplaceAll(t.String(), "main.", "") }

func number(p unsafe.Pointer, t reflect.Type) int {
	k := key{p, t}
	n := ids[k]
	if n == 0 {
		last++
		n = last
		ids[k] = n
	}
	return n
}

func link(id int, v reflect.Value, r *region) {
	put("[")
	num(id)
	put("]")
	if !sent[id] {
		sent[id] = true
		queue = append(queue, todo{id, v, r})
	}
}

var length = reflect.TypeFor[time.Duration]()
var mistake = reflect.TypeFor[error]()

// real lifts the lock that reflect puts on fields with small letters.
func real(v reflect.Value) reflect.Value {
	if v.CanInterface() || !v.CanAddr() {
		return v
	}
	return reflect.NewAt(v.Type(), unsafe.Pointer(v.UnsafeAddr())).Elem()
}

// known gives a text for types of the library. Their insides would only confuse.
func known(v reflect.Value) (string, bool) {
	t := v.Type()
	if t.Name() == "" || own[t.PkgPath()] {
		return "", false
	}
	if t == length {
		return time.Duration(v.Int()).String(), true
	}
	v = real(v)
	at := func(names ...string) reflect.Value {
		x := v
		for _, n := range names {
			if x = x.FieldByName(n); !x.IsValid() {
				return x
			}
		}
		return x
	}
	switch t.String() {
	case "sync.WaitGroup":
		if s := at("state", "v"); s.IsValid() {
			return "counter " + strconv.Itoa(int(s.Uint()>>32)), true
		}
	case "sync.Mutex":
		if s := at("mu", "state"); s.IsValid() {
			if s.Int()&1 != 0 {
				return "locked", true
			}
			return "free", true
		}
	case "sync.RWMutex":
		if s := at("readerCount", "v"); s.IsValid() {
			n := int(s.Int())
			if n < 0 {
				return "locked", true
			}
			if n > 0 {
				return strconv.Itoa(n) + " readers", true
			}
			return "free", true
		}
	case "time.Time":
		if v.CanInterface() {
			return v.Interface().(time.Time).Format("2006-01-02 15:04:05"), true
		}
	case "strings.Builder", "bytes.Buffer":
		if s := at("buf"); s.IsValid() {
			x := string(s.Bytes())
			if o := at("off"); o.IsValid() {
				x = x[o.Int():]
			}
			return quote(x), true
		}
	}
	if t.PkgPath() == "sync/atomic" {
		if s := at("v"); s.IsValid() {
			return short(s, 1), true
		}
	}
	if t.Kind() != reflect.Struct && t.Kind() != reflect.Array {
		return "", false
	}
	if p := t.PkgPath(); (p == "math/big" || p == "net/url") && v.CanAddr() {
		if s, ok := v.Addr().Interface().(interface{ String() string }); ok {
			return s.String(), true
		}
	}
	return "{...}", true
}

func quote(s string) string {
	if len(s) > 60 {
		return strconv.Quote(strings.ToValidUTF8(s[:57], "")) + "..."
	}
	return strconv.Quote(s)
}

// value writes a text, or a link: [number], [number, place, text].
func value(v reflect.Value) {
	if s, ok := known(v); ok {
		text(s)
		return
	}
	switch v.Kind() {
	case reflect.Struct, reflect.Array:
		if v.CanAddr() && v.Type().Size() > 0 {
			link(number(unsafe.Pointer(v.UnsafeAddr()), v.Type()), v, nil)
			return
		}
	case reflect.Slice:
		if !v.IsNil() && v.Cap() > 0 && v.Type().Elem().Size() > 0 {
			slice(v)
			return
		}
	case reflect.Map:
		if !v.IsNil() {
			link(number(v.UnsafePointer(), v.Type()), v, nil)
			return
		}
	case reflect.Chan:
		if !v.IsNil() {
			link(number(v.UnsafePointer(), v.Type()), v, nil)
			return
		}
	case reflect.Pointer:
		if !v.IsNil() {
			e := v.Elem()
			if s, ok := known(e); ok {
				text("&" + s)
				return
			}
			link(number(v.UnsafePointer(), e.Type()), e, nil)
			return
		}
	case reflect.Interface:
		if !v.IsNil() {
			e := v.Elem()
			if s, ok := message(v); ok {
				text(s)
				return
			}
			value(e)
			return
		}
	}
	text(short(v, 0))
}

// message: the text of an error that was made by the library.
func message(v reflect.Value) (string, bool) {
	e := v.Elem()
	t := e.Type()
	for t.Kind() == reflect.Pointer {
		t = t.Elem()
	}
	v = real(v)
	if own[t.PkgPath()] || !e.Type().Implements(mistake) || !v.CanInterface() {
		return "", false
	}
	x, ok := v.Interface().(error)
	if !ok {
		return "", false
	}
	return "error " + quote(x.Error()), true
}

func slice(v reflect.Value) {
	t := v.Type().Elem()
	p := v.UnsafePointer()
	lo := uintptr(p)
	hi := lo + uintptr(v.Cap())*t.Size()
	var r *region
	for _, x := range regions {
		if x.t == t && lo < x.hi && hi > x.lo {
			r = x
			if lo < x.lo {
				x.lo, x.keep = lo, p
			}
			x.hi = max(x.hi, hi)
			break
		}
	}
	if r == nil {
		last++
		r = &region{lo: lo, hi: hi, keep: p, t: t, id: last}
		regions = append(regions, r)
	}
	if r.step != count {
		r.step, r.used = count, r.lo
	}
	r.used = max(r.used, lo+uintptr(v.Len())*t.Size())
	put("[")
	num(r.id)
	put(",")
	num(int((lo - r.lo) / t.Size()))
	put(",")
	text("len " + strconv.Itoa(v.Len()) + ", cap " + strconv.Itoa(v.Cap()))
	put("]")
	if !sent[r.id] {
		sent[r.id] = true
		queue = append(queue, todo{r.id, v, r})
	}
}

const most = 40

func node(q todo) {
	v := q.v
	if q.r != nil {
		size := q.r.t.Size()
		n := int((q.r.used - q.r.lo) / size)
		put(`{"k":"seq","t":`)
		text("[]" + name(q.r.t))
		put(`,"n":`)
		num(n)
		put(`,"cap":`)
		num(int((q.r.hi - q.r.lo) / size))
		put(`,"it":[`)
		for i := range min(n, most) {
			if i > 0 {
				put(",")
			}
			value(reflect.NewAt(q.r.t, unsafe.Add(q.r.keep, uintptr(i)*size)).Elem())
		}
		put("]}")
		return
	}
	put(`{"t":`)
	text(name(v.Type()))
	switch v.Kind() {
	case reflect.Struct:
		put(`,"k":"obj","it":[`)
		for i := range min(v.NumField(), 30) {
			if i > 0 {
				put(",")
			}
			put("[")
			text(v.Type().Field(i).Name)
			put(",")
			value(real(v.Field(i)))
			put("]")
		}
		put("]}")
	case reflect.Array:
		put(`,"k":"seq","n":`)
		num(v.Len())
		put(`,"it":[`)
		for i := range min(v.Len(), most) {
			if i > 0 {
				put(",")
			}
			value(v.Index(i))
		}
		put("]}")
	case reflect.Map:
		put(`,"k":"map","n":`)
		num(v.Len())
		put(`,"it":[`)
		keys := v.MapKeys()
		names := make([]string, len(keys))
		for i, k := range keys {
			names[i] = short(k, 0)
		}
		sort.Sort(byName{keys, names})
		for i, k := range keys[:min(len(keys), most)] {
			if i > 0 {
				put(",")
			}
			put("[")
			text(names[i])
			put(",")
			value(v.MapIndex(k))
			put("]")
		}
		put("]}")
	case reflect.Chan:
		put(`,"k":"seq","chan":`)
		num(int(uint32(uintptr(v.UnsafePointer()))))
		put(`,"n":`)
		num(v.Len())
		put(`,"cap":`)
		num(v.Cap())
		put(`,"it":[`)
		_, closed := slot(v.UnsafePointer(), 0)
		for i := range min(v.Len(), most) {
			if i > 0 {
				put(",")
			}
			p, _ := slot(v.UnsafePointer(), uint(i))
			value(reflect.NewAt(v.Type().Elem(), p).Elem())
		}
		put(`],"closed":`, strconv.FormatBool(closed), `,"in":[`)
		who(v, true)
		put(`],"out":[`)
		who(v, false)
		put("]}")
	default:
		put(`,"k":"val","it":[`)
		value(v)
		put("]}")
	}
}

func who(v reflect.Value, send bool) {
	var g [12]uint64
	for i := range waiters(v.UnsafePointer(), send, &g) {
		if i > 0 {
			put(",")
		}
		num(int(g[i]))
	}
}

type byName struct {
	keys  []reflect.Value
	names []string
}

func (x byName) Len() int { return len(x.keys) }
func (x byName) Swap(i, j int) {
	x.keys[i], x.keys[j] = x.keys[j], x.keys[i]
	x.names[i], x.names[j] = x.names[j], x.names[i]
}
func (x byName) Less(i, j int) bool {
	a, b := x.keys[i], x.keys[j]
	if a.CanInt() {
		return a.Int() < b.Int()
	}
	if a.CanUint() {
		return a.Uint() < b.Uint()
	}
	if a.CanFloat() {
		return a.Float() < b.Float()
	}
	return x.names[i] < x.names[j]
}

// short writes a value in a few letters.
func short(v reflect.Value, deep int) string {
	if s, ok := known(v); ok {
		return s
	}
	switch v.Kind() {
	case reflect.Bool:
		return strconv.FormatBool(v.Bool())
	case reflect.String:
		return quote(v.String())
	case reflect.Float32:
		return strconv.FormatFloat(v.Float(), 'g', -1, 32)
	case reflect.Float64:
		return strconv.FormatFloat(v.Float(), 'g', -1, 64)
	case reflect.Complex64, reflect.Complex128:
		return strconv.FormatComplex(v.Complex(), 'g', -1, 128)
	case reflect.Func:
		if v.IsNil() {
			return "nil"
		}
		return "function"
	case reflect.Interface:
		if v.IsNil() {
			return "nil"
		}
		if s, ok := message(v); ok {
			return s
		}
		return short(v.Elem(), deep)
	case reflect.Pointer:
		if v.IsNil() {
			return "nil"
		}
		if deep > 1 {
			return "&..."
		}
		return "&" + short(v.Elem(), deep+1)
	case reflect.Chan:
		if v.IsNil() {
			return "nil"
		}
		return "channel"
	case reflect.Slice, reflect.Array:
		if v.Kind() == reflect.Slice && v.IsNil() {
			return "nil"
		}
		if deep > 1 {
			return "[...]"
		}
		var s []string
		for i := range min(v.Len(), 8) {
			s = append(s, short(v.Index(i), deep+1))
		}
		if v.Len() > 8 {
			s = append(s, "...")
		}
		return "[" + strings.Join(s, " ") + "]"
	case reflect.Map:
		if v.IsNil() {
			return "nil"
		}
		return "map with " + strconv.Itoa(v.Len())
	case reflect.Struct:
		if deep > 1 {
			return "{...}"
		}
		var s []string
		for i := range min(v.NumField(), 8) {
			s = append(s, short(v.Field(i), deep+1))
		}
		return "{" + strings.Join(s, " ") + "}"
	}
	if v.CanInt() {
		return strconv.FormatInt(v.Int(), 10)
	}
	if v.CanUint() {
		return strconv.FormatUint(v.Uint(), 10)
	}
	return "?"
}
