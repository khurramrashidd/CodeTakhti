/* Names that PHP links to but that mean nothing without a network or a system log. */
#include <errno.h>
#include <stddef.h>
#include <string.h>
void openlog(const char *name, int option, int facility) {}
void closelog(void) {}
void syslog(int priority, const char *format, ...) {}
int gethostname(char *name, size_t length) { strncpy(name, "localhost", length); return 0; }
int gethostbyname_r(const char *a, void *b, char *c, size_t d, void **result, int *error) { *result = NULL; *error = 1; return -1; }
int getnameinfo(const void *a, unsigned b, char *c, unsigned d, char *e, unsigned f, int g) { return -4; }
