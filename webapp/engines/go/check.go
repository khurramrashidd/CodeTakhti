// Package check calls the function of an answer with the inputs of a test.
// CT_ARGS holds the inputs as JSON. The result goes to /tmp/ct.out: JSON, a line break, and the value in Go.
package check

import (
	"errors"
	"math"
	"os"
	"reflect"
	"sort"
	"strconv"
	"strings"
	"unicode/utf8"
)

func Run(f any) {
	v := reflect.ValueOf(f)
	t := v.Type()
	p := &reader{s: os.Getenv("CT_ARGS")}
	list, _ := p.value().([]any)
	if len(list) != t.NumIn() {
		stop("needs " + strconv.Itoa(len(list)) + " parameters, but it has " + strconv.Itoa(t.NumIn()))
	}
	in := make([]reflect.Value, len(list))
	for i := range in {
		in[i] = reflect.New(t.In(i)).Elem()
		if err := set(in[i], list[i]); err != nil {
			stop("parameter " + strconv.Itoa(i+1) + " has the type " + name(t.In(i)) + ", and the test gives " + err.Error())
		}
	}
	var out []reflect.Value
	if t.IsVariadic() {
		out = v.CallSlice(in)
	} else {
		out = v.Call(in)
	}
	var j, g []string
	for _, o := range out {
		j = append(j, encode(o))
		g = append(g, show(o))
	}
	text := strings.Join(j, ",")
	if len(out) != 1 {
		text = "[" + text + "]"
	}
	os.WriteFile("/tmp/ct.out", []byte(text+"\n"+strings.Join(g, ", ")), 0o644)
	os.Exit(0)
}

func stop(why string) {
	os.WriteFile("/tmp/ct.bad", []byte(why), 0o644)
	os.Exit(0)
}

func name(t reflect.Type) string { return strings.ReplaceAll(t.String(), "main.", "") }

func set(to reflect.Value, v any) error {
	bad := func() error { return errors.New(plain(v)) }
	switch to.Kind() {
	case reflect.Interface:
		if v != nil {
			to.Set(reflect.ValueOf(v))
		}
		return nil
	case reflect.Pointer:
		if v == nil {
			return nil
		}
		to.Set(reflect.New(to.Type().Elem()))
		return set(to.Elem(), v)
	}
	switch x := v.(type) {
	case nil:
		switch to.Kind() {
		case reflect.Slice, reflect.Map, reflect.Func:
			return nil
		}
		return bad()
	case bool:
		if to.Kind() != reflect.Bool {
			return bad()
		}
		to.SetBool(x)
	case string:
		switch {
		case to.Kind() == reflect.String:
			to.SetString(x)
		case to.Kind() == reflect.Slice && to.Type().Elem().Kind() == reflect.Uint8:
			to.SetBytes([]byte(x))
		case to.Kind() == reflect.Int32 && utf8.RuneCountInString(x) == 1:
			r, _ := utf8.DecodeRuneInString(x)
			to.SetInt(int64(r))
		case to.Kind() == reflect.Uint8 && len(x) == 1:
			to.SetUint(uint64(x[0]))
		default:
			return bad()
		}
	case float64:
		switch {
		case to.CanInt() && x == math.Trunc(x):
			to.SetInt(int64(x))
		case to.CanUint() && x == math.Trunc(x) && x >= 0:
			to.SetUint(uint64(x))
		case to.CanFloat():
			to.SetFloat(x)
		default:
			return bad()
		}
	case []any:
		switch to.Kind() {
		case reflect.Slice:
			to.Set(reflect.MakeSlice(to.Type(), len(x), len(x)))
		case reflect.Array:
			if to.Len() != len(x) {
				return bad()
			}
		default:
			return bad()
		}
		for i, e := range x {
			if err := set(to.Index(i), e); err != nil {
				return err
			}
		}
	case object:
		switch to.Kind() {
		case reflect.Map:
			to.Set(reflect.MakeMap(to.Type()))
			for _, m := range x {
				k, e := reflect.New(to.Type().Key()).Elem(), reflect.New(to.Type().Elem()).Elem()
				var key any = m.key
				if k.Kind() != reflect.String && k.Kind() != reflect.Interface {
					if n, err := strconv.ParseFloat(m.key, 64); err == nil {
						key = n
					}
				}
				if err := set(k, key); err != nil {
					return err
				}
				if err := set(e, m.val); err != nil {
					return err
				}
				to.SetMapIndex(k, e)
			}
		case reflect.Struct:
			for _, m := range x {
				f := to.FieldByNameFunc(func(n string) bool { return strings.EqualFold(n, m.key) })
				if !f.IsValid() || !f.CanSet() {
					return errors.New("the field " + m.key)
				}
				if err := set(f, m.val); err != nil {
					return err
				}
			}
		default:
			return bad()
		}
	}
	return nil
}

func plain(v any) string {
	switch x := v.(type) {
	case nil:
		return "nil"
	case string:
		return strconv.Quote(x)
	case float64:
		return number(x)
	case bool:
		return strconv.FormatBool(x)
	case []any:
		return "a list"
	}
	return "a map"
}

func number(x float64) string {
	if x == math.Trunc(x) && math.Abs(x) < 1e15 {
		return strconv.FormatFloat(x, 'f', -1, 64)
	}
	return strconv.FormatFloat(x, 'g', -1, 64)
}

func quote(s string) string {
	var b strings.Builder
	b.WriteByte('"')
	for _, r := range s {
		switch {
		case r == '"' || r == '\\':
			b.WriteByte('\\')
			b.WriteRune(r)
		case r < 32:
			h := strconv.FormatInt(int64(r), 16)
			b.WriteString("\\u" + "0000"[len(h):] + h)
		default:
			b.WriteRune(r)
		}
	}
	b.WriteByte('"')
	return b.String()
}

func encode(v reflect.Value) string {
	if v.Kind() == reflect.Interface && v.Type().Name() == "error" && !v.IsNil() {
		return quote(v.Interface().(error).Error())
	}
	switch v.Kind() {
	case reflect.Interface, reflect.Pointer:
		if v.IsNil() {
			return "null"
		}
		return encode(v.Elem())
	case reflect.Bool:
		return strconv.FormatBool(v.Bool())
	case reflect.String:
		return quote(v.String())
	case reflect.Float32, reflect.Float64:
		if x := v.Float(); math.IsNaN(x) || math.IsInf(x, 0) {
			return quote(strconv.FormatFloat(x, 'g', -1, 64))
		}
		return strconv.FormatFloat(v.Float(), 'g', -1, 64)
	case reflect.Slice, reflect.Array:
		if v.Kind() == reflect.Slice && v.Type().Elem().Kind() == reflect.Uint8 {
			return quote(string(v.Bytes()))
		}
		var s []string
		for i := range v.Len() {
			s = append(s, encode(v.Index(i)))
		}
		return "[" + strings.Join(s, ",") + "]"
	case reflect.Map:
		var s []string
		for _, k := range v.MapKeys() {
			key := encode(k)
			if key[0] != '"' {
				key = quote(key)
			}
			s = append(s, key+":"+encode(v.MapIndex(k)))
		}
		return "{" + strings.Join(s, ",") + "}"
	case reflect.Struct:
		var s []string
		for i := range v.NumField() {
			s = append(s, quote(v.Type().Field(i).Name)+":"+encode(v.Field(i)))
		}
		return "{" + strings.Join(s, ",") + "}"
	}
	if v.CanInt() {
		return strconv.FormatInt(v.Int(), 10)
	}
	if v.CanUint() {
		return strconv.FormatUint(v.Uint(), 10)
	}
	return "null"
}

// show writes a value the way it stands in a Go program.
func show(v reflect.Value) string {
	if v.Kind() == reflect.Interface {
		if v.IsNil() {
			return "nil"
		}
		if e, ok := v.Interface().(error); ok && v.Type().Name() == "error" {
			return "error " + strconv.Quote(e.Error())
		}
		return show(v.Elem())
	}
	t := name(v.Type())
	switch v.Kind() {
	case reflect.Pointer:
		if v.IsNil() {
			return "nil"
		}
		return "&" + show(v.Elem())
	case reflect.String:
		return strconv.Quote(v.String())
	case reflect.Slice, reflect.Array:
		if v.Kind() == reflect.Slice && v.IsNil() {
			return t + "{}"
		}
		var s []string
		for i := range v.Len() {
			s = append(s, strings.TrimPrefix(show(v.Index(i)), name(v.Type().Elem())))
		}
		return t + "{" + strings.Join(s, ", ") + "}"
	case reflect.Map:
		var s []string
		for _, k := range v.MapKeys() {
			s = append(s, show(k)+": "+strings.TrimPrefix(show(v.MapIndex(k)), name(v.Type().Elem())))
		}
		sort.Strings(s)
		return t + "{" + strings.Join(s, ", ") + "}"
	case reflect.Struct:
		var s []string
		for i := range v.NumField() {
			s = append(s, v.Type().Field(i).Name+": "+show(v.Field(i)))
		}
		return t + "{" + strings.Join(s, ", ") + "}"
	case reflect.Float32, reflect.Float64:
		return number(v.Float())
	}
	return encode(v)
}

// ---- a small reader for JSON, so that answers do not have to carry a large one ----

type member struct {
	key string
	val any
}
type object []member

type reader struct {
	s string
	i int
}

func (p *reader) next() byte {
	for p.i < len(p.s) && (p.s[p.i] == ' ' || p.s[p.i] == '\n') {
		p.i++
	}
	if p.i < len(p.s) {
		return p.s[p.i]
	}
	return 0
}

func (p *reader) value() any {
	switch c := p.next(); c {
	case '[':
		p.i++
		list := []any{}
		for p.next() != ']' {
			list = append(list, p.value())
			if p.next() == ',' {
				p.i++
			}
		}
		p.i++
		return list
	case '{':
		p.i++
		o := object{}
		for p.next() != '}' {
			k := p.value().(string)
			p.next()
			p.i++
			o = append(o, member{k, p.value()})
			if p.next() == ',' {
				p.i++
			}
		}
		p.i++
		return o
	case '"':
		p.i++
		var b strings.Builder
		for p.s[p.i] != '"' {
			if p.s[p.i] != '\\' {
				b.WriteByte(p.s[p.i])
				p.i++
				continue
			}
			c := p.s[p.i+1]
			p.i += 2
			switch c {
			case 'n':
				b.WriteByte('\n')
			case 't':
				b.WriteByte('\t')
			case 'r':
				b.WriteByte('\r')
			case 'u':
				n, _ := strconv.ParseUint(p.s[p.i:p.i+4], 16, 32)
				b.WriteRune(rune(n))
				p.i += 4
			default:
				b.WriteByte(c)
			}
		}
		p.i++
		return b.String()
	case 't':
		p.i += 4
		return true
	case 'f':
		p.i += 5
		return false
	case 'n':
		p.i += 4
		return nil
	}
	from := p.i
	for p.i < len(p.s) && strings.IndexByte("+-.eE0123456789", p.s[p.i]) >= 0 {
		p.i++
	}
	n, _ := strconv.ParseFloat(p.s[from:p.i], 64)
	return n
}
