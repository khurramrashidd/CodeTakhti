#ifndef CT_GRP_H
#define CT_GRP_H
#include <sys/types.h>
struct group { char *gr_name, *gr_passwd; gid_t gr_gid; char **gr_mem; };
static inline struct group *getgrgid(gid_t g) { return NULL; }
static inline struct group *getgrnam(const char *n) { return NULL; }
#endif
