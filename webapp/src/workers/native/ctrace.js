// Linked into a C or C++ program that is recorded step by step or checked for memory mistakes.
export const TRACE_C = `
#include <stddef.h>
#include <stdio.h>
#include <string.h>
#define CT(n) __attribute__((import_module("ct"), import_name(n)))
CT("step") void __ct_step(int, int);
CT("ret_i") int __ct_ret_i(int);
CT("ret_l") long long __ct_ret_l(long long);
CT("ret_f") float __ct_ret_f(float);
CT("ret_d") double __ct_ret_d(double);
CT("ret_v") void __ct_ret_v(void);
CT("mem") int __ct_mem(int, int);
CT("into") void __ct_into(int);
CT("alloc") void __ct_alloc(void *, size_t);
CT("free") void *__ct_free(void *);
CT("size") size_t __ct_size(void *);
__attribute__((used, export_name("__ct_keep"))) void __ct_keep(int a) { __ct_step(a, 0); __ct_ret_i(a); __ct_ret_l(a); __ct_ret_f(a); __ct_ret_d(a); __ct_ret_v(); __ct_mem(a, 0); __ct_into(a); }
__attribute__((constructor(101))) static void __ct_begin(void) { setvbuf(stdout, 0, _IONBF, 0); }
void *__real_malloc(size_t); void __real_free(void *); void *__real_realloc(void *, size_t);
void *__wrap_malloc(size_t n) { char *p = n > 0x7fffff00u ? 0 : __real_malloc(n + 32); if (!p) return 0; __ct_alloc(p + 16, n); return p + 16; }
void __wrap_free(void *p) { void *q; if (!p) return; q = __ct_free(p); if (q) __real_free(q); }
void *__wrap_calloc(size_t a, size_t b) { size_t n = a * b; void *p = b && n / b != a ? 0 : __wrap_malloc(n); if (p) memset(p, 0, n); return p; }
void *__wrap_realloc(void *p, size_t n) { size_t old; void *q; if (!p) return __wrap_malloc(n); old = __ct_size(p); if (old == (size_t)-1) return __real_realloc(p, n); q = __wrap_malloc(n); if (q) { memcpy(q, p, old < n ? old : n); __wrap_free(p); } return q; }
`;
export const TRACE_LINK = ['--wrap=malloc', '--wrap=free', '--wrap=calloc', '--wrap=realloc'];
