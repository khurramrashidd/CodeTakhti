/* Fibers need a second stack, which WebAssembly does not have. The names only have to exist. */
#ifndef CT_UCONTEXT_H
#define CT_UCONTEXT_H
#include <stddef.h>
typedef struct { void *ss_sp; size_t ss_size; int ss_flags; } ct_stack_t;
typedef struct ucontext { struct ucontext *uc_link; ct_stack_t uc_stack; } ucontext_t;
static inline int getcontext(ucontext_t *c) { return -1; }
static inline int swapcontext(ucontext_t *a, const ucontext_t *b) { return -1; }
#define makecontext(c, f, n, ...) ((void) (c), (void) (f))
#endif
