/* Stand-ins for system calls that a sandboxed program does not have: sockets, users and processes.
   They fail like a computer without a network would, so PHP reports an ordinary warning. */
#ifndef CT_WASI_COMPAT_H
#define CT_WASI_COMPAT_H
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <fcntl.h>
#include <poll.h>
#include <signal.h>
#include <setjmp.h>
#undef sigsetjmp
#define sigsetjmp(env, mask) setjmp(env)
#define siglongjmp longjmp
#include <sys/types.h>
#include <sys/stat.h>
#include <sys/socket.h>
#include <sys/resource.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include "pwd.h"
#include "grp.h"
#undef AF_UNIX
#undef PF_UNIX
#ifndef SO_ERROR
#define SO_ERROR 4
#endif
#ifndef SO_REUSEADDR
#define SO_REUSEADDR 2
#endif
#ifndef SO_BROADCAST
#define SO_BROADCAST 6
#endif
#ifndef SO_KEEPALIVE
#define SO_KEEPALIVE 9
#endif
#ifndef SOL_IP
#define SOL_IP 0
#endif
#ifndef MSG_OOB
#define MSG_OOB 1
#endif
#ifndef MSG_DONTWAIT
#define MSG_DONTWAIT 0x40
#endif
#ifndef POLLPRI
#define POLLPRI 2
#endif
#ifndef F_SETLK
#define F_RDLCK 0
#define F_WRLCK 1
#define F_UNLCK 2
#define F_SETLK 6
#define F_SETLKW 7
#endif
#define CT_NO(name, result, ...) static inline result name(__VA_ARGS__) { errno = ENOSYS; return (result) -1; }
CT_NO(ct_socket, int, int a, int b, int c)
CT_NO(ct_bind, int, int a, const struct sockaddr *b, socklen_t c)
CT_NO(ct_connect, int, int a, const struct sockaddr *b, socklen_t c)
CT_NO(ct_listen, int, int a, int b)
CT_NO(ct_setsockopt, int, int a, int b, int c, const void *d, socklen_t e)
CT_NO(ct_getpeername, int, int a, struct sockaddr *b, socklen_t *c)
CT_NO(ct_getsockname, int, int a, struct sockaddr *b, socklen_t *c)
CT_NO(ct_sendto, ssize_t, int a, const void *b, size_t c, int d, const struct sockaddr *e, socklen_t f)
CT_NO(ct_recvfrom, ssize_t, int a, void *b, size_t c, int d, struct sockaddr *e, socklen_t *f)
/* Permissions do not exist here, so changing them works and changes nothing. */
static inline int ct_chmod(const char *a, mode_t m) { struct stat s; return stat(a, &s); }
#define chmod ct_chmod
CT_NO(ct_chown, int, const char *a, uid_t b, gid_t c)
/* The three standard files may be opened again: they are never really closed (see the host). */
static inline int ct_dup(int a) { if (a >= 0 && a < 3) return a; errno = ENOSYS; return -1; }
CT_NO(ct_pclose, int, FILE *a)
CT_NO(ct_kill, int, pid_t a, int b)
#define socket ct_socket
#define bind ct_bind
#define connect ct_connect
#define listen ct_listen
#define setsockopt ct_setsockopt
#define getpeername ct_getpeername
#define getsockname ct_getsockname
#define sendto ct_sendto
#define recvfrom ct_recvfrom
#define chown ct_chown
#define dup ct_dup
#define pclose ct_pclose
static inline FILE *popen(const char *a, const char *b) { errno = ENOSYS; return NULL; }
static inline mode_t ct_umask(mode_t m) { return 022; }
#define umask ct_umask
static inline uid_t getuid(void) { return 1000; }
static inline gid_t getgid(void) { return 1000; }
static inline uid_t geteuid(void) { return 1000; }
static inline gid_t getegid(void) { return 1000; }
static inline pid_t getppid(void) { return 1; }
static inline int getgroups(int n, gid_t *g) { return 0; }
static inline int getdtablesize(void) { return 256; }
static inline char *mktemp(char *t) { char *x = t + strlen(t); int n = 0; while (x > t && x[-1] == 'X') { *--x = 'a' + (arc4random() % 26); n++; } return t; }
#endif
