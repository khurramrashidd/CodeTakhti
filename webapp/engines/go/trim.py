#!/usr/bin/env python3
"""Leaves only the WebAssembly part of the Go compiler and linker. usage: trim.py <goroot copy>"""
import re, sys, os, glob, subprocess
root = os.path.abspath(sys.argv[1]); C = root + '/src/cmd/compile/internal/'; S = C + 'ssa/'
def sub(path, *pairs):
    s = open(path).read()
    for a, b in pairs:
        n = s.count(a)
        if n != 1: raise SystemExit(f'{path}: found {n} times: {a[:80]!r}')
        s = s.replace(a, b)
    open(path, 'w').write(s)
def body(s, start):  # end of the block whose "{" is at or after start
    i = s.index('{', start); d = 0
    while True:
        if s[i] == '{': d += 1
        if s[i] == '}':
            d -= 1
            if not d: return i + 1
        i += 1
OTHER = 'AMD64|ARM64|ARM|386|PPC64|S390X|RISCV64|LOONG64|MIPS64|MIPS'
# 1. The main programs know one processor.
for tool in ('compile', 'link'):
    p = f'{root}/src/cmd/{tool}/main.go'; s = open(p).read()
    s = re.sub(rf'\t"cmd/{tool}/internal/(386|amd64|arm|arm64|loong64|mips|mips64|ppc64|riscv64|s390x|x86)"\n', '', s)
    s = re.sub(r'\t"(?!wasm)\w+":\s+\w+\.Init,\n', '', s); s = re.sub(r'\tcase (?!"wasm")[^\n]*:\n\t\tarch, theArch = \w+\.Init\(\)\n', '', s); open(p, 'w').write(s)
# 2. The rules and tables of the other processors go.
for f in glob.glob(S + 'rewrite*.go'):
    if re.search(rf'rewrite({OTHER})(latelower|splitload)?\.go$', f): os.remove(f)
for f in glob.glob(S + '_gen/*'):
    if re.match(rf'(simd)?({OTHER})(Ops|ops|latelower|splitload)?\.(go|rules)$', os.path.basename(f)): os.remove(f)
s = open(S + 'config.go').read()
i = s.index('switch arch {'); end = body(s, i); block = s[i:end]
parts = re.split(r'(?m)^\tcase ', block); keep = [p for p in parts[1:] if p.startswith('"wasm"')]; default = block[block.index('\n\tdefault:'):]
s = s[:i] + 'switch arch {\n\tcase ' + keep[0].split('\n\tdefault:')[0] + default + s[end:]; open(S + 'config.go', 'w').write(s)
open(S + 'pair.go', 'w').write('package ssa\n\n// Joining loads and stores is only for ARM64.\nfunc pair(f *Func) {}\n')
s = open(S + 'config.go').read(); i = s.index('\tif ctxt.Flag_shared {'); s = s[:i] + s[body(s, i):]; open(S + 'config.go', 'w').write(s)
# 3. New tables. Shared files still name operations of other processors: they get numbers that never occur.
env = {**os.environ, 'GOROOT': root, 'GOTOOLCHAIN': 'local', 'PATH': root + '/bin:' + os.environ['PATH']}; env.pop('GOFLAGS', None)
subprocess.run(['go', 'run', '.'], cwd=S + '_gen', env=env, check=True, stderr=subprocess.DEVNULL)
for f, arch in (('AMD64', 'simdAMD64Intrinsics'), ('ARM64', 'simdARM64Intrinsics')):
    open(C + f'ssagen/simd{f}intrinsics.go', 'w').write(f'package ssagen\n\nimport "cmd/internal/sys"\n\nfunc {arch}(addF func(pkg, fn string, b intrinsicBuilder, archFamilies ...sys.ArchFamily)) {{}}\n')
open(C + 'ssagen/simdWasmintrinsics.go', 'w').write('package ssagen\n\nfunc initWasmSIMD() {}\n')
names = set()
for d in (S, C + 'ssagen/'):
    while True:
        out = subprocess.run(['go', 'build', '-gcflags=-e', '.'], cwd=d, env=env, capture_output=True, text=True).stderr
        new = set(re.findall(r'undefined: (?:ssa\.)?(\w+)', out)) - names
        if not new: break
        names |= new; ops = sorted(n for n in names if n.startswith('Op')); blocks = sorted(n for n in names if n.startswith('Block'))
        if len(ops) + len(blocks) != len(names): raise SystemExit(f'unknown names: {names - set(ops) - set(blocks)}')
        open(S + 'opother.go', 'w').write('// Names of other processors, which this compiler does not have.\n\npackage ssa\n\nconst (\n' + ''.join(f'\t{n} Op = {100000 + i}\n' for i, n in enumerate(ops)) + ''.join(f'\t{n} BlockKind = {100 + i}\n' for i, n in enumerate(blocks)) + ')\n')
    if out.strip(): raise SystemExit(out)
