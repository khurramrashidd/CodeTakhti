// What the step by step view of CodeTakhti asks the runtime: which goroutine runs, waits or
// sleeps, and which values go through channels. Nothing is noted unless a program is recorded.
package runtime

import (
	"internal/abi"
	"unsafe"
)

const ctRoom = 1 << 12

type ctEvent struct {
	what, a, b, on uint32 // on: the channel
	kind, size     uint32 // the value: its kind, and the length of a text
	val            [24]byte
}

var ctLog *[ctRoom]ctEvent
var ctCount uint32

const (
	ctRun = 1 + iota
	ctWait
	ctReady
	ctGone
	ctPass // from a to b
	ctPut  // a puts a value into the buffer
	ctTake // a takes one out
)

//go:linkname ct_start codetakhti/trace.start
func ct_start() {
	ctLog = (*[ctRoom]ctEvent)(persistentalloc(unsafe.Sizeof(*ctLog), 8, &memstats.other_sys))
}

//go:linkname ct_take codetakhti/trace.take
func ct_take() (p unsafe.Pointer, n uint32) {
	p, n = unsafe.Pointer(ctLog), ctCount
	ctCount = 0
	return
}

//go:linkname ct_self codetakhti/trace.self
func ct_self() (id, parent uint64) {
	gp := getg()
	return gp.goid, gp.parentGoid
}

//go:nosplit
func ctState(gp *g, now uint32) {
	if ctLog == nil || ctCount >= ctRoom {
		return
	}
	e := &ctLog[ctCount]
	switch now {
	case _Grunning:
		e.what = ctRun
	case _Gwaiting:
		e.what = ctWait
	case _Grunnable:
		e.what = ctReady
	case _Gdead:
		e.what = ctGone
	default:
		return
	}
	e.a, e.b = uint32(gp.goid), uint32(gp.waitreason)
	ctCount++
}

func ctValue(what uint32, from, to *g, c *hchan, v unsafe.Pointer) {
	if ctLog == nil || ctCount >= ctRoom {
		return
	}
	e := &ctLog[ctCount]
	*e = ctEvent{what: what, on: uint32(uintptr(unsafe.Pointer(c)))}
	if from != nil {
		e.a = uint32(from.goid)
	}
	if to != nil {
		e.b = uint32(to.goid)
	}
	if v != nil {
		k := c.elemtype.Kind()
		e.kind = uint32(k)
		if k == abi.String {
			s := *(*string)(v)
			e.size = uint32(len(s))
			copy(e.val[:], s)
		} else if k <= abi.Float64 {
			memmove(unsafe.Pointer(&e.val), v, c.elemtype.Size_)
		}
	}
	ctCount++
}

// ct_waiters: the goroutines that wait at a channel.
//
//go:linkname ct_waiters codetakhti/trace.waiters
func ct_waiters(p unsafe.Pointer, send bool, out *[12]uint64) (n int) {
	c := (*hchan)(p)
	q := &c.recvq
	if send {
		q = &c.sendq
	}
	for s := q.first; s != nil && n < len(out); s = s.next {
		out[n] = s.g.goid
		n++
	}
	return
}

// ct_slot: the place of the i-th value in the buffer, counted from the oldest.
//
//go:linkname ct_slot codetakhti/trace.slot
func ct_slot(p unsafe.Pointer, i uint) (v unsafe.Pointer, closed bool) {
	c := (*hchan)(p)
	closed = c.closed != 0
	if i < c.qcount {
		i += c.recvx
		if i >= c.dataqsiz {
			i -= c.dataqsiz
		}
		v = chanbuf(c, i)
	}
	return
}
