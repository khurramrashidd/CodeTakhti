/* Linked into every C program that runs in CodeTakhti. */
#include <stdio.h>
#include <stdlib.h>

#define CT(name) __attribute__((import_module("ct"), import_name(name)))
CT("clear") void __ct_clear(void);
CT("key") int __ct_key(int echo);

/* Text appears at once, also when it does not end with a new line. */
__attribute__((constructor)) static void __ct_start(void) { setvbuf(stdout, NULL, _IONBF, 0); }

/* Only the two commands that C books use are understood. */
int system(const char *command) {
    if (command == NULL) return 0;
    if (command[0] == 'c' && command[1] == 'l') { __ct_clear(); return 0; }
    if (command[0] == 'p' && command[1] == 'a') { printf("Press Enter to continue . . . "); __ct_key(0); printf("\n"); return 0; }
    return -1;
}

/* conio.h, for programs written for Turbo C. */
void clrscr(void) { __ct_clear(); }
int getch(void) { return __ct_key(0); }
int getche(void) { return __ct_key(1); }
