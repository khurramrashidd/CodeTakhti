/* Added before every program: system() is part of C but not of WebAssembly. */
#ifdef __cplusplus
extern "C"
#endif
int system(const char *);
