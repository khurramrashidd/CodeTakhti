# Small changes to the PHP source for WebAssembly. Usage: python3 patch.py <php source>
import sys
src = sys.argv[1]
def change(name, *pairs):
    path = f'{src}/{name}'; text = open(path).read()
    if 'CT_WASI' in text: return
    for old, new in pairs:
        if text.count(old) != 1: raise SystemExit(f'{name}: {text.count(old)} times: {old[:80]}')
        text = text.replace(old, new)
    open(path, 'w').write(text)
# Memory: WASI has no mmap, and posix_memalign of this C library ignores large alignments. PHP's big
# blocks (chunks) therefore come straight from the memory of the program. Free ones are kept in a list.
change('Zend/zend_alloc.c',
  ('static void *zend_mm_chunk_alloc_int(size_t size, size_t alignment)\n{\n', '''#ifdef __wasi__ /* CT_WASI */
#define CT_RANGES 1024
static struct { uintptr_t at; size_t size; } ct_free[CT_RANGES];
static int ct_frees = 0;
static void *ct_take(size_t size, size_t alignment)
{
	size = (size + 65535) & ~(size_t) 65535;
	for (int i = 0; i < ct_frees; i++) {
		uintptr_t at = (ct_free[i].at + alignment - 1) & ~(uintptr_t) (alignment - 1);
		if (at != ct_free[i].at || ct_free[i].size < size) continue;
		ct_free[i].at += size; ct_free[i].size -= size;
		if (!ct_free[i].size) { ct_free[i] = ct_free[--ct_frees]; }
		memset((void *) at, 0, size);
		return (void *) at;
	}
	uintptr_t end = (uintptr_t) __builtin_wasm_memory_size(0) * 65536; uintptr_t at = (end + alignment - 1) & ~(uintptr_t) (alignment - 1);
	if (at < end || at + size < at) return NULL;
	if (__builtin_wasm_memory_grow(0, (at + size - end) / 65536) == (size_t) -1) return NULL;
	return (void *) at;
}
static void ct_give(void *block, size_t size)
{
	uintptr_t at = (uintptr_t) block; size = (size + 65535) & ~(size_t) 65535;
	for (int i = 0; i < ct_frees; i++) { /* join neighbours, so that larger blocks fit later */
		if (ct_free[i].at + ct_free[i].size == at) { at = ct_free[i].at; size += ct_free[i].size; ct_free[i] = ct_free[--ct_frees]; i = -1; }
		else if (at + size == ct_free[i].at) { size += ct_free[i].size; ct_free[i] = ct_free[--ct_frees]; i = -1; }
	}
	if (ct_frees < CT_RANGES) { ct_free[ct_frees].at = at; ct_free[ct_frees++].size = size; }
}
#endif
static void *zend_mm_chunk_alloc_int(size_t size, size_t alignment)
{
#ifdef __wasi__
	return ct_take(size, alignment);
#endif
'''),
  ('\t\treturn;\n\t}\n#endif\n\tzend_mm_munmap(addr, size);\n}', '\t\treturn;\n\t}\n#endif\n#ifdef __wasi__\n\tct_give(addr, size);\n#else\n\tzend_mm_munmap(addr, size);\n#endif\n}'),
  ('#ifndef _WIN32\n\tzend_mm_munmap((char*)addr + new_size, old_size - new_size);', '#ifdef __wasi__\n\tct_give((char *) addr + new_size, old_size - new_size);\n\treturn 1;\n#elif !defined(_WIN32)\n\tzend_mm_munmap((char*)addr + new_size, old_size - new_size);'),
  ('#elif !defined(_WIN32)\n\treturn (zend_mm_mmap_fixed(', '#elif !defined(_WIN32) && !defined(__wasi__)\n\treturn (zend_mm_mmap_fixed('))
change('Zend/zend_fibers.c', ('ZEND_API zend_result zend_fiber_init_context(zend_fiber_context *context, void *kind, zend_fiber_coroutine coroutine, size_t stack_size)\n{\n', 'ZEND_API zend_result zend_fiber_init_context(zend_fiber_context *context, void *kind, zend_fiber_coroutine coroutine, size_t stack_size)\n{\n#ifdef __wasi__ /* CT_WASI */\n\tzend_throw_error(NULL, "Fibers are not available in this app");\n\treturn FAILURE;\n#endif\n'))
# One program at a time: a lock is always free.
change('ext/standard/flock_compat.c', ('\tstruct flock flck;\n\tint ret;\n', '#ifdef __wasi__ /* CT_WASI */\n\treturn 0;\n#endif\n\tstruct flock flck;\n\tint ret;\n'))
# Random numbers come from the system call, not from a device file.
change('ext/random/csprng.c', ('#elif defined(HAVE_COMMONCRYPTO_COMMONRANDOM_H)\n\t/*\n\t * Purposely', '#elif defined(__wasi__) /* CT_WASI */\n\tfor (size_t at = 0; at < size; at += 256) {\n\t\tif (getentropy((char *) bytes + at, size - at < 256 ? size - at : 256) != 0) {\n\t\t\tsnprintf(errstr, errstr_size, "Failed to retrieve randomness from the operating system");\n\t\t\treturn FAILURE;\n\t\t}\n\t}\n#elif defined(HAVE_COMMONCRYPTO_COMMONRANDOM_H)\n\t/*\n\t * Purposely'))
# WASI files have no permissions. Show the usual ones: everybody reads, the owner also writes.
change('main/streams/plain_wrapper.c',
  ('static int do_fstat(php_stdio_stream_data *d, int force)\n{\n', '/* CT_WASI */\nstatic int ct_rights(int r, zend_stat_t *s) { if (r == 0) s->st_mode |= S_ISDIR(s->st_mode) ? 0755 : S_ISREG(s->st_mode) ? 0644 : 0620; return r; }\nstatic int do_fstat(php_stdio_stream_data *d, int force)\n{\n'),
  ('\t\tr = zend_fstat(fd, &d->sb);\n\t\td->cached_fstat = r == 0;', '\t\tr = ct_rights(zend_fstat(fd, &d->sb), &d->sb);\n\t\td->cached_fstat = r == 0;'),
  ('\tif (flags & PHP_STREAM_URL_STAT_LINK) {\n\t\treturn VCWD_LSTAT(url, &ssb->sb);\n\t} else\n# endif\n#endif\n\t\treturn VCWD_STAT(url, &ssb->sb);', '\tif (flags & PHP_STREAM_URL_STAT_LINK) {\n\t\treturn ct_rights(VCWD_LSTAT(url, &ssb->sb), &ssb->sb);\n\t} else\n# endif\n#endif\n\t\treturn ct_rights(VCWD_STAT(url, &ssb->sb), &ssb->sb);'))
# Whole numbers have 64 bits here and memory addresses 32. Where a number becomes a length, the full
# number has to be compared and multiplied first. Otherwise 4294967297 would count as 1.
import re
def every(name, *pairs):
    path = f'{src}/{name}'; text = open(path).read()
    if 'CT_WIDE' in text: return
    for old, new in pairs:
        text, n = re.subn(old, new, text)
        if not n: raise SystemExit(f'{name}: nothing for {old}')
    open(path, 'w').write(text + '\n/* CT_WIDE */\n')
SIZES = (r'size_t nmemb, size_t size, size_t offset', 'uint64_t nmemb, uint64_t size, uint64_t offset')
every('Zend/zend_alloc.h', SIZES, (r'#define ZEND_MM_ALIGNMENT_MASK ~\(ZEND_MM_ALIGNMENT - 1\)', '#define ZEND_MM_ALIGNMENT_MASK (~(uint64_t) (ZEND_MM_ALIGNMENT - 1))'))
every('Zend/zend_alloc.c', SIZES, (r'size_t __nmemb', 'uint64_t __nmemb'), (r'size_t __size =', 'uint64_t __size ='), (r'size_t __offset', 'uint64_t __offset'), (r'\(%zu \* %zu \+ %zu\)"', '(" ZEND_ULONG_FMT " * " ZEND_ULONG_FMT " + " ZEND_ULONG_FMT ")"'))
every('Zend/zend_multiply.h', SIZES, (r'\(%zu \* %zu \+ %zu\)"', '(" ZEND_ULONG_FMT " * " ZEND_ULONG_FMT " + " ZEND_ULONG_FMT ")"'),
  (r'uint64_t res = \(uint64_t\) nmemb \* \(uint64_t\) size \+ \(uint64_t\) offset;\n\n\tif \(UNEXPECTED\(res > UINT64_C\(0xFFFFFFFF\)\)\)', 'uint64_t res;\n\n\tif (UNEXPECTED(__builtin_mul_overflow(nmemb, size, &res) || __builtin_add_overflow(res, offset, &res) || res > UINT64_C(0xFFFFFFFF)))'))
every('Zend/zend_string.h', (r'size_t n, size_t m, size_t l, bool', 'uint64_t n, uint64_t m, uint64_t l, bool'))
every('Zend/zend_execute.c', (r'\tif \(\(size_t\)offset >= ZSTR_LEN\(s\)\) \{\n', '\tif ((zend_ulong) offset >= ZSTR_LEN(s)) {\n\t\tif ((zend_ulong) offset >= ZSTR_MAX_LEN) zend_error_noreturn(E_ERROR, "Out of memory (tried to extend a string to " ZEND_LONG_FMT " bytes)", offset);\n'), (r'-\(size_t\)offset : \(\(size_t\)offset \+ 1\)', '-(zend_ulong) offset : ((zend_ulong) offset + 1)'))
every('Zend/zend_compile.c', (r'\(size_t\)offset >= Z_STRLEN_P', '(zend_ulong) offset >= Z_STRLEN_P'))
every('ext/standard/string.c', (r'\(size_t\)(offset|f|l|pad_length)\b', r'(zend_ulong)\1'), (r'size_t num_pad_chars;', 'zend_ulong num_pad_chars;'))
every('ext/standard/math.c', (r'dec < -\(sizeof\(powers\) / sizeof\(powers\[0\]\) - 1\)', 'dec < -(zend_long) (sizeof(powers) / sizeof(powers[0]) - 1)'))
every('ext/date/lib/timelib.h', (r'#if \(defined\(__x86_64__\) \|\| defined\(__LP64__\) \|\| defined\(_LP64\) \|\| defined\(_WIN64\)\) && !defined\(TIMELIB_FORCE_LONG32\)', '#if (defined(__wasi__) || defined(__x86_64__) || defined(__LP64__) || defined(_LP64) || defined(_WIN64)) && !defined(TIMELIB_FORCE_LONG32)'))
every('ext/mbstring/mbstring.c', (r'real_from = \(size_t\) from;', 'real_from = (zend_ulong) from > SIZE_MAX ? SIZE_MAX : (size_t) from;'), (r'real_len = \(size_t\) len;', 'real_len = (zend_ulong) len > SIZE_MAX ? SIZE_MAX : (size_t) len;'))
every('ext/pdo/pdo_stmt.c', (r'"len", col->maxlen\)', '"len", (zend_long) (int32_t) col->maxlen)'))
