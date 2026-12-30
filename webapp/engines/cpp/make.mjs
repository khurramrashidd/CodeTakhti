// Prepares C++ for the app: node engines/cpp/make.mjs (run from webapp, after engines/c/make.mjs).
// lib/ holds libc++ and libc++abi with exceptions, made by build-lib.mjs from the LLVM source.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { resources, pack, llvm } from '../pack.mjs';
import { CPP_FLAGS } from '../../src/workers/clang-flags.js';
const out = path.resolve('../android/app/src/main/assets/www/c'); const mine = 'engines/cpp/'; const keep = {};
for (const [name, data] of Object.entries(resources())) if (name.startsWith('include/') && name.includes('c++/v1/')) keep['usr/' + name] = data;
const add = (dir, to) => { for (const n of readdirSync(dir)) { const p = path.join(dir, n); if (statSync(p).isDirectory()) add(p, `${to}/${n}`); else keep[`${to}/${n}`] = readFileSync(p); } };
add(mine + 'include', 'usr/include/c++/v1');
const nest = (flat) => { const r = {}; for (const [k, v] of Object.entries(flat)) { let d = r; const p = k.split('/'); const l = p.pop(); for (const x of p) d = d[x] = d[x] || {}; d[l] = new Uint8Array(v); } return r; };
const extra = nest(Object.fromEntries(Object.entries(keep).filter(([k]) => /ct_(all|quiet)\.h$|__assertion_handler$/.test(k)).map(([k, v]) => ['ctinc/' + k.split('v1/')[1], v]))); extra.ctinc['ct_extra.h'] = new Uint8Array(readFileSync('engines/c/include/ct_extra.h'));
// The helper object, and the common headers read in advance.
const helper = await llvm([...CPP_FLAGS.filter((x) => !x.startsWith('-fsanitize')), '-emit-obj', '-o', 'ctpp.o', 'ctpp.cpp'], { 'ctpp.cpp': readFileSync(mine + 'ctpp.cpp', 'utf8') });
const flags = [...CPP_FLAGS]; flags[flags.lastIndexOf('c++')] = 'c++-header';
const pch = await llvm([...flags, '-Ictinc', '-emit-pch', '-fno-pch-timestamp', '-fpch-instantiate-templates', '-o', 'std.pch', 'ctinc/ct_all.h'], extra);
Object.assign(keep, { 'usr/lib/ctpp.o': Buffer.from(helper['ctpp.o']), 'usr/lib/cpptag.o': readFileSync(mine + 'lib/tag.o'), 'usr/lib/libc++.a': readFileSync(mine + 'lib/libc++.a'), 'usr/lib/libc++abi.a': readFileSync(mine + 'lib/libc++abi.a') });
writeFileSync(path.join(out, 'cpp.z'), pack(keep)); writeFileSync(path.join(out, 'cpp-ready.z'), pack({ 'usr/lib/std.pch': Buffer.from(pch['std.pch']), ...Object.fromEntries(Object.entries(extra.ctinc).map(([k, v]) => ['ctinc/' + k, Buffer.from(v)])) }));
for (const f of ['cpp.z', 'cpp-ready.z']) console.log(f, (statSync(path.join(out, f)).size / 1e6).toFixed(2), 'MB');
