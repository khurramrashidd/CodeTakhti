#!/usr/bin/env python3
"""Changes to Go's library and tools for CodeTakhti. usage: patch.py <goroot copy>"""
import os, shutil, sys, glob
root = os.path.abspath(sys.argv[1]) + '/src/'; here = os.path.dirname(os.path.abspath(__file__))
def sub(path, *pairs):
    s = open(root + path).read()
    for a, b in pairs:
        if s.count(a) != 1: raise SystemExit(f'{path}: found {s.count(a)} times: {a[:90]!r}')
        s = s.replace(a, b)
    open(root + path, 'w').write(s)
def only(folder, files):
    for f in glob.glob(root + folder + '/*'):
        if os.path.isfile(f): os.remove(f)
        else: shutil.rmtree(f)
    for name, text in files.items(): open(f'{root}{folder}/{name}', 'w').write(text)

# Smaller object files: 8 bytes are enough to tell a few hundred thousand parts from each other.
sub('cmd/internal/goobj/objfile.go', ('const HashSize = 16', 'const HashSize = 8'))
# A program may use 512 MB, and endless recursion is reported long before that.
sub('cmd/link/internal/wasm/asm.go', ('	ctxt.Out.WriteByte(0x00)                         // no maximum memory size\n	writeUleb128(ctxt.Out, initialSize/wasmPageSize) // minimum (initial) memory size\n', '	ctxt.Out.WriteByte(0x01)                         // with a maximum memory size\n	writeUleb128(ctxt.Out, initialSize/wasmPageSize) // minimum (initial) memory size\n	writeUleb128(ctxt.Out, max(8192, initialSize/wasmPageSize))\n'))
sub('runtime/proc.go', ('		maxstacksize = 1000000000\n', '		maxstacksize = 64000000\n'))
# Only FIPS mode uses this buffer of 32 MB, and that mode does not exist here.
sub('crypto/internal/entropy/v1.0.0/entropy.go', ('type ScratchBuffer [1 << 25]byte', 'type ScratchBuffer [1 << 12]byte'))
# The step by step view asks which goroutine runs and what goes through channels. See runtime.go.
shutil.copy(here + '/runtime.go', root + 'runtime/ct.go')
sub('runtime/proc.go', ('	if gp.bubble != nil {\n		systemstack(func() {\n			gp.bubble.changegstatus(gp, oldval, newval)\n', '	ctState(gp, newval)\n	if gp.bubble != nil {\n		systemstack(func() {\n			gp.bubble.changegstatus(gp, oldval, newval)\n'))
sub('runtime/chan.go', ('		typedmemmove(c.elemtype, qp, ep)\n		c.sendx++\n', '		typedmemmove(c.elemtype, qp, ep)\n		ctValue(ctPut, getg(), nil, c, ep)\n		c.sendx++\n'), ('			typedmemmove(c.elemtype, ep, qp)\n		}\n		typedmemclr(c.elemtype, qp)\n		c.recvx++\n', '			typedmemmove(c.elemtype, ep, qp)\n		}\n		ctValue(ctTake, getg(), nil, c, qp)\n		typedmemclr(c.elemtype, qp)\n		c.recvx++\n'), ('	if sg.elem.get() != nil {\n		sendDirect(c.elemtype, sg, ep)\n', '	ctValue(ctPass, getg(), sg.g, c, ep)\n	if sg.elem.get() != nil {\n		sendDirect(c.elemtype, sg, ep)\n'), ('		if ep != nil {\n			// copy data from sender\n', '		ctValue(ctPass, sg.g, getg(), c, sg.elem.get())\n		if ep != nil {\n			// copy data from sender\n'), ('		// copy data from queue to receiver\n', '		ctValue(ctTake, getg(), nil, c, qp)\n		ctValue(ctPut, sg.g, nil, c, sg.elem.get())\n		// copy data from queue to receiver\n'))
sub('runtime/select.go', ('	recvOK = true\n	qp = chanbuf(c, c.recvx)\n	if cas.elem != nil {', '	recvOK = true\n	qp = chanbuf(c, c.recvx)\n	ctValue(ctTake, getg(), nil, c, qp)\n	if cas.elem != nil {'), ('	typedmemmove(c.elemtype, chanbuf(c, c.sendx), cas.elem)\n	c.sendx++\n', '	typedmemmove(c.elemtype, chanbuf(c, c.sendx), cas.elem)\n	ctValue(ctPut, getg(), nil, c, cas.elem)\n	c.sendx++\n'))
# A server on a port also gets the requests that the preview of the app sends.
sub('net/net_fake.go', ('	if raddr == nil {\n		if err := fakeListen(fd, laddr); err != nil {\n			fd.Close()\n			return nil, err\n		}\n', '	if raddr == nil {\n		if err := fakeListen(fd, laddr); err != nil {\n			fd.Close()\n			return nil, err\n		}\n		fromPreview(fd, laddr)\n'))
shutil.copy(here + '/preview.go', root + 'net/preview_wasip1.go')
# Time zones: the app has the zone files, and TZ names the zone of the phone.
sub('time/zoneinfo_wasip1.go', ('package time\n', 'package time\n\nimport "syscall"\n'), ('var platformZoneSources = []string{}', 'var platformZoneSources = []string{"/usr/share/zoneinfo/"}'), ('	localLoc.name = "Local"\n', '	if tz, ok := syscall.Getenv("TZ"); ok && tz != "UTC" {\n		if z, err := loadLocation(tz, platformZoneSources); err == nil {\n			localLoc = *z\n			localLoc.name = "Local"\n			return\n		}\n	}\n	localLoc.name = "UTC"\n'))
# No encrypted connections: they are of no use without a network, and they are half of net/http.
only('crypto/tls', {'tls.go': open(here + '/tls.go').read()}); only('crypto/x509', {'x509.go': open(here + '/x509.go').read()})
only('vendor/golang.org/x/net/idna', {'idna.go': open(here + '/idna.go').read()})
# The tools in one program, and two helpers for the app.
for f, to in (('compile.go', 'cmd/compile/entry/entry.go'), ('link.go', 'cmd/link/entry/entry.go'), ('takhti.go', 'cmd/takhti/main.go'), ('record.go', 'cmd/takhti/record.go'), ('trace.go', 'codetakhti/trace/trace.go'), ('check.go', 'codetakhti/check/check.go'), ('testmain.go', 'codetakhti/testmain/testmain.go')):
    os.makedirs(os.path.dirname(root + to), exist_ok=True); shutil.copy(f'{here}/{f}', root + to)
open(root + 'codetakhti/trace/trace.s', 'w').write('// This file allows functions without a body in trace.go. The runtime has them.\n')
