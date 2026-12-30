#ifndef CT_PWD_H
#define CT_PWD_H
#include <sys/types.h>
struct passwd { char *pw_name, *pw_passwd; uid_t pw_uid; gid_t pw_gid; char *pw_gecos, *pw_dir, *pw_shell; };
static struct passwd ct_user = { "student", "", 1000, 1000, "", "/project", "" };
static inline struct passwd *getpwuid(uid_t u) { return &ct_user; }
static inline struct passwd *getpwnam(const char *n) { return NULL; }
#endif
