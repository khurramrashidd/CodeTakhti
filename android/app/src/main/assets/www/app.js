import{a as $s}from"./part-YFZALI5I.js";import{a as Pt,b as Sa,c as Jn,d as Ot}from"./part-L6NTTN2I.js";import"./part-GOT5JU2G.js";import{a as Ve,c as hn,d as ys,e as vs}from"./part-54DVIFDB.js";import{A as dt,B as Yn,C as Vt,D as Ss,E as As,d as bs,g as ne,h as ln,i as ze,j as ws,k as Tn,l as Re,m as we,n as ks,o as cn,p as xs,q as Bn,r as zn,t as Ts,u as ye,w as Jt,x as Hn,y as Un,z as Gn}from"./part-JJIEQP4Q.js";import{a as i,b as Yt,c as K}from"./part-5LXKWQFC.js";import{a as o,b as z,c as R,d as be,e as ss,f as xa,g as is,h as vn,i as he,j as mt,k as Dt,l as an,m as C,n as _n,o as sn,p as os}from"./part-SXMUGBZH.js";import{a as O,b as Ce,c as ht,d as hs,e as on,f as cs,g as We,h as Ut,i as nt,j as Gt,k as $t,l as ds,m as us,n as ke,o as rn,p as gt,q as ps,r as ms,s as fs,t as Rt,u as gs,w as ct}from"./part-6HOC2VDO.js";import{a as Be,b as rs,c as ls,e as F,f as Bt,g as rt,h as ft,i as kn,j as Dn,k as xn,l as Wt,m as zt,n as lt,o as Ht,p as Ta}from"./part-4YZKPBEI.js";import"./part-QD5EPKYP.js";import"./part-2S7SWONJ.js";import"./part-26NKXJDY.js";import"./part-IUN3QCTP.js";function Ps(n,e=4){let t=" ".repeat(e),a=[],s=[],r=!1,l=!1,c=0,h=!1,d=!1,u=0;for(let m of n.replace(/\r\n?/g,`
`).split(`
`)){let p=(m.match(/"""/g)||[]).length;if(l){a.push(m),p%2&&(l=!1);continue}p%2&&(l=!0);let b=m.trim();if(!b){++u<2&&a.length&&a.push("");continue}u=0;let v=r,f="",w="";for(let ae=0;ae<b.length;ae++){let Y=b[ae],ce=Y+(b[ae+1]||"");if(r){ce==="*/"&&(r=!1,ae++);continue}if(w){Y==="\\"?ae++:Y===w&&(w="",f+='"');continue}if(ce==="//")break;if(ce==="/*"){r=!0,ae++;continue}if(Y==='"'||Y==="'"){w=Y;continue}f+=Y}if(f=f.trim(),b[0]==="#"){a.push(b);continue}if(v){a.push(t.repeat(s.length?s[s.length-1].at+1:0)+(b[0]==="*"?" ":"   ")+b);continue}let U=(f.match(/^[}\])]+/)||[""])[0].length,G=s[s.length-1],J=/^(case\b.*|default\s*):/.test(f)||/^(case\b.*|default)\s*->/.test(f),re=/^(public|private|protected)\s*:/.test(f),V=G?G.at+1:0;if(re?V=G?G.at:0:U?V=(s[Math.max(0,s.length-U)]||{at:0}).at:(G&&G.t==="switch"&&!J&&V++,f[0]==="{"?V+=Math.max(0,c-1):V+=c+(h?1:0)),/^\.[A-Za-z_]/.test(f)&&(V+=2),a.push(t.repeat(V)+b),!f)continue;/\bswitch\s*\(/.test(f)&&(d=!0);let ie=c;for(let ae of f)ae==="{"?(s.push({t:d?"switch":ae,at:V}),d=!1):ae==="("||ae==="["?s.push({t:ae,at:V}):(ae==="}"||ae===")"||ae==="]")&&s.pop();if(s.some(ae=>ae.t==="("))continue;let Z=/^(\}\s*)?(else\s+)?(if|for|while)\s*\(.*\)$/.test(f)&&!/^\}\s*while/.test(f)||/^(\}\s*)?else$/.test(f)||f==="do";h=!Z&&/[=+*/%&|<>?]$/.test(f)&&!/(\+\+|--)$/.test(f),Z?c=f[0]==="}"?1:ie+1:(/[;}]$/.test(f)||/\{$/.test(f))&&(c=0)}for(;a.length&&!a[a.length-1];)a.pop();return a.map(m=>m.trimEnd()).join(`
`)+`
`}function Vn(n){let e=o("input",{class:"addr-in",type:"text",value:"/","aria-label":i("Address"),autocapitalize:"off",autocomplete:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"go"});return{el:o("form",{class:"address",onsubmit:a=>{a.preventDefault();let s=e.value.trim().replace(/^(https?:\/\/)?localhost(:\d+)?/i,"");e.blur(),n(s[0]==="/"?s:"/"+s)}},o("span",{class:"muted"},"localhost"),e,o("button",{class:"btn small",type:"submit"},i("Open"))),show(a){if(document.activeElement===e)return;let s=new URL(a),r=s.pathname+s.search;try{r=decodeURI(r)}catch{}e.value=r}}}function Es(n,e){let t="",a=0,s=l=>{t+=n.slice(a,l).replace(/[^\n]/g," "),a=l},r=l=>l<0?n.length:l;for(;a<n.length;){let l=n[a],c=n[a+1];if(l==="/"&&c==="/")s(r(n.indexOf(`
`,a)));else if(l==="/"&&c==="*"){let h=n.indexOf("*/",a+2);s(h<0?n.length:h+2)}else if(l==="`"||l==='"'||l==="'"){let h=a+1;if(l==="`")h=n.indexOf("`",h),h=h<0?n.length:h+1;else{for(;h<n.length&&n[h]!==l&&n[h]!==`
`;)h+=n[h]==="\\"?2:1;h=Math.min(n.length,n[h]===l?h+1:h)}e?s(h):(t+=n.slice(a,h),a=h)}else t+=l,a++}return t}var ro=n=>/\bListenAndServe(?:TLS)?\s*\(|\bhttp\.Serve\s*\(|\bnet\.Listen\s*\(\s*"tcp/.test(Es(n))&&/"net\/http"|"net"/.test(n);function Zn(n,e){let t=l=>/_test\.go$/.test(l),a=l=>l.slice(0,l.lastIndexOf("/")+1),s=l=>!t(l)&&/^\s*package\s+main\b/m.test(Es(n.get(l)||"")),r=l=>s(l)&&/^func\s+main\s*\(/m.test(n.get(l));if(!t(e)&&!s(e)){let l=[...n.keys()].filter(r).sort((c,h)=>(h==="main.go")-(c==="main.go")||c.split("/").length-h.split("/").length||c.localeCompare(h))[0];l&&(e=l)}return{file:e,server:!t(e)&&[...n].some(([l,c])=>!t(l)&&(r(l)?l===e||!r(e)&&a(l)===a(e):!0)&&ro(c))}}var lo=n=>n.replace(/<\?(?:php\b|=)[\s\S]*?(?:\?>|$)/gi," "),Is=n=>n.replace(/\/\*[\s\S]*?\*\/|(^|[^:'"\\])(?:\/\/|#(?!\[))[^\n]*/g,"$1"),ho=/\breadline\s*\(|\bSTDIN\b|php:\/\/stdin|\$argv\b/,co=/\$_(?:GET|POST|REQUEST|SESSION|COOKIE|FILES)\b|\$_SERVER\s*\[\s*['"](?:REQUEST_|QUERY_|HTTP_|PATH_INFO|PHP_SELF)|\b(?:session_start|setcookie|http_response_code|header)\s*\(/i,Cs=/<(?:!doctype|html|head|body|h[1-6]|p|br|hr|ul|ol|li|table|tr|td|th|div|span|form|input|button|a|b|i|strong|em|img|style|main|section|header|footer|nav|label|select)\b[^<>]*>/i;function Sn(n){if(Cs.test(lo(n)))return!0;let e=Is(n);return ho.test(e)?!1:co.test(e)||Cs.test(e)}function js(n){return[...Is(n).matchAll(/\b(?:require|include)(?:_once)?\b[^;]*?['"]([^'"]+\.php)['"]/gi)].map(e=>e[1].replace(/^\.?\//,""))}var Kn=n=>n==null?"null":typeof n=="string"?JSON.stringify(n).replace(/\$/g,"\\$"):typeof n!="object"?String(n):Array.isArray(n)?`[${n.map(Kn).join(", ")}]`:`[${Object.entries(n).map(([e,t])=>`${/^\d+$/.test(e)?e:JSON.stringify(e)} => ${Kn(t)}`).join(", ")}]`;var j=(n,e,t,a)=>({langs:"c",re:n,title:e,why:t,fix:a}),uo=(...n)=>({...j(...n),last:!0}),Ws=[j(/missing terminating '"'/i,"A quote is missing","Text must begin and end with a double quote on the same line.",'Add the closing `"` at the end of the text.'),j(/missing terminating '\\''/i,"A single quote is missing","A character is written between two single quotes, like `'A'`.","Add the closing quote. For more than one letter use double quotes."),j(/expected ';' in 'for'/i,"The for loop needs semicolons","The three parts of a `for` loop are separated by semicolons, not commas.","Write it like `for (i = 0; i < n; i++)`."),j(/expected ';' after top level/i,"This is not written as a function","The compiler expected `( )` after the name, or a `;` at the end.","A function needs brackets: `int main(void) {`."),j(/expected ';'/i,"A semicolon is missing","Every statement in C ends with `;`.","Add `;` at the end of this line."),j(/expected '\}'/i,"A block is not closed","The file ended before every `{` had its `}`.","Count the brackets, or tap Format code: the line where the steps look wrong is the place."),j(/expected '\)'|expected '\]'/i,"A bracket is not closed","A `(` or `[` was opened on this line and never closed.","Count the opening and closing brackets on this line."),j(/expected expression \(found else\)|'else' without/i,"This else has no if","`else` must come directly after the block of its `if`. A `;` after `if (...)`, or two statements without `{ }`, break them apart.","Remove a `;` after the `if` brackets and put the statements inside `{ }`."),j(/expected expression \(found =\)/i,"There is an extra = here","A `#define` has no `=`, and an `=` cannot stand where a value is needed.","Write `#define SIZE 10`, without `=` and without `;`."),j(/expected identifier or '\('/i,"Something stands outside a function","Statements must be inside a function. Often there is one `}` too many above this line, or a `;` after the function brackets.","Check the brackets above this line."),j(/expected expression/i,"A value is missing here","The compiler expected a value or a name, but found something else.","Look at this place for an extra or missing symbol."),j(/unexpected character/i,"A symbol that C does not know","Curly quotes and long dashes often come from copied text. C needs the plain ones.","Delete the quotes or dashes on this line and type them again."),j(/undeclared identifier 'bool'|undeclared identifier 'true'|undeclared identifier 'false'/i,"bool needs a header","In C, `bool`, `true` and `false` come from a header file.","Add `#include <stdbool.h>` at the top."),j(/undeclared identifier 'string'/i,"C has no string type","`string` belongs to C++. In C, text is an array of characters.","Write `char name[30];` and use the functions of `<string.h>`."),j(/undeclared identifier/i,"This name was not declared","Every variable needs a type before it is used. Capital and small letters count as different.","Declare it first, such as `int total = 0;`, and check the spelling."),j(/undeclared (library )?function '(printf|scanf|puts|gets|getchar|putchar|fopen|fprintf|fscanf|fgets|fclose)'.*type/i,"A header is missing","Input and output functions come from `stdio.h`.","Add `#include <stdio.h>` as the first line."),j(/undeclared (library )?function '(strlen|strcpy|strcmp|strcat|strrev|strstr|strchr|strtok|memset|memcpy)'/i,"A header is missing","Functions for strings come from `string.h`. `strrev` belongs to Turbo C only.","Add `#include <string.h>` at the top. Write your own loop instead of `strrev`."),j(/undeclared (library )?function '(sqrt|pow|sin|cos|tan|fabs|floor|ceil|log|exp|round)'/i,"A header is missing","Maths functions come from `math.h`.","Add `#include <math.h>` at the top."),j(/undeclared (library )?function '(malloc|calloc|realloc|free|exit|rand|srand|atoi|atof|qsort|abs)'/i,"A header is missing","This function comes from `stdlib.h`.","Add `#include <stdlib.h>` at the top."),j(/undeclared (library )?function '(isalpha|isdigit|isupper|islower|toupper|tolower|isspace|isalnum)'/i,"A header is missing","Functions for characters come from `ctype.h`.","Add `#include <ctype.h>` at the top."),j(/undeclared (library )?function '(clrscr|getch|getche)'/i,"A header is missing","This function comes from `conio.h`.","Add `#include <conio.h>` at the top."),j(/undeclared (library )?function 'gets'/i,"gets was removed from C","It cannot limit how much is typed, so it could overwrite other memory.","Use `fgets(name, sizeof name, stdin);` instead."),j(/undeclared (library )?function '(Sleep|delay|sleep|fork|gotoxy|textcolor|initgraph)'/i,"This function is not available here","It belongs to Windows, Linux or Turbo C, not to C itself. (`sleep` works after `#include <unistd.h>`.)","Remove it, or use a loop or plain text output instead."),j(/undeclared (library )?function/i,"This function is not known yet","The name is misspelled, its header is missing, or the function is written further down in the file.","Check the spelling. For your own function, put it above `main` or add its declaration there."),j(/'(iostream|bits\/stdc\+\+\.h|vector|string|algorithm)' file not found/i,"This is a C++ header","The program is written in C++, and this file is compiled as C.","In C use `#include <stdio.h>` with `printf` and `scanf`."),j(/'(windows\.h|bios\.h|pthread\.h)' file not found/i,"This header does not work here","It needs Windows, Turbo C or threads, which a phone program does not have.","Leave it out. `conio.h`, `graphics.h` and `dos.h` work."),j(/file not found/i,"This header file was not found","The name is misspelled, or your own `.h` file is not in this project.",'Check the spelling. Use `< >` for headers of C and `" "` for your own.'),j(/redefinition of 'main'/i,"There are two main functions","A program has exactly one `main`.","Remove one, or keep the other program in its own file."),j(/redefinition of|duplicate|written more than once/i,"The same name is used twice","A name can be declared once in a block, and a `case` value once in a `switch`.","Remove the second one. To change a value, write `a = 5;` without the type."),j(/too (few|many) arguments/i,"Wrong number of values in the call","The call must give exactly as many values as the function has parameters.","Compare the brackets of the call with the brackets of the function."),j(/'(break|continue)' statement not in/i,"This word is outside a loop","`break` works in loops and `switch`, and `continue` only in loops.","Check the `{ }`: the loop may have ended earlier than you think."),j(/array type .* is not assignable/i,"An array cannot be filled with =","After it is declared, text is copied into an array letter by letter.",'Use `strcpy(name, "Asha");` and `#include <string.h>`.'),j(/pointer to integer conversion.*'char' with/i,"One character needs single quotes","`\"a\"` is a string and `'a'` is one character.","Write `char c = 'a';`."),j(/pointer to integer conversion/i,"Text was given where a number is needed","Something in double quotes is text, or the variable is an array or an address.","Remove the quotes, or use `[ ]` to choose one element."),j(/integer to pointer conversion/i,"A pointer needs an address","A plain number was stored in a pointer.","Put `&` before the variable: `int *p = &a;`."),j(/indirection requires pointer|subscripted value is not/i,"This is not a pointer or an array","`*` before a name and `[ ]` after it work only with pointers and arrays.","Remove the `*` or `[ ]`, or check how the variable is declared."),j(/did you mean to use '->'/i,"Use an arrow with a pointer","The variable is a pointer to a structure.","Write `p->member` instead of `p.member`."),j(/did you mean to use '\.'/i,"Use a dot with a structure","The variable is the structure itself, not a pointer to it.","Write `s.member` instead of `s->member`."),j(/no member named/i,"The structure has no such member","The name after the dot or arrow is not in the `struct`.","Check the spelling, or add the member to the `struct`."),j(/const-qualified/i,"A const cannot change","`const` promises that the value stays the same.","Remove `const`, or use another variable."),j(/expression is not assignable/i,"The left side of = must be a variable","A value can only be stored in a variable.","Put the variable on the left. To compare, use `==`."),j(/invalid operands to binary/i,"These two values do not work together","`%` works only with whole numbers, and structures or arrays cannot be added.","Check the types. For decimals use `fmod(a, b)` from `<math.h>`."),j(/variable-sized object may not be initialized/i,"The size must be a fixed number","An array whose size is a variable cannot be filled with `{ }`.","Write a number, as in `int a[3] = {1, 2, 3};`, or use a loop."),j(/no main function/i,"There is no main function","Every C program starts at `main`, and this one has none. C treats `Main` as another name.","Add `int main(void) { ... return 0; }`."),j(/used but never written/i,"The function has no body","It was declared or called, but its code is not in any file of this project.","Write the function, and check that its name is spelled the same everywhere."),j(/Warning: format specifies type '[^']*\*' but the argument has type '(int|float|double|char|long)'/i,"An & is missing in scanf","`scanf` needs the address of the variable, so that it can store the value there.",'Write `&` before the name: `scanf("%d", &n);`. Only strings need no `&`.'),j(/Warning: format specifies type 'float \*' but the argument has type 'double \*'/i,"A double is read with %lf","`%f` in `scanf` fills only half of a `double`, so the value is wrong.",'Write `scanf("%lf", &d);`.'),j(/Warning: format specifies type 'char \*' but the argument has type 'char \(\*\)/i,"No & for strings","The name of an array already is an address.",'Write `scanf("%s", name);` without `&`.'),j(/Warning: format specifies/i,"The % sign does not match the value","Each type has its own: `%d` for int, `%f` for float and double, `%c` for char, `%s` for strings, `%lld` for long long.","Change the specifier, or cast the value, as in `(int) x`."),j(/Warning: (more '%' conversions|data argument not used)/i,"The number of values does not match","Every `%` in the text needs exactly one value after the comma.","Count the `%` signs and the values."),j(/Warning: using the result of an assignment as a condition/i,"= is used where == is needed","One `=` stores the value, so the condition does not compare anything.","Write `==` inside the brackets."),j(/Warning: variable '.*' is uninitialized|may be uninitialized/i,"This variable has no value yet","A new variable in C holds whatever was in memory before.","Give it a value when you declare it, such as `int sum = 0;`."),j(/Warning: (for|while|if|switch) (loop|statement)? ?has empty body/i,"A semicolon ends this too early","With `;` directly after the brackets, the loop or `if` controls nothing.","Remove the `;` after the closing bracket."),j(/Warning: void function/i,"A void function gives nothing back","The word `void` before the name says that there is no answer to return.","Write `return;`, or change `void` to the type of the answer, such as `int`."),j(/Warning: non-void function does not return a value/i,"A return is missing","The function promises to give back a value, but some way through it has no `return`.","Add `return` with the answer at the end of the function."),j(/Warning: comparison against a string literal|Warning: result of comparison against a string/i,"Strings cannot be compared with ==","`==` compares the addresses, not the letters.","Use `if (strcmp(a, b) == 0)` from `<string.h>`."),j(/Warning: (multi-character|character constant too long)/i,"Too many letters in single quotes","Single quotes hold exactly one character.",'Use double quotes and an array for a word: `char s[] = "ab";`.'),j(/BoundsError: the size/i,"The size of the array is not possible","An array needs at least one place.","Check the number before you make the array."),j(/BoundsError/i,"This place is outside the array","Counting starts at 0, so an array of 5 has the places 0 to 4.","Use `i < 5` in the loop, not `i <= 5`."),j(/NullPointer/i,"The pointer points to nothing","The program used `*p`, `p->` or `p[ ]` while `p` was `NULL`. Often a file did not open, or `malloc` was not checked.","Check with `if (p == NULL)` before you use it."),j(/DivisionByZero/i,"Division by zero","A whole number cannot be divided by 0, and `%` cannot use 0 either.","Check with `if (b != 0)` before dividing."),j(/StackOverflow/i,"The function never stops calling itself","Every call needs some memory, and it ran out.","Add a base case at the top, such as `if (n <= 1) return 1;`, and call with a smaller value."),j(/BadMemory/i,"The program touched memory it does not own",'A pointer has a wrong address: it was never set, it was freed, or an index is far too big. On a computer this is a "segmentation fault".',"Give every pointer a value before using it, and check `&` in `scanf`."),j(/BadCall/i,"A function was called in a wrong way","The call does not fit the function, for example because its declaration has other types.","Make the declaration and the function exactly the same."),j(/Abort/i,"A check in the program failed","`assert` found that its condition is not true, or the program called `abort`.","Print the values used in that line to see what is different."),j(/OutputLimit/i,"The program printed too much","It was stopped to keep your phone working. A loop that prints may never end.","Check that the loop changes its variable and that the condition becomes false."),uo(/CompileError/i,"The compiler could not read this line","The line breaks a rule of C. The real mistake is often at the end of the line above.","Check brackets, quotes and `;` on this line and the one above.")];var W=(n,e,t,a)=>({langs:"cpp",re:n,title:e,why:t,fix:a}),po=(...n)=>({...W(...n),last:!0}),Rs=[W(/needs #include/i,"A header is missing","This part of the C++ library is not loaded in this file. Another compiler may let it pass, but it is not safe to rely on that.","Add the `#include` line shown in the message at the top."),W(/did you mean 'std::|no template named '(vector|map|set|string|stack|queue|pair)'|undeclared identifier '(cout|cin|endl|string|vector|map|getline|sort)'/i,"The name belongs to std","`cout`, `cin`, `string`, `vector` and the rest of the library live in the namespace `std`.","Write `using namespace std;` after the `#include` lines, or put `std::` before the name."),W(/undeclared identifier '.*'; did you mean/i,"The name is misspelled","The compiler does not know this name, but it knows a very similar one.","Use the spelling suggested in the message. Capital and small letters count as different."),W(/undeclared identifier/i,"This name was not declared","A variable needs a type before it is used, and a function must stand above the place where it is called. A variable made in a loop or block ends with it.","Declare it first, such as `int total = 0;`, and check the spelling. For a function, move it above `main` or add its declaration there."),W(/unknown type name/i,"This type is not known","The class or type is misspelled, its `#include` is missing, or it is written further down.","Check the spelling, and put the class above the place where it is used."),W(/'(windows\.h|bios\.h|pthread\.h)' file not found/i,"This header does not work here","It needs Windows, Turbo C or threads, which a phone program does not have.","Leave it out. `conio.h` works for `clrscr()` and `getch()`."),W(/file not found/i,"This header file was not found","The name is misspelled, or your own `.h` file is not in this project.",'Check the spelling. Use `< >` for headers of C++ and `" "` for your own.'),W(/binary expression \('istream'/i,"cin needs >>","`cin` sends what is typed into a variable, so the arrows point to the variable.","Write `cin >> x;`. Only variables can stand after the arrows, not text or `endl`."),W(/binary expression \('ostream'.*and '(int|double|float|char|long|bool|const char)/i,"cout needs <<","`cout` receives the values, so the arrows point to `cout`.","Write `cout << x;`."),W(/binary expression \('ostream'/i,"cout cannot print this","`cout` knows numbers and text, but not your own class, a whole `vector` or a `map`.","Print the parts one by one, or write `ostream &operator<<(ostream &out, const Name &x)` for your class."),W(/binary expression \('const char\[\d+\]' and 'const char/i,"Two texts in quotes cannot be added","Text in quotes is a plain array of characters. `+` needs at least one real `string`.",'Write `string("a") + "b"`, or put the two texts next to each other without `+`.'),W(/binary expression \('string'.*'(int|double|float|long|size_t)/i,"A number cannot be added to a string","`+` joins a `string` only with other text.","Turn the number into text first: `s + to_string(5)`."),W(/no viable conversion from 'string'.* to '(int|double|float|long|char)'/i,"Text was given where a number is needed","A `string` does not turn into a number by itself.","Use `stoi(s)` for whole numbers or `stod(s)` for decimals. For one letter, use `s[0]`."),W(/cannot initialize a (variable|parameter).*'(int|double|float|long|char|bool)' with an lvalue of type 'const char/i,"Text was given where a number is needed",'Everything in double quotes is text, even `"5"`.',"Remove the quotes for a number. For one letter use single quotes: `char c = 'a';`."),W(/cannot initialize a (variable|parameter).*\*' with an? [lr]value of type '(int|double|float|char|long)'/i,"A pointer needs an address","A plain value was given to a pointer.","Put `&` before the variable: `int *p = &a;`."),W(/cannot initialize return object/i,"The function returns the wrong type","The value after `return` does not fit the type before the name of the function.","Change the type of the function, or return a value of that type."),W(/cannot initialize|no viable conversion|incompatible type|assigning to/i,"The types do not fit","The value on the right cannot become the type on the left.","Compare both types in the message, and convert the value or change the type."),W(/requires expression of integer type/i,"switch works only with whole numbers","A `string` or a decimal number cannot stand in the brackets of `switch`.","Use `if` and `else if` with `==`. A single `char` does work in `switch`."),W(/expected ';' after (class|struct|union|enum)/i,"A semicolon is missing after the class","In C++ a class ends with `};`, not only with `}`.","Add `;` after the last bracket of the class."),W(/inherited|inheritance/i,"The inheritance is private","`class B : A` hides everything that comes from A.","Write `class B : public A`."),W(/calling a (private|protected) (constructor|destructor)/i,"The constructor is private","Everything in a class is private until `public:` is written.","Put `public:` above the constructor."),W(/is a private member/i,"This member is private","Only functions of the class itself can use it. Everything in a class is private until `public:` is written. With `class B : A`, without `public`, the members that come from A are private too.","Use a public function of the class, or move the member below `public:`. For a derived class write `class B : public A`."),W(/is a protected member/i,"This member is protected","Only the class and the classes derived from it can use it.","Use a public function of the class to read or change it."),W(/no member named/i,"The class has no such member","The name after the dot, arrow or `::` is not part of this class.","Check the spelling, or add the member to the class. `vector` uses `push_back` and `size()`."),W(/must explicitly initialize the base class/i,"The base class needs its values","The constructor of the base class has parameters, so the derived class must pass them on.","Call it after a colon: `B(int x) : A(x) { }`."),W(/must explicitly initialize the (member|reference)/i,"A member needs its value at once","This member has no constructor without values, or it is a reference.","Give it a value after a colon: `Name(int x) : member(x) { }`."),W(/no matching constructor|no default constructor|deleted (default )?constructor|implicitly-deleted default/i,"No constructor fits these values","Once a class has a constructor with parameters, an object cannot be made without them.",'Give the values, as in `Student s("Asha", 19);`, or add a constructor without parameters.'),W(/is an abstract class|abstract class type|of abstract/i,"An abstract class makes no objects","The class has a function that ends with `= 0`, and nobody has written it yet.","Make an object of a derived class, and write every `= 0` function there with exactly the same name, parameters and `const`."),W(/only virtual member functions can be marked|marked 'override' but does not override/i,"This does not override anything","The base class has no virtual function with the same name, parameters and `const`.","Compare both lines letter by letter, and write `virtual` in the base class."),W(/within const member function/i,"A const function cannot change the object","`const` after the brackets promises that the function only reads.","Remove that `const`, or do the change in another function."),W(/function is not marked const/i,"The function must be const","The object is `const`, so only functions that promise not to change it may be called.","Add `const` after the brackets: `int area() const { ... }`."),W(/out-of-line definition/i,"The function is not in the class","A function written as `Name::function` must also be declared inside the class, with the same parameters.","Compare the line in the class with this one, including `const`."),W(/non-static (data member|member function)/i,"An object is needed first","This member belongs to an object, not to the class name.","Make an object and use the dot: `a.show();`."),W(/reference to non-static member function must be called/i,"The brackets are missing","A function is called with `( )`, even when it takes no values.","Write `v.size()` instead of `v.size`."),W(/did you mean to use '->'/i,"Use an arrow with a pointer","The variable is a pointer to an object.","Write `p->member` instead of `p.member`."),W(/did you mean to use '\.'/i,"Use a dot with an object","The variable is the object itself, not a pointer to it.","Write `a.member` instead of `a->member`."),W(/cannot delete expression/i,"delete needs a pointer","Only what was made with `new` is deleted, through its pointer.","Remove this `delete`. Normal variables end by themselves."),W(/no matching member function/i,"The values do not fit this function","The function of the library or class exists, but not for these types. A `vector<int>` takes only numbers, for example.","Compare the type in `< >` with the value you give."),W(/no matching function/i,"No function fits this call","The number or the types of the values are different from the parameters. A parameter with `&` needs a variable, not a plain number. For a template, both values must have the same type.","Compare the call with the line of the function. For a template you can write the type: `big<double>(1, 2.5)`."),W(/ambiguous/i,"The name could mean two things","Two functions or names fit equally well. With `using namespace std;` your own name can clash with one from the library, such as `count`, `max` or `data`.","Choose another name, or convert the values so that only one function fits."),W(/deduction of template arguments|too few template arguments|requires template arguments/i,"The type in < > is missing","A container must know what it stores.","Write the type, as in `vector<int> v;` or `map<string, int> m;`."),W(/expected unqualified-id/i,"Something stands in the wrong place","Statements must be inside a function. Often there is one `}` too many above this line, or a `;` after the function brackets.","Check the brackets above this line."),W(/(must have|requires) a type specifier|a type specifier is required/i,"The type is missing","Every variable and function in C++ begins with a type.","Write the type first, such as `int` or `void`. A constructor must have exactly the name of its class."),W(/binding reference|cannot bind|non-const lvalue reference/i,"A reference needs a variable","`int &x` is another name for a variable, so it cannot stand for a plain value like 5.","Give a variable, or change the parameter to `const int &x` or `int x`."),W(/no viable overloaded '='/i,"This value cannot be stored here","The class on the left has no `=` for the type on the right.","Compare both types in the message."),W(/no viable overloaded|no viable/i,"This operator does not exist here","The class does not say what this sign means for these types.","Write the operator in the class, for example `Point operator+(const Point &o) const`."),W(/invalid operands to binary/i,"These two values do not work together","The sign is not defined for these types. `%` works only with whole numbers, and your own class needs its own operators.","Check the types, or write the operator in the class, such as `bool operator==(const Point &o) const`."),W(/no main function/i,"There is no main function","Every C++ program starts at `main`, and this one has none. C++ treats `Main` as another name.","Add `int main() { ... return 0; }`."),W(/LinkError: .*::.* never written/i,"Part of the class has no code","The class names this member, but its code is not in any file. A function outside the class needs the class name in front. A `static` variable needs its own line outside the class.","Write `void Name::function() { ... }`, or `int Name::count = 0;` for a static variable."),W(/Warning: 'delete' applied to a pointer that was allocated with 'new\[\]'/i,"An array needs delete[ ]","What was made with `new int[n]` is removed with square brackets.","Write `delete[] p;`."),W(/Warning: 'delete\[\]' applied/i,"delete[ ] is only for arrays","What was made with a plain `new` is removed with a plain `delete`.","Write `delete p;`."),W(/Warning: .*non-virtual destructor|Warning: .*virtual functions but non-virtual/i,"The destructor should be virtual","If an object is deleted through a pointer to its base class, only the base part is cleaned up.","Add `virtual ~Name() {}` to the base class."),W(/Warning: field '.*' will be initialized after/i,"The members start in another order","Members get their values in the order they are written in the class, not in the order after the colon.","Write both in the same order."),W(/UncaughtException: std::out_of_range/i,"This position does not exist","`at()`, `substr()` and `stoi()` check their values and throw `out_of_range` when these are too large. Nobody caught the exception.","Compare with `size()` first. The last position is `size() - 1`."),W(/UncaughtException: std::invalid_argument: sto/i,"This text is not a number","`stoi` and `stod` need text that begins with a number.","Check the input, or put the call in `try { } catch (const invalid_argument &e) { }`."),W(/UncaughtException: std::(length_error|bad_alloc|bad_array_new_length)/i,"Too much memory was asked for","The size is larger than the program can get, or it became negative.","Print the size before you use it, and check how it is calculated."),W(/UncaughtException: std::system_error: thread/i,"Threads do not run here","Every program in CodeTakhti runs on one thread.","Call the function directly instead of giving it to `thread`."),W(/UncaughtException/i,"Nobody caught this exception","The program used `throw`, or the library did, and no `catch` was waiting for that type.","Put the call in `try { ... } catch (const exception &e) { cout << e.what(); }`."),W(/LibraryCheck: .*(empty|top|front|back|pop)/i,"The container is empty","There is no first or last item to look at or remove.","Check with `if (!v.empty())` first."),W(/LibraryCheck: .*(index|bounds|range|subscript)/i,"This position does not exist","Counting starts at 0, so 5 items have the positions 0 to 4. A new `vector` is empty: `v[0] = 5;` does not add an item.","Use `i < v.size()` in the loop, and `push_back` to add items."),W(/LibraryCheck: .*(null|dereferenc|optional|shared_ptr|unique_ptr)/i,"There is nothing to use here","The pointer or `optional` is empty.","Check it with `if (p)` before you use it."),W(/LibraryCheck/i,"The library was used in a wrong way","A container got a position or an iterator that does not belong to it.","Look at the message, and check the values used in this line."),W(/MissingReturn/i,"A return is missing","The function promises to give back a value, but this time it reached its end without `return`.","Add a `return` at the end, for the case that none of the conditions is true."),W(/BoundsError: the size/i,"The size of the array is not possible","An array needs at least one place.","Check the number before you make the array, or use a `vector`."),W(/NullPointer/i,"The pointer points to nothing","The program used `*p` or `p->` while `p` was `nullptr`. In a linked list this often happens at the end.","Check with `if (p != nullptr)` before you use it."),po(/CompileError/i,"The compiler could not read this line","The line breaks a rule of C++. The real mistake is often at the end of the line above.","Check brackets, quotes and `;` on this line and the one above.")];var x=(n,e,t,a)=>({langs:"java",re:n,title:e,why:t,fix:a}),mo=(...n)=>({...x(...n),last:!0}),Os=[x(/OldVersion/,"Too new for the chosen version","This project is set to an older version of Java, and that version does not know this yet.","Write it the older way, or choose a newer version with Tools, Choose the version."),x(/';' expected/i,"A semicolon is missing","Every statement in Java ends with `;`. The compiler notices it at the place where the statement should have ended.","Add `;` at the end of this line."),x(/unclosed string literal/i,"A quote is missing","Text must begin and end with a double quote on the same line.",'Add the closing `"` at the end of the text.'),x(/unclosed character literal/i,"Too many letters in single quotes","Single quotes hold exactly one character, like `'A'`.","Use double quotes and `String` for a word."),x(/empty character literal/i,"There is no character here","A `char` always holds exactly one character.","Write a space `' '`, or use an empty `String`: `\"\"`."),x(/illegal character: '#'/i,"This looks like C","Java has no `#include`. Its classes are brought in with `import`.","Remove the line. For input write `import java.util.Scanner;`."),x(/illegal character/i,"A sign that Java does not know","Curly quotes and long dashes often come from copied text. Java needs the plain ones.","Delete the quotes or dashes on this line and type them again."),x(/reached end of file while parsing/i,"A block is not closed","The file ended before every `{` had its `}`.","Count the brackets, or tap Format code: the line where the steps look wrong is the place."),x(/class, interface, .*expected|class, interface, enum, or record expected/i,"Something stands outside the class","Every method and statement must be inside a class. Often there is one `}` too many above this line.","Check the brackets above this line. A program begins with `public class Main {`."),x(/<identifier> expected/i,"Something stands in the wrong place","Statements such as `System.out.println` must be inside a method, and every parameter needs a type and a name.","Move the line into `main` or another method, or add the missing type or name."),x(/invalid method declaration/i,"The method has no return type","Before the name stands what the method gives back. Only a constructor has none, and it must have exactly the name of its class.","Write `void`, `int` or another type before the name."),x(/'else' without 'if'/i,"This else has no if","`else` must come directly after the block of its `if`. A `;` after `if (...)`, or two statements without `{ }`, break them apart.","Remove a `;` after the `if` brackets and put both parts in `{ }`."),x(/'(catch|finally)' without 'try'|'try' without/i,"try and catch belong together","A `try` block needs a `catch` or `finally` directly after its `}`.","Check the brackets of the `try` block."),x(/'\)'.* expected|'\]' expected|'\(' expected/i,"A bracket is missing","A `(` or `[` on this line has no partner, or something stands between them that does not belong there.","Count the opening and closing brackets on this line."),x(/illegal start of (expression|type)/i,"Java did not expect this here","Something before this place is not finished, or a method was started inside another method. `{1, 2}` is allowed only when an array is declared.","Check the brackets above. For an array that already exists, write `a = new int[]{1, 2};`."),x(/not a statement/i,"This does nothing","A line must do something: store a value, call a method, or begin with a word such as `if`.","Did you mean `x = 5;` or `x++;`?"),x(/package system does not exist/i,"System has a capital S","Capital and small letters count as different in Java.","Write `System.out.println(...)`."),x(/package (javax\.swing|java\.awt)\S* does not exist|cannot find symbol.*class (J[A-Z]\w+|\w*Layout|\w*Border)\b/i,"This window class is not in the app","The usual Swing and AWT classes work here, but not all of them.","Look at Tools, Swing windows for the list. On a computer the program works."),x(/package java\.applet\S* does not exist/i,"Applets are gone","Browsers do not run applets any more, and new versions of Java leave them out.","Use a `JFrame` with a `JPanel` instead."),x(/package (java\.net|java\.rmi|javax)\S* does not exist/i,"This part of Java is not in the app","Networks and servers cannot be used by Java programs on the phone.","Try the rest of the program without it."),x(/package \S+ does not exist/i,"This package was not found","The name in `import` is misspelled, or the file is not in the folder with that name.","Check the spelling. `package shop.model;` belongs in the folder `shop/model`."),x(/cannot find symbol.*class (Scanner|List|ArrayList|LinkedList|Map|HashMap|TreeMap|LinkedHashMap|Set|HashSet|TreeSet|Arrays|Collections|Random|Stack|Queue|Deque|ArrayDeque|PriorityQueue|Iterator|Optional|Comparator|Date|StringTokenizer)\b|cannot find symbol.*variable (Arrays|Collections|Objects|Map|List|Set)\b/i,"An import is missing","This class is in the package `java.util`, and the file does not import it.","Add `import java.util.*;` at the top of the file."),x(/cannot find symbol.*class (File|FileReader|FileWriter|BufferedReader|BufferedWriter|PrintWriter|InputStreamReader|IOException|FileNotFoundException|InputStream|OutputStream|FileInputStream|FileOutputStream|Serializable)\b/i,"An import is missing","Classes for files and streams are in the package `java.io`.","Add `import java.io.*;` at the top of the file."),x(/cannot find symbol.*class string\b/i,"String has a capital S","`String` is a class, and class names begin with a capital letter.","Write `String`."),x(/cannot find symbol.*class (bool|Bool|Int|Char|Main\w+)\b/i,"This type does not exist","The simple types are written `boolean`, `int`, `char` and `double`, all in small letters.","Correct the spelling of the type."),x(/cannot find symbol.*method \w+\(.*\).*type java\.io\.PrintStream|cannot find symbol.*method \w+\(.*\).*type PrintStream/i,"The name of the print method is wrong","Java knows `println`, `print` and `printf`. Capital letters count.","Write `System.out.println(...)`."),x(/cannot find symbol.*method length\(\).*type \w+\[/i,"Arrays have length without brackets","`length` of an array is a value, not a method. Texts have `length()`, and lists have `size()`.","Write `a.length`."),x(/cannot find symbol.*variable length.*type (java\.lang\.)?String/i,"length needs brackets for texts","`length()` of a `String` is a method. Only arrays have `length` without brackets.","Write `s.length()`."),x(/cannot find symbol.*variable \w+\s+location: variable/i,"The class has no such field","The name after the point is not part of this class.","Check the spelling, or add the field to the class."),x(/cannot find symbol.*method/i,"This method does not exist","The class has no method with this name for these values. The message shows what was looked for and where.","Check the spelling, capital letters and the values in the brackets."),x(/cannot find symbol.*variable/i,"This name was not declared","A variable needs a type before it is used. One that was made inside `{ }` or a loop ends there.","Declare it first, such as `int total = 0;`, and check the spelling."),x(/cannot find symbol/i,"Java does not know this name","The name is misspelled, an `import` is missing, or the class is not in this project.","Compare it letter by letter with the place where it is made."),x(/is already defined/i,"The same name is used twice","A name can be declared only once in a block, and a method only once with the same parameters.","To change a value, write `a = 5;` without the type. Otherwise choose another name."),x(/duplicate class/i,"There are two classes with this name","Every class name can be used once in a package.","Rename or remove one of them."),x(/duplicate case label/i,"This case exists already","Every value can stand in a `switch` only once.","Remove one of the two, or join them."),x(/is ambiguous/i,"Java cannot decide which method you mean","Two methods fit equally well.","Make the value clearer with a cast, such as `(String) null`."),x(/possible lossy conversion from double to int/i,"A decimal does not fit into an int","The part after the point would be lost, so Java wants you to say it.","Write `int x = (int) 2.5;`, or make the variable a `double`."),x(/possible lossy conversion from double to float/i,"A float needs an f","Decimal numbers are `double` in Java.","Write `2.5f`, or use `double`."),x(/possible lossy conversion/i,"The value may not fit","You store a large type in a smaller one, and part of it could be lost. A sum of `byte` or `char` values is an `int`.","Use a larger type, or write a cast such as `(int) value`."),x(/integer number too large/i,"The number is too large for int","An `int` ends at 2147483647.","Use `long` and put `L` after the number: `long x = 3000000000L;`."),x(/int cannot be converted to boolean/i,"The condition must be true or false","A single `=` stores a value, and a number is not a condition in Java.","Compare with `==`, as in `if (a == 2)`."),x(/(java\.lang\.)?String cannot be converted to (int|double|long|float|java\.lang\.Integer|Integer)/i,"Text was given where a number is needed","A `String` does not turn into a number by itself.","Use `Integer.parseInt(s)` or `Double.parseDouble(s)`, or remove the quotes."),x(/(int|double|long|char|boolean) cannot be converted to (java\.lang\.)?String/i,"A number was given where text is needed","A number does not turn into a `String` by itself.",'Use `String.valueOf(x)`, or join it with text: `"" + x`.'),x(/(java\.lang\.)?String cannot be converted to char/i,"One character needs single quotes","`\"a\"` is a text and `'a'` is one character.","Write `char c = 'a';`."),x(/unexpected return value/i,"A void method gives nothing back","The word `void` before the name says that there is no answer to return.","Write `return;`, or change `void` to the type of the answer."),x(/incompatible types: missing return value/i,"The return has no value","The method promises to give back a value.","Write the answer after `return`."),x(/incompatible types/i,"The types do not fit","The value cannot be stored in this type. The message names both.","Change the type of the variable, or convert the value."),x(/bad operand types for binary operator|incomparable types/i,"These two values do not work together","`-`, `*` and `/` need numbers, `&&` needs conditions, and text can only be joined with `+`. `==` cannot compare a text with a number.","Look at both types in the message and convert one of them."),x(/bad operand type|cannot be dereferenced/i,"This value has no methods","`int`, `double`, `char` and `boolean` are not objects, so a point after them does not work.","Use the class: `Integer.toString(a)` or `String.valueOf(a)`."),x(/unexpected type.*required: reference|required: reference/i,"A class is needed in < >","A list or map cannot hold `int` or `double` directly.","Write `Integer`, `Double`, `Character` or `Boolean` in the angle brackets."),x(/array required, but/i,"This is not an array","Square brackets work only with arrays.","For a list write `list.get(i)`, for a text `s.charAt(i)`."),x(/non-static variable this/i,"There is no object here","`main` is `static`, so there is no `this`. An inner class without `static` also needs an object of the outer class.","Make an object first, or add `static` to the inner class."),x(/non-static (method|variable) .* static context/i,"An object is needed first","`main` is `static` and runs before any object exists. This member belongs to an object.","Make an object, as in `new Main().hi();`, or put `static` before the member."),x(/constructor .* cannot be applied/i,"No constructor fits these values","Once a class has a constructor with parameters, an object cannot be made without them. A child class must pass them on to its parent.","Give the values in the right order. In a child class, begin the constructor with `super(...)`."),x(/cannot be applied to given types|no suitable (method|constructor)/i,"The values do not fit this method","The number or the types of the values are different from the parameters. The message shows `required` and `found`.","Compare the call with the first line of the method."),x(/missing return statement/i,"A return is missing","The method promises to give back a value, but one way through it ends without `return`.","Add a `return` at the end, for the case that none of the conditions is true."),x(/has private access/i,"This member is private","Only the class itself can use it.","Use a public method such as `getName()`, or add one to the class."),x(/has protected access|is not public in/i,"This member cannot be used here","It is visible only in its own package or in child classes.","Put `public` before the class, the constructor or the method."),x(/is abstract; cannot be instantiated/i,"An abstract class makes no objects","Abstract classes and interfaces are only plans. Some of their methods have no body.","Make an object of a class that extends or implements it."),x(/is not abstract and does not override abstract method/i,"A method is still missing","The class promised to write every method of the interface or abstract class. The message names the missing one.","Write the method with exactly the same name and parameters, and make it `public`."),x(/weaker access privileges/i,"The method must be public","Methods of an interface are public, and a child class cannot hide them.","Put `public` before the method."),x(/does not override or implement/i,"This does not override anything","The parent has no method with the same name and parameters.","Compare both lines letter by letter, or remove `@Override`."),x(/cannot inherit from final/i,"This class cannot be extended","`final` before a class forbids child classes. `String` is one of them.","Remove `final`, or keep an object of the class as a field instead."),x(/cannot assign a value to final/i,"A final value cannot change","`final` promises that the value stays the same.","Remove `final`, or use another variable."),x(/effectively final/i,"A lambda needs values that do not change","A lambda or inner class can only use local variables that get their value once.","Copy the value into a new variable before the lambda, or use a field or an array with one item."),x(/might not have been initialized/i,"This variable has no value yet","A local variable must get a value before it is read.","Give it one when you declare it, such as `int sum = 0;`."),x(/unreachable statement/i,"This line can never run","It stands after `return`, `break`, `throw` or an endless loop.","Move the line up, or check the condition of the loop."),x(/(break|continue) outside/i,"This word is outside a loop","`break` works in loops and `switch`, and `continue` only in loops.","Check the `{ }`: the loop may have ended earlier than you think."),x(/unreported exception/i,"This exception must be handled","Java wants to know what happens if this goes wrong.","Put the call in `try { } catch (Exception e) { }`, or add `throws Exception` to the first line of the method."),x(/is never thrown in body/i,"This exception cannot happen here","Nothing in the `try` block can throw it.","Remove this `catch`, or catch the right kind."),x(/has already been caught/i,"This catch is never reached","An earlier `catch` already takes this kind of exception.","Put the special kinds first and `Exception` last."),x(/should be declared in a file named/i,"The file has another name than the class","A public class must be in a file with exactly the same name.","Rename the file or the class."),x(/division by zero in a constant/i,"Division by zero","A value in this program is divided by a constant that is 0.","Look for `/` and `%` and check what stands after them."),x(/NoMain/,"There is no main method","A program starts at exactly `public static void main(String[] args)`. `Main` with a capital letter is another name.","Add this method to the class, or start the file that has it."),x(/Warning: texts are compared with ==/i,"Texts are compared with equals","`==` asks whether both are the same object. It can be true here and false for the same text that was typed in.",'Write `a.equals("text")`.'),x(/Warning: the ; after/i,"A semicolon ends this too early","With `;` directly after the brackets, the loop or `if` controls nothing.","Remove the `;` after the closing bracket."),x(/Warning: the public class/i,"The file has another name than the class","CodeTakhti runs it anyway, but on a computer `javac` asks for the same name.","Rename the file or the class."),x(/ArrayIndexOutOfBounds/i,"This place is outside the array","Counting starts at 0, so an array of 5 has the places 0 to 4.","Use `i < a.length` in the loop, not `i <= a.length`."),x(/StringIndexOutOfBounds/i,"This place is outside the text","The first character is at 0 and the last at `length() - 1`. In `substring(a, b)` neither can be larger than the length.","Check `s.length()` first."),x(/IndexOutOfBounds/i,"This place is outside the list","Counting starts at 0, and a new list is empty.","Use `i < list.size()`, and `add` to put items into the list."),x(/NullPointerException/i,"There is no object here","The variable is `null`, so it refers to nothing. The message says which one. Often an object was never made with `new`, or an array of objects is still empty.","Give it a value first, or check with `if (x != null)`."),x(/ArithmeticException.*zero/i,"Division by zero","A whole number cannot be divided by 0, and `%` cannot use 0 either.","Check with `if (b != 0)` before dividing."),x(/ArithmeticException/i,"This calculation is not possible","The result does not fit, or a `BigDecimal` division never ends.","Use a larger type, or tell `divide` how many digits you want."),x(/NumberFormatException/i,"This text is not a number","`parseInt` accepts only digits, with an optional sign in front. Spaces, letters and a decimal point are not allowed.","Use `trim()`, or catch `NumberFormatException`."),x(/InputMismatchException/i,"The input was not a number","`nextInt` found something else, such as a letter or a decimal point.","Type a whole number, or ask first with `if (in.hasNextInt())`."),x(/NoSuchElementException/i,"There is nothing more to read or take","The input is finished, or a collection is empty.","Ask first with `hasNext()`, `hasNextLine()` or `isEmpty()`."),x(/EmptyStackException/i,"The stack is empty","`pop` and `peek` need at least one item.","Check with `if (!stack.isEmpty())` first."),x(/ClassCastException/i,"The object is of another class","A cast does not change an object. It only works if the object really is of that class.","Check with `if (o instanceof Integer i)` first."),x(/ConcurrentModificationException/i,"The list changed during the loop","A `for (x : list)` loop does not allow adding or removing in the same list.","Use `list.removeIf(x -> ...)`, or loop over a copy: `new ArrayList<>(list)`."),x(/UnsupportedOperationException/i,"This collection cannot change","`List.of(...)`, `Arrays.asList(...)` and `toList()` give lists of a fixed kind.","Make a normal list: `new ArrayList<>(List.of(1, 2))`."),x(/NegativeArraySize/i,"The size cannot be negative","An array needs a size of 0 or more.","Check the number before you make the array."),x(/ArrayStoreException/i,"The array holds another type","An array remembers the type it was made with.","Make an array of the common type, such as `new Object[5]`."),x(/StackOverflowError/i,"The method never stops calling itself","Every call needs some memory, and it ran out. On the phone about 4,000 calls fit inside each other.","Check the case where the method returns without calling itself. For very long chains use a loop."),x(/OutOfMemoryError/i,"The memory is full","An array is too large, or a loop keeps adding to a list.","Print the size before you use it, and check the condition of the loop."),x(/FileNotFoundException|NoSuchFileException/i,"The file was not found","It is not in this project, or its name is spelled differently.","Compare the name with the file list. Capital letters matter."),x(/IllegalArgumentException: No enum constant/i,"The enum has no such value","`valueOf` needs exactly the name written in the enum.","Check the spelling and capital letters."),x(/IllegalMonitorState/i,"wait and notify need synchronized","A thread must own the object before it calls them.","Put the call in `synchronized (object) { ... }`."),x(/ExceptionInInitializerError/i,"A static value could not be made","Something went wrong while the class was loaded, before `main` could use it. The cause stands in the last lines of the message.","Look at the `static` fields and `static { }` blocks of that class."),x(/Deadlock/,"The threads wait for each other","Each one holds a lock that another needs, or waits for a `notify` that never comes.","Let all threads take the locks in the same order, and check every `wait` and `join`."),x(/OutputLimit/,"The program printed too much","It was stopped to keep your phone working. A loop that prints may never end.","Check that the loop changes its variable and that the condition becomes false."),x(/AssertionError/i,"A check in the program failed","An `assert`, or a line that throws `AssertionError`, found that something is not true.","Print the values used in that line to see what is different."),x(/^(?!CompileError|Warning|FATAL)[\w.$]+:/,"Nobody caught this exception","The program used `throw`, or the library did, and no `catch` was waiting for this kind.","Read the message after the name. You can handle it with `try { ... } catch (Exception e) { ... }`."),mo(/CompileError/i,"The compiler could not read this line","The line breaks a rule of Java. The real mistake is often at the end of the line above.","Check brackets, quotes and `;` on this line and the one above.")];var E=(n,e,t,a)=>({langs:"ts",re:n,title:e,why:t,fix:a}),N=(...n)=>new RegExp(`^TS(${n.join("|")}):`),Ze=(n,e)=>new RegExp(`^TS(${n}): ${e}`,"s"),Ns=[E(Ze("1005","'[)\\]}]' expected"),"A bracket is not closed","TypeScript expected a closing bracket here. Every `(`, `[` and `{` needs its partner.","Count the brackets on this line and in the lines above, and add the missing one."),E(Ze("1005","',' expected"),"A comma is missing, or a word is in the wrong place","TypeScript was reading a list, for example parameters or the parts of an object, and found something else.","Put a comma between the values. In an object write `name: value`, not `name = value`."),E(N(1435),"A word is misspelled","TypeScript does not know this word at the start of the line. The message shows what it may have been.","Write the word from the message, for example `const`."),E(N(1312),"An object needs a colon","In an object a name and its value are joined by `:`.",'Write `{ name: "Asha" }`, not `{ name = "Asha" }`.'),E(N(1161),"TypeScript cannot read this line","A `/` begins a search pattern that never ends. This also happens with HTML tags in the code.","Close the pattern with `/`. Tags like `<b>` belong in an HTML file."),E(Ze("1005|1434|1435","(';' expected|Unexpected keyword|Unknown keyword)"),"TypeScript cannot read this line","Two things stand next to each other that do not belong together. Often a word is misspelled or a sign is missing.","Look closely at the marked place. Is it `const`, `let`, `function`? Is an operator or a quote missing?"),E(Ze("1005","('=' expected|':' expected|'=>' expected|'\\(' expected|'\\{' expected)"),"A sign is missing here","TypeScript knows which sign must come at this place, and the message names it.","Add the sign from the message."),E(N(1002,1126),"A quote is missing","A text begins here and does not end on the same line.","Close it with the same quote. For a text with several lines use backticks."),E(N(1160),"A backtick is missing","A text that begins with a backtick was never closed.","Add the closing backtick at the end of the text."),E(N(1010),"A comment is not closed","A comment that begins with `/*` ends with `*/`.","Add `*/` where the comment should end."),E(N(1128),"There is something too much here","TypeScript expected a new statement. Usually there is one closing bracket too many.","Compare the `{` and `}` above this line and remove the extra one."),E(N(1109,1003,1110,1138,1145),"Something is missing here","After a sign such as `=`, `+`, `(` or `.` there must be a value or a name.","Complete the line, or remove the sign."),E(N(1155),"A const needs a value","`const` can never change, so it must get its value at once.","Write `const x = ...`, or use `let` if the value comes later."),E(N(1308,1375,1378),"await needs an async function","Only a function that is marked with `async` can wait.","Write `async` before the function, for example `async function load()`."),E(N(17004,7026,2874,1382,17008),"Tags need React","HTML tags inside the code are called JSX. They need the React package, which is not in the app.","Make a website project and build the page with HTML and `script.ts`."),E(N(2584,2812),"There is no web page here","`document` and `window` exist only in a web page. This program runs without one.","Add an `index.html` to the project, or use `console.log` and `prompt`."),E(Ze("2304","Cannot find name '(window|localStorage|sessionStorage|location|navigator|Element|Event|\\w+Event|HTML\\w*|Node)'"),"There is no web page here","`document` and `window` exist only in a web page. This program runs without one.","Add an `index.html` to the project, or use `console.log` and `prompt`."),E(N(2580,2591,2503),"This belongs to Node.js","`require`, `process` and packages such as `fs` or `readline` exist only in Node.js on a computer.",'Use `import` for your own files, and `prompt("...")` to read input.'),E(N(2552,2551,2561,2724,2820),"The name is spelled differently","There is no such name, but there is one that is very similar. The message shows it.","Use the name that the message suggests. Capital letters matter."),E(N(2304),"This name does not exist","The name was never made with `const`, `let` or `function`, or it lives inside another block.","Check the spelling. If it is a text, put it in quotes."),E(N(2307,2792,2834,2835),"This file or package was not found","`import` can use only files of this project. npm packages are not available.",'Write your own files with `./`, for example `import { area } from "./shapes";`.'),E(N(2305,2459,2460,2614),"The other file does not share this name","A name can be imported only if the other file exports it.","Write `export` before the function or type in the other file, and compare the spelling."),E(N(2306),"The other file exports nothing","A file becomes a module when it exports something.","Write `export` before what this file should use."),E(N(1192,2613),"There is no default export","Without curly brackets you import the default export, and the other file has none.",'Write the name in curly brackets: `import { area } from "./shapes";`.'),E(N(2451,2300,2393,2567),"This name is used twice","The same name was already declared in the same place.","Choose another name. To change a variable, leave out `let`."),E(N(2693),"This is a type, not a value","Types disappear before the program runs, so they cannot be printed or stored.","Use a value here. After `:` a type is right, and after `=` a value."),E(N(2749),"This is a value, not a type","After the colon there must be a type.","Write a type such as `string`, or `typeof x` for the type of the value."),E(N(2448,2449),"Used before it was created","The line that makes this variable or class comes later.","Move the declaration up, above the first use."),E(N(2454),"The variable has no value yet","It was declared, but on at least one way through the program it never got a value.","Give it a value at once: `let sum = 0;`."),E(N(2588),"A const cannot change","The name was made with `const`, so it keeps its first value.","Use `let` if the value has to change."),E(N(2540,2542),"This is read-only","The property or list is marked as `readonly`, so nobody may change it.","Make a copy with the new value, for example `{ ...old, marks: 95 }`."),E(N(18047,2531),"This can be null","The value may be empty. `prompt()` and `querySelector()` give `null` when nothing is there.",'Check it with `if (x !== null)`, or give another value with `x ?? "..."`.'),E(N(18048,2532),"This can be undefined","The value may be missing, and then this line would crash.",'Check it with `if (x)`, or write `x?.name ?? "nobody"`.'),E(N(18049,2533),"This can be null or undefined","The value may be missing, and then this line would crash.",'Check it with `if (x)`, or write `x?.name ?? "nobody"`.'),E(Ze("2322|2345",`(Type|Argument of type) '[^']*("[^']*)?\\| (null|undefined)' is not assignable to (type|parameter of type) '(?![^']*(null|undefined))`),"The value may be missing","On the one side there may be nothing (`null` or `undefined`), and on the other side something is needed.",'Add a value for the empty case: `prompt("City:") ?? "Pune"`. For numbers write `Number(prompt("Age:"))`.'),E(Ze("2322|2345","(Type|Argument of type) '(null|undefined)' is not"),"Nothing is not allowed here","This place needs a real value, and it gets `null` or `undefined`.","Give it a value, or allow the empty case in the type: `string | null`."),E(N(18046,2571),"TypeScript does not know what this is","The type is `unknown`: the value can be anything. In `catch (e)` this is always so.",'Find out first: `if (e instanceof Error)` or `typeof x === "string"`.'),E(Ze("2322|2345|2820",`.* is not assignable to (type|parameter of type) '("[^"]*"( \\| )?)+'`),"Only certain texts are allowed here","The type lists the exact words that may stand here, and this is not one of them.",'Use one of the words from the message. A `let` variable needs its type: `let size: Size = "small"`.'),E(Ze("2322|2345",".*(Property '.*' is missing|is missing the following)"),"A property is missing","The type asks for a property that this object does not have.","Add the property from the message, or mark it with `?` in the interface."),E(N(2739,2740,2741),"A property is missing","The type asks for a property that this object does not have.","Add the property from the message, or mark it with `?` in the interface."),E(N(2353),"This property is not in the type","The object has a property that its type does not know. It may be a spelling mistake.","Compare the names, or add the property to the interface."),E(Ze("2322","Type 'void'"),"The function gives nothing back","Its type is `void`, so there is no answer that you could store.","Return a value in the function, or call it without storing the result."),E(Ze("2322","Type 'Promise<"),"The value has not arrived yet","The function gives back a `Promise`, a value that comes later.","Write `await` before the call."),E(N(2322),"The types do not fit","A variable, property or answer has one type, and it gets a value of another type.","Read the two types in the message. Change the value, for example with `Number(x)` or `String(x)`, or correct the type."),E(N(2345),"The function wants another type","The value in the brackets does not fit the type of the parameter.","Read the two types in the message. Turn the value into the right type, for example with `Number(x)`."),E(N(2554,2555,2575),"Wrong number of values","The function was called with too few or too many values.","Give one value for each parameter, or mark a parameter with `?` if it may be left out."),E(N(2769),"No version of the function fits","The function can be called in several ways, and your values fit none of them.","Check the order and the types of the values."),E(Ze("2339",".*on type 'readonly "),"This is read-only","A list that is marked as `readonly` has no `push`, `sort` or `pop`, because they would change it.","Make a new list: `[...list, item]` or `[...list].sort()`."),E(Ze("2339",".*on type 'Promise<"),"The value has not arrived yet","This is a `Promise`, a value that comes later. It does not have the properties of the value itself.","Write `await` before the call."),E(Ze("2339",".*(on type '[^']*(\\||never)|\\n.*does not exist on type)"),"First find out which type you have","The value can be of several types, and not all of them have this property.",'Ask first, with `if (typeof x === "string")` or with the label: `if (s.kind === "circle")`.'),E(N(2339),"This property does not exist","The type has no property or method with this name.","Write a dot after the value and choose from the list. Capital letters matter."),E(N(2349,6234),"This is not a function","The brackets call something that is not a function.","Remove the `()`, or check the name."),E(N(2351),"new needs a class","Only a class can be used with `new`.","Check the name, or call it without `new`."),E(N(2362,2363),"Calculating needs numbers","`-`, `*`, `/` and `%` work only with numbers, and one side is something else.","Turn a text into a number with `Number(x)`."),E(N(2365),"These two cannot be joined by this sign","The operator does not work with these two types.","Turn one side into the type of the other, with `Number(x)` or `String(x)`."),E(N(2367),"This comparison can never be true","The two sides have types that have nothing in common, so they are never equal.","Compare values of the same type, for example `Number(x) === 5`."),E(N(2872,2873,2869,2801,2774),"This condition is always the same","The value is always there, so the check does nothing. Often the brackets of a call or an `await` are missing.","Write what you want to compare, for example `list.length > 0`."),E(N(2678),"This case can never happen","The value after `case` does not fit the type in `switch (...)`.","Use one of the values that the type allows."),E(N(7006,7031,7019),"The parameter has no type","TypeScript cannot guess what the function will be given.","Write a type after the name, for example `(name: string)`."),E(N(7005,7034,7022,7023,7024,7010),"The type is not clear","TypeScript cannot find out the type by itself here.","Write it: `const list: number[] = [];`."),E(N(7053,7015),"This key is not known","The object has fixed properties, and the text in the square brackets could be any other word.","Give the object the type `Record<string, number>`, or the key the type `keyof typeof x`."),E(N(2683),"this has no type here","In a normal `function` it is not clear what `this` is.","Use an arrow function, or write the function inside the class."),E(N(2355,2366,7030,2847),"Not every way returns a value","The type says that the function gives something back, but at least one way through it ends without `return`.","Add a `return` at the end, or for the case that is missing."),E(N(2314,2558,2315),"The types in < > do not fit","A generic type needs the right number of types in the pointed brackets.","Write for example `Map<string, number>` or `Array<string>`."),E(N(2344),"The type does not meet the condition","The placeholder has a condition after `extends`, and this type does not have what it asks for.","Give a type that has the needed properties."),E(N(2564),"The property has no value","Every property of a class needs a value at the start or in the constructor.","Write `count = 0;`, or set it in the constructor. If it may be missing, write `name?: string`."),E(N(2341,2445,18013),"This is hidden in the class","The property is `private` or `protected`, so only the class itself may use it.","Use a public method or a `get` of the class."),E(N(2420,2720),"The class breaks its promise","After `implements` the class must have everything the interface asks for.","Write the property or method from the message."),E(N(2515,2654,2653,18052),"An abstract method is missing","The parent only announced the method. Every child has to write it.","Write the method from the message in this class."),E(N(2511),"An abstract class makes no objects","It is only a plan for other classes.","Make an object of a class that extends it."),E(N(2377,17009),"super() is missing","A child class first lets its parent build its part.","Call `super(...)` as the first line of the constructor."),E(N(2416,4114,4113,4117),"The method does not match its parent","A method that replaces one of the parent needs the same name and fitting types.","Compare it with the method in the parent class."),E(N(1117,2783),"A property is written twice","The object has the same property two times, so the first one is lost.","Remove one of them."),E(N(2578),"The types are not strict enough","The test uses your answer in a wrong way, and your types should have noticed it.","Replace `any` with an exact type, and look at the text of the test."),E(N(6133,6192,6196,6198),"This is never used","Your `tsconfig.json` asks for a warning about names that nobody uses.","Remove it, or use it."),E(N("5\\d\\d\\d","6\\d\\d\\d","18003"),"A setting does not fit","Something in `tsconfig.json` is not possible.","Remove the setting that the message names."),E(N("1\\d\\d\\d"),"TypeScript cannot read this line","Something here does not follow the rules of the language.","Compare the line with an example, and check brackets, quotes and commas."),E(/^TypeError: .*(null|undefined).*(reading|setting|properties)/i,"Nothing was found here","The types say that there is a value, but while the program ran there was none. That happens with data from outside, at the end of a list, and after `!` or `as`.",'Look at the value before the dot. Check it with `if`, or write `x?.name ?? "nobody"`.'),E(/^NotFound:/,"The function has another name","The tests call a function with the name from the task.","Use exactly the name from the task, outside of any other function."),E(/^Changed:/,"The value you were given was changed","The task asks to leave the original as it is. `sort`, `push` and `x.a = 1` change it.","Work on a copy: `[...list]` or `{ ...old }`.")];var P=(n,e,t,a)=>({langs:"php",re:n,title:e,why:t,fix:a}),Qn=(...n)=>({...P(...n),last:!0}),Xn=[P(/unexpected end of file|Unclosed '\{'$|Unclosed '\{' on/i,"A block is not closed","The file ended before every `{` had its `}`. A missing quote or a missing `endforeach` can also be the reason.","Count the brackets, or tap Format code after repairing the last change you made."),P(/Unclosed '[([]'|does not match '/i,"The brackets do not match","A `(` or `[` was opened and not closed, or it was closed with the wrong sign.","Look at the line in the message and give every bracket its partner."),P(/Unmatched '/i,"One closing bracket too many","There is a closing bracket without an opening one.","Remove it, or add the missing `{` or `(` above."),P(/unexpected token "(<|<<|<=)"|unexpected token "<"/i,"HTML stands inside PHP","PHP reached a `<` that belongs to HTML, or a text without quotes.","Close PHP with `?>` before the HTML, or put the HTML in quotes after `echo`."),P(/unexpected (token "=>")/i,"The arrow => is not expected here","`=>` belongs into arrays, `foreach` and `match`. To compare use `>=`.","Check whether you meant `>=`, `->` or `=`."),P(/unexpected token "->"/i,"The arrow -> is not expected here","`->` needs an object before it, such as `$user->name`. In arrays the sign is `=>`.","Check the sign, and the `$` before the name."),P(/unexpected token "else(if)?"/i,"This else has no if","`else` must come directly after the block of its `if`. A `;` after the condition or a missing `}` breaks them apart.","Remove a `;` after `if (...)` and check the brackets above."),P(/unexpected token "(public|private|protected|static)"/i,"A word for classes is in the wrong place","`public`, `private` and `protected` work only inside a class. Often a `}` above is missing or there is one too many.","Check the brackets of the class above this line."),P(/unexpected identifier "(elif|elsif|then|begin|end)"/i,"This word does not exist in PHP","Other languages write `elif` or `then`. PHP uses brackets and `elseif`.","Write `} elseif (condition) {`."),P(/unexpected (single-quoted string|double-quoted string|string content|token """|integer|floating-point)/i,"Something is missing before this value","Two values stand side by side. A dot, a comma, an operator or a semicolon is missing, or a quote ended too early.",'Join texts with a dot: `"Hello " . $name`. Check the quotes on this line and the one above.'),P(/unexpected (variable|identifier|token "\$")/i,"A sign is missing before this name","PHP did not expect a new name here. Usually the line above has no `;`, a dot between two texts is missing, or a variable has no `$`.","Look at the end of the line above first. Then check `$`, dots and commas."),P(/unexpected token "[)\]]"/i,"Something is missing before this bracket","Inside the brackets a value is missing, or there is an operator or a comma without a second part.","Complete the part in front of the bracket, or remove the last sign."),P(/unexpected token "\}"/i,"The line before this bracket is not finished","Before `}` every statement needs its `;`.","Add `;` to the line above, or remove the extra `}`."),P(/unexpected token ";"/i,"Something is missing before the semicolon","A `(` or `[` on this line is not closed, or a value is missing after a sign.","Count the brackets on this line and complete the last part."),P(/unexpected token "\{"/i,"Something is wrong before this bracket","Before `{` there is a word that PHP does not know, such as `elif`, or a `)` is missing.","Count the round brackets on this line. PHP writes `elseif`."),P(/unexpected token "="/i,"A value cannot be stored here","On the left of `=` there must be a variable. Without `$` the name is not a variable.","Write `$name = ...`. For a comparison use `===`."),P(/expecting (")?(,|;)|unexpected token "(echo|if|for|foreach|while|return|function|class|switch|print|do|try|break|continue|unset|require|include|require_once|include_once|throw|exit)"/i,"A semicolon is missing","Every statement ends with `;`. PHP notices it when the next one begins, so the mistake is usually at the end of the line above.","Add `;` at the end of the line above."),P(/expecting variable/i,"A variable is expected here","After `foreach (... as`, in a list of parameters and after `static` PHP needs a name with `$`.","Add the `$`."),P(/Invalid numeric literal/i,"This number is not valid","Numbers that begin with 0 are read in base 8, and there is no 8 or 9.","Write `9` instead of `09`, or put it in quotes."),P(/Invalid body indentation|heredoc|closing marker/i,"The end of the long text is not right","A text after `<<<NAME` ends with the same name on its own line. The lines inside cannot have less space at the start than the end.","Check the last line of the text."),P(/strict_types declaration must be the very first/i,"declare must come first","`declare(strict_types=1);` has to be the first statement of the file, before everything else.","Move it directly below `<?php`."),P(/Namespace declaration statement has to be/i,"namespace must come first","Nothing may stand before `namespace`, not even an empty line before `<?php`.","Move it to the top of the file."),Qn(/^Parse error/i,"PHP could not read this line","The line breaks a writing rule of PHP. The real mistake is often at the end of the line above.","Check `;`, quotes, brackets and `$` on this line and the one above."),P(/undefined function mysql_/i,"This belongs to PHP 5","The functions that begin with `mysql_` were removed in PHP 7.","Write `mysqli_connect`, `mysqli_query` and so on. They work here, with a file of your project as the database."),P(/undefined function (curl_|image[a-z]|mail|exec|shell_exec|fsockopen|simplexml_|dom_|openssl_|iconv|intl|gd_|zip_|gz|proc_open|set_time_limit|pcntl_)|Class "(DOMDocument|SimpleXMLElement|mysqli|IntlDateFormatter|NumberFormatter|ZipArchive|CURLFile|Imagick|XMLReader|Redis)" not found/i,"This part of PHP is not in the app","Internet, pictures, XML and starting other programs are not included. On a server this line may work.","Look for another way here, for example SQLite, JSON or CSV files."),P(/Call to undefined function/i,"PHP does not know this function","The name is spelled differently, or the file with the function was not taken in with `require`.","Check the spelling. Suggestions appear while you type. For your own function check the file and `require`."),P(/Undefined constant .*::|undefined class constant/i,"The class has no such constant or case","The name after `::` is not in the class or enum.","Compare it with the class. Capital letters matter."),P(/Undefined constant/i,"A name without $ or quotes","A word alone is a constant. You probably meant a variable or a text.",'Write `$name` for a variable or `"name"` for a text.'),P(/Undefined variable/i,"This variable has no value yet","It was never given a value, or its name is spelled differently. Inside a function you cannot see the variables outside.","Give it a value first, check capital letters, or pass it to the function as a parameter."),P(/Undefined array key|Undefined (index|offset)/i,"The array has no such key","You read a place that does not exist. The first place of a list is 0, the last one is `count($a) - 1`. For forms it means that the field was not sent.",'Check with `isset($a["key"])`, or give a normal value: `$a["key"] ?? ""`.'),P(/Undefined property/i,"The object has no such property","The property is not in the class, or its name is spelled differently. After `->` there is no second `$`.","Compare the name with the class."),P(/Call to undefined method/i,"The class has no such method","The method is spelled differently, or the object is of another class than you think.","Print `get_class($x)` or `$x::class` and compare the names."),P(/Class ".*" not found|Interface ".*" not found|Trait ".*" not found/i,"PHP does not know this class","The name is spelled differently, or its file was not taken in.",'Check the spelling, and add `require "File.php";` at the top.'),P(/Unknown named parameter/i,"The function has no parameter with this name","With `name: value` the name must be exactly the one in the function.","Look at the first line of the function."),P(/offset of type (null|bool|int|float|false|true)|Trying to access array offset/i,"This is not an array","You use square brackets on a value that has no elements, often `null` or `false` from a search that found nothing.","Check the value with `var_dump` before this line."),P(/on null$|on null in|member function .* on null|read property ".*" on null/i,"There is no object here (null)","The variable is `null`, so it has no methods and properties. Often a search before it found nothing.","Check with `if ($x !== null)`, or use `$x?->name`, which gives `null` instead of stopping."),P(/Call to a member function .* on (array|string|int|bool|float|false|true)|read property ".*" on (array|string|int|bool|float|false|true)/i,"This is not an object",'`->` works only with objects. Arrays use square brackets: `$row["name"]`.',"Print it with `var_dump` and use the right form."),P(/Cannot use object of type .* as array/i,"An object is used like an array","Objects use `->`. After `json_decode` you get objects, unless the second value is `true`.","Write `$x->name`, or `json_decode($s, true)`."),P(/Cannot access offset of type .* on (array|string)|Illegal offset type/i,"This cannot be a key","Keys of arrays are texts or whole numbers.","Use a text or a number between the square brackets."),P(/Array to string conversion/i,"An array cannot be printed with echo","`echo` needs a text. For an array it only prints the word Array.",'Use `print_r($a)`, or `implode(", ", $a)`.'),P(/could not be converted to string/i,"An object cannot become a text","`echo` does not know how to print it.","Print one property, such as `$x->name`, or give the class a method `__toString`."),P(/Unsupported operand types: string|Unsupported operand types: .* [-+*\/%] string|A non-numeric value/i,"Calculating with a text","The text is not a number. In PHP `+` only adds numbers. Texts are joined with a dot.","Use `.` to join texts, or change the input with `(int)` or `(float)`."),P(/Unsupported operand types/i,"These two cannot be calculated together","The sign does not work with these types, for example an array and a number.","Look at both values with `var_dump`."),P(/Too few arguments/i,"The function needs more values","It was called with fewer values than its first line asks for.","Compare the call with the first line of the function, or give the parameter a normal value: `$x = 0`."),P(/Too many arguments|expects (at most|exactly) \d+ arguments?, \d+ given|expects at least/i,"Wrong number of values","The function was called with more or fewer values than it takes.","Compare the call with the function."),P(/must be passed by reference|passed by reference/i,"This function needs a variable","Functions such as `sort` and `array_pop` change the variable itself. A result or a fixed value cannot be changed.","Store it first: `$list = getList(); sort($list);`."),P(/Return value must be of type .*(none|void) returned/i,"The function gives nothing back","It promises a value after `:`, but at least one way through it has no `return`.","Add `return` at the end, also for the case that no condition is true."),P(/Return value must be of type/i,"The function gives back the wrong type","The type after `:` and the value after `return` do not fit.","Change the value, or the type in the first line of the function."),P(/foreach\(\) argument must be of type array/i,"foreach needs an array","The value after `foreach (` is not an array. Often it is `null` or `false`.","Look at it with `var_dump`. `$list ?? []` goes through nothing when it is missing."),P(/must be of type \??array, (string|null|int|bool|false)|must be of type Countable\|array/i,"An array is needed here","The function works with arrays, and it got something else.","Print the value with `var_dump`. A text becomes an array with `explode` or `str_split`."),P(/must be of type .*, null given|Passing null to parameter/i,"A value is missing (null)","The function got `null`. The variable or key before it probably does not exist.",'Check where the value comes from, or give a normal value: `$x ?? ""`.'),P(/must be of type|must be a valid callback/i,"This value has the wrong type","The function asks for one type and got another. Input from `readline` and forms is always text.","Change it first, for example `(int) $age`, or check with `is_numeric`."),P(/Cannot assign .* to property/i,"The property has another type","The class says which type the property holds, and this value does not fit.","Change the value or the type in the class."),P(/must not be accessed before initialization/i,"The property has no value yet","A property with a type is empty until it gets its first value.","Give it a value in the constructor or directly in the class: `private int $n = 0;`."),P(/Implicit conversion from float/i,"Decimals are lost here","A decimal number is used where only a whole number fits, for example as a key.","Write `(int)` or `round()` yourself, so that it is clear."),P(/Uninitialized string offset|String offset/i,"The text is not that long","You read a letter behind the end of the text. The first letter is `$s[0]`.","Check with `strlen($s)`."),P(/DivisionByZeroError|Division by zero|Modulo by zero/i,"Division by zero","Nothing can be divided by 0.","Check the number first: `if ($n !== 0)`. For an average check that the list is not empty."),P(/UnhandledMatchError/i,"No case of match fits",'`match` found no case for this value, and there is no `default`. It compares with `===`, so `"5"` is not `5`.',"Add `default => ...`, or change the type of the value."),P(/not a valid backing value/i,"The enum has no such value","`from` stops when no case has this text.","Use `tryFrom`, which gives `null`, and check it."),P(/Cannot access (private|protected) (property|const)|Cannot (modify|access) .* from (global )?scope/i,"This property is hidden","`private` and `protected` properties can only be used inside the class.","Call a method that gives the value, or make the property `public`."),P(/Call to (private|protected) /i,"This method is hidden","`private` and `protected` methods can only be called inside the class.","Make it `public`, if others may use it."),P(/Cannot modify readonly property/i,"readonly values never change","A `readonly` property gets its value once, in the constructor.","Remove `readonly`, or make a new object with the new value."),P(/Cannot instantiate (abstract class|interface|enum|trait)/i,"This cannot be made with new","An interface or abstract class is only a plan for other classes.","Make an object of a class that `extends` or `implements` it."),P(/abstract methods?|must be declared abstract or implement/i,"A method is missing in the class","The interface or base class promises methods that this class does not have yet.","Write all of them, with exactly the same names."),P(/must be compatible with/i,"The method does not match its model","Parameters and types must fit those in the class or interface above.","Copy the first line of the method from there."),P(/Access level to/i,"The method is more hidden than its model","A method from an interface or base class cannot become less visible.","Make it `public`."),P(/Using \$this when not in object context|Cannot re-assign \$this/i,"$this works only inside an object","`static` methods and normal functions have no `$this`.","Remove `static`, or use `self::` for static things."),P(/Non-static method .* cannot be called statically/i,"This method needs an object","With `::` you call the class itself. This method belongs to objects.","Make one first: `$x = new Name(); $x->method();`."),P(/Creation of dynamic property/i,"The class does not have this property","It is made on the fly here. PHP will stop allowing that. Often the name is only misspelled.","Add the property to the class, or correct the name."),P(/Cannot redeclare|because the name is already in use|Cannot declare (class|function)/i,"This name exists already","A function or class can be made only once. Often a file was taken in twice.","Use `require_once`, or choose another name. The name may also belong to PHP itself."),P(/Failed opening required|Failed opening '/i,"The file to take in was not found","The path is wrong or the file has another name. Capital letters matter.",'Compare it with the list of files. `__DIR__ . "/parts/head.php"` always starts from the folder of this file.'),P(/Unable to find the wrapper|https?:\/\/|php_network|Failed to open stream: operation failed|Unable to connect/i,"No internet for PHP here","PHP in this app works offline and cannot open web addresses.","Put the data into a file of the project. On a server this line can work."),P(/Failed to open stream: No such file|No such file or directory/i,"The file or folder does not exist","The name is spelled differently, or the folder was not made yet.",'Check with `file_exists`. Make folders first with `mkdir("data")`.'),P(/headers already sent|cannot be (started|changed) after headers|Cannot modify header/i,"Something was printed too early","`header`, `setcookie` and `session_start` must come before any output. An empty line before `<?php` or a warning above also counts.","Move the line to the top of the file."),P(/no such table/i,"This table does not exist","The table was not made in this database file, or its name is spelled differently.","Run `CREATE TABLE IF NOT EXISTS ...` first and check the name of the file."),P(/no such column|has no column/i,"This column does not exist","The name is spelled differently, or a text in the SQL has double quotes or none.","Check the table. Give values with `?` and `execute`."),P(/could not find driver/i,"This database is not in the app","PDO opens addresses that begin with `sqlite:` or `mysql:` here. Both use a file of your project.",'Write `new PDO("sqlite:data.db")`. The rest of the code stays the same.'),P(/constraint failed/i,"A rule of the table was broken","A value must be unique, present or linked, and this one is not.","Check the value before saving, or catch the `PDOException`."),P(/number of (bound variables|parameters)|column index out of range|Invalid parameter number/i,"The question marks and values do not match","Every `?` or `:name` in the SQL needs exactly one value in `execute`.","Count both. Names in the array must be the same as in the SQL."),P(/PDOException.*(syntax error|incomplete input)|SQLite3?.*syntax error/i,"The SQL text has a mistake","The database could not read the command near the word shown.","Print the SQL text and check commas, brackets and the order: SELECT, FROM, WHERE, ORDER BY."),P(/JsonException/i,"The JSON text is broken","It has a mistake, such as single quotes or a comma after the last value.","JSON needs double quotes around names and texts, and no comma at the end."),P(/DateMalformed|Failed to parse time string/i,"This is not a date PHP can read","The form `2026-12-31` always works. With slashes PHP reads the month first.",'For other forms use `DateTime::createFromFormat("d/m/Y", $text)`.'),P(/preg_\w+\(\)/i,"The pattern is not right","A pattern needs the same sign at both ends, usually `/`, and closed brackets.",'Write it as `"/.../"`, and put `\\` before signs such as `.` or `/` that you mean as they are.'),P(/str_repeat\(\)|range\(\)|array_combine\(\)|random_int\(\)|array_chunk\(\)|min\(\)|max\(\)/i,"The function cannot work with this value","A number is negative or 0, the list is empty, or two lists have different lengths.","Read the message: it names the parameter. Check the value before the call."),P(/memory size|out of memory|nesting level|stack/i,"The memory is full","A function calls itself without end, or an endless loop fills an array.","A recursive function needs a condition where it returns without calling itself. Check that loops end."),P(/OutputLimit/i,"The program printed too much","It was stopped after a very long output. A loop may never end.","Check the condition of the loop."),P(/NotFound.*is not defined/i,"Function name does not match","The checker looks for a function with one exact name and did not find it.","Keep the function name exactly as given in the starter code."),P(/'(break|continue)' not in the '(loop|switch)/i,"break stands outside a loop","`break` and `continue` work only inside a loop or `switch`. A `}` above may be in the wrong place.","Check the brackets."),P(/Fibers? /i,"Fibers are not in this app","This rare part of PHP does not work here. Everything else about functions and generators does.","Use a generator with `yield` instead."),Qn(/^Deprecated/i,"This will stop working one day","PHP still accepts the line, but a later version will not.","Read the message. It usually says what to write instead."),Qn(/^(Warning|Notice)/i,"PHP went on, but something is wrong","A warning does not stop the program. The result may still be wrong.","Read the message and repair the reason, so that the warning disappears."),Qn(/^[\w\\]*(Exception|Error): /i,"An exception that nobody caught","The line in the message raised it with `throw`, or a function did. Without `catch` the program ends.","Repair the reason, or put the call into `try { } catch (Exception $e) { }`.")];var $=(n,e,t,a)=>({langs:"go",re:n,title:e,why:t,fix:a}),Aa=(...n)=>({...$(...n),last:!0}),Fs=[$(/declared and not used/i,"A variable is never used","Go does not allow variables that are made and then not used. It finds many slips this way.","Use the variable, or remove the line. For a value that you do not need write `_`."),$(/imported and not used/i,"An import is not needed","The package stands in the import list, but nothing from it is used.","Remove the line, or tap Format code, which does it for you."),$(/must be downloaded/i,"Packages from the internet are not available","This app works offline, so it only has the standard library of Go.","Look for a way with the standard library. For web servers `net/http` is enough."),$(/is not in this app/i,"This part of the library is left out","It needs a network, another program or a database server, which a phone app does not have.","Use files, JSON or a map to keep data. On a computer the line works."),$(/is not in this project|no Go files in/i,"The package was not found in the project","The import path is the name from `go.mod` and then the folder, such as `shop/price`.","Compare it with the first line of `go.mod` and the names of your folders."),$(/is not in std/i,"Go does not know this package","The name of the import is spelled differently from the package.","Check the spelling. Packages in folders need the whole path, such as `math/rand`."),$(/import cycle/i,"Two packages need each other","Package a imports b, and b imports a again. Go does not allow such a circle.","Move what both need into a third package."),$(/not an importable package/i,"A program cannot be imported","The folder has `package main`, which is a program and not a package for others.","Give the files in that folder another package name, such as the name of the folder."),$(/found packages/i,"Two package names in one folder","All files in a folder must begin with the same `package` line.","Change one of them, or move the file into its own folder."),$(/is not a main package/i,"There is no program to start","This file is a package for others. A program needs `package main` and `func main()`.","Open the file with `func main()` and tap Run there."),$(/must be absolute/i,"Import paths do not begin with a dot","Go always wants the path from the name of the project.",'Write the name from `go.mod` and then the folder: `import "shop/price"`.'),$(/import "C"|cgo/i,"C code cannot be used from Go here",'`import "C"` needs a C compiler at the same time.',"Write that part in Go, or make a C project."),$(/no tests to run/i,"The file has no tests","A test is a function whose name begins with `Test` and that gets `t *testing.T`.","Write `func TestName(t *testing.T) { ... }`."),$(/no matching files found|go:embed/i,"The file for go:embed was not found","The path after `//go:embed` starts from the folder of this Go file.","Compare it with the list of files."),$(/function main is undeclared/i,"func main() is missing","A program starts with `func main()` in `package main`.","Add `func main() { }`, and check the spelling with a small m."),$(/unexpected semicolon or newline before \{|unexpected newline, expected \{|unexpected newline, expected .*(block|body)/i,"The bracket { is on the wrong line","In Go the `{` stands at the end of the line with `func`, `if`, `for` or `else`.","Move the `{` up to the end of the line above."),$(/unexpected (keyword )?else|else must be/i,"else is on the wrong line","`else` stands on the same line as the `}` before it.","Write `} else {` in one line."),$(/possibly missing comma/i,"A comma or bracket is missing","The line ended before the list was finished. When the closing bracket stands on its own line, the last value needs a comma too.","Add a comma at the end of the line, or close the bracket on it."),$(/non-declaration statement outside function body/i,"This line stands outside of a function","Outside of functions only `var`, `const`, `type`, `func` and `import` are allowed. `:=` works only inside.","Move the line into a function, or write `var x = ...`. Also check for a `}` too many above."),$(/newline in string|string (literal )?not terminated/i,"A quote is missing",'The text begins with `"` and does not end on the same line.','Close it with `"`. For text over several lines use back quotes.'),$(/more than one character in rune literal|rune literal|empty rune/i,"Single quotes are for one sign only","`'a'` is one sign, a rune. Text needs double quotes.",'Write `"text"`.'),$(/invalid character U\+201|invalid character U\+2019/i,"Curly quotes in the code","The text was copied from a page or chat, where quotes look different.","Type the quotes again on your keyboard."),$(/invalid character U\+003F|unexpected \?/i,"Go has no ? : sign","The short form for choosing between two values does not exist in Go.","Use `if` and `else`."),$(/invalid character/i,"A sign that Go does not know","There is a sign on this line that does not belong into a program, often copied by accident.","Delete the sign and type the line again."),$(/imports must appear before/i,"import stands too late","All imports come directly after the `package` line.","Move it to the top, or tap Format code."),$(/package statement must be first/i,"The package line is missing","Every Go file begins with `package` and a name.","Write `package main` in the first line."),$(/unexpected (EOF|end of file)|expected \}/i,"A block is not closed","The file ended before every `{` had its `}`.","Count the brackets. Format code helps when only the spaces are wrong."),$(/unexpected (name|literal) .* at end of statement|unexpected .*after top level/i,"Two things stand side by side","A sign between them is missing, or the word does not exist in Go, such as `while`.","Loops always begin with `for`. Otherwise check operators, commas and brackets."),$(/(unexpected|cannot use) .*(\+\+|--)/i,"x++ is a line of its own","`i++` cannot be part of a calculation, and `++i` does not exist.","Write `i++` on its own line, or use `i + 1`."),Aa(/syntax error/i,"Go could not read this line","The line breaks a writing rule. The mistake may also be at the end of the line above.","Check brackets, commas and quotes on this line and the one above."),$(/undefined: (fmt|strings|strconv|math|os|sort|slices|maps|time|errors|bufio|rand|json|http|log|sync|io|bytes|regexp|unicode|utf8|template|context|cmp|filepath|testing|big|url|html)\b(?!\.)/i,"The import is missing","You use a package that is not in the import list.","Tap Format code: it adds missing imports. Or write the import yourself."),$(/not exported by package|undefined: \w+\.[a-z]/,"Names from packages have a capital letter","Only names with a capital first letter can be used from another package.","Write for example `fmt.Println` instead of `fmt.println`."),$(/undefined: \w+\.\w+/i,"The package has no such name","The function or type is spelled differently or stands in another package.","Type the name of the package and a dot: the list shows everything that it has."),$(/undefined: /i,"Go does not know this name","It was never made, is spelled differently, or belongs to another block. Capital letters matter.","Check the spelling. For a new variable use `:=`."),$(/has no field or method .*, but does have/i,"The name is written differently","The type has a field or method with nearly the same name.","Take the spelling from the message. Capital letters matter."),$(/has no field or method/i,"The type has no such field or method","After the dot stands a name that the type does not have.","Compare it with the struct and its methods."),$(/unknown field/i,"The struct has no such field","The name before `:` is not in the struct.","Compare it with the type. Capital letters matter."),$(/redeclared|already declared/i,"This name exists already","In one block a name can be made only once. All files of a folder share their functions and types.","Choose another name, or use `=` to change the old variable."),$(/no new variables on left side/i,"This variable exists already","`:=` makes a new variable, and here there is none.","Use `=` to change it."),$(/is not a type/i,"This is not a type","A type such as `int` or `string` is expected here. The type stands after the name: `x int`.","Check the order and the spelling."),$(/\(type\) is not an expression|is not an expression/i,"A type stands where a value is needed","You cannot calculate with a type itself.","Make a value of it, for example `Point{1, 2}` or `int(x)`."),$(/does not implement .*pointer receiver/i,"The method belongs to the pointer","The method has a star in front, so only a pointer to the type fits the interface.","Give it with `&`: `&Circle{1}`."),$(/does not implement|missing method/i,"A method is missing","The type does not have all methods of the interface, or one has other parameters.","Write the method with exactly the name and types from the interface."),$(/does not satisfy/i,"This type is not allowed here","The generic function asks for types with certain abilities, such as `<` or `==`.","Use another type, or change the part in square brackets."),$(/cannot infer/i,"Go cannot find out the type","The types of a generic function are not clear from the values.","Name them yourself: `Map[int, string](list, f)`."),$(/cannot use nil as/i,"nil does not fit here","Only pointers, slices, maps, channels, functions and interfaces can be `nil`.",'Use the zero value: `0`, `""`, `false` or `Name{}`.'),$(/truncated|constant .* overflows|overflows|cannot use .*\(untyped float constant/i,"The number does not fit the type","A decimal number does not fit into an `int`, and a `byte` ends at 255.","Use `float64` or a larger type, or change the number."),$(/mismatched types/i,"Two different types","Go never mixes types by itself, not even `int` and `float64`.","Change one of them: `float64(n) * price`, or `strconv.Itoa(n)` for text."),$(/cannot use .* as string value|cannot convert .* to type string/i,"A text is needed here","The value is a number or something else, and Go does not change it by itself.","Use `strconv.Itoa(n)` or `fmt.Sprint(x)`."),$(/cannot use .* as (int|float64|float32|int64|rune|byte|uint\w*) value|cannot convert "/i,"A number of another kind is needed","The value is a text or another type of number.","Text becomes a number with `strconv.Atoi(s)`. Between numbers use `int(x)` or `float64(x)`."),$(/multiple-value .*in single-value context|assignment mismatch/i,"The number of values does not fit","The function gives back more or fewer values than there are names on the left. Many functions also give an error.","Write one name for each value: `n, err := strconv.Atoi(s)`."),$(/not enough arguments in call|too many arguments in call/i,"Wrong number of values in the call","The function takes more or fewer values than you gave.","Compare the call with the first line of the function. The message shows both."),$(/not enough return values|too many return values/i,"return does not fit the function","The first line of the function says how many values come back.","Give back exactly those, for example `return 0, err`."),$(/missing return/i,"The function gives nothing back at its end","It promises a value, but one way through it has no `return`.","Add a `return` at the end, also for the case that no condition is true."),$(/non-boolean condition|operator (!|&&|\|\|) not defined/i,"A condition must be true or false","Go does not take 0, empty text or `nil` for false.",'Compare: `if n != 0`, `if s != ""`, `if err != nil`.'),$(/mismatched|operator .* not defined on|cannot compare|can only be compared to nil/i,"This sign does not work with this type","For example `-` with text, or `==` with slices.","For slices use `slices.Equal(a, b)`. Otherwise change the type first."),$(/\(no value\) used as value/i,"The function gives nothing back","You want to use its result, but it has none.","Give it a result, or call it on its own line."),$(/is not used/i,"The result is thrown away","The line calculates something, and nobody uses it. `append` gives back the longer slice.","Store it: `list = append(list, x)`."),$(/neither addressable|cannot assign to/i,"This cannot be changed","Letters of a string, constants and fields of a struct inside a map cannot be changed directly.","For text make a `[]rune`, change it and turn it back. For a struct in a map store a new one."),$(/cannot range over|cannot index|cannot slice|cannot call non-function|invalid operation: .*\(variable of type/i,"This does not work with this type","The value is not a list, map, text or function, although it is used like one.",'Print its type with `fmt.Printf("%T\\n", x)`.'),$(/invalid argument: index .* out of bounds/i,"There is no such place in the list","The first place is 0, the last one is `len(list)-1`.","Check the number between the square brackets."),$(/must be function call/i,"defer and go need a call","After `defer` and `go` a function is called, with brackets.","Write `defer f.Close()` or `go func() { ... }()`."),$(/(break|continue) (statement )?(is )?not (within|in)/i,"break stands outside a loop","`break` and `continue` work only inside a loop, and `break` also in `switch` and `select`.","Check the brackets above."),$(/duplicate (case|key|method|field)/i,"The same thing twice","A case, key, method or field was written two times.","Remove one of them."),$(/must have no arguments/i,"main takes nothing and gives nothing","`func main()` has empty brackets and no result.","Read the words after the program name with `os.Args`."),$(/invalid recursive type/i,"A type contains itself","A struct cannot hold a whole copy of its own type, since that would never end.","Use a pointer: `Next *Node`."),$(/index out of range/i,"There is no such place in the list","The number is as large as the length or larger, or it is negative. The list may also be empty.","Check `len(list)` first. The last place is `len(list)-1`."),$(/slice bounds out of range/i,"The part goes over the end","In `list[a:b]` one of the numbers is larger than the length, or a is larger than b.","Check the length first, for example with `min(b, len(list))`."),$(/nil pointer|invalid memory address/i,"A pointer to nothing (nil)","The variable is `nil`, so there is no value to read or change. Often an `err` before it was not checked.","Check with `if p != nil`, and look at `err` before you use the result."),$(/nil map/i,"The map was never made","`var m map[string]int` is only a name. You can read from it, but not write.","Make it first: `m := map[string]int{}`."),$(/divide by zero|division by zero/i,"Division by zero","Whole numbers cannot be divided by 0.","Check first: `if n != 0`. For an average check that the list is not empty."),$(/interface conversion/i,"There is another type inside","`x.(int)` stops the program when `x` holds something else. Numbers from JSON are `float64`.","Ask safely: `n, ok := x.(int)`, or use a type switch."),$(/deadlock/i,"Everybody waits for somebody else","All goroutines wait: for a channel into which nobody sends, a value that nobody takes, or a WaitGroup that never gets to zero.","Send in another goroutine (`go func() { ch <- 1 }()`), `close` the channel after the last value, and check `wg.Done()`."),$(/send on closed channel|close of closed channel|close of nil channel/i,"The channel is closed already","After `close` nothing can be sent, and it can be closed only once.","Only the sender closes, and only after the last value."),$(/negative WaitGroup|unlock of unlocked/i,"Done or Unlock came once too often","Every `wg.Done()` needs its `wg.Add(1)`, every `Unlock` its `Lock`.","Use `wg.Go(func() { ... })` and `defer mu.Unlock()`."),$(/concurrent map/i,"Two goroutines used the map at the same time","Maps are not safe for that.","Protect it with a `sync.Mutex`."),$(/stack overflow/i,"A function calls itself too often","Nothing stops it from calling itself again.","It needs a condition where it returns without a new call."),$(/out of memory|makeslice/i,"The memory is full","A loop adds to a slice without end, or a size is far too large.","Check that the loop ends, and the number given to `make`."),$(/unhashable|uncomparable/i,"This value cannot be a key or be compared","Slices, maps and functions cannot be keys, and `==` does not work with them.","Use a text or number as the key."),$(/negative Repeat|invalid argument to|negative/i,"A number must not be negative or zero","The function cannot work with this number.","Check the value before the call."),$(/regexp: Compile|error parsing regexp/i,"The pattern is not right","A bracket in the regular expression is not closed, or a sign is not allowed.","Write patterns in back quotes, and put `\\` before signs that you mean as they are."),$(/template: /i,"The template has a mistake","A name in `{{ }}` does not exist or `{{end}}` is missing.","The message names the line of the template. Field names need a capital letter."),$(/%!\w\((string|int|float64|bool|\w+)=/i,"The sign in Printf does not fit the value","`%d` is for whole numbers, `%s` for text and `%.2f` for decimals. The output shows `%!` where it did not fit.","`%v` fits every value."),$(/%!.*MISSING|BADINDEX/i,"Printf has too few values","There are more signs with `%` than values after the text.","Give one value for each `%`. A real percent sign is `%%`."),$(/%!\(EXTRA/i,"Printf has too many values","There are more values than signs with `%`.","Add a `%v` for each, or remove the value."),$(/%!.*NOVERB|%!/i,"A sign in Printf is wrong","After `%` stands a letter that Printf does not know.","Use `%v`, `%d`, `%s`, `%.2f`. A real percent sign is `%%`."),$(/NotFound.*is not defined/i,"Function name does not match","The checker looks for a function with one exact name and did not find it.","Keep the first line of the function exactly as it was. Capital letters matter."),$(/^Signature/i,"The first line of the function was changed","The test calls the function with other types than it has now.","Go back to the first line from the start of the problem."),$(/^Exit/i,"The program ended too early","Something such as `os.Exit` ended it before the function was finished.","Use `return` instead."),$(/OutputLimit/i,"The program printed too much","It was stopped after a very long output. A loop may never end.","Check the condition of the loop."),Aa(/^Panic/i,"The program stopped with a panic","The line in the message stopped it, or a function of the library did.","Repair the reason. For trouble that can happen in normal use return an `error` instead of `panic`."),Aa(/^(Compile|Build)/i,"The program could not be built","Go found a mistake before the program started.","Read the message: the line and the place are shown.")];var H=(n,e,t,a,s)=>({langs:n,re:e,title:t,why:a,fix:s}),Ms=[...Ws,...Rs,...Os,...Ns,...Xn,...Fs,H("py",/IndentationError.*expected an indented block/i,["Missing indentation","\u0907\u0902\u0921\u0947\u0902\u091F\u0947\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948"],["The line after `:` must start with spaces, because Python uses spaces to know which lines belong together.","`:` \u0915\u0947 \u092C\u093E\u0926 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924 \u092E\u0947\u0902 \u0938\u094D\u092A\u0947\u0938 \u0939\u094B\u0928\u0947 \u091A\u093E\u0939\u093F\u090F, \u0915\u094D\u092F\u094B\u0902\u0915\u093F Python \u0938\u094D\u092A\u0947\u0938 \u0938\u0947 \u0939\u0940 \u0938\u092E\u091D\u0924\u093E \u0939\u0948 \u0915\u093F \u0915\u094C\u0928-\u0938\u0940 \u0932\u093E\u0907\u0928\u0947\u0902 \u0938\u093E\u0925 \u0939\u0948\u0902\u0964"],["Put 4 spaces (or tap Tab) at the start of the line below the `:`.","`:` \u0915\u0947 \u0928\u0940\u091A\u0947 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u0947 \u0936\u0941\u0930\u0942 \u092E\u0947\u0902 4 \u0938\u094D\u092A\u0947\u0938 \u0926\u0947\u0902 (\u092F\u093E Tab \u0926\u092C\u093E\u090F\u0901)\u0964"]),H("py",/IndentationError|TabError|unindent does not match/i,["Indentation does not match","\u0907\u0902\u0921\u0947\u0902\u091F\u0947\u0936\u0928 \u092E\u0947\u0932 \u0928\u0939\u0940\u0902 \u0916\u093E\u0924\u093E"],["Lines in the same block must begin with exactly the same number of spaces.","\u090F\u0915 \u0939\u0940 \u092C\u094D\u0932\u0949\u0915 \u0915\u0940 \u0938\u092D\u0940 \u0932\u093E\u0907\u0928\u094B\u0902 \u092E\u0947\u0902 \u0936\u0941\u0930\u0942 \u0915\u0947 \u0938\u094D\u092A\u0947\u0938 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0928\u0947 \u091A\u093E\u0939\u093F\u090F\u0964"],["Line up this line with the ones above it. Tap Format code to check the whole file.",'\u0907\u0938 \u0932\u093E\u0907\u0928 \u0915\u094B \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928\u094B\u0902 \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u0915\u0930\u0947\u0902\u0964 \u092A\u0942\u0930\u0940 \u092B\u093C\u093E\u0907\u0932 \u091C\u093E\u0901\u091A\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F "\u0915\u094B\u0921 \u092B\u093C\u0949\u0930\u094D\u092E\u0947\u091F \u0915\u0930\u0947\u0902" \u0926\u092C\u093E\u090F\u0901\u0964']),H("py",/SyntaxError.*expected ':'/i,["A colon is missing","\u0915\u094B\u0932\u0928 (:) \u091B\u0942\u091F \u0917\u092F\u093E \u0939\u0948"],["Lines that start with `if`, `else`, `for`, `while`, `def` or `class` must end with `:`.","`if`, `else`, `for`, `while`, `def` \u092F\u093E `class` \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 `:` \u091C\u093C\u0930\u0942\u0930\u0940 \u0939\u0948\u0964"],["Add `:` at the end of this line.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 `:` \u0932\u0917\u093E\u090F\u0901\u0964"]),H("py",/SyntaxError.*(was never closed|unexpected EOF|unterminated triple)/i,["Something was opened but not closed","\u0915\u0941\u091B \u0916\u0941\u0932\u093E \u0939\u0948 \u092A\u0930 \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0939\u0941\u0906"],["A bracket `(`, `[`, `{` or a quote was opened and never closed.","\u0915\u094B\u0908 \u092C\u094D\u0930\u0948\u0915\u0947\u091F `(`, `[`, `{` \u092F\u093E \u0915\u094B\u091F \u0916\u0941\u0932\u093E \u0930\u0939 \u0917\u092F\u093E \u0939\u0948\u0964"],["Count the brackets on this line and add the missing closing one.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u0915\u0947 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0917\u093F\u0928\u0947\u0902 \u0914\u0930 \u091C\u094B \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948 \u0909\u0938\u0947 \u092C\u0902\u0926 \u0915\u0930\u0947\u0902\u0964"]),H("py",/SyntaxError.*(unmatched|does not match opening)/i,["Extra or wrong bracket","\u0917\u093C\u0932\u0924 \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u092C\u094D\u0930\u0948\u0915\u0947\u091F"],["There is a closing bracket that has no matching opening bracket.","\u090F\u0915 \u092C\u0902\u0926 \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u093E \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0939\u0948 \u091C\u093F\u0938\u0915\u093E \u0916\u0941\u0932\u0928\u0947 \u0935\u093E\u0932\u093E \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"],["Remove the extra bracket, or change it so each pair matches.","\u092B\u093C\u093E\u0932\u0924\u0942 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0939\u091F\u093E\u090F\u0901, \u092F\u093E \u0909\u0938\u0947 \u0938\u0939\u0940 \u091C\u094B\u0921\u093C\u0940 \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902\u0964"]),H("py",/SyntaxError.*unterminated (string|f-string)/i,["A quote is missing",`\u0915\u094B\u091F (" \u092F\u093E ') \u091B\u0942\u091F \u0917\u092F\u093E \u0939\u0948`],["Text must begin and end with the same quote mark on the same line.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u090F\u0915 \u0939\u0940 \u0924\u0930\u0939 \u0915\u0947 \u0915\u094B\u091F \u0938\u0947 \u0909\u0938\u0940 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u0936\u0941\u0930\u0942 \u0914\u0930 \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964"],["Add the closing quote at the end of the text.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 \u0935\u0939\u0940 \u0915\u094B\u091F \u0932\u0917\u093E\u090F\u0901\u0964"]),H("py",/SyntaxError.*Missing parentheses in call to 'print'/i,["print needs brackets","print \u092E\u0947\u0902 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u091A\u093E\u0939\u093F\u090F"],["In Python 3, `print` is a function, so its text goes inside `( )`.","Python 3 \u092E\u0947\u0902 `print` \u090F\u0915 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u091F\u0947\u0915\u094D\u0938\u094D\u091F `( )` \u0915\u0947 \u0905\u0902\u0926\u0930 \u0906\u0924\u093E \u0939\u0948\u0964"],['Write `print("Hello")` instead of `print "Hello"`.','`print "Hello"` \u0915\u0940 \u091C\u0917\u0939 `print("Hello")` \u0932\u093F\u0916\u0947\u0902\u0964']),H("py",/SyntaxError.*(Maybe you meant '=='|cannot assign to)/i,["= is used where == is needed","== \u0915\u0940 \u091C\u0917\u0939 = \u0932\u093F\u0916\u093E \u0939\u0948"],["One `=` stores a value. Two `==` compare values.","\u090F\u0915 `=` \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916\u0924\u093E \u0939\u0948\u0964 \u0926\u094B `==` \u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964"],["Use `==` inside conditions. When storing, keep the variable name on the left.","\u0936\u0930\u094D\u0924 \u0915\u0947 \u0905\u0902\u0926\u0930 `==` \u0932\u093F\u0916\u0947\u0902\u0964 \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916\u0924\u0947 \u0938\u092E\u092F \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u093E \u0928\u093E\u092E \u092C\u093E\u0908\u0902 \u0913\u0930 \u0930\u0916\u0947\u0902\u0964"]),H("py",/SyntaxError.*(leading zeros|invalid decimal)/i,["Invalid number or name","\u0928\u0902\u092C\u0930 \u092F\u093E \u0928\u093E\u092E \u0938\u0939\u0940 \u0928\u0939\u0940\u0902"],["Numbers cannot begin with extra zeros, and variable names cannot begin with a digit.","\u0928\u0902\u092C\u0930 \u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924 \u092B\u093C\u093E\u0932\u0924\u0942 \u0936\u0942\u0928\u094D\u092F \u0938\u0947 \u0928\u0939\u0940\u0902 \u0939\u094B \u0938\u0915\u0924\u0940, \u0914\u0930 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u093E \u0928\u093E\u092E \u0905\u0902\u0915 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0928\u0939\u0940\u0902 \u0939\u094B \u0938\u0915\u0924\u093E\u0964"],["Write `7` instead of `07`, and `team1` instead of `1team`.","`07` \u0915\u0940 \u091C\u0917\u0939 `7`, \u0914\u0930 `1team` \u0915\u0940 \u091C\u0917\u0939 `team1` \u0932\u093F\u0916\u0947\u0902\u0964"]),H("py",/SyntaxError.*'(return|break|continue|yield)' outside|'break' outside loop|'continue' not properly/i,["This word is in the wrong place","\u092F\u0939 \u0936\u092C\u094D\u0926 \u0917\u093C\u0932\u0924 \u091C\u0917\u0939 \u092A\u0930 \u0939\u0948"],["`return` works only inside a function; `break` and `continue` only inside a loop.","`return` \u0938\u093F\u0930\u094D\u092B\u093C \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902, \u0914\u0930 `break`/`continue` \u0938\u093F\u0930\u094D\u092B\u093C \u0932\u0942\u092A \u092E\u0947\u0902 \u091A\u0932\u0924\u0947 \u0939\u0948\u0902\u0964"],["Check the indentation: this line may have slipped out of its block.","\u0907\u0902\u0921\u0947\u0902\u091F\u0947\u0936\u0928 \u0926\u0947\u0916\u0947\u0902: \u092F\u0939 \u0932\u093E\u0907\u0928 \u0905\u092A\u0928\u0947 \u092C\u094D\u0932\u0949\u0915 \u0938\u0947 \u092C\u093E\u0939\u0930 \u0928\u093F\u0915\u0932 \u0917\u0908 \u0939\u094B\u0917\u0940\u0964"]),H("py",/SyntaxError/i,["Python could not read this line","Python \u092F\u0939 \u0932\u093E\u0907\u0928 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C \u092A\u093E\u092F\u093E"],["The line breaks a writing rule of Python. The real mistake is often at the end of the line above.","\u092F\u0939 \u0932\u093E\u0907\u0928 Python \u0915\u0947 \u0932\u093F\u0916\u0928\u0947 \u0915\u0947 \u0928\u093F\u092F\u092E \u0924\u094B\u0921\u093C\u0924\u0940 \u0939\u0948\u0964 \u0905\u0938\u0932\u0940 \u0917\u093C\u0932\u0924\u0940 \u0905\u0915\u094D\u0938\u0930 \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],["Check brackets, quotes, commas and `:` on this line and the one above.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u0914\u0930 \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u092C\u094D\u0930\u0948\u0915\u0947\u091F, \u0915\u094B\u091F, \u0915\u0949\u092E\u093E \u0914\u0930 `:` \u0926\u0947\u0916\u0947\u0902\u0964"]),H("py",/NameError.*function '.*' is not defined/i,["Function name does not match","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u093E \u0928\u093E\u092E \u092E\u0947\u0932 \u0928\u0939\u0940\u0902 \u0916\u093E\u0924\u093E"],["The checker looks for a function with one exact name and did not find it.","\u091C\u093E\u0901\u091A \u090F\u0915 \u0924\u092F \u0928\u093E\u092E \u0935\u093E\u0932\u0947 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094B \u0916\u094B\u091C\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0935\u0939 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E\u0964"],["Keep the function name exactly as given in the starter code.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u093E \u0928\u093E\u092E \u0935\u0939\u0940 \u0930\u0916\u0947\u0902 \u091C\u094B \u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u0915\u094B\u0921 \u092E\u0947\u0902 \u0926\u093F\u092F\u093E \u0939\u0948\u0964"]),H("py",/NameError/i,["This name does not exist yet","\u092F\u0939 \u0928\u093E\u092E \u0905\u092D\u0940 \u092E\u094C\u091C\u0942\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948"],["You used a variable or function before creating it, or its spelling is different. Capital and small letters count as different.","\u0906\u092A\u0928\u0947 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092F\u093E \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094B \u092C\u0928\u093E\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u093F\u092F\u093E, \u092F\u093E \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0905\u0932\u0917 \u0939\u0948\u0964 \u092C\u0921\u093C\u0947 \u0914\u0930 \u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u0905\u0932\u0917 \u092E\u093E\u0928\u0947 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"],["Check the spelling and make sure the name gets a value on an earlier line. Text needs quotes.","\u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0926\u0947\u0916\u0947\u0902 \u0914\u0930 \u092A\u0915\u094D\u0915\u093E \u0915\u0930\u0947\u0902 \u0915\u093F \u0928\u093E\u092E \u0915\u094B \u090A\u092A\u0930 \u0915\u0940 \u0915\u093F\u0938\u0940 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u093F\u0932\u0940 \u0939\u0948\u0964 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0932\u093F\u090F \u0915\u094B\u091F \u0932\u0917\u093E\u090F\u0901\u0964"]),H("py",/UnboundLocalError|cannot access local variable/i,["Variable used before it gets a value in the function","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u093F\u0932\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932"],["Inside a function, assigning to a name makes it local, so the outer value is hidden.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u093F\u0938\u0940 \u0928\u093E\u092E \u0915\u094B \u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u0947\u0928\u0947 \u092A\u0930 \u0935\u0939 \u0932\u094B\u0915\u0932 \u092C\u0928 \u091C\u093E\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u092C\u093E\u0939\u0930 \u0935\u093E\u0932\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u091B\u093F\u092A \u091C\u093E\u0924\u0940 \u0939\u0948\u0964"],["Pass the value in as a parameter and return the result.","\u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u092A\u0948\u0930\u093E\u092E\u0940\u091F\u0930 \u092C\u0928\u093E\u0915\u0930 \u092D\u0947\u091C\u0947\u0902 \u0914\u0930 \u0928\u0924\u0940\u091C\u093E return \u0915\u0930\u0947\u0902\u0964"]),H("py",/TypeError.*(can only concatenate str|unsupported operand.*'(int|float)' and 'str'|unsupported operand.*'str' and '(int|float)'|must be str, not int)/i,["Text and number were mixed","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0914\u0930 \u0928\u0902\u092C\u0930 \u092E\u093F\u0932 \u0917\u090F"],["`+` can join text with text or add a number to a number, but not one of each. `input()` always gives text.","`+` \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0938\u0947 \u091C\u094B\u0921\u093C\u0924\u093E \u0939\u0948 \u092F\u093E \u0928\u0902\u092C\u0930 \u0915\u094B \u0928\u0902\u092C\u0930 \u0938\u0947, \u0926\u094B\u0928\u094B\u0902 \u0915\u094B \u0938\u093E\u0925 \u0928\u0939\u0940\u0902\u0964 `input()` \u0939\u092E\u0947\u0936\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],["Use `int(input())` for numbers, or `str(number)` / an f-string when joining with text.","\u0928\u0902\u092C\u0930 \u0915\u0947 \u0932\u093F\u090F `int(input())`, \u0914\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092E\u0947\u0902 \u091C\u094B\u0921\u093C\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F `str(number)` \u092F\u093E f-string \u0932\u093F\u0916\u0947\u0902\u0964"]),H("py",/TypeError.*(not supported between|'<'|'>')/i,["These two values cannot be compared","\u0907\u0928 \u0926\u094B\u0928\u094B\u0902 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0928\u0939\u0940\u0902 \u0939\u094B \u0938\u0915\u0924\u0940"],["You are comparing different kinds of values, such as text with a number.","\u0906\u092A \u0905\u0932\u0917 \u0924\u0930\u0939 \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902, \u091C\u0948\u0938\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0914\u0930 \u0928\u0902\u092C\u0930\u0964"],["Convert the text first, for example `age = int(age)`.","\u092A\u0939\u0932\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u092C\u0926\u0932\u0947\u0902, \u091C\u0948\u0938\u0947 `age = int(age)`\u0964"]),H("py",/TypeError.*(missing \d+ required|takes \d+ positional|takes from|unexpected keyword)/i,["Wrong number of values given to the function","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094B \u0917\u093C\u0932\u0924 \u0938\u0902\u0916\u094D\u092F\u093E \u092E\u0947\u0902 \u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u0940 \u0917\u0908"],["The call does not give the values that the function asks for in its `def` line.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u0940 `def` \u0932\u093E\u0907\u0928 \u091C\u093F\u0924\u0928\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u093E\u0901\u0917\u0924\u0940 \u0939\u0948, \u0909\u0924\u0928\u0940 \u0928\u0939\u0940\u0902 \u0926\u0940 \u0917\u0908\u0902\u0964"],["Compare the call with the `def` line. In classes, every method needs `self` first.","\u0915\u0949\u0932 \u0915\u094B `def` \u0932\u093E\u0907\u0928 \u0938\u0947 \u092E\u093F\u0932\u093E\u090F\u0901\u0964 \u0915\u094D\u0932\u093E\u0938 \u092E\u0947\u0902 \u0939\u0930 \u092E\u0947\u0925\u0921 \u0915\u093E \u092A\u0939\u0932\u093E \u092A\u0948\u0930\u093E\u092E\u0940\u091F\u0930 `self` \u0939\u094B\u0924\u093E \u0939\u0948\u0964"]),H("py",/TypeError.*'NoneType'/i,["There is no value here (None)","\u092F\u0939\u093E\u0901 \u0915\u094B\u0908 \u0935\u0948\u0932\u094D\u092F\u0942 \u0928\u0939\u0940\u0902 \u0939\u0948 (None)"],["A function that has no `return` gives back `None`, and you tried to use that as a value.","\u091C\u093F\u0938 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902 `return` \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E \u0935\u0939 `None` \u0926\u0947\u0924\u093E \u0939\u0948, \u0914\u0930 \u0906\u092A\u0928\u0947 \u0909\u0938\u0947 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0940 \u0924\u0930\u0939 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u093F\u092F\u093E\u0964"],["Add `return` to the function. Remember that `list.sort()` changes the list and returns nothing.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902 `return` \u0932\u0917\u093E\u090F\u0901\u0964 \u092F\u093E\u0926 \u0930\u0916\u0947\u0902, `list.sort()` \u0932\u093F\u0938\u094D\u091F \u092C\u0926\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0915\u0941\u091B \u0932\u094C\u091F\u093E\u0924\u093E \u0928\u0939\u0940\u0902\u0964"]),H("py",/TypeError.*not callable/i,["This is not a function","\u092F\u0939 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948"],["You put `( )` after something that is not a function. Often a variable is named `list`, `str` or `sum`.","\u0906\u092A\u0928\u0947 \u0910\u0938\u0940 \u091A\u0940\u091C\u093C \u0915\u0947 \u092C\u093E\u0926 `( )` \u0932\u0917\u093E\u092F\u093E \u091C\u094B \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0905\u0915\u094D\u0938\u0930 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u093E \u0928\u093E\u092E `list`, `str` \u092F\u093E `sum` \u0930\u0916 \u0926\u0947\u0928\u0947 \u0938\u0947 \u0910\u0938\u093E \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],["Rename that variable, and use `[ ]` to read from a list.","\u0909\u0938 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u093E \u0928\u093E\u092E \u092C\u0926\u0932\u0947\u0902, \u0914\u0930 \u0932\u093F\u0938\u094D\u091F \u0938\u0947 \u092A\u0922\u093C\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F `[ ]` \u0932\u0917\u093E\u090F\u0901\u0964"]),H("py",/TypeError.*(indices must be integers|not subscriptable|object is not iterable)/i,["This value cannot be used like a list","\u0907\u0938 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u0932\u093F\u0938\u094D\u091F \u0915\u0940 \u0924\u0930\u0939 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C \u0938\u0915\u0924\u0947"],["`[ ]` needs a whole number for lists, and `for` needs something with many items. A single number has neither.","\u0932\u093F\u0938\u094D\u091F \u092E\u0947\u0902 `[ ]` \u0915\u0947 \u0905\u0902\u0926\u0930 \u092A\u0942\u0930\u093E \u0928\u0902\u092C\u0930 \u091A\u093E\u0939\u093F\u090F, \u0914\u0930 `for` \u0915\u094B \u0915\u0908 \u091A\u0940\u091C\u093C\u094B\u0902 \u0935\u093E\u0932\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u091A\u093E\u0939\u093F\u090F\u0964"],["Use `range(n)` to loop n times, and `int(...)` for an index.","n \u092C\u093E\u0930 \u091A\u0932\u093E\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F `range(n)` \u0914\u0930 \u0907\u0902\u0921\u0947\u0915\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F `int(...)` \u0932\u093F\u0916\u0947\u0902\u0964"]),H("py",/TypeError/i,["Wrong kind of value","\u0917\u093C\u0932\u0924 \u0924\u0930\u0939 \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942"],["An operation got a type of value it cannot work with.","\u0915\u093F\u0938\u0940 \u0915\u093E\u092E \u0915\u094B \u0910\u0938\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u093F\u0932\u0940 \u091C\u093F\u0938\u0915\u0947 \u0938\u093E\u0925 \u0935\u0939 \u0928\u0939\u0940\u0902 \u091A\u0932 \u0938\u0915\u0924\u093E\u0964"],["Print `type(value)` just before this line to see what you really have.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u0938\u0947 \u0920\u0940\u0915 \u092A\u0939\u0932\u0947 `print(type(value))` \u0932\u093F\u0916\u0915\u0930 \u0926\u0947\u0916\u0947\u0902 \u0915\u093F \u0935\u0948\u0932\u094D\u092F\u0942 \u0905\u0938\u0932 \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0939\u0948\u0964"]),H("py",/ValueError.*invalid literal for int|could not convert string to float/i,["This text is not a number","\u092F\u0939 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0928\u0902\u092C\u0930 \u0928\u0939\u0940\u0902 \u0939\u0948"],["`int()` and `float()` can only read digits. Spaces between numbers, letters or an empty line do not work.","`int()` \u0914\u0930 `float()` \u0938\u093F\u0930\u094D\u092B\u093C \u0905\u0902\u0915 \u092A\u0922\u093C \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964 \u0905\u0915\u094D\u0937\u0930, \u092C\u0940\u091A \u092E\u0947\u0902 \u0938\u094D\u092A\u0947\u0938 \u092F\u093E \u0916\u093C\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0928\u0939\u0940\u0902 \u091A\u0932\u0947\u0917\u0940\u0964"],["Type only a number. For several numbers in one line use `map(int, input().split())`.","\u0938\u093F\u0930\u094D\u092B\u093C \u0928\u0902\u092C\u0930 \u0932\u093F\u0916\u0947\u0902\u0964 \u090F\u0915 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u0915\u0908 \u0928\u0902\u092C\u0930 \u0915\u0947 \u0932\u093F\u090F `map(int, input().split())` \u0932\u093F\u0916\u0947\u0902\u0964"]),H("py",/ValueError.*(unpack)/i,["Number of names and values is different","\u0928\u093E\u092E \u0914\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 \u0905\u0932\u0917 \u0939\u0948"],["You wrote several names on the left, but the right side gave a different number of values.","\u092C\u093E\u0908\u0902 \u0913\u0930 \u091C\u093F\u0924\u0928\u0947 \u0928\u093E\u092E \u0939\u0948\u0902, \u0926\u093E\u0908\u0902 \u0913\u0930 \u0909\u0924\u0928\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0928\u0939\u0940\u0902 \u0906\u0908\u0902\u0964"],["Give exactly as many values as there are names.","\u091C\u093F\u0924\u0928\u0947 \u0928\u093E\u092E \u0939\u0948\u0902 \u0909\u0924\u0928\u0940 \u0939\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u0947\u0902\u0964"]),H("py",/ValueError/i,["The value is not acceptable","\u0935\u0948\u0932\u094D\u092F\u0942 \u0938\u094D\u0935\u0940\u0915\u093E\u0930 \u0928\u0939\u0940\u0902 \u0939\u0941\u0908"],["The type is right, but this particular value cannot be used here.","\u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u093E \u092A\u094D\u0930\u0915\u093E\u0930 \u0938\u0939\u0940 \u0939\u0948, \u092A\u0930 \u092F\u0939 \u0935\u0948\u0932\u094D\u092F\u0942 \u092F\u0939\u093E\u0901 \u0928\u0939\u0940\u0902 \u091A\u0932 \u0938\u0915\u0924\u0940\u0964"],["Read the last line of the error and check the value with `print()` first.","\u090F\u0930\u0930 \u0915\u0940 \u0906\u0916\u093C\u093F\u0930\u0940 \u0932\u093E\u0907\u0928 \u092A\u0922\u093C\u0947\u0902 \u0914\u0930 \u092A\u0939\u0932\u0947 `print()` \u0938\u0947 \u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u0947\u0916\u0947\u0902\u0964"]),H("py",/IndexError/i,["No item at that position","\u0909\u0938 \u091C\u0917\u0939 \u092A\u0930 \u0915\u094B\u0908 \u091A\u0940\u091C\u093C \u0928\u0939\u0940\u0902 \u0939\u0948"],["Counting starts at 0, so a list of 5 items has positions 0 to 4.","\u0917\u093F\u0928\u0924\u0940 0 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948, \u0907\u0938\u0932\u093F\u090F 5 \u091A\u0940\u091C\u093C\u094B\u0902 \u0915\u0940 \u0932\u093F\u0938\u094D\u091F \u092E\u0947\u0902 \u091C\u0917\u0939\u0947\u0902 0 \u0938\u0947 4 \u0924\u0915 \u0939\u0948\u0902\u0964"],["Loop with `range(len(items))`, and use `items[-1]` for the last item.","`range(len(items))` \u0938\u0947 \u0932\u0942\u092A \u091A\u0932\u093E\u090F\u0901, \u0914\u0930 \u0906\u0916\u093C\u093F\u0930\u0940 \u091A\u0940\u091C\u093C \u0915\u0947 \u0932\u093F\u090F `items[-1]` \u0932\u093F\u0916\u0947\u0902\u0964"]),H("py",/KeyError/i,["This key is not in the dictionary","\u092F\u0939 key \u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0939\u0948"],["You asked for a key that was never added, or its spelling is different.","\u0906\u092A\u0928\u0947 \u0910\u0938\u0940 key \u092E\u093E\u0901\u0917\u0940 \u091C\u094B \u091C\u094B\u0921\u093C\u0940 \u0928\u0939\u0940\u0902 \u0917\u0908, \u092F\u093E \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0905\u0932\u0917 \u0939\u0948\u0964"],["Use `d.get(key)` or check `if key in d:` first.","`d.get(key)` \u0932\u093F\u0916\u0947\u0902 \u092F\u093E \u092A\u0939\u0932\u0947 `if key in d:` \u0938\u0947 \u091C\u093E\u0901\u091A\u0947\u0902\u0964"]),H("py",/ZeroDivisionError/i,["Division by zero","\u0936\u0942\u0928\u094D\u092F \u0938\u0947 \u092D\u093E\u0917"],["Nothing can be divided by 0, and the number below was 0.","0 \u0938\u0947 \u092D\u093E\u0917 \u0928\u0939\u0940\u0902 \u0926\u093F\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E, \u0914\u0930 \u092F\u0939\u093E\u0901 \u0928\u0940\u091A\u0947 \u0935\u093E\u0932\u093E \u0928\u0902\u092C\u0930 0 \u0925\u093E\u0964"],["Check with `if b != 0:` before dividing.","\u092D\u093E\u0917 \u0926\u0947\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 `if b != 0:` \u0938\u0947 \u091C\u093E\u0901\u091A\u0947\u0902\u0964"]),H("py",/AttributeError.*'NoneType'/i,["There is nothing to use here (None)","\u092F\u0939\u093E\u0901 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u0947 \u0932\u093F\u090F \u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u0939\u0948 (None)"],["The variable holds `None`, usually because a function did not return anything.","\u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092E\u0947\u0902 `None` \u0939\u0948, \u0906\u092E\u0924\u094C\u0930 \u092A\u0930 \u0907\u0938\u0932\u093F\u090F \u0915\u093F \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0928\u0947 \u0915\u0941\u091B return \u0928\u0939\u0940\u0902 \u0915\u093F\u092F\u093E\u0964"],["Print the variable one line earlier and find where it became `None`.","\u090F\u0915 \u0932\u093E\u0907\u0928 \u092A\u0939\u0932\u0947 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u094B print \u0915\u0930\u0947\u0902 \u0914\u0930 \u0926\u0947\u0916\u0947\u0902 \u0915\u093F \u0935\u0939 `None` \u0915\u0939\u093E\u0901 \u092C\u0928\u093E\u0964"]),H("py",/AttributeError/i,["This value has no such method","\u0907\u0938 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u0947\u0902 \u0910\u0938\u093E \u0915\u094B\u0908 \u092E\u0947\u0925\u0921 \u0928\u0939\u0940\u0902"],["The name after the dot does not exist for this kind of value, or it is misspelled.","\u0921\u0949\u091F \u0915\u0947 \u092C\u093E\u0926 \u0935\u093E\u0932\u093E \u0928\u093E\u092E \u0907\u0938 \u0924\u0930\u0939 \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092F\u093E \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0917\u093C\u0932\u0924 \u0939\u0948\u0964"],["Check the spelling. Lists use `append`, sets use `add`, text uses `upper`.","\u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0926\u0947\u0916\u0947\u0902\u0964 \u0932\u093F\u0938\u094D\u091F \u092E\u0947\u0902 `append`, \u0938\u0947\u091F \u092E\u0947\u0902 `add`, \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092E\u0947\u0902 `upper` \u0939\u094B\u0924\u093E \u0939\u0948\u0964"]),H("py",/ModuleNotFoundError|ImportError/i,["This package is not available","\u092F\u0939 \u092A\u0948\u0915\u0947\u091C \u0909\u092A\u0932\u092C\u094D\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948"],["CodeTakhti includes the standard library plus NumPy, Pandas and Matplotlib. Other packages cannot be installed on the phone.","CodeTakhti \u092E\u0947\u0902 standard library \u0915\u0947 \u0938\u093E\u0925 NumPy, Pandas \u0914\u0930 Matplotlib \u0939\u0948\u0902\u0964 \u0926\u0942\u0938\u0930\u0947 \u092A\u0948\u0915\u0947\u091C \u092B\u093C\u094B\u0928 \u092A\u0930 \u0907\u0902\u0938\u094D\u091F\u0949\u0932 \u0928\u0939\u0940\u0902 \u0939\u094B \u0938\u0915\u0924\u0947\u0964"],["Check the spelling. To use your own file, keep it in the same project and import its name without `.py`.","\u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0926\u0947\u0916\u0947\u0902\u0964 \u0905\u092A\u0928\u0940 \u092B\u093C\u093E\u0907\u0932 \u0915\u0947 \u0932\u093F\u090F \u0909\u0938\u0947 \u0907\u0938\u0940 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u0930\u0916\u0947\u0902 \u0914\u0930 \u092C\u093F\u0928\u093E `.py` \u0915\u0947 import \u0915\u0930\u0947\u0902\u0964"]),H("py",/FileNotFoundError/i,["File not found","\u092B\u093C\u093E\u0907\u0932 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u0940"],["Python looked in this project and there is no file with that name.","Python \u0928\u0947 \u0907\u0938 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u0926\u0947\u0916\u093E \u0914\u0930 \u0907\u0938 \u0928\u093E\u092E \u0915\u0940 \u092B\u093C\u093E\u0907\u0932 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"],["Check the spelling and capital letters, or add the file from the Files panel.","\u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0914\u0930 \u092C\u0921\u093C\u0947-\u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u0926\u0947\u0916\u0947\u0902, \u092F\u093E Files \u092A\u0948\u0928\u0932 \u0938\u0947 \u092B\u093C\u093E\u0907\u0932 \u091C\u094B\u0921\u093C\u0947\u0902\u0964"]),H("py",/RecursionError/i,["The function never stops calling itself","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0916\u093C\u0941\u0926 \u0915\u094B \u092C\u0941\u0932\u093E\u0928\u093E \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093E"],["A recursive function needs a condition where it returns without calling itself.","\u0930\u093F\u0915\u0930\u094D\u0938\u093F\u0935 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902 \u0910\u0938\u0940 \u0936\u0930\u094D\u0924 \u091A\u093E\u0939\u093F\u090F \u091C\u0939\u093E\u0901 \u0935\u0939 \u0916\u093C\u0941\u0926 \u0915\u094B \u092C\u0941\u0932\u093E\u090F \u092C\u093F\u0928\u093E return \u0915\u0930\u0947\u0964"],["Add a base case at the top, such as `if n <= 1: return 1`.","\u0938\u092C\u0938\u0947 \u090A\u092A\u0930 base case \u0932\u0917\u093E\u090F\u0901, \u091C\u0948\u0938\u0947 `if n <= 1: return 1`\u0964"]),H("py",/EOFError/i,["The program asked for more input than it got","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0928\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0907\u0928\u092A\u0941\u091F \u092E\u093E\u0901\u0917\u093E"],["`input()` ran again after all the input lines were used.","\u0938\u093E\u0930\u0940 \u0907\u0928\u092A\u0941\u091F \u0932\u093E\u0907\u0928\u0947\u0902 \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 `input()` \u092B\u093F\u0930 \u091A\u0932\u093E\u0964"],["Count how many times `input()` runs and give that many lines.","\u0917\u093F\u0928\u0947\u0902 \u0915\u093F `input()` \u0915\u093F\u0924\u0928\u0940 \u092C\u093E\u0930 \u091A\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0909\u0924\u0928\u0940 \u0932\u093E\u0907\u0928\u0947\u0902 \u0926\u0947\u0902\u0964"]),H("py",/AssertionError/i,["A check in the code failed","\u0915\u094B\u0921 \u0915\u0940 \u090F\u0915 \u091C\u093E\u0901\u091A \u092B\u093C\u0947\u0932 \u0939\u0941\u0908"],["An `assert` line found that its condition is not true.","`assert` \u0932\u093E\u0907\u0928 \u0915\u0940 \u0936\u0930\u094D\u0924 \u0938\u0939\u0940 \u0928\u0939\u0940\u0902 \u0928\u093F\u0915\u0932\u0940\u0964"],["Print the values used in that line to see what is different.","\u0909\u0938 \u0932\u093E\u0907\u0928 \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 print \u0915\u0930\u0915\u0947 \u0926\u0947\u0916\u0947\u0902 \u0915\u093F \u0915\u094D\u092F\u093E \u0905\u0932\u0917 \u0939\u0948\u0964"]),H("py",/MemoryError|OverflowError/i,["The numbers or data are too big","\u0928\u0902\u092C\u0930 \u092F\u093E \u0921\u0947\u091F\u093E \u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E \u0939\u0948"],["The program needs more memory than the phone can give it.","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0915\u094B \u092B\u093C\u094B\u0928 \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u092E\u0947\u092E\u094B\u0930\u0940 \u091A\u093E\u0939\u093F\u090F\u0964"],["Work with a smaller list or range.","\u091B\u094B\u091F\u0940 \u0932\u093F\u0938\u094D\u091F \u092F\u093E range \u0915\u0947 \u0938\u093E\u0925 \u0915\u093E\u092E \u0915\u0930\u0947\u0902\u0964"]),H("js",/SyntaxError.*(Unexpected end of input|Unexpected token \(\d|Unterminated template)/i,["A bracket is not closed","\u0915\u094B\u0908 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0939\u0941\u0906"],["The file ended while JavaScript was still waiting for a closing `}` or `)`.","\u092B\u093C\u093E\u0907\u0932 \u0916\u093C\u0924\u094D\u092E \u0939\u094B \u0917\u0908, \u092A\u0930 JavaScript \u0905\u092D\u0940 `}` \u092F\u093E `)` \u0915\u093E \u0907\u0902\u0924\u091C\u093C\u093E\u0930 \u0915\u0930 \u0930\u0939\u093E \u0925\u093E\u0964"],["Count the opening and closing brackets. Format code makes the gap easy to see.",'\u0916\u0941\u0932\u0947 \u0914\u0930 \u092C\u0902\u0926 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0917\u093F\u0928\u0947\u0902\u0964 "\u0915\u094B\u0921 \u092B\u093C\u0949\u0930\u094D\u092E\u0947\u091F \u0915\u0930\u0947\u0902" \u0938\u0947 \u0915\u092E\u0940 \u0906\u0938\u093E\u0928\u0940 \u0938\u0947 \u0926\u093F\u0916\u0924\u0940 \u0939\u0948\u0964']),H("js",/SyntaxError.*(Unterminated string|Invalid or unexpected token)/i,["A quote is missing","\u0915\u094B\u091F \u091B\u0942\u091F \u0917\u092F\u093E \u0939\u0948"],["Text must begin and end with the same quote mark.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u090F\u0915 \u0939\u0940 \u0924\u0930\u0939 \u0915\u0947 \u0915\u094B\u091F \u0938\u0947 \u0936\u0941\u0930\u0942 \u0914\u0930 \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964"],["Add the closing quote on this line.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u092C\u0902\u0926 \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u093E \u0915\u094B\u091F \u0932\u0917\u093E\u090F\u0901\u0964"]),H("js",/SyntaxError.*already been declared/i,["This name is declared twice","\u092F\u0939 \u0928\u093E\u092E \u0926\u094B \u092C\u093E\u0930 \u092C\u0928\u093E\u092F\u093E \u0917\u092F\u093E \u0939\u0948"],["`let` and `const` can create a name only once in the same block.","`let` \u0914\u0930 `const` \u090F\u0915 \u092C\u094D\u0932\u0949\u0915 \u092E\u0947\u0902 \u090F\u0915 \u0928\u093E\u092E \u0938\u093F\u0930\u094D\u092B\u093C \u090F\u0915 \u092C\u093E\u0930 \u092C\u0928\u093E \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"],["Remove the second `let` or `const`, or use another name.","\u0926\u0942\u0938\u0930\u093E `let` \u092F\u093E `const` \u0939\u091F\u093E\u090F\u0901, \u092F\u093E \u0926\u0942\u0938\u0930\u093E \u0928\u093E\u092E \u0930\u0916\u0947\u0902\u0964"]),H("js",/SyntaxError.*(import|export)/i,["import and export need a web page","import \u0914\u0930 export \u0915\u0947 \u0932\u093F\u090F \u0935\u0947\u092C \u092A\u0947\u091C \u091A\u093E\u0939\u093F\u090F"],["A single file cannot use `import` here. Modules work inside a web project.","\u0905\u0915\u0947\u0932\u0940 \u092B\u093C\u093E\u0907\u0932 \u092E\u0947\u0902 `import` \u0928\u0939\u0940\u0902 \u091A\u0932\u0924\u093E\u0964 \u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0935\u0947\u092C \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u091A\u0932\u0924\u0947 \u0939\u0948\u0902\u0964"],['Load the file from HTML with `<script type="module" src="...">`, or use `require("./file")`.','HTML \u092E\u0947\u0902 `<script type="module" src="...">` \u0938\u0947 \u092B\u093C\u093E\u0907\u0932 \u091C\u094B\u0921\u093C\u0947\u0902, \u092F\u093E `require("./file")` \u0932\u093F\u0916\u0947\u0902\u0964']),H("js",/SyntaxError/i,["JavaScript could not read this line","JavaScript \u092F\u0939 \u0932\u093E\u0907\u0928 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C \u092A\u093E\u092F\u093E"],["There is an extra or missing symbol here, or at the end of the line above.","\u092F\u0939\u093E\u0901 \u092F\u093E \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 \u0915\u094B\u0908 \u091A\u093F\u0939\u094D\u0928 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u0948 \u092F\u093E \u091B\u0942\u091F \u0917\u092F\u093E \u0939\u0948\u0964"],["Check brackets, commas and quotes on this line and the one above.","\u0907\u0938 \u0932\u093E\u0907\u0928 \u0914\u0930 \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u092C\u094D\u0930\u0948\u0915\u0947\u091F, \u0915\u0949\u092E\u093E \u0914\u0930 \u0915\u094B\u091F \u0926\u0947\u0916\u0947\u0902\u0964"]),H("js",/ReferenceError.*before initialization/i,["Used before it was created","\u092C\u0928\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0939\u0941\u0906"],["`let` and `const` names can be used only after the line that creates them.","`let` \u0914\u0930 `const` \u0915\u0947 \u0928\u093E\u092E \u0905\u092A\u0928\u0940 \u0932\u093E\u0907\u0928 \u0915\u0947 \u092C\u093E\u0926 \u0939\u0940 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0939\u094B \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"],["Move the line that creates it above this one.","\u0909\u0938\u0947 \u092C\u0928\u093E\u0928\u0947 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u094B \u0907\u0938\u0938\u0947 \u090A\u092A\u0930 \u0932\u0947 \u091C\u093E\u090F\u0901\u0964"]),H("js",/ReferenceError.*(document|window)/i,["There is no web page here","\u092F\u0939\u093E\u0901 \u0915\u094B\u0908 \u0935\u0947\u092C \u092A\u0947\u091C \u0928\u0939\u0940\u0902 \u0939\u0948"],["A single JavaScript file runs without a page, so `document` does not exist.","\u0905\u0915\u0947\u0932\u0940 JavaScript \u092B\u093C\u093E\u0907\u0932 \u092C\u093F\u0928\u093E \u092A\u0947\u091C \u0915\u0947 \u091A\u0932\u0924\u0940 \u0939\u0948, \u0907\u0938\u0932\u093F\u090F `document` \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964"],["Add an `index.html` that loads this file, then run the page.","\u090F\u0915 `index.html` \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u094B \u0907\u0938 \u092B\u093C\u093E\u0907\u0932 \u0915\u094B \u0932\u094B\u0921 \u0915\u0930\u0947, \u092B\u093F\u0930 \u092A\u0947\u091C \u091A\u0932\u093E\u090F\u0901\u0964"]),H("js",/ReferenceError/i,["This name does not exist","\u092F\u0939 \u0928\u093E\u092E \u092E\u094C\u091C\u0942\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948"],["The variable or function was never created, or its spelling is different.","\u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092F\u093E \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092C\u0928\u093E\u092F\u093E \u0928\u0939\u0940\u0902 \u0917\u092F\u093E, \u092F\u093E \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0905\u0932\u0917 \u0939\u0948\u0964"],["Create it with `let` or `const` first, and check capital letters.","\u092A\u0939\u0932\u0947 `let` \u092F\u093E `const` \u0938\u0947 \u092C\u0928\u093E\u090F\u0901, \u0914\u0930 \u092C\u0921\u093C\u0947-\u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u0926\u0947\u0916\u0947\u0902\u0964"]),H("js",/TypeError.*(null|undefined).*(reading|setting|properties)|Cannot (read|set) propert/i,["Nothing was found here","\u092F\u0939\u093E\u0901 \u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E"],["You used a dot on `null` or `undefined`. In a page this usually means `querySelector` did not find the element.","\u0906\u092A\u0928\u0947 `null` \u092F\u093E `undefined` \u092A\u0930 \u0921\u0949\u091F \u0932\u0917\u093E\u092F\u093E\u0964 \u092A\u0947\u091C \u092E\u0947\u0902 \u0907\u0938\u0915\u093E \u092E\u0924\u0932\u092C \u0905\u0915\u094D\u0938\u0930 \u092F\u0939 \u0939\u0948 \u0915\u093F `querySelector` \u0915\u094B element \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E\u0964"],["Check the id or class, and put `<script>` just before `</body>` so the page loads first.","id \u092F\u093E class \u0926\u0947\u0916\u0947\u0902, \u0914\u0930 `<script>` \u0915\u094B `</body>` \u0938\u0947 \u0920\u0940\u0915 \u092A\u0939\u0932\u0947 \u0930\u0916\u0947\u0902 \u0924\u093E\u0915\u093F \u092A\u0947\u091C \u092A\u0939\u0932\u0947 \u0932\u094B\u0921 \u0939\u094B\u0964"]),H("js",/TypeError.*not a function/i,["This is not a function","\u092F\u0939 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948"],["The name before `( )` is not a function, or the method name is misspelled.","`( )` \u0938\u0947 \u092A\u0939\u0932\u0947 \u0935\u093E\u0932\u093E \u0928\u093E\u092E \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092F\u093E \u092E\u0947\u0925\u0921 \u0915\u0940 \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0917\u093C\u0932\u0924 \u0939\u0948\u0964"],["Check the spelling, for example `getElementById` and `addEventListener`.","\u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0926\u0947\u0916\u0947\u0902, \u091C\u0948\u0938\u0947 `getElementById` \u0914\u0930 `addEventListener`\u0964"]),H("js",/TypeError.*constant/i,["A const cannot change","const \u092C\u0926\u0932\u093E \u0928\u0939\u0940\u0902 \u091C\u093E \u0938\u0915\u0924\u093E"],["`const` keeps the same value forever.","`const` \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0939\u092E\u0947\u0936\u093E \u0935\u0939\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0964"],["Use `let` for values that change.","\u092C\u0926\u0932\u0928\u0947 \u0935\u093E\u0932\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0947 \u0932\u093F\u090F `let` \u0932\u093F\u0916\u0947\u0902\u0964"]),H("js",/stopped a loop/i,["This loop never ends","\u092F\u0939 \u0932\u0942\u092A \u0916\u093C\u0924\u094D\u092E \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E"],["The loop ran for 4 seconds without finishing, so CodeTakhti stopped it to keep your phone working.","\u0932\u0942\u092A 4 \u0938\u0947\u0915\u0902\u0921 \u0924\u0915 \u091A\u0932\u0924\u093E \u0930\u0939\u093E, \u0907\u0938\u0932\u093F\u090F \u092B\u093C\u094B\u0928 \u0915\u094B \u0905\u091F\u0915\u0928\u0947 \u0938\u0947 \u092C\u091A\u093E\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F CodeTakhti \u0928\u0947 \u0909\u0938\u0947 \u0930\u094B\u0915 \u0926\u093F\u092F\u093E\u0964"],["Make sure something inside the loop changes the condition, such as `i++`.","\u092A\u0915\u094D\u0915\u093E \u0915\u0930\u0947\u0902 \u0915\u093F \u0932\u0942\u092A \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u0941\u091B \u0910\u0938\u093E \u0939\u094B \u091C\u094B \u0936\u0930\u094D\u0924 \u092C\u0926\u0932\u0947, \u091C\u0948\u0938\u0947 `i++`\u0964"]),H("js",/RangeError.*call stack/i,["The function never stops calling itself","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0916\u093C\u0941\u0926 \u0915\u094B \u092C\u0941\u0932\u093E\u0928\u093E \u092C\u0902\u0926 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093E"],["A recursive function needs a condition where it returns without calling itself.","\u0930\u093F\u0915\u0930\u094D\u0938\u093F\u0935 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902 \u0910\u0938\u0940 \u0936\u0930\u094D\u0924 \u091A\u093E\u0939\u093F\u090F \u091C\u0939\u093E\u0901 \u0935\u0939 \u0916\u093C\u0941\u0926 \u0915\u094B \u092C\u0941\u0932\u093E\u090F \u092C\u093F\u0928\u093E return \u0915\u0930\u0947\u0964"],["Add a base case at the top, such as `if (n <= 1) return 1;`.","\u0938\u092C\u0938\u0947 \u090A\u092A\u0930 base case \u0932\u0917\u093E\u090F\u0901, \u091C\u0948\u0938\u0947 `if (n <= 1) return 1;`\u0964"]),H("js",/MissingFile/i,["A file could not be loaded","\u090F\u0915 \u092B\u093C\u093E\u0907\u0932 \u0932\u094B\u0921 \u0928\u0939\u0940\u0902 \u0939\u0941\u0908"],["The page asks for a file that is not in this project, or the name is spelled differently.","\u092A\u0947\u091C \u0910\u0938\u0940 \u092B\u093C\u093E\u0907\u0932 \u092E\u093E\u0901\u0917\u0924\u093E \u0939\u0948 \u091C\u094B \u0907\u0938 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092F\u093E \u0928\u093E\u092E \u0905\u0932\u0917 \u0932\u093F\u0916\u093E \u0939\u0948\u0964"],["Compare the `src` or `href` with the file name. Capital letters matter.","`src` \u092F\u093E `href` \u0915\u094B \u092B\u093C\u093E\u0907\u0932 \u0915\u0947 \u0928\u093E\u092E \u0938\u0947 \u092E\u093F\u0932\u093E\u090F\u0901\u0964 \u092C\u0921\u093C\u0947-\u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u092E\u093E\u092F\u0928\u0947 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964"]),H("js",/Failed to fetch|NetworkError/i,["The data could not be loaded","\u0921\u0947\u091F\u093E \u0932\u094B\u0921 \u0928\u0939\u0940\u0902 \u0939\u0941\u0906"],["There is no internet, the address is wrong, or that website does not allow it.","\u0907\u0902\u091F\u0930\u0928\u0947\u091F \u0928\u0939\u0940\u0902 \u0939\u0948, \u092A\u0924\u093E \u0917\u093C\u0932\u0924 \u0939\u0948, \u092F\u093E \u0935\u0939 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0907\u091C\u093E\u091C\u093C\u0924 \u0928\u0939\u0940\u0902 \u0926\u0947\u0924\u0940\u0964"],["Check the address and connection. For practice, put a `.json` file in the project.","\u092A\u0924\u093E \u0914\u0930 \u0915\u0928\u0947\u0915\u094D\u0936\u0928 \u0926\u0947\u0916\u0947\u0902\u0964 \u0905\u092D\u094D\u092F\u093E\u0938 \u0915\u0947 \u0932\u093F\u090F \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 `.json` \u092B\u093C\u093E\u0907\u0932 \u0930\u0916\u0947\u0902\u0964"]),H("sql",/no such table/i,["This table does not exist","\u092F\u0939 \u091F\u0947\u092C\u0932 \u092E\u094C\u091C\u0942\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948"],["The table was not created yet, or its name is spelled differently.","\u091F\u0947\u092C\u0932 \u0905\u092D\u0940 \u092C\u0928\u0940 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092F\u093E \u0928\u093E\u092E \u0905\u0932\u0917 \u0932\u093F\u0916\u093E \u0939\u0948\u0964"],["Run the `CREATE TABLE` part first and check the name in the table list.","\u092A\u0939\u0932\u0947 `CREATE TABLE` \u0935\u093E\u0932\u093E \u092D\u093E\u0917 \u091A\u0932\u093E\u090F\u0901 \u0914\u0930 \u091F\u0947\u092C\u0932 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0928\u093E\u092E \u0926\u0947\u0916\u0947\u0902\u0964"]),H("sql",/no such column/i,["This column does not exist","\u092F\u0939 \u0915\u0949\u0932\u092E \u092E\u094C\u091C\u0942\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948"],["The column name is misspelled, or text was written without quotes.","\u0915\u0949\u0932\u092E \u0915\u093E \u0928\u093E\u092E \u0917\u093C\u0932\u0924 \u0939\u0948, \u092F\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092C\u093F\u0928\u093E \u0915\u094B\u091F \u0915\u0947 \u0932\u093F\u0916\u093E \u0939\u0948\u0964"],["Check the name, and put text in single quotes: `'Asha'`.","\u0928\u093E\u092E \u0926\u0947\u0916\u0947\u0902, \u0914\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u0938\u093F\u0902\u0917\u0932 \u0915\u094B\u091F \u092E\u0947\u0902 \u0932\u093F\u0916\u0947\u0902: `'Asha'`\u0964"]),H("sql",/already exists/i,["The table already exists","\u091F\u0947\u092C\u0932 \u092A\u0939\u0932\u0947 \u0938\u0947 \u0939\u0948"],["This database remembers tables between runs.","\u092F\u0939 \u0921\u0947\u091F\u093E\u092C\u0947\u0938 \u0939\u0930 \u0930\u0928 \u0915\u0947 \u092C\u093E\u0926 \u091F\u0947\u092C\u0932 \u092F\u093E\u0926 \u0930\u0916\u0924\u093E \u0939\u0948\u0964"],["Use `CREATE TABLE IF NOT EXISTS`, or reset the database from the menu.","`CREATE TABLE IF NOT EXISTS` \u0932\u093F\u0916\u0947\u0902, \u092F\u093E \u092E\u0947\u0928\u094D\u092F\u0942 \u0938\u0947 \u0921\u0947\u091F\u093E\u092C\u0947\u0938 \u0930\u0940\u0938\u0947\u091F \u0915\u0930\u0947\u0902\u0964"]),H("sql",/constraint/i,["A rule of the table was broken","\u091F\u0947\u092C\u0932 \u0915\u093E \u0928\u093F\u092F\u092E \u091F\u0942\u091F\u093E"],["A value must be unique, present or linked, and this one is not.","\u0935\u0948\u0932\u094D\u092F\u0942 unique, \u092D\u0930\u0940 \u0939\u0941\u0908 \u092F\u093E \u091C\u0941\u0921\u093C\u0940 \u0939\u094B\u0928\u0940 \u091A\u093E\u0939\u093F\u090F, \u0914\u0930 \u092F\u0939 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"],["Use a new id, and fill every NOT NULL column.","\u0928\u0908 id \u0926\u0947\u0902, \u0914\u0930 \u0939\u0930 NOT NULL \u0915\u0949\u0932\u092E \u092D\u0930\u0947\u0902\u0964"]),H("sql",/syntax error|incomplete input/i,["SQL could not read this","SQL \u0907\u0938\u0947 \u0928\u0939\u0940\u0902 \u092A\u0922\u093C \u092A\u093E\u092F\u093E"],["A word is misspelled, or a comma, bracket or `;` is missing near the word shown.","\u0926\u093F\u0916\u093E\u090F \u0917\u090F \u0936\u092C\u094D\u0926 \u0915\u0947 \u092A\u093E\u0938 \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0917\u093C\u0932\u0924 \u0939\u0948, \u092F\u093E \u0915\u0949\u092E\u093E, \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u092F\u093E `;` \u091B\u0942\u091F\u093E \u0939\u0948\u0964"],["End every command with `;` and check the order: SELECT, FROM, WHERE, ORDER BY.","\u0939\u0930 \u0915\u092E\u093E\u0902\u0921 `;` \u0938\u0947 \u0916\u093C\u0924\u094D\u092E \u0915\u0930\u0947\u0902 \u0914\u0930 \u0915\u094D\u0930\u092E \u0926\u0947\u0916\u0947\u0902: SELECT, FROM, WHERE, ORDER BY\u0964"])],Ls={title:["The program stopped with an error","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u090F\u0930\u0930 \u0915\u0947 \u0938\u093E\u0925 \u0930\u0941\u0915 \u0917\u092F\u093E"],why:["The last line of the message says what happened, and the line number says where.","\u0938\u0902\u0926\u0947\u0936 \u0915\u0940 \u0906\u0916\u093C\u093F\u0930\u0940 \u0932\u093E\u0907\u0928 \u092C\u0924\u093E\u0924\u0940 \u0939\u0948 \u0915\u093F \u0915\u094D\u092F\u093E \u0939\u0941\u0906, \u0914\u0930 \u0932\u093E\u0907\u0928 \u0928\u0902\u092C\u0930 \u092C\u0924\u093E\u0924\u093E \u0939\u0948 \u0915\u093F \u0915\u0939\u093E\u0901\u0964"],fix:["Go to that line and check the values just before it with `print()`.","\u0909\u0938 \u0932\u093E\u0907\u0928 \u092A\u0930 \u091C\u093E\u090F\u0901 \u0914\u0930 \u0909\u0938\u0938\u0947 \u092A\u0939\u0932\u0947 \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 `print()` \u0938\u0947 \u0926\u0947\u0916\u0947\u0902\u0964"]},fo={title:["The program took too long","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0928\u0947 \u092C\u0939\u0941\u0924 \u0938\u092E\u092F \u0932\u093F\u092F\u093E"],why:["It was stopped because it did not finish. A loop may never end.","\u092F\u0939 \u092A\u0942\u0930\u093E \u0928\u0939\u0940\u0902 \u0939\u0941\u0906, \u0907\u0938\u0932\u093F\u090F \u0930\u094B\u0915\u093E \u0917\u092F\u093E\u0964 \u0936\u093E\u092F\u0926 \u0915\u094B\u0908 \u0932\u0942\u092A \u0916\u093C\u0924\u094D\u092E \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964"],fix:["Check that the loop condition becomes false at some point.","\u0926\u0947\u0916\u0947\u0902 \u0915\u093F \u0932\u0942\u092A \u0915\u0940 \u0936\u0930\u094D\u0924 \u0915\u092D\u0940 \u0917\u093C\u0932\u0924 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"]},$a=n=>Array.isArray(n)?n.map(e=>e.replaceAll("`","")):n.replaceAll("`","");function Nt(n,e){if(n.type==="Timeout")return fo;let t=`${n.type}: ${n.msg}`,a=r=>Ms.find(l=>l.langs===r&&l.re.test(t)&&!(l.last&&r!==e)),s=a(e);return e==="cpp"&&(!s||s.last)&&(s=a("c")||s),e==="ts"&&!s&&(s=a("js")),e==="php"&&!s&&n.thrown&&(s=Xn[Xn.length-1]),s=s||Ls,{title:$a(s.title),why:$a(s.why),fix:$a(s.fix),known:s!==Ls}}var Zr=Ms.length;var dn=class{constructor({onAnswer:e,onRepl:t,onLine:a,onAI:s}={}){this.cb={onAnswer:e,onRepl:t,onLine:a,onAI:s},this.log=o("div",{class:"con-log",role:"log","aria-live":"polite","aria-label":i("Output"),dir:"ltr",tabindex:"0"}),this.input=o("input",{type:"text",class:"con-input",autocapitalize:"off",autocomplete:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":i("Type input for the program")}),this.form=o("form",{class:"con-form",onsubmit:r=>{r.preventDefault(),this.submit()}},o("span",{class:"con-prompt","aria-hidden":"true"},">"),this.input,o("button",{class:"btn small primary",type:"submit"},i("Enter")),this.endBtn=o("button",{class:"btn small",type:"button",hidden:!0,title:i("Tell the program that there is no more input (Ctrl + D)"),onclick:()=>this.finishInput()},i("End"))),this.el=o("div",{class:"console"},this.log,this.form),this.asking=!1,this.past=[],this.at=0,this.text="",this.input.addEventListener("keydown",r=>{if(this.asking&&r.ctrlKey&&r.key.toLowerCase()==="d"&&this.cb.onEnd){r.preventDefault(),this.finishInput();return}this.asking||r.key!=="ArrowUp"&&r.key!=="ArrowDown"||(r.preventDefault(),this.at=Math.max(0,Math.min(this.past.length,this.at+(r.key==="ArrowUp"?-1:1))),this.input.value=this.past[this.at]||"")}),this.form.hidden=!t,this.mode()}mode(){this.input.placeholder=this.asking?i("The program is waiting. Type here."):i("Try one line of code"),this.form.classList.toggle("asking",this.asking),this.endBtn.hidden=!(this.asking&&this.cb.onEnd)}finishInput(){if(this.asking){if(this.input.value){this.submit();return}this.stopAsking(),this.note(i("End of input"),"dim"),this.cb.onEnd()}}submit(){let e=this.input.value;if(this.input.value="",this.asking){this.asking=!1,this.mode(),this.write(e+`
`,"in"),this.form.hidden=!this.cb.onRepl,this.cb.onAnswer(e);return}!e.trim()||!this.cb.onRepl||(this.past.push(e),this.at=this.past.length,this.write(`>>> ${e}
`,"in"),this.cb.onRepl(e))}home(){this.el.append(this.form)}ask(){this.asking=!0,this.form.hidden=!1,this.mode(),this.input.focus({preventScroll:!0}),this.end()}stopAsking(){this.asking=!1,this.form.hidden=!this.cb.onRepl,this.mode()}end(){this.log.scrollTop=this.log.scrollHeight}near(){return this.log.scrollHeight-this.log.scrollTop-this.log.clientHeight<80}show(e){this.end();let t=this.log.getBoundingClientRect().top+8-e.getBoundingClientRect().top;t>0&&(this.log.scrollTop-=t)}write(e,t="out"){if(!e)return;t!=="note"&&(this.text+=e);let a=this.near(),s=this.log.lastChild;for(s&&s.dataset&&s.dataset.kind===t&&s.textContent.length<2e4?s.append(e):this.log.append(o("span",{class:"con-"+t,"data-kind":t},e));this.log.childNodes.length>1200;)this.log.firstChild.remove();a&&this.end()}image(e){let t=o("img",{class:"con-img",src:"data:image/png;base64,"+e,alt:i("Chart drawn by the program")});this.log.append(t),this.images=[...this.images||[],e],setTimeout(()=>this.show(t),50)}note(e,t=""){let a=this.near();this.log.append(o("div",{class:"con-note "+t},e)),a&&this.end()}node(e){this.log.append(e),this.end()}clear(){z(this.log),this.text="",this.images=[],this.stopAsking()}warnings(e,t){for(let a of e||[]){let s=Nt(a,t);if(s.known){let r=this.near(),l=go(a,s,{onLine:this.cb.onLine});this.log.append(l),r&&setTimeout(()=>this.show(l),20);return}}}error(e,t,{quiet:a}={}){let s=Nt(e,t);!a&&e.text&&this.write(e.text.replace(/\n?$/,`
`),"err");let r=Zt(e,s,this.cb);this.log.append(r),setTimeout(()=>this.show(r),20)}};function go(n,e,t){let a=Zt(n,e,t);return a.classList.add("warn"),a}function Zt(n,e,{onLine:t,onAI:a}={}){return o("div",{class:"err-card"},o("div",{class:"err-head"},R("bulb",20),o("b",null,K(e.title)),n.line?o("span",{class:"err-line"},`${n.file?n.file+", ":""}${i("line")} ${n.line}`):null),o("p",null,K(e.why)),o("p",{class:"err-fix"},o("b",null,i("Try this")+": "),K(e.fix)),n.line&&t||a?o("div",{class:"row"},n.line&&t?o("button",{class:"btn small",type:"button",onclick:()=>t(n)},i("Go to line {n}",{n:n.line})):null,a?o("button",{class:"btn small",type:"button",onclick:()=>a(n)},i("Ask AI to explain")):null):null)}var un={githubClientId:"",sdg:[4],privacyUrl:"https://ibtidaatech.com/apps/codetakhti/privacy",email:"ibtidaatech@gmail.com"};var Kt={gemini:{name:"Google Gemini",keyUrl:"https://aistudio.google.com/apikey",model:"gemini-flash-latest"},groq:{name:"Groq",keyUrl:"https://console.groq.com/keys",base:"https://api.groq.com/openai/v1",model:""},openrouter:{name:"OpenRouter",keyUrl:"https://openrouter.ai/settings/keys",base:"https://openrouter.ai/api/v1",model:""},openai:{name:"OpenAI",keyUrl:"https://platform.openai.com/api-keys",base:"https://api.openai.com/v1",model:""}};function Pa(n){return n.status===401||n.status===403||n.status===400&&/api key/i.test(n.body)?i("The key was not accepted. Check it in AI settings."):n.status===429?i("The free limit is used up for now. Try again later."):n.status===404?i("This model is not available. Load the model list in AI settings and pick another."):i("The AI service answered with an error ({n}).",{n:n.status})+" "+(n.data&&n.data.error&&n.data.error.message||"").slice(0,200)}async function bo(n){let e=Kt[n],t=await Bt(e.base?`${e.base}/models`:"https://generativelanguage.googleapis.com/v1beta/models?pageSize=200");if(t.status!==200)throw new Error(Pa(t));return(e.base?t.data.data.map(s=>s.id):t.data.models.filter(s=>(s.supportedGenerationMethods||[]).includes("generateContent")).map(s=>s.name.replace("models/",""))).sort()}async function wo(n){let{provider:e,model:t}=O.ai,a=Kt[e];if(!t)throw new Error(i("Choose a model in AI settings first."));let s,r;if(a.base){if(s=await Bt(`${a.base}/chat/completions`,{method:"POST",json:{model:t,messages:[{role:"user",content:n}]}}),s.status!==200)throw new Error(Pa(s));r=s.data.choices&&s.data.choices[0]&&s.data.choices[0].message.content}else{if(s=await Bt(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(t)}:generateContent`,{method:"POST",json:{contents:[{role:"user",parts:[{text:n}]}]}}),s.status!==200)throw new Error(Pa(s));let l=s.data.candidates&&s.data.candidates[0];r=l&&l.content&&(l.content.parts||[]).map(c=>c.text||"").join("")}if(!r)throw new Error(i("The AI sent an empty answer. Try again."));return r}async function ea(){let n={};for(let s of Object.keys(Kt))n[s]=await Be("secret.has",{name:s}).catch(()=>!1);let e=O.ai.provider,t=o("div"),a=()=>{let s=Kt[e],r=o("input",{type:"password",autocomplete:"off",placeholder:n[e]?i("A key is saved. Paste a new one to replace it."):i("Paste your key here")}),l=o("input",{type:"text",value:e===O.ai.provider?O.ai.model:s.model,list:"ai-models",autocapitalize:"off",spellcheck:"false"}),c=o("datalist",{id:"ai-models"}),h=o("select",{hidden:!0,"aria-label":i("Models"),onchange:()=>{l.value=h.value}}),d=async()=>{r.value.trim()&&(await Be("secret.set",{name:e,value:r.value.trim()}),n[e]=!0,r.value="",r.placeholder=i("A key is saved. Paste a new one to replace it.")),await We("ai",{provider:e,model:l.value.trim()})};t.replaceChildren(o("label",{class:"field"},o("span",null,i("AI service")),o("select",{onchange:u=>{e=u.target.value,a()}},Object.entries(Kt).map(([u,m])=>o("option",{value:u,selected:u===e},m.name+(n[u]?" \u2713":""))))),o("p",{class:"hint"},i("You use your own key from this service. It is encrypted on this phone and is only ever sent to this service.")),o("button",{class:"link",type:"button",onclick:()=>lt(s.keyUrl)},i("Get a key from {name}",{name:s.name})),o("label",{class:"field"},o("span",null,i("Key")),r),o("label",{class:"field"},o("span",null,i("Model")),l,c),h,o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:async()=>{await d(),C(i("Saved"))}},i("Save")),o("button",{class:"btn",type:"button",onclick:async u=>{u.target.disabled=!0;try{await d();let m=await bo(e);h.replaceChildren(...m.map(p=>o("option",{value:p,selected:p===l.value},p))),h.hidden=!1,!l.value&&m[0]&&(l.value=m[0]),C(i("{n} models found",{n:m.length}))}catch(m){C(m.message,"bad")}u.target.disabled=!1}},i("Load models")),n[e]?o("button",{class:"btn",type:"button",onclick:async()=>{await Be("secret.clear",{name:e}),n[e]=!1,a(),C(i("Key removed"))}},i("Remove key")):null))};return a(),he(i("AI settings"),t)}async function yo(n){let e=n.slice(0,1200),t="";await he(i("Report this answer"),o("div",null,o("p",null,i("This opens an email to Ibtidaa Tech. Only your note and the AI answer below are in it.")),o("label",{class:"field"},o("span",null,i("What is wrong with it?")),o("textarea",{rows:"3",oninput:s=>{t=s.target.value}})),o("pre",{class:"code-block"},e)),[{label:i("Cancel"),value:!1},{label:i("Open email"),value:!0,kind:"primary"}])&&lt(`mailto:${un.email}?subject=${encodeURIComponent("CodeTakhti: report an AI answer")}&body=${encodeURIComponent(`Problem: ${t}

AI service: ${Kt[O.ai.provider].name} (${O.ai.model})

Answer:
${e}`)}`)}async function Qt({code:n,error:e,lang:t,path:a,task:s}){if(!await Be("secret.has",{name:O.ai.provider})&&(C(i("Add your own AI key first")),await ea(),!await Be("secret.has",{name:O.ai.provider})))return;if(!O.aiAgreed){if(!await he(i("Send this code to {name}?",{name:Kt[O.ai.provider].name}),o("div",null,o("p",null,i("To explain the error, your code and the error message are sent to the AI service you chose. Do not send passwords or private data."))),[{label:i("Cancel"),value:!1},{label:i("Send"),value:!0,kind:"primary"}]))return;We("aiAgreed",!0)}let r=o("div",{class:"ai-answer","aria-live":"polite"},o("p",{class:"muted"},i("Thinking...")));he(i("AI explanation"),r,[],{class:"tall"});let l=n.length>12e3?n.slice(0,12e3)+`
... (cut)`:n,c=`You are a patient programming teacher for school and college students in India.
A student's ${t} program${a?` (${a})`:""} has a problem.${s?`
The exercise: ${s}`:""}
${e?`The error:
${e}`:"There is no error message, but the result is not what the student expects."}

The code:
\`\`\`
${l}
\`\`\`

Explain in ${O.lang==="hi"?"simple Hindi (Devanagari), keeping code words in English":"simple English"}:
1. what went wrong, in one or two sentences, naming the line;
2. why it happens;
3. how to fix it, showing only the corrected line or lines.
Do not rewrite the whole program${s?" and do not give the full solution to the exercise":""}. Keep it under 180 words.`;try{let h=await wo(c);r.replaceChildren(..._n(h),o("p",{class:"hint"},i("AI can be wrong. Check the answer by running your code.")),o("button",{class:"link",type:"button",onclick:()=>yo(h)},i("Report this answer")))}catch(h){r.replaceChildren(o("p",{class:"field-error"},h.message),o("button",{class:"btn",type:"button",onclick:ea},i("AI settings")))}}var ue=Uint8Array,at=Uint16Array,La=Int32Array,aa=new ue([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sa=new ue([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ja=new ue([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hs=function(n,e){for(var t=new at(31),a=0;a<31;++a)t[a]=e+=1<<n[a-1];for(var s=new La(t[30]),a=1;a<30;++a)for(var r=t[a];r<t[a+1];++r)s[r]=r-t[a]<<5|a;return{b:t,r:s}},Us=Hs(aa,2),Gs=Us.b,Wa=Us.r;Gs[28]=258,Wa[258]=28;var Ys=Hs(sa,0),vo=Ys.b,qs=Ys.r,Ra=new at(32768);for(se=0;se<32768;++se)Et=(se&43690)>>1|(se&21845)<<1,Et=(Et&52428)>>2|(Et&13107)<<2,Et=(Et&61680)>>4|(Et&3855)<<4,Ra[se]=((Et&65280)>>8|(Et&255)<<8)>>1;var Et,se,xt=(function(n,e,t){for(var a=n.length,s=0,r=new at(e);s<a;++s)n[s]&&++r[n[s]-1];var l=new at(e);for(s=1;s<e;++s)l[s]=l[s-1]+r[s-1]<<1;var c;if(t){c=new at(1<<e);var h=15-e;for(s=0;s<a;++s)if(n[s])for(var d=s<<4|n[s],u=e-n[s],m=l[n[s]-1]++<<u,p=m|(1<<u)-1;m<=p;++m)c[Ra[m]>>h]=d}else for(c=new at(a),s=0;s<a;++s)n[s]&&(c[s]=Ra[l[n[s]-1]++]>>15-n[s]);return c}),Lt=new ue(288);for(se=0;se<144;++se)Lt[se]=8;var se;for(se=144;se<256;++se)Lt[se]=9;var se;for(se=256;se<280;++se)Lt[se]=7;var se;for(se=280;se<288;++se)Lt[se]=8;var se,En=new ue(32);for(se=0;se<32;++se)En[se]=5;var se,ko=xt(Lt,9,0),xo=xt(Lt,9,1),To=xt(En,5,0),So=xt(En,5,1),Ea=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},bt=function(n,e,t){var a=e/8|0;return(n[a]|n[a+1]<<8)>>(e&7)&t},Ca=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Ma=function(n){return(n+7)/8|0},Cn=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new ue(n.subarray(e,t))};var Ao=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Oe=function(n,e,t){var a=new Error(e||Ao[n]);if(a.code=n,Error.captureStackTrace&&Error.captureStackTrace(a,Oe),!t)throw a;return a},$o=function(n,e,t,a){var s=n.length,r=a?a.length:0,l=s*8,c=!t,h=e.i,d=c||h!=2,u=e.f||0,m=e.p||0,p=e.b||0,b=e.l,v=e.d,f=e.m,w=e.n;if(!s||u&&!b)return c?new ue(0):t.subarray(0,e.b||0);c&&(t=new ue(s*3));var U=function(wn){var yn=t.length;if(wn>yn){var qn=new ue(Math.max(yn*2,wn));qn.set(t),t=qn}};do{if(!b){u=bt(n,m,1);var G=bt(n,m+1,3);if(m+=3,G)if(G==1)b=xo,v=So,f=9,w=5;else if(G==2){var ie=bt(n,m,31)+257,le=bt(n,m+10,15)+4,Z=ie+bt(n,m+5,31)+1;m+=14;for(var ae=new ue(Z),Y=new ue(19),ce=0;ce<le;++ce)Y[ja[ce]]=bt(n,m+ce*3,7);m+=le*3;for(var De=Ea(Y),jt=(1<<De)-1,Xe=xt(Y,De,1),ce=0;ce<Z;){var Ye=Xe[bt(n,m,jt)];m+=Ye&15;var J=Ye>>4;if(J<16)ae[ce++]=J;else{var qe=0,fe=0;for(J==16?(fe=3+bt(n,m,3),m+=2,qe=ae[ce-1]):J==17?(fe=3+bt(n,m,7),m+=3):J==18&&(fe=11+bt(n,m,127),m+=7);fe--;)ae[ce++]=qe}}var Je=ae.subarray(0,ie),_e=ae.subarray(ie);f=Ea(Je),w=Ea(_e),b=xt(Je,f,1),v=xt(_e,w,1)}else Oe(1);else{var J=Ma(m)+4,re=n[J-4]|n[J-3]<<8,V=J+re;if(V>s){h&&Oe(0);break}d&&U(p+re),t.set(n.subarray(J,Math.min(V,J+t.length-p)),p),e.b=p+=re,e.p=m=V*8,e.f=u;continue}if(m>l){h&&Oe(0);break}}d&&U(p+131072);for(var bn=(1<<f)-1,ot=(1<<w)-1,At=m;;At=m){var qe=b[Ca(n,m)&bn],et=qe>>4;if(m+=qe&15,m>l){h&&Oe(0);break}if(qe||Oe(2),et<256)t[p++]=et;else if(et==256){At=m,b=null;break}else{var tt=et-254;if(et>264){var ce=et-257,ge=aa[ce];tt=bt(n,m,(1<<ge)-1)+Gs[ce],m+=ge}var vt=v[Ca(n,m)&ot],tn=vt>>4;vt||Oe(3),m+=vt&15;var _e=vo[tn];if(tn>3){var ge=sa[tn];_e+=Ca(n,m)&(1<<ge)-1,m+=ge}if(m>l){h&&Oe(0);break}d&&U(p+131072);var nn=p+tt;if(p<_e){var Ln=r-_e,Mn=Math.min(_e,nn);for(Ln+p<0&&Oe(3);p<Mn;++p)t[p]=a[Ln+p]}for(;p<nn;++p)t[p]=t[p-_e]}}e.l=b,e.p=At,e.b=p,e.f=u,b&&(u=1,e.m=f,e.d=v,e.n=w)}while(!u&&(d||p<t.length));return p!=t.length&&c?Cn(t,0,p):t.subarray(0,p)},Ct=function(n,e,t){t<<=e&7;var a=e/8|0;n[a]|=t,n[a+1]|=t>>8},An=function(n,e,t){t<<=e&7;var a=e/8|0;n[a]|=t,n[a+1]|=t>>8,n[a+2]|=t>>16},Ia=function(n,e){for(var t=[],a=0;a<n.length;++a)n[a]&&t.push({s:a,f:n[a]});var s=t.length,r=t.slice();if(s<=1){var l=s&&t[0].s,c=new ue(l+1);return c[l]=1,{t:c,l:1}}t.sort(function(ie,le){return ie.f-le.f}),t.push({s:-1,f:25001});var h=t[0],d=t[1],u=0,m=1,p=2;for(t[0]={s:-1,f:h.f+d.f,l:h,r:d};m!=s-1;)h=t[t[u].f<t[p].f?u++:p++],d=t[u!=m&&t[u].f<t[p].f?u++:p++],t[m++]={s:-1,f:h.f+d.f,l:h,r:d};for(var b=r[0].s,a=1;a<s;++a)r[a].s>b&&(b=r[a].s);var v=new at(b+1),f=Oa(t[m-1],v,0);if(f>e){var a=0,w=0,U=f-e,G=1<<U;for(r.sort(function(le,Z){return v[Z.s]-v[le.s]||le.f-Z.f});a<s;++a){var J=r[a].s;if(v[J]>e)w+=G-(1<<f-v[J]),v[J]=e;else break}for(w>>=U;w>0;){var re=r[a].s;v[re]<e?w-=1<<e-v[re]++-1:++a}for(;a>=0&&w;--a){var V=r[a].s;v[V]==e&&(--v[V],++w)}f=e}return{t:new ue(v),l:f}},Oa=function(n,e,t){return n.s==-1?Math.max(Oa(n.l,e,t+1),Oa(n.r,e,t+1)):e[n.s]=t},_s=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new at(++e),a=0,s=n[0],r=1,l=function(h){t[a++]=h},c=1;c<=e;++c)if(n[c]==s&&c!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)l(32754);r>2&&(l(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(l(s),--r;r>6;r-=6)l(8304);r>2&&(l(r-3<<5|8208),r=0)}for(;r--;)l(s);r=1,s=n[c]}return{c:t.subarray(0,a),n:e}},$n=function(n,e){for(var t=0,a=0;a<e.length;++a)t+=n[a]*e[a];return t},Js=function(n,e,t){var a=t.length,s=Ma(e+2);n[s]=a,n[s+1]=a>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<a;++r)n[s+r+4]=t[r];return(s+4+a)*8},Ds=function(n,e,t,a,s,r,l,c,h,d,u){Ct(e,u++,t),++s[256];for(var m=Ia(s,15),p=m.t,b=m.l,v=Ia(r,15),f=v.t,w=v.l,U=_s(p),G=U.c,J=U.n,re=_s(f),V=re.c,ie=re.n,le=new at(19),Z=0;Z<G.length;++Z)++le[G[Z]&31];for(var Z=0;Z<V.length;++Z)++le[V[Z]&31];for(var ae=Ia(le,7),Y=ae.t,ce=ae.l,De=19;De>4&&!Y[ja[De-1]];--De);var jt=d+5<<3,Xe=$n(s,Lt)+$n(r,En)+l,Ye=$n(s,p)+$n(r,f)+l+14+3*De+$n(le,Y)+2*le[16]+3*le[17]+7*le[18];if(h>=0&&jt<=Xe&&jt<=Ye)return Js(e,u,n.subarray(h,h+d));var qe,fe,Je,_e;if(Ct(e,u,1+(Ye<Xe)),u+=2,Ye<Xe){qe=xt(p,b,0),fe=p,Je=xt(f,w,0),_e=f;var bn=xt(Y,ce,0);Ct(e,u,J-257),Ct(e,u+5,ie-1),Ct(e,u+10,De-4),u+=14;for(var Z=0;Z<De;++Z)Ct(e,u+3*Z,Y[ja[Z]]);u+=3*De;for(var ot=[G,V],At=0;At<2;++At)for(var et=ot[At],Z=0;Z<et.length;++Z){var tt=et[Z]&31;Ct(e,u,bn[tt]),u+=Y[tt],tt>15&&(Ct(e,u,et[Z]>>5&127),u+=et[Z]>>12)}}else qe=ko,fe=Lt,Je=To,_e=En;for(var Z=0;Z<c;++Z){var ge=a[Z];if(ge>255){var tt=ge>>18&31;An(e,u,qe[tt+257]),u+=fe[tt+257],tt>7&&(Ct(e,u,ge>>23&31),u+=aa[tt]);var vt=ge&31;An(e,u,Je[vt]),u+=_e[vt],vt>3&&(An(e,u,ge>>5&8191),u+=sa[vt])}else An(e,u,qe[ge]),u+=fe[ge]}return An(e,u,qe[256]),u+fe[256]},Po=new La([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Eo=new ue(0),Co=function(n,e,t,a,s,r){var l=r.z==null?n.length:r.z,c=new ue(a+l+5*(1+Math.ceil(l/7e3))+s),h=c.subarray(a,c.length-s),d=r.l,u=(r.r||0)&7,m=r.w||0;if(e){u&&(h[0]=r.r>>3);for(var p=Po[e-1],b=p>>13,v=p&8191,f=(1<<t)-1,w=r.p||new at(32768),U=r.h||new at(f+1),G=Math.ceil(t/3),J=2*G,re=function(ka){return(n[ka]^n[ka+1]<<G^n[ka+2]<<J)&f},V=new La(25e3),ie=new at(288),le=new at(32),Z=0,ae=0,Y=r.i||0,ce=0,De=m;Y+2<l;++Y){var jt=re(Y),Xe=Y&32767,Ye=U[jt];if(w[Xe]=Ye,U[jt]=Xe,m<=Y){var qe=l-Y;if((Z>7e3||ce>24576)&&(qe>423||!d)){u=Ds(n,h,0,V,ie,le,ae,ce,De,Y-De,u),ce=Z=ae=0,De=Y;for(var fe=0;fe<286;++fe)ie[fe]=0;for(var fe=0;fe<30;++fe)le[fe]=0}var Je=2,_e=0,bn=v,ot=Xe-Ye&32767;if(qe>2&&jt==re(Y-ot))for(var At=Math.min(b,qe)-1,et=Math.min(32767,Y),tt=Math.min(258,qe);ot<=et&&--bn&&Xe!=Ye;){if(n[Y+Je]==n[Y+Je-ot]){for(var ge=0;ge<tt&&n[Y+ge]==n[Y+ge-ot];++ge);if(ge>Je){if(Je=ge,_e=ot,ge>At)break;for(var vt=Math.min(ot,ge-2),tn=0,fe=0;fe<vt;++fe){var nn=Y-ot+fe&32767,Ln=w[nn],Mn=nn-Ln&32767;Mn>tn&&(tn=Mn,Ye=nn)}}}Xe=Ye,Ye=w[Xe],ot+=Xe-Ye&32767}if(_e){V[ce++]=268435456|Wa[Je]<<18|qs[_e];var wn=Wa[Je]&31,yn=qs[_e]&31;ae+=aa[wn]+sa[yn],++ie[257+wn],++le[yn],m=Y+Je,++Z}else V[ce++]=n[Y],++ie[n[Y]]}}for(Y=Math.max(Y,m);Y<l;++Y)V[ce++]=n[Y],++ie[n[Y]];u=Ds(n,h,d,V,ie,le,ae,ce,De,Y-De,u),d||(r.r=u&7|h[u/8|0]<<3,u-=7,r.h=U,r.p=w,r.i=Y)}else{for(var qn=Math.max(l,m+d),Y=m;Y<qn;Y+=65535){var va=Y+65535;va>=l&&(h[u/8|0]=d,va=l),u=Js(h,u+1,n.subarray(Y,va))}r.i=l}return Cn(c,0,a+Ma(u)+s)},Io=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,a=9;--a;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),jo=function(){var n=-1;return{p:function(e){for(var t=n,a=0;a<e.length;++a)t=Io[t&255^e[a]]^t>>>8;n=t},d:function(){return~n}}};var Wo=function(n,e,t,a,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),l=new ue(r.length+n.length);l.set(r),l.set(n,r.length),n=l,s.w=r.length}return Co(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,a,s)},qa=function(n,e){var t={};for(var a in n)t[a]=n[a];for(var a in e)t[a]=e[a];return t};var kt=function(n,e){return n[e]|n[e+1]<<8},ut=function(n,e){return(n[e]|n[e+1]<<8|n[e+2]<<16|n[e+3]<<24)>>>0},Pn=function(n,e){return ut(n,e)+ut(n,e+4)*4294967296},Ie=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},Ft=function(n,e,t){for(;t;++e)t-=n[e]=t%256,t/=256};function _a(n,e){return Wo(n,e||{},0,0)}function Da(n,e){return $o(n,{i:2},e&&e.out,e&&e.dictionary)}var Vs=function(n,e,t,a){for(var s in n){var r=n[s],l=e+s,c=a;Array.isArray(r)&&(c=qa(a,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[l]=[r,c]:(t[l+="/"]=[new ue(0),c],Vs(r,l,t,a))}},Bs=typeof TextEncoder<"u"&&new TextEncoder,Na=typeof TextDecoder<"u"&&new TextDecoder,Ro=0;try{Na.decode(Eo,{stream:!0}),Ro=1}catch{}var Oo=function(n){for(var e="",t=0;;){var a=n[t++],s=(a>127)+(a>223)+(a>239);if(t+s>n.length)return{s:e,r:Cn(n,t-1)};s?s==3?(a=((a&15)<<18|(n[t++]&63)<<12|(n[t++]&63)<<6|n[t++]&63)-65536,e+=String.fromCharCode(55296|a>>10,56320|a&1023)):s&1?e+=String.fromCharCode((a&31)<<6|n[t++]&63):e+=String.fromCharCode((a&15)<<12|(n[t++]&63)<<6|n[t++]&63):e+=String.fromCharCode(a)}};function ta(n,e){if(e){for(var t=new ue(n.length),a=0;a<n.length;++a)t[a]=n.charCodeAt(a);return t}if(Bs)return Bs.encode(n);for(var s=n.length,r=new ue(n.length+(n.length>>1)),l=0,c=function(u){r[l++]=u},a=0;a<s;++a){if(l+5>r.length){var h=new ue(l+8+(s-a<<1));h.set(r),r=h}var d=n.charCodeAt(a);d<128||e?c(d):d<2048?(c(192|d>>6),c(128|d&63)):d>55295&&d<57344?(d=65536+((d&1023)<<10)|n.charCodeAt(++a)&1023,c(240|d>>18),c(128|d>>12&63),c(128|d>>6&63),c(128|d&63)):(c(224|d>>12),c(128|d>>6&63),c(128|d&63))}return Cn(r,0,l)}function na(n,e){if(e){for(var t="",a=0;a<n.length;a+=16384)t+=String.fromCharCode.apply(null,n.subarray(a,a+16384));return t}else{if(Na)return Na.decode(n);var s=Oo(n),r=s.s,t=s.r;return t.length&&Oe(8),r}}var No=function(n,e){return e+30+kt(n,e+26)+kt(n,e+28)},Fo=function(n,e,t){return e?na(n):t?t(n):na(n,!0)},Lo=function(n){return new Date((n>>25)+1980,(n>>21&15)-1,n>>16&31,n>>11&31,n>>5&63,(n&31)<<1)},Mo=function(n,e,t){var a=kt(n,e+28),s=kt(n,e+30),r=Fo(n.subarray(e+46,e+46+a),kt(n,e+8)&2048,t),l=e+46+a,c=qo(n,l,s,ut(n,e+20),ut(n,e+24),ut(n,e+42)),h=c[0],d=c[1],u=c[2];return[kt(n,e+10),Lo(ut(n,e+12)),h,d,r,l+s+kt(n,e+32),ut(n,e+38),u]},qo=function(n,e,t,a,s,r){var l=a==4294967295,c=s==4294967295,h=r==4294967295,d=e+t,u=l+c+h;if(u){for(;e+4<d;e+=4+kt(n,e+2))if(kt(n,e)==1)return[l?Pn(n,e+4+8*c):a,c?Pn(n,e+4):s,h?Pn(n,e+4+8*(c+l)):r,1]}return[a,s,r,0]},Zs=function(n){var e=0;if(n)for(var t in n){var a=n[t].length;e+=a+4}return e>65535&&Oe(9),e},Fa=function(n,e,t){return Math.max(n,e,t)>4294967295?t<0?20:28:0},zs=function(n,e,t,a,s,r,l,c){var h=a.length,d=c&&c.length,u=t.extra,m=t.size;u&&u[1]&&Oe(9),Ie(n,e,l>=0?33639248:67324752),e+=4,l>=0&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression,n[e++]=t.compression>>8;var p=new Date(t.mtime==null?Date.now():t.mtime),b=p.getFullYear()-1980;if((b<0||b>119)&&Oe(10),Ie(n,e,b<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),e+=4,r>=0){var v=Fa(m,r,l);if(v){var f=new ue(v-4);u=qa(u||{},{1:f}),Ft(f,0,m),Ft(f,8,r),l>=0&&(Ft(f,16,l),l=4294967295),m=r=4294967295}Ie(n,e,t.crc),Ie(n,e+4,r),Ie(n,e+8,m)}Ie(n,e+12,h),Ie(n,e+14,Zs(u)),e+=16,l>=0&&(Ie(n,e,d),Ie(n,e+6,t.attrs),Ie(n,e+10,l),e+=14),n.set(a,e),e+=h;for(var w in u){var U=u[w],G=U.length;Ie(n,e,+w),Ie(n,e+2,G),n.set(U,e+4),e+=4+G}return d&&(n.set(c,e),e+=d),e},_o=function(n,e){return n>65535||e>4294967295?98:22},Do=function(n,e,t,a,s,r){(a>65535||r>4294967295)&&(Ie(n,e,101075792),n[e+4]=44,n[e+12]=n[e+14]=45,Ft(n,e+24,a),Ft(n,e+32,a),Ft(n,e+40,s),Ft(n,e+48,r),Ie(n,e+56,117853008),Ft(n,e+64,e+t),n[e+72]=1,a=65535,s=r=4294967295,e+=76),Ie(n,e,101010256),Ie(n,e+8,a),Ie(n,e+10,a),Ie(n,e+12,s),Ie(n,e+16,r)};function Ks(n,e){e||(e={});var t=Object.create(null),a=[];Vs(n,"",t,e);var s=0,r=0;for(var l in t){var c=t[l],h=c[0],d=c[1],u=d.level==0?0:8,m=ta(l),p=m.length,b=d.comment,v=b&&ta(b),f=v?v.length:0,w=Zs(d.extra);p>65535&&Oe(11),f>65535&&Oe(15);var U=u?_a(h,d):h,G=U.length,J=jo();J.p(h),a.push(qa(d,{size:h.length,crc:J.d(),c:U,f:m,m:v,u:p!=l.length||v&&b.length!=f,o:s,compression:u}));var re=30+p+w+Fa(h.length,G,-1)+G;r+=re+46+p+w+Fa(h.length,G,s)+f,s+=re}for(var V=new ue(r+_o(a.length,s)),ie=s,le=r-s,Z=0;Z<a.length;++Z){var m=a[Z];V.set(m.c,zs(V,m.o,m,m.f,m.u,m.c.length,-1)),s=zs(V,s,m,m.f,m.u,m.c.length,m.o,m.m)}return Do(V,s,0,a.length,le,ie),V}function ia(n,e){for(var t=Object.create(null),a=n.length,s=a-22;ut(n,s)!=101010256;--s)(s<0||a-s>65558)&&Oe(13);var r=kt(n,s+8),l=ut(n,s+16);if(ut(n,s-20)==117853008){var c=Pn(n,s-12);ut(n,c)==101075792&&(r=ut(n,c+32),l=Pn(n,c+48))}if(!r)return t;for(var h=e&&e.filter,d=e&&e.filenameDecoder,u=0;u<r;++u){var m=Mo(n,l,d),p=m[0],b=m[1],v=m[2],f=m[3],w=m[4],U=m[5],G=m[6],J=m[7],re=No(n,J);l=U,(l>a||re+v>a||p==8&&f>v*1032)&&Oe(13),(!h||h({name:w,compression:p,mtime:b,attrs:G,size:v,originalSize:f}))&&(p?p==8?t[w]=Da(n.subarray(re,re+v),{out:new ue(f)}):Oe(14,"unknown compression type "+p):t[w]=Cn(n,re,re+v))}return t}async function oa(n){let e={};for(let t of await F.list(ke(n.id)))t.dir?e[t.path+"/"]=new Uint8Array(0):e[t.path]=ft(await F.readB64(`${ke(n.id)}/${t.path}`));return rt(Ks(e,{level:6}))}async function Qs(n,e){let t=0,a=ia(ft(e),{filter:h=>{if(h.name.endsWith("/")||h.name.startsWith("__MACOSX/")||/(^|\/)(\.git|node_modules|__pycache__)\//.test(h.name))return!1;if(t+=h.originalSize,t>15e7)throw new Error("zip-large");return!0}}),s=Object.keys(a);if(!s.length)throw new Error("zip-empty");let r=s[0].split("/")[0]+"/",l=s.every(h=>h.startsWith(r)&&h.length>r.length)?r.length:0,c={};for(let h of s){let d=h.slice(l).replaceAll("\\","/");rn(d)||(c[d]={b64:rt(a[h])})}if(!Object.keys(c).length)throw new Error("zip-empty");return gt(n.replace(/\.zip$/i,"")||"Project",c["index.html"]?"web":"code",c)}var In=n=>({"name-empty":i("Type a name"),"name-long":i("This name is too long"),"name-bad":i("These characters cannot be used in a name")})[rn(n)]||"",Ba=()=>i("That name is already used"),zo=n=>n.includes("/")?n.slice(0,n.lastIndexOf("/")+1):"",Ho=new Set(["Flowchart","Classes","Types","Charts","Playground","Animation","Three screens","Notebook","ER diagram","Table designer","Practice","Two views","Settings","Algorithms","Form","CRUD","Contest","Code maker","API tester","Window","Drawing"]),Tt=()=>window.innerWidth>=900,ra=class{constructor(e,t){this.p=e,this.app=t,this.files=new Map,this.tabs=[],this.active=null,this.saveTimer=0,this.liveTimer=0,this.pane="console",this.size="fit",this.preset="",this.lastRun=null,this.dead=!1,this.onRepl=a=>this.repl(a),this.con=new dn({onAnswer:a=>{let s=we();s&&s.answer(a)},onRepl:this.onRepl,onLine:a=>this.jump(a),onAI:a=>this.askAI(a)}),this.host=o("div",{class:"ed-host"}),this.tip=new Bn,this.codeText=new Map,this.tabBar=o("div",{class:"tabs",role:"tablist","aria-label":i("Open files")}),this.explorer=o("aside",{class:"explorer","aria-label":i("Files")}),this.paneBar=o("div",{class:"pane-bar"}),this.paneBody=o("div",{class:"pane-body"}),this.panel=o("section",{class:"panel","aria-label":i("Output")},this.paneBar,this.paneBody),this.panel.hidden=!0,this.keys=this.keyRow(),this.statusBar=o("div",{class:"status",dir:"ltr"}),this.work=o("div",{class:"work"},o("div",{class:"code-side"},this.tabBar,this.host,this.tip.el,this.keys),this.divider(),this.panel),this.el=o("div",{class:"ide"},this.explorer,this.work,this.statusBar),this.onMessage=a=>this.fromPreview(a),window.addEventListener("message",this.onMessage),this.onResize=()=>this.layout(),window.addEventListener("resize",this.onResize),this.layout()}async open(){await this.reload();let e=this.p.last&&this.files.has(this.p.last)?this.p.last:["main.py","index.php","index.html","script.js",...ln.map(a=>ne[a].main),"practice.sql"].find(a=>this.files.has(a))||[...this.files.keys()].filter(ct).sort()[0],t=(this.p.tabs||[]).filter(a=>this.files.has(a)&&a!==e).slice(0,5);for(let a of t)await this.openFile(a,!1);e?await this.openFile(e):this.draw()}async reload(){this.files.clear(),this.codeText.clear();for(let e of await F.list(ke(this.p.id)))this.files.set(e.path,e);this.drawExplorer()}destroy(){this.dead=!0,this.stop(),this.saveNow(),this.chrome&&this.chrome.end(),window.removeEventListener("message",this.onMessage),window.removeEventListener("resize",this.onResize),this.view&&this.view.destroy(),this.el.remove()}layout(){this.el.classList.toggle("wide",Tt()),this.el.classList.toggle("split",Tt()&&O.split),Tt()&&O.split&&this.panel.hidden&&this.tabs.length&&this.showPane(this.pane)}path(e){return`${ke(this.p.id)}/${e}`}tab(e){return this.tabs.find(t=>t.path===e)}text(e){let t=this.tab(e);return t?t===this.active&&this.view?this.view.state.doc.toString():t.state.doc.toString():null}async read(e){let t=this.text(e);return t!==null?t:F.read(this.path(e))}stateOf(e,t){return Hn(t,e.path,{onEdit:()=>this.edited(e),onMove:()=>this.drawStatus(),keys:this.bindings(),typed:ye(e.path)==="ts"?this.typedFor(e.path):null})}typedFor(e){return{path:e,tip:this.tip,web:()=>this.isSite(),files:()=>this.codeFiles()}}isSite(){return[...this.files.keys()].some(e=>/\.html?$/i.test(e))}async codeFiles(){let e={},t=[...this.files.values()].filter(a=>!a.dir&&xs(a.path)&&(a.size||0)<4e5).slice(0,150);for(let a of t){let s=this.text(a.path);if(s===null&&(s=this.codeText.get(a.path),s===void 0)){try{s=await F.read(this.path(a.path))}catch{continue}this.codeText.set(a.path,s)}e[a.path]=s}return e}async openFile(e,t=!0){let a=this.tab(e);if(!a){if(!ct(e)){this.viewBinary(e);return}if((this.files.get(e)||{}).size>15e5){C(i("This file is too large to edit here"),"bad");return}let s=await F.read(this.path(e));if(this.dead)return;a={path:e,dirty:!1,state:null},a.state=this.stateOf(a,s),this.tabs.push(a)}t&&this.show(a)}show(e){this.active&&this.view&&(this.active.state=this.view.state),this.active=e,this.view?this.view.setState(e.state):this.view=Un(this.host,e.state),this.onShow&&setTimeout(()=>{this.onShow&&!this.dead&&this.onShow()},0);let t=ye(e.path);if(t!==this.keyLang){this.keyLang=t;let s=this.keyRow();this.keys.replaceWith(s),this.keys=s}Gn(this.view,e.path);let a=t==="ts"&&!O.low;this.tip.show(a),a&&this.tip.later(this.view,this.typedFor(e.path)),this.p.last=e.path,this.p.tabs=this.tabs.map(s=>s.path),on("meta/last",()=>nt()),this.draw(),this.app.header()}async closeTab(e){await this.save(e);let t=this.tabs.indexOf(e);if(!(t<0))if(this.tabs.splice(t,1),this.active===e){let a=this.tabs[Math.min(t,this.tabs.length-1)];this.active=null,a?this.show(a):(this.view.destroy(),this.view=null,this.tip.show(!1),this.draw())}else this.draw()}edited(e){this.liveCss&&this.frameOn&&/\.css$/i.test(e.path)&&(clearTimeout(this.cssTimer),this.cssTimer=setTimeout(()=>import("./part-ZXTDLQAD.js").then(t=>t.liveEdit(this)),60)),this.toolDraw&&this.pane==="tool"&&!this.panel.hidden&&(clearTimeout(this.toolTimer),this.toolTimer=setTimeout(()=>{if(!this.dead&&this.toolDraw&&this.active===e)try{this.toolDraw()}catch{}},600)),e.dirty||(e.dirty=!0,this.drawTabs()),dt&&this.marked&&(this.marked=!1),clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.saveNow().then(()=>this.live()),700),this.drawStatus()}async save(e){if(!e||!e.dirty)return;let t=this.text(e.path);e.dirty=!1;try{await on(this.path(e.path),()=>F.write(this.path(e.path),t)),this.codeText.set(e.path,t);let a=this.files.get(e.path)||{path:e.path};a.size=t.length,this.files.set(e.path,a);let s=Date.now();s-(e.snap||0)>12e4&&(e.snap=s,Rt(this.p.id,e.path,t,"auto")),s-this.p.updated>5e3&&ms(this.p),this.chrome&&this.chrome.saved()}catch(a){e.dirty=!0,C(i("Not saved: {why}",{why:a.message}),"bad")}this.dead||this.drawTabs()}saveNow(){return clearTimeout(this.saveTimer),Promise.all(this.tabs.map(e=>this.save(e)))}async keep(){await this.saveNow(),this.active&&await Rt(this.p.id,this.active.path,this.text(this.active.path),"manual"),C(i("Saved"))}viewBinary(e){let t=this.files.get(e),a=/\.(png|jpe?g|gif|webp|bmp|ico)$/i.test(e),s=o("div",{class:"center"},o("p",{class:"muted"},a?i("Opening..."):i("This file type cannot be edited here.")));he(e.split("/").pop(),s,[{label:i("Share"),run:()=>{this.shareOne(e)}}]),a&&t.size<8e6&&F.readB64(this.path(e)).then(r=>{let l=e.split(".").pop().toLowerCase();s.replaceChildren(o("img",{class:"bin-img",src:`data:image/${l==="jpg"?"jpeg":l};base64,${r}`,alt:e}),o("p",{class:"muted"},`${Math.ceil(t.size/1024)} KB`))})}draw(){this.drawTabs(),this.drawExplorer(),this.drawStatus(),this.host.classList.toggle("empty",!this.active);let e=this.host.querySelector(".ed-empty");e&&e.remove(),this.active||this.host.append(o("div",{class:"ed-empty"},o("p",null,i("No file is open.")),o("button",{class:"btn primary",type:"button",onclick:()=>this.newFile()},i("Create a file"))))}drawTabs(){z(this.tabBar,Tt()?null:be("folder",i("Files"),()=>this.openExplorer(),{class:"tab-files"}),o("div",{class:"tab-scroll"},this.tabs.map(t=>o("div",{class:"tab"+(t===this.active?" on":""),role:"presentation"},o("button",{type:"button",role:"tab","aria-selected":String(t===this.active),onclick:()=>this.show(t),title:t.path},t.path.split("/").pop(),t.dirty?o("span",{class:"dot","aria-label":i("not saved yet")}):null),o("button",{type:"button",class:"tab-x","aria-label":i("Close {name}",{name:t.path}),onclick:()=>this.closeTab(t)},R("close",15))))),be("plus",i("New file"),()=>this.newFile()));let e=this.tabBar.querySelector(".tab.on");e&&e.scrollIntoView({inline:"nearest",block:"nearest"})}drawStatus(){if(!this.active||!this.view){z(this.statusBar,o("span",null,this.p.name));return}let e=this.view.state,t=e.selection.main.head,a=e.doc.lineAt(t),s=`${i("Line")} ${a.number}, ${i("column")} ${t-a.from+1}`;z(this.statusBar,o("span",null,Jt[ye(this.active.path)]),o("span",null,s),this.p.git?o("button",{type:"button",class:"status-btn",onclick:()=>this.app.git(this)},R("git",14),this.p.git.branch):null,o("span",{class:"grow"}),o("span",{class:"brand-mini"},"Ibtidaa Tech"))}tree(){let e={dirs:new Map,files:[]};for(let t of[...this.files.values()].sort((a,s)=>a.path.localeCompare(s.path,void 0,{numeric:!0}))){let a=t.path.split("/"),s=e,r=t.dir?a.length:a.length-1;for(let l=0;l<r;l++)s.dirs.has(a[l])||s.dirs.set(a[l],{dirs:new Map,files:[],path:a.slice(0,l+1).join("/")}),s=s.dirs.get(a[l]);t.dir||s.files.push(t)}return e}drawExplorer(e=this.explorer,t=()=>{}){this.openDirs=this.openDirs||new Set;let a=s=>[...[...s.dirs].map(([r,l])=>o("div",{class:"tree-dir"},o("div",{class:"tree-row"},o("button",{type:"button",class:"tree-name","aria-expanded":String(!this.openDirs.has("-"+l.path)),onclick:()=>{let c="-"+l.path;this.openDirs.has(c)?this.openDirs.delete(c):this.openDirs.add(c),this.drawExplorer(e,t)}},R(this.openDirs.has("-"+l.path)?"next":"down",14),R("folder",17),r),be("more",i("Options for {name}",{name:r}),()=>this.dirMenu(l.path))),this.openDirs.has("-"+l.path)?null:o("div",{class:"tree-in"},a(l)))),...s.files.map(r=>o("div",{class:"tree-row"+(this.active&&this.active.path===r.path?" on":"")},o("button",{type:"button",class:"tree-name",onclick:()=>{this.openFile(r.path),t()}},R("file",17),r.path.split("/").pop()),be("more",i("Options for {name}",{name:r.path}),()=>this.fileMenu(r.path))))];z(e,o("div",{class:"exp-head"},o("h2",null,this.p.name),be("file",i("New file"),()=>this.newFile()),be("folder",i("New folder"),()=>this.newFolder()),be("upload",i("Add a file from this phone"),()=>this.importFile())),this.files.size?o("div",{class:"tree"},a(this.tree())):o("p",{class:"muted pad"},i("This project is empty. Create a file to begin."))),this.sheetDraw=e===this.explorer?this.sheetDraw:()=>this.drawExplorer(e,t),e===this.explorer&&this.sheetDraw&&this.sheetDraw()}openExplorer(){let e=o("aside",{class:"drawer files","aria-label":i("Files"),tabindex:"-1"}),t=vn(e,{side:"left",onClose:()=>{this.sheetDraw=null}});this.drawExplorer(e,()=>t.close())}keyRow(){let e=ne[this.active&&ye(this.active.path)],t=e&&e.keys||["Tab","(",")","[","{",'"',"'",":","=",";","<",">","/","_","#","+","-","*","!","&","|","%",",",".","$","`","\\"],a=(s,r,l,c)=>o("button",{type:"button",class:"key"+(c?" big":""),"aria-label":r||s,onpointerdown:h=>h.preventDefault(),onclick:()=>this.view&&As(this.view,s)},l?R(l,18):s);return o("div",{class:"keyrow",role:"toolbar","aria-label":i("Coding keys"),dir:"ltr"},a("Undo",i("Undo"),"undo"),a("Redo",i("Redo"),"redo"),t.map(s=>a(s,s==="Tab"?i("Tab"):"",null,s==="Tab")),a("Left",i("Left"),"back"),a("Right",i("Right"),"next"),a("Up",i("Up"),"up"),a("Down",i("Down"),"down"),a("Comment",i("Comment line"),"info"),a("Suggest",i("Suggestions"),"bulb"))}divider(){let e=o("div",{class:"divider",role:"separator",tabindex:"0","aria-label":i("Resize output")}),t=a=>{this.ratio=Math.max(.15,Math.min(.85,a)),this.work.style.setProperty("--ratio",this.ratio)};return e.addEventListener("pointerdown",a=>{e.setPointerCapture(a.pointerId),this.el.classList.add("dragging");let s=l=>{let c=this.work.getBoundingClientRect();t(this.el.classList.contains("split")?(c.right-l.clientX)/c.width:(c.bottom-l.clientY)/c.height)},r=()=>{e.removeEventListener("pointermove",s),this.el.classList.remove("dragging")};e.addEventListener("pointermove",s),e.addEventListener("pointerup",r,{once:!0}),e.addEventListener("pointercancel",r,{once:!0})}),e.addEventListener("keydown",a=>{let s={ArrowUp:.05,ArrowLeft:.05,ArrowDown:-.05,ArrowRight:-.05}[a.key];s&&(a.preventDefault(),t((this.ratio||.5)+s))}),e}async newFile(e=this.active?zo(this.active.path):"",t=""){let a=await Dt(i("New file"),i("File name, for example main.py"),e+t,i("Create"),i("Cancel"),r=>In(r)||(this.files.has(r)?Ba():""));if(!a)return;let s=/\.html?$/i.test(a)?`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My page</title>
</head>
<body>

</body>
</html>
`:"";await this.try(async()=>{await F.write(this.path(a),s),await this.reload(),await this.openFile(a)})}async newFolder(e=""){let t=await Dt(i("New folder"),i("Folder name"),e,i("Create"),i("Cancel"),a=>In(a)||([...this.files.keys()].some(s=>s===a||s.startsWith(a+"/"))?Ba():""));t&&await this.try(async()=>{await F.mkdir(this.path(t)),await this.reload()})}async importFile(e=""){await this.try(async()=>{let t=await zt();if(!t)return;let a=e+t.name.replace(/[\\/:*?"<>|]/g,"_"),s=1,r=a;for(;this.files.has(a);){let l=r.lastIndexOf(".");a=l>0?`${r.slice(0,l)}-${s++}${r.slice(l)}`:`${r}-${s++}`}await F.writeB64(this.path(a),t.data),await this.reload(),C(i("Added {name}",{name:a})),ct(a)&&await this.openFile(a)})}async try(e){try{await e()}catch(t){C(t.message,"bad")}}dirMenu(e){an(e,[{icon:"file",label:i("New file here"),run:()=>this.newFile(e+"/")},{icon:"upload",label:i("Add a file from this phone"),run:()=>this.importFile(e+"/")},{icon:"edit",label:i("Rename"),run:()=>this.rename(e,!0)},{icon:"trash",label:i("Delete"),danger:!0,run:()=>this.remove(e,!0)}])}fileMenu(e){an(e,[{icon:"edit",label:i("Rename"),run:()=>this.rename(e)},{icon:"copy",label:i("Duplicate"),run:()=>this.duplicate(e)},ct(e)?{icon:"clock",label:i("Version history"),run:()=>this.history(e)}:null,{icon:"share",label:i("Share this file"),run:()=>this.shareOne(e)},{icon:"save",label:i("Save to this phone"),run:()=>this.saveOne(e)},{icon:"trash",label:i("Delete"),danger:!0,run:()=>this.remove(e)}])}async rename(e,t){let a=await Dt(i("Rename"),i("New name"),e,i("Rename"),i("Cancel"),s=>In(s)||(s!==e&&[...this.files.keys()].some(r=>r===s||r.startsWith(s+"/"))?Ba():""));!a||a===e||await this.try(async()=>{await this.saveNow(),await F.move(this.path(e),this.path(a));for(let s of[...this.tabs]){let r=s.path===e?a:t&&s.path.startsWith(e+"/")?a+s.path.slice(e.length):null;if(!r)continue;let l=this.text(s.path);s.path=r,s.state=this.stateOf(s,l),s===this.active&&(this.active=null,this.view.setState(s.state),this.active=s,Gn(this.view,r),this.p.last=r)}await this.reload(),this.draw(),this.app.header(),nt()})}async duplicate(e){await this.try(async()=>{await this.saveNow();let t=e.lastIndexOf("."),a=t>e.lastIndexOf("/")+1?t:e.length,s=1,r;do r=`${e.slice(0,a)}-copy${s>1?s:""}${e.slice(a)}`,s++;while(this.files.has(r));await F.copy(this.path(e),this.path(r)),await this.reload(),await this.openFile(r)})}async remove(e,t){await mt(i("Delete {name}?",{name:e}),t?i("The folder and everything inside it will be deleted."):i("The file will be deleted from this project."),i("Delete"),i("Cancel"),!0)&&await this.try(async()=>{for(let a of this.tabs.filter(s=>s.path===e||t&&s.path.startsWith(e+"/")))t||await Rt(this.p.id,a.path,this.text(a.path),"delete"),a.dirty=!1,await this.closeTab(a);await F.remove(this.path(e)),await this.reload(),C(i("Deleted"))})}async shareOne(e){await this.try(async()=>{await this.saveNow(),await Wt(e.split("/").pop(),ct(e)?"text/plain":"application/octet-stream",await F.readB64(this.path(e)))})}async saveOne(e){await this.try(async()=>{await this.saveNow(),await xn(e.split("/").pop(),"application/octet-stream",await F.readB64(this.path(e)))&&C(i("Saved to this phone"))})}async exportZip(e){await this.try(async()=>{await this.saveNow();let t=await oa(this.p),a=`${this.p.name}.zip`;e?await Wt(a,"application/zip",t):await xn(a,"application/zip",t)&&C(i("Saved to this phone"))})}quickOpen(){let e=o("input",{type:"search",placeholder:i("Type part of a file name"),autofocus:!0,"aria-label":i("Find a file")}),t=o("div",{class:"quick"}),a,s=()=>{let r=e.value.toLowerCase();z(t,[...this.files.values()].filter(l=>!l.dir&&l.path.toLowerCase().includes(r)).slice(0,30).map(l=>o("button",{type:"button",class:"sheet-item",onclick:()=>{a.close(),this.openFile(l.path)}},R("file",18),l.path)))};e.addEventListener("input",s),e.addEventListener("keydown",r=>{if(r.key==="Enter"){let l=t.querySelector("button");l&&l.click()}}),s(),he(i("Open file"),o("div",null,e,t),[],{ref:r=>{a=r}})}async history(e=this.active&&this.active.path){if(!e)return;await this.saveNow();let t=(await fs(this.p.id)).filter(l=>l.path===e),a,s={auto:i("while editing"),manual:i("saved by you"),run:i("before a run"),delete:i("before deleting"),restore:i("before restoring"),format:i("before formatting")},r=new Intl.DateTimeFormat(O.lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});he(i("Version history"),o("div",null,o("p",{class:"muted"},e),t.length?t.map(l=>o("button",{type:"button",class:"sheet-item",onclick:()=>{a.close(),this.compare(e,l,r.format(l.at))}},R("clock",18),o("span",null,r.format(l.at),o("small",null,`${s[l.why]||""}, ${i("{n} characters",{n:l.size})}`)))):o("p",null,i("No versions yet. A version is kept each time you run, and while you edit."))),[],{ref:l=>{a=l},class:"tall"})}async compare(e,t,a){let s=await gs(this.p.id,t.id),r=await this.read(e).catch(()=>""),l=o("div",{class:"diff"});s===r&&l.append(o("p",{class:"pad"},i("This version is the same as the file now."))),setTimeout(()=>{s!==r&&Ss(l,r,s,e)},0),await he(a,o("div",null,o("p",{class:"muted"},i("Green lines are in this old version. Red lines are in the file now.")),l),[{label:i("Close"),value:!1},{label:i("Restore this version"),value:!0,kind:"primary"}],{class:"full"})&&(await Rt(this.p.id,e,r,"restore"),this.tab(e)?(this.show(this.tab(e)),Vt(this.view,s),await this.saveNow()):(await F.write(this.path(e),s),await this.reload(),await this.openFile(e)),C(i("Version restored")))}async replaceText(e,t){this.active&&this.active.path===e?(Vt(this.view,t),await this.saveNow()):(Rt(this.p.id,e,await this.read(e),"run"),await this.writeFile(e,t))}async writeFile(e,t){await this.saveNow(),await F.write(this.path(e),t),this.codeText.delete(e);let a=this.tab(e);this.files.has(e)?this.files.get(e).size=t.length:await this.reload(),a&&await this.refreshOpen([e])}async addFile(e,t,a=!0){let s=e.lastIndexOf("."),r=e,l=2;for(;this.files.has(r);)r=`${e.slice(0,s)}${l++}${e.slice(s)}`;return await this.writeFile(r,t),a&&(await this.openFile(r),C(`Added ${r}`),Tt()||this.togglePanel(!1),this.app.header()),r}async format(){if(!this.active)return;let e=ye(this.active.path),t=this.text(this.active.path),a;try{if(e==="py"){Re.py.warm||C(i("Preparing Python..."));let s=await Re.py.run({job:"format",code:t},{},6e4);if(s.stopped)return;if(!s.ok)throw new Error(s.error);a=s.code}else if(["js","html","css","json","md","php"].includes(e)){let{formatWeb:s}=await import("./part-5TGZSGDD.js");a=await s(t,e)}else if(e==="ts"){let s=await Re.ts.mind.ask("format",{code:t,size:Math.min(O.tabSize,2)});if(!s.ok)throw new Error(s.error);a=s.code}else if(e==="go"){if(we()){C(i("Stop the program first"));return}Re.go.warm||C(i(ne.go.wait));let s=await Re.go.run({job:"format",path:this.active.path,files:[...await this.texts(r=>r.endsWith(".go"))].map(([r,l])=>({path:r,text:l}))},{},6e4);if(s.stopped)return;if(s.error)throw this.markError(s.error,this.active.path),new Error(`${s.error.line?i("line {n}",{n:s.error.line})+": ":""}${s.error.msg}`);a=s.code}else if(ne[e]&&ne[e].compiler)a=Ps(t,O.tabSize);else{C(i("This kind of file cannot be formatted"));return}}catch(s){C(i("Fix this first: {why}",{why:s.message.split(`
`)[0]}),"bad");return}if(a===t){C(i("Already neat"));return}await Rt(this.p.id,this.active.path,t,"format"),Vt(this.view,a),C(i("Formatted"))}target(){let e=this.active&&this.active.path,t=e?ye(e):"",a=[...this.files.keys()].filter(r=>/\.html?$/i.test(r)).sort((r,l)=>r==="index.html"?-1:l==="index.html"?1:r.localeCompare(l));if(/\.h$/i.test(e||"")&&![...this.files.keys()].some(r=>r.endsWith(".c"))){let r=this.mainFile("cpp",e);if(r)return{kind:"cpp",file:r}}if(t==="php")return{kind:"php",file:e};let s=[...this.files.keys()].filter(r=>r.endsWith(".go"));if(s.length&&(t==="go"||this.files.has("go.mod")||this.files.has("main.go")))return{kind:"go",file:t==="go"?e:this.files.has("main.go")?"main.go":s.sort()[0]};if(ne[t]&&ne[t].compiler){let r=this.mainFile(t,e);return r?{kind:t,file:r}:{kind:t,file:e}}if(t==="py"||t==="sql")return{kind:t,file:e};if(t==="html"&&/\.html?$/i.test(e))return{kind:"web",file:e};if(Sa(this.files.keys())&&(this.files.has("index.php")||!a.length)&&!/^(js|ts)$/.test(this.files.has("index.php")?"":t))return{kind:"php",file:["index.php","main.php"].find(r=>this.files.has(r))||[...this.files.keys()].filter(Pt).sort()[0]};if(t==="ts"&&!a.length){let r=/\.d\.[cm]?ts$/i.test(e)?[...this.files.keys()].filter(cn).sort(l=>l===ne.ts.main?-1:1)[0]:e;if(r)return{kind:"ts",file:r}}if(t==="js"&&!a.length)return{kind:"js",file:e};if(a.length)return{kind:"web",file:a[0]};for(let r of ln){let l=[...this.files.keys()].filter(c=>c.endsWith("."+ne[r].ext[0])).sort(c=>c===ne[r].main?-1:1)[0];if(l)return{kind:r,file:l}}return null}async phpTarget(e,t){if(t)return{kind:t==="web"?"web":"php",file:e};let a=await this.texts(Pt),s=c=>c.split("/").pop(),r=(c,h)=>c!==h&&js(a.get(c)||"").some(d=>s(d)===s(h)),l=new Set;for(;!l.has(e)&&(l.add(e),!/^(index|main)\.php$/i.test(s(e)));){let c=[...a.keys()].filter(h=>!l.has(h)&&r(h,e)).sort((h,d)=>/index|main/i.test(d)-/index|main/i.test(h)||h.localeCompare(d))[0];c&&(e=c)}return{kind:Sn(a.get(e)||"")||[...a].some(([c,h])=>r(e,c)&&Sn(h))?"web":"php",file:e}}async goTarget(e){return{kind:"go",...Zn(await this.texts(t=>t.endsWith(".go")),e)}}async texts(e){let t=new Map;for(let a of[...this.files.values()].filter(s=>!s.dir&&e(s.path)&&(s.size||0)<4e5).slice(0,80)){let s=this.text(a.path);s===null&&(s=this.codeText.get(a.path)),s===void 0&&(s=await F.read(this.path(a.path)),this.codeText.set(a.path,s)),t.set(a.path,s)}return t}mainFile(e,t){let a="."+ne[e].ext[0],s=r=>{let c=this.tab(r)?this.text(r):"";return/(^|[;}\s])main\s*\(/.test(c)};return t.endsWith(a)&&s(t)?t:[...this.files.keys()].filter(r=>r.endsWith(a)&&r!==t).sort(r=>r===ne[e].main?-1:1)[0]}get busy(){return!!we()||this.pane==="preview"&&this.frameOn}async run({trace:e=!1,as:t}={}){if(we()){this.stop();return}let a=this.target();if(a&&a.kind==="php"&&(a=await this.phpTarget(a.file,t)),a&&a.kind==="go"&&(a=await this.goTarget(a.file)),!a){C(i("Open a program or a web page to run"),"bad");return}if(e&&a.kind==="web"&&Pt(a.file)){try{await(await import("./part-HFX4GAC4.js")).tracePage(this,e,a.file)}catch(s){C(s.message,"bad")}return}if(e&&a.kind==="web"&&!this.site){let{tracePage:s}=await import("./part-NPI5R7KI.js");try{await s(this,e)}catch(r){C(r.message,"bad")}return}if(e&&!(ne[a.kind]||{}).trace){C(i("Step by step is for programs"));return}return await this.saveNow(),$t(1),this.view&&dt(this.view,null),this.active&&Rt(this.p.id,this.active.path,this.text(this.active.path),"run"),!Tt()&&document.activeElement&&document.activeElement.blur(),a.kind==="web"?this.runWeb(a.file):a.kind==="sql"?this.runSql(a.file):this.runCode(a,e)}async projectFiles(e){let t=[];for(let a of this.files.values())a.dir||!e(a)||(ct(a.path)?t.push({path:a.path,text:await this.read(a.path)}):t.push({path:a.path,bytes:ft(await F.readB64(this.path(a.path)))}));return t}async drawn(e){if(this.picture&&this.picture.for===this.runs){this.picture.draw(e);return}if(this.waiting=e,this.picturing)return;this.picturing=!0;let{picture:t}=await import("./part-2TFTBPPA.js");this.picture=t(this),this.picture.for=this.runs,this.picturing=!1,this.picture.draw(this.waiting),this.con.asking&&this.picture.ask()}async windows(e){this.wins=this.wins&&this.wins.run===this.runs?this.wins:{run:this.runs,wait:import("./part-RN6XCGEH.js")};let t=this.wins,{windowsOf:a}=await t.wait;this.wins!==t||t.over||(t.view=t.view||a(this,Re.java),e.type==="dialog"?t.view.dialog(e.n,e.json):t.view.draw(e.json))}async runCode({kind:e,file:t,server:a},s){this.runs=(this.runs||0)+1,this.picture=null,this.con.clear(),this.showPane("console"),this.steps=null,this.frameOn&&e==="go"&&(this.frame.src="about:blank",this.frameOn=!1);let r=await this.read(t),l=Re[e],c=this.con,h=Date.now(),d=ne[e];if(this.con.cb.lang=e,this.con.cb.onEnd=d.compiler?()=>{l.endInput()}:null,this.con.cb.onRepl=d.repl?this.onRepl:null,this.con.stopAsking(),O.lastLang!==e&&We("lastLang",e),e==="js"){let w=hn(r,!1);if(w.error){c.error({...w.error,file:t,text:`SyntaxError: ${w.error.msg}`},"js"),this.markError(w.error,t),this.finish();return}}if(e==="java"&&this.p.min_java){let{tooNew:w}=await import("./part-OXSZHGSD.js"),U=w(r,"java",this.p.min_java,t);if(U){c.error(U,e),this.markError(U,t),this.finish();return}}l.warm||c.note(i(d.wait||"Starting..."),"dim start");let u=e!=="js"?await this.projectFiles(w=>(w.size||0)<8e6):Object.fromEntries((await this.projectFiles(w=>/\.(js|json)$/i.test(w.path))).map(w=>[w.path,w.text])),m=r;if(e==="js"&&s){let{instrument:w}=await import("./part-MD5HU4RP.js");m=w(r,{file:t}).code;for(let U of Object.keys(u))U!==t&&/\.[cm]?js$/i.test(U)&&(u[U]=w(u[U],{file:U}).code)}let p,b=s==="look";if(e==="php"&&s){let{recordPhp:w,lookPhp:U}=await import("./part-6B33IOXC.js"),G=(b?U:w)([[t,r],...u.filter(J=>J.path!==t&&J.text!==void 0&&Pt(J.path)).map(J=>[J.path,J.text])]);p=G.table,m=G.files.get(t);for(let J of u)G.files.has(J.path)&&(J.text=G.files.get(J.path))}let v=l.run({look:b,job:"run",lang:e,files:u,entry:t,code:m,trace:b?!1:p||s,std:this.p.std&&this.p.std[e],server:a,stdin:this.preset?this.preset.split(`
`):[]},{out:w=>c.write(w.text),err:w=>c.write(w.text,"err"),warn:w=>c.write(w.text,"warn"),echo:w=>c.write(w.text+`
`,"in"),image:w=>c.image(w.b64),draw:w=>this.drawn(w),window:w=>this.windows(w),dialog:w=>this.windows(w),clear:()=>c.clear(),ask:()=>{c.ask(),this.picture&&this.picture.ask()},files:w=>{this.keeping=(this.keeping||Promise.resolve()).then(()=>this.dead?null:this.keepFiles(w.files)).catch(U=>C(U.message,"bad"))},ready:()=>{let w=c.log.querySelector(".start");w&&w.remove()},status:w=>{if(w.text==="running"&&a&&this.openSite(l),w.text==="packages")c.note(i("Loading NumPy, Pandas or Matplotlib..."),"dim start");else{let U=c.log.querySelector(".start");U&&U.remove()}}});this.app.header();let f;try{f=await v}catch(w){c.note(i("The engine stopped: {why}",{why:w.message}),"bad"),this.finish();return}if(!this.dead){if(c.stopAsking(),this.wins&&(this.wins.over=!0,this.wins.view&&this.wins.view.end()),this.lastRun={file:t,code:r,output:c.text,images:c.images||[],error:f.error,stopped:f.stopped,at:Date.now(),web:!!a},a&&(this.frameOn=!1,this.frame&&(this.frame.src="about:blank"),this.showPane("console")),f.stopped)c.note(i("Stopped."),"dim");else{if(f.files&&f.files.length){await this.keepFiles(f.files);for(let[w,U]of[[!1,"Saved by the program: {names}"],[!0,"Deleted by the program: {names}"]]){let G=f.files.filter(J=>!!J.gone===w).map(J=>J.path).join(", ");G&&c.note(i(U,{names:G}),"dim")}}if(f.seen){let{showArrays:w}=await import("./part-HFX4GAC4.js");w(this,f.seen,p)}if(f.memory){let{memoryReport:w}=await import("./part-2TFTBPPA.js");w(this,f)}f.error&&f.error.type!=="StepLimit"?(c.error(f.error,e),this.markError(f.error,t)):c.note(`${i("Finished in {n} s",{n:((Date.now()-h)/1e3).toFixed(1)})}${f.exit?`, ${i("exit code")} ${f.exit}`:""}`,"dim"),f.error||c.warnings(f.warnings,e),s&&f.steps&&f.steps.length&&!f.steps.some(w=>w.line)?c.note("Write some code first.","dim"):s&&f.steps&&f.steps.length&&(f.error&&f.error.type==="StepLimit"&&c.note(i("Only the first {n} steps were recorded.",{n:f.steps.length}),"dim"),this.openSteps({steps:f.steps,nodes:f.nodes,lanes:f.lanes,life:f.life,text:f.text,lang:e,code:e==="js"?Object.values(u).join(`
`)||r:[r,...u.filter(w=>w.text&&w.path!==t&&ye(w.path)===e).map(w=>w.text)].join(`
`)},s===!0?void 0:s))}this.finish()}}async keepFiles(e){for(let t of e)if(!t.gone)await F.writeB64(this.path(t.path),rt(t.bytes));else{let a=this.tab(t.path);a&&(a.dirty=!1,await this.closeTab(a)),await F.exists(this.path(t.path))&&await F.remove(this.path(t.path))}await this.reload(),await this.refreshOpen(e.filter(t=>!t.gone).map(t=>t.path))}async openSite(e){let t=this.p.id,a=`preview/${t}`;if(await F.exists(a)&&await F.remove(a),await F.write(`${a}/__server`,"1"),this.dead||!e.job)return;this.makeFrame();let s=this.again&&this.site instanceof Ot?this.site.at:"";this.again=!1,this.addr||(this.addr=Vn(r=>{this.frameOn&&(this.frame.src=Ve(this.p.id)+r)}),this.sizes.after(this.addr.el)),this.addr.el.hidden=!1,this.site=new Ot({pid:t,engine:e,has:r=>this.files.has(r),moved:r=>this.addr.show(r)}),this.addr.show(s||Ve(t)+"/"),this.page=null,this.webErrors=0,this.frameOn=!0,this.goText=JSON.stringify([...await this.texts(r=>r.endsWith(".go"))]),this.frame.src=s||Ve(t)+"/",this.showPane("preview"),this.app.header(),this.chrome&&this.chrome.saved()}async reloadPage(){if(await this.saveNow(),!(this.site instanceof Ot)){this.runWeb(this.page,!1,!0);return}let e=we(),t=JSON.stringify([...await this.texts(a=>a.endsWith(".go"))]);if(e&&t!==this.goText){e.stop(),await new Promise(a=>{setTimeout(a,60)}),this.again=!0,this.run();return}this.frameOn&&(this.frame.src=this.site.at||Ve(this.p.id)+"/")}finish(){this.dead||(this.app.header(),this.drawPaneBar(),this.chrome&&this.chrome.saved())}async openInChrome(){try{await(await import("./part-W2SNY2FQ.js")).openInChrome(this)}catch(e){if(C(e.message,"bad"),window.__ctTest)throw e}}async refreshOpen(e){for(let t of e){let a=this.tab(t);if(!a)continue;let s=await F.read(this.path(t));a===this.active?Vt(this.view,s):a.state=this.stateOf(a,s),a.dirty=!1}}markError(e,t){let a=e.file||t;e.line&&this.active&&this.active.path===a&&dt(this.view,e.line,"ct-err-line")}async jump(e){e.file&&(!this.active||this.active.path!==e.file)&&this.files.has(e.file)&&await this.openFile(e.file),this.view&&(Tt()||this.togglePanel(!1),dt(this.view,e.line,"ct-err-line"),Yn(this.view,e.line))}async askAI(e){let t=e.file&&this.files.has(e.file)&&e.file||this.lastRun&&this.lastRun.file||this.active&&this.active.path;Qt({code:await this.read(t),error:e.text||`${e.type}: ${e.msg}`,lang:Jt[ye(t)],path:t})}stop(){let e=we();if(e){e.stop();return}this.frameOn&&(this.frame.src="about:blank",this.frameOn=!1,this.app.header(),this.drawPaneBar())}async repl(e){if(we())return;if(this.pane==="console"&&this.con.cb.lang==="web"&&this.frameOn){this.frame.contentWindow.postMessage({takhti:1,type:"eval",code:e},"*");return}let t=this.con.cb.lang==="js"?"js":"py",a=Re[t],s=this.con;a.warm||s.note(i("Starting..."),"dim start");let r=a.run({job:"repl",code:e},{out:l=>s.write(l.text),err:l=>s.write(l.text,"err"),image:l=>s.image(l.b64),ask:()=>s.ask(),ready:()=>{let l=s.log.querySelector(".start");l&&l.remove()},status:()=>{}});this.app.header();try{let l=await r;l.error&&s.write(l.error.text+`
`,"err"),l.stopped&&s.note(i("Stopped."),"dim")}catch(l){s.note(l.message,"bad")}this.finish()}phpSite(){return new Jn({pid:this.p.id,files:()=>this.projectFiles(e=>(e.size||0)<8e6),saved:async e=>{this.dead||await this.keepFiles(e)},note:e=>{this.dead||(e.soft?(this.con.write(e.text+(e.file?` in ${e.file} on line ${e.line}`:"")+`
`,"warn"),this.con.warnings([e],"php"),this.webErrors++):++this.webErrors<=20&&this.con.error(e,"php"),this.markError(e,this.page),this.drawPaneBar())}})}async phpAnswer(e){let t=this.site,a=Ve(this.p.id),s=!1;try{s=new URL(e.url).origin===a}catch{}if(!t||!s)return;let{id:r}=e,l=setTimeout(()=>{this.dead||this.app.header()},250),c=await t.answer(e);clearTimeout(l),!(this.dead||this.site!==t||!this.frameOn)&&(this.frame.contentWindow.postMessage({takhti:1,type:"php",id:r,...c},a),this.app.header())}makeFrame(){this.frame||(this.frame=o("iframe",{class:"frame",title:i("Web preview"),sandbox:"allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox",allow:"fullscreen"}),this.frameBox=o("div",{class:"frame-box"},this.frame),this.sizes=o("div",{class:"sizes",role:"group","aria-label":i("Screen size")}),this.previewPane=o("div",{class:"preview"},this.sizes,this.frameBox),new ResizeObserver(()=>this.fitFrame()).observe(this.frameBox))}async runWeb(e,t,a){this.makeFrame(),this.addr&&(this.addr.el.hidden=!0);let s=Sa(this.files.keys());s?(!this.site||this.site instanceof Ot)&&(this.site=this.phpSite()):this.site=null,this.site&&(this.site.hooks=this.hooks),this.page=e,this.con.cb.onRepl=this.onRepl,this.con.cb.onEnd=null,this.con.clear(),this.con.cb.lang="web",this.webErrors=0;let r=await this.projectFiles(b=>/\.(html?|[cm]?jsx?|[cm]?tsx?)$/i.test(b.path)&&(b.size||0)<3e6);r.some(b=>cn(b.path))&&!Re.ts.warm&&!t&&(this.showPane("console"),this.con.note(i(ne.ts.wait),"dim start"));let c=this.webTurn=(this.webTurn||0)+1,h=async()=>{let b=await zn(r);return{place:b.place,problems:[...b.problems,...await vs(this.p.id,b.files,s,this.hooks)]}};this.webLine=(this.webLine||Promise.resolve()).catch(()=>{}).then(h);let d;try{d=await this.webLine}catch(b){this.con.note(i("The engine stopped: {why}",{why:b.message}),"bad");return}if(c!==this.webTurn){this.loud=this.loud||!t;return}this.loud&&(t=!1),this.loud=!1,this.place=d.place;let{problems:u}=d,m=this.con.log.querySelector(".start");if(m&&m.remove(),this.dead)return;for(let b of u.slice(0,20))b.soft||(this.con.error({...b,text:b.text||`${b.type}: ${b.msg}`},/^TS\d/.test(b.type)?"ts":"js"),this.webErrors++,this.markError(b,b.file));this.frameOn=!0;let p=`${Ve(this.p.id)}/${e.split("/").map(encodeURIComponent).join("/")}`;this.site&&(this.site.loaded=null,this.site.held=null,!t&&!a&&(this.site.at="")),this.frame.src=this.site?this.site.at||p:`${p}?v=${Date.now()}`,!t||this.panel.hidden?this.showPane("preview"):this.drawPaneBar(),this.lastRun={file:e,code:await this.read(e),output:"",images:[],error:null,at:Date.now(),web:!0},this.app.header()}live(){this.liveCss&&this.active&&/\.css$/i.test(this.active.path)||!O.live||O.low||!this.frameOn||this.panel.hidden||this.dead||(clearTimeout(this.liveTimer),this.liveTimer=setTimeout(()=>{this.site instanceof Ot||(this.frameOn&&this.active&&["html","css","js","ts","json"].includes(ye(this.active.path))?this.runWeb(this.page,!0):this.site&&this.frameOn&&this.active&&Pt(this.active.path)&&this.livePhp())},400))}async livePhp(){if(we())return;let e=await Re.php.run({job:"check",code:this.text(this.active.path)},{},5e3).catch(()=>null);e&&e.ok&&this.frameOn&&!this.dead&&this.runWeb(this.page,!0)}fromPreview(e){if(!this.frame||e.source!==this.frame.contentWindow||!e.data||e.data.takhti!==1)return;let t=e.data;if(t.type==="tool"){this.fromTool(t);return}if(t.type==="net"){this.onNet&&this.onNet(t);return}if(t.type==="php"){this.phpAnswer(t);return}if(t.type==="log")this.con.write(String(t.text).slice(0,2e4)+`
`,t.level==="err"?"err":t.level==="warn"?"warn":"out");else if(t.type==="clear")this.con.clear();else if(t.type==="loaded")this.pageReady=!0,this.onPage&&this.onPage(t);else if(t.type==="error"&&t.error){let a={type:String(t.error.type),msg:String(t.error.msg),text:String(t.error.text),line:+t.error.line||null,file:t.error.file?String(t.error.file):null};Object.assign(a,this.place?this.place(a.file,a.line):null),++this.webErrors<=20&&((a.type!=="SyntaxError"||!this.con.text.includes("SyntaxError"))&&this.con.error(a,a.file&&cn(a.file)?"ts":"js"),this.markError(a,this.page))}this.lastRun&&(this.lastRun.output=this.con.text),this.drawPaneBar()}fromTool(e){if(e.event){this.onTool&&this.onTool(e.event,e.data);return}let t=this.asked&&this.asked.get(e.id);t&&(this.asked.delete(e.id),e.error?t[1](new Error(e.error)):t[0](e.value))}async inPage(e,...t){if(!this.frameOn)throw new Error("Run the website first");this.pageTools||(this.pageTools=await(await fetch("/page-tools.js")).text());let a=this.frame.contentWindow;this.asked=this.asked||new Map;let s=`t${this.askedN=(this.askedN||0)+1}`;return new Promise((r,l)=>{this.asked.set(s,[r,l]),setTimeout(()=>{this.asked.delete(s)&&l(new Error("The page did not answer. Run it again."))},6e3),a.postMessage({takhti:1,type:"eval",code:this.pageTools+";undefined"},"*"),a.postMessage({takhti:1,type:"tool",id:s,fn:e,args:t},"*")})}async openPage(e={stamp:!0}){let t=this.target();t&&t.kind==="go"&&(this.frameOn||this.run()),this.hooks={...this.hooks,...e};let a=[...this.files.keys()].filter(l=>/\.html?$/i.test(l)),r=(this.active&&/\.html?$/i.test(this.active.path)?this.active.path:null)||(this.page&&this.files.has(this.page)?this.page:a.includes("index.html")?"index.html":a[0])||(t&&t.kind==="php"?t.file:null);if(!r&&!(t&&t.kind==="go"))throw new Error("This project has no web page");if(await this.saveNow(),we()&&!(t&&t.kind==="go"))throw new Error("Stop the program first");if(this.makeFrame(),!this.previewPane.isConnected&&this.pane!=="preview"){let{pane:l}=this;this.showPane("preview"),this.showPane(l)}this.pageReady=!1,t&&t.kind==="go"||await this.runWeb(r,!0);for(let l=0;l<200&&!this.pageReady;l++)await new Promise(c=>{setTimeout(c,50)});return r}fitFrame(){if(!this.frameBox||!this.frameBox.clientWidth)return;let e={fit:0,phone:375,tablet:768,desktop:1280}[this.size],t=this.frameBox.clientWidth,a=this.frame.style;if(!e){a.width="100%",a.height="100%",a.transform="",a.marginLeft="0";return}let s=Math.min(1,(t-16)/e);a.width=e+"px",a.height=this.frameBox.clientHeight/s+"px",a.transform=`scale(${s})`,a.transformOrigin="0 0",a.marginLeft=Math.max(0,(t-e*s)/2)+"px"}drawSizes(){z(this.sizes,o("button",{type:"button",class:"chip",title:"Open in Chrome","aria-label":"Open in Chrome",onclick:()=>this.openInChrome()},R("globe",16),"Chrome"),[["fit",i("Fit"),"expand"],["phone",i("Phone"),"phone"],["tablet",i("Tablet"),"tablet"],["desktop",i("Computer"),"split"]].map(([e,t,a])=>o("button",{type:"button",class:"chip"+(this.size===e?" on":""),"aria-pressed":String(this.size===e),onclick:()=>{this.size=e,this.drawSizes(),this.fitFrame()}},R(a,16),t)),be("refresh",i("Reload preview"),()=>this.reloadPage()))}async runSql(e){this.con.clear(),this.con.cb.lang="sql";let t="practice.db",a=await this.read(e),s=this.files.has(t)?ft(await F.readB64(this.path(t))):null;this.app.header();let r,l=Re.sql.run({job:"run",code:a,db:s},{},2e4);this.app.header();try{r=await l}catch(h){this.showPane("console"),this.con.note(h.message,"bad"),this.finish();return}if(r.stopped){this.showPane("console"),this.con.note(r.stopped==="timeout"?i("The query took too long and was stopped."):i("Stopped."),"bad"),this.finish();return}if(r.commands){let{keepPast:h}=await import("./part-LMMASHOA.js");h(this,s,e)}await F.writeB64(this.path(t),rt(r.bytes)),this.files.has(t)||await this.reload(),this.lastRun={file:e,code:a,output:r.tables.map(h=>[h.cols.join(" | "),...h.rows.map(d=>d.map(u=>u===null?"NULL":u).join(" | "))].join(`
`)).join(`

`)+(r.error?`
${r.error.text}`:""),images:[],error:r.error,tables:r.tables,at:Date.now()};let c=h=>o("div",{class:"table-wrap"},o("table",{class:"data"},o("thead",null,o("tr",null,h.cols.map(d=>o("th",null,d)))),o("tbody",null,h.rows.map(d=>o("tr",null,d.map(u=>o("td",u===null?{class:"null"}:null,u===null?"NULL":String(u))))))));this.tables=o("div",{class:"sql-out",dir:"ltr"},r.error?Zt(r.error,Nt(r.error,"sql"),{onAI:h=>this.askAI(h)}):null,r.error?o("p",{class:"con-err"},r.error.text):null,r.tables.map(h=>o("div",null,o("p",{class:"muted"},h.count>h.rows.length?i("{n} rows, first 200 shown",{n:h.count}):i("{n} rows",{n:h.count})),c(h))),!r.error&&!r.tables.length?o("p",null,i("Done. {n} commands ran, {m} rows changed.",{n:r.ran,m:r.changedRows})):null,r.tables.length||r.schema.length?o("div",{class:"row"},[["award","Chart","chartTool"],["git","ER diagram","erTool"],["save","CSV","csvTool"]].map(([h,d,u])=>o("button",{type:"button",class:"btn small",onclick:async()=>{try{await(await import("./part-LMMASHOA.js"))[u](this)}catch(m){C(m.message,"bad")}}},R(h,18),d))):null,o("h3",null,i("Tables in this database")),r.schema.length?r.schema.map(h=>o("p",{class:"schema"},o("b",null,h.name),` (${h.cols.join(", ")}) `,o("span",{class:"muted"},i("{n} rows",{n:h.rows})))):o("p",{class:"muted"},i("No tables yet."))),this.showPane("tables"),this.finish()}async resetDb(){if(this.files.has("practice.db")&&await mt(i("Reset the database?"),i("All tables in practice.db will be removed. Your .sql files stay."),i("Reset"),i("Cancel"),!0)){let{keepPast:e,readDb:t}=await import("./part-LMMASHOA.js");e(this,await t(this),i("Reset the database")),await F.remove(this.path("practice.db")),await this.reload(),C(i("Database is empty now"))}}stops(){let e={};for(let t of this.tabs)e[t.path]=Ts(t===this.active&&this.view?this.view.state:t.state);return e}openSteps(e,t){this.steps=new $s({trace:e,view:t||this.steps&&this.steps.view,name:this.p.name,code:e.code||"",stops:()=>this.stops(),onStep:a=>this.showStep(a)}),!Tt()&&(t==="table"||t==="calls")&&this.el.classList.add("max"),this.showPane("steps")}showStep(e){e.line&&(this.active&&this.active.path===e.file?dt(this.view,e.line,"ct-step-line"):this.files.has(e.file)&&this.opening!==e.file&&(this.opening=e.file,this.openFile(e.file).then(()=>{if(this.opening=null,this.steps){let t=this.steps.steps[this.steps.at];this.active.path===t.file&&dt(this.view,t.line,"ct-step-line")}})))}showTool(e,t){return this.toolTitle=e,this.tool=o("div",{class:"tool"},t),this.pane="tool",!Tt()&&Ho.has(e)&&this.el.classList.add("max"),this.showPane("tool"),this.app.header(),this.tool}showPane(e){e==="console"&&!this.con.el.contains(this.con.form)&&this.con.home(),this.pane=e,this.panel.hidden=!1,this.el.classList.add("has-panel"),this.drawPaneBar();let t={console:this.con.el,preview:this.previewPane,steps:this.steps&&this.steps.el,tables:this.tables,tool:this.tool}[e];this.previewPane&&!this.previewPane.isConnected&&this.paneBody.append(this.previewPane);for(let a of[...this.paneBody.children])a===this.previewPane?a.hidden=e!=="preview":a!==t&&a.remove();t&&!t.isConnected&&this.paneBody.append(t),e==="preview"&&(this.drawSizes(),this.fitFrame())}drawPaneBar(){let e=[this.previewPane?["preview",i("Preview")]:null,["console",this.webErrors&&this.con.cb.lang==="web"?`${i("Console")} (${this.webErrors})`:i("Console")],this.tables?["tables",i("Tables")]:null,this.steps?["steps",i("Steps")]:null,this.tool?["tool",this.toolTitle]:null].filter(Boolean),t=o("div",{class:"pane-tabs",role:"tablist"},e.map(([a,s])=>o("button",{type:"button",role:"tab",class:"pane-tab"+(a===this.pane?" on":""),"aria-selected":String(a===this.pane),onclick:()=>this.showPane(a)},s)));z(this.paneBar,t,this.pane==="console"?be("copy",i("Copy output"),()=>{Ht(this.con.text),C(i("Copied"))}):null,this.pane==="console"?be("trash",i("Clear output"),()=>this.con.clear()):null,this.el.classList.contains("split")?null:be(this.el.classList.contains("max")?"down":"up",this.el.classList.contains("max")?i("Smaller output"):i("Larger output"),()=>{this.el.classList.toggle("max"),this.drawPaneBar()}),be("close",i("Hide output"),()=>this.togglePanel(!1))),os(t,".on")}togglePanel(e=this.panel.hidden){e?this.showPane(this.pane):(this.panel.hidden=!0,this.el.classList.remove("has-panel","max"),this.view&&dt(this.view,null,"",!1))}bindings(){let e=t=>()=>(t(),!0);return[{key:"Mod-s",run:e(()=>this.keep())},{key:"Mod-Enter",run:e(()=>this.run())},{key:"F5",run:e(()=>this.run())},{key:"F10",run:e(()=>this.run({trace:!0}))},{key:"Shift-Alt-f",run:e(()=>this.format())}]}shortcut(e){let t=e.ctrlKey||e.metaKey,a=e.key.toLowerCase(),s=!0;if(a==="f5"||t&&a==="enter")this.run();else if(e.key==="F10")this.run({trace:!0});else if(t&&a==="s")this.keep();else if(t&&a==="p")this.quickOpen();else if(t&&a==="j")this.togglePanel();else if(t&&a==="b")Tt()?this.explorer.hidden=!this.explorer.hidden:this.openExplorer();else if(t&&a==="w")this.active&&this.closeTab(this.active);else if(t&&a==="n")this.newFile();else if(e.shiftKey&&e.altKey&&a==="f")this.format();else if(t&&/^[1-9]$/.test(a)){let r=this.tabs[+a-1];r&&this.show(r)}else s=!1;return s}find(){this.view&&bs(this.view)}settingsChanged(){this.view&&this.active&&Gn(this.view,this.active.path),this.layout()}};var Xs=[{id:"py01",t:["Your first program","\u0906\u092A\u0915\u093E \u092A\u0939\u0932\u093E \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E"],b:["A program is a list of instructions. Python reads them from top to bottom, one line at a time.\n\n`print()` shows something on the screen. Text goes inside quotes. A line that starts with `#` is a **comment**: a note for people, which Python skips.","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0928\u093F\u0930\u094D\u0926\u0947\u0936\u094B\u0902 \u0915\u0940 \u0938\u0942\u091A\u0940 \u0939\u0948\u0964 Python \u0909\u0928\u094D\u0939\u0947\u0902 \u090A\u092A\u0930 \u0938\u0947 \u0928\u0940\u091A\u0947, \u090F\u0915-\u090F\u0915 \u0932\u093E\u0907\u0928 \u0915\u0930\u0915\u0947 \u092A\u0922\u093C\u0924\u093E \u0939\u0948\u0964\n\n`print()` \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u092A\u0930 \u0915\u0941\u091B \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948\u0964 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B\u091F \u0915\u0947 \u0905\u0902\u0926\u0930 \u0932\u093F\u0916\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964 `#` \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 **\u0915\u092E\u0947\u0902\u091F** \u0939\u0948: \u092F\u0939 \u0932\u094B\u0917\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0928\u094B\u091F \u0939\u0948, Python \u0907\u0938\u0947 \u091B\u094B\u0921\u093C \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],code:`# My first program
print("Namaste, world!")
print("I am learning Python")
print(7 + 5)`,task:["Change the text so the program greets you by name, then add one more line that prints your city.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092C\u0926\u0932\u0947\u0902 \u0924\u093E\u0915\u093F \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0906\u092A\u0915\u093E \u0928\u093E\u092E \u0932\u0947\u0915\u0930 \u0928\u092E\u0938\u094D\u0924\u0947 \u0915\u0939\u0947, \u092B\u093F\u0930 \u090F\u0915 \u0932\u093E\u0907\u0928 \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u094B \u0906\u092A\u0915\u093E \u0936\u0939\u0930 \u0926\u093F\u0916\u093E\u090F\u0964"],q:[['What does `print("7 + 5")` show?','`print("7 + 5")` \u0915\u094D\u092F\u093E \u0926\u093F\u0916\u093E\u090F\u0917\u093E?',["7 + 5","12",["An error","\u090F\u0930\u0930"]],0,"Inside quotes it is text, so Python does not add the numbers.","\u0915\u094B\u091F \u0915\u0947 \u0905\u0902\u0926\u0930 \u092F\u0939 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0939\u0948, \u0907\u0938\u0932\u093F\u090F Python \u091C\u094B\u0921\u093C \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093E\u0964"],["Which line will Python skip?","Python \u0915\u094C\u0928-\u0938\u0940 \u0932\u093E\u0907\u0928 \u091B\u094B\u0921\u093C \u0926\u0947\u0917\u093E?",['print("#")','# print("Hi")','print("Hi")'],1,"A line that begins with # is a comment.","# \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0928\u0947 \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u092E\u0947\u0902\u091F \u0939\u0948\u0964"],["In which order do the lines run?","\u0932\u093E\u0907\u0928\u0947\u0902 \u0915\u093F\u0938 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u091A\u0932\u0924\u0940 \u0939\u0948\u0902?",[["Longest first","\u0938\u092C\u0938\u0947 \u0932\u0902\u092C\u0940 \u092A\u0939\u0932\u0947"],["All at the same time","\u0938\u092C \u090F\u0915 \u0938\u093E\u0925"],["Top to bottom","\u090A\u092A\u0930 \u0938\u0947 \u0928\u0940\u091A\u0947"]],2,"Python starts at the first line and goes down.","Python \u092A\u0939\u0932\u0940 \u0932\u093E\u0907\u0928 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0915\u0930\u0915\u0947 \u0928\u0940\u091A\u0947 \u091C\u093E\u0924\u093E \u0939\u0948\u0964"]]},{id:"py02",t:["Variables","\u0935\u0947\u0930\u093F\u090F\u092C\u0932"],b:["A variable is a name for a value, like a label on a box. You create it with `=`: the name goes on the left and the value on the right.\n\nNames can use letters, digits and `_`, but cannot begin with a digit or contain spaces. `Age` and `age` are two different names.","\u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u093F\u0938\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u093E \u0928\u093E\u092E \u0939\u0948, \u091C\u0948\u0938\u0947 \u0921\u093F\u092C\u094D\u092C\u0947 \u092A\u0930 \u0932\u0917\u093E \u0932\u0947\u092C\u0932\u0964 \u0907\u0938\u0947 `=` \u0938\u0947 \u092C\u0928\u093E\u0924\u0947 \u0939\u0948\u0902: \u0928\u093E\u092E \u092C\u093E\u0908\u0902 \u0913\u0930 \u0914\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u093E\u0908\u0902 \u0913\u0930\u0964\n\n\u0928\u093E\u092E \u092E\u0947\u0902 \u0905\u0915\u094D\u0937\u0930, \u0905\u0902\u0915 \u0914\u0930 `_` \u0906 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902, \u092A\u0930 \u0928\u093E\u092E \u0905\u0902\u0915 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0928\u0939\u0940\u0902 \u0939\u094B \u0938\u0915\u0924\u093E \u0914\u0930 \u0909\u0938\u092E\u0947\u0902 \u0938\u094D\u092A\u0947\u0938 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964 `Age` \u0914\u0930 `age` \u0926\u094B \u0905\u0932\u0917 \u0928\u093E\u092E \u0939\u0948\u0902\u0964"],code:`name = "Asha"
age = 15
print(name)
print(age)

age = age + 1   # next birthday
print(name, "will be", age)`,task:["Add a variable `school` and print one sentence that uses all three variables.","`school` \u0928\u093E\u092E \u0915\u093E \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u091C\u094B\u0921\u093C\u0947\u0902 \u0914\u0930 \u090F\u0915 \u0935\u093E\u0915\u094D\u092F print \u0915\u0930\u0947\u0902 \u091C\u093F\u0938\u092E\u0947\u0902 \u0924\u0940\u0928\u094B\u0902 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0939\u094B\u0902\u0964"],q:[["Which name is allowed?","\u0915\u094C\u0928-\u0938\u093E \u0928\u093E\u092E \u0938\u0939\u0940 \u0939\u0948?",["2nd_marks","total marks","total_marks"],2,"No spaces, and it does not begin with a digit.","\u0907\u0938\u092E\u0947\u0902 \u0938\u094D\u092A\u0947\u0938 \u0928\u0939\u0940\u0902 \u0939\u0948 \u0914\u0930 \u092F\u0939 \u0905\u0902\u0915 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964"],["After `x = 5` and `x = x + 2`, what is `x`?","`x = 5` \u0914\u0930 `x = x + 2` \u0915\u0947 \u092C\u093E\u0926 `x` \u0915\u094D\u092F\u093E \u0939\u0948?",["7","5","52"],0,"The right side is worked out first: 5 + 2.","\u092A\u0939\u0932\u0947 \u0926\u093E\u0908\u0902 \u0913\u0930 \u0915\u093E \u0939\u093F\u0938\u093E\u092C \u0939\u094B\u0924\u093E \u0939\u0948: 5 + 2\u0964"],["What does `=` do?","`=` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Compares two values","\u0926\u094B \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E"],["Stores a value in a name","\u0928\u093E\u092E \u092E\u0947\u0902 \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916\u0924\u093E \u0939\u0948"],["Prints a value","\u0935\u0948\u0932\u094D\u092F\u0942 \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948"]],1,"Comparing uses two signs: ==.","\u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u0932\u093F\u090F \u0926\u094B \u091A\u093F\u0939\u094D\u0928 \u0932\u0917\u0924\u0947 \u0939\u0948\u0902: ==\u0964"]]},{id:"py03",t:["Numbers and maths","\u0928\u0902\u092C\u0930 \u0914\u0930 \u0917\u0923\u093F\u0924"],b:["Whole numbers are `int` and numbers with a decimal point are `float`.\n\n- `+ - *` add, subtract, multiply\n- `/` divides and always gives a float\n- `//` divides and keeps only the whole part\n- `%` gives the remainder\n- `**` is power\n\nBrackets are worked out first, as in school maths.","\u092A\u0942\u0930\u0947 \u0928\u0902\u092C\u0930 `int` \u0939\u0948\u0902 \u0914\u0930 \u0926\u0936\u092E\u0932\u0935 \u0935\u093E\u0932\u0947 \u0928\u0902\u092C\u0930 `float`\u0964\n\n- `+ - *` \u091C\u094B\u0921\u093C, \u0918\u091F\u093E\u0935, \u0917\u0941\u0923\u093E\n- `/` \u092D\u093E\u0917 \u0926\u0947\u0924\u093E \u0939\u0948 \u0914\u0930 \u0939\u092E\u0947\u0936\u093E float \u0926\u0947\u0924\u093E \u0939\u0948\n- `//` \u092D\u093E\u0917 \u0915\u093E \u0938\u093F\u0930\u094D\u092B\u093C \u092A\u0942\u0930\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u0926\u0947\u0924\u093E \u0939\u0948\n- `%` \u0936\u0947\u0937\u092B\u0932 \u0926\u0947\u0924\u093E \u0939\u0948\n- `**` \u0918\u093E\u0924 (power)\n\n\u0938\u094D\u0915\u0942\u0932 \u0915\u0940 \u0917\u0923\u093F\u0924 \u0915\u0940 \u0924\u0930\u0939 \u092A\u0939\u0932\u0947 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0939\u0932 \u0939\u094B\u0924\u0947 \u0939\u0948\u0902\u0964"],code:`print(17 / 5)
print(17 // 5)
print(17 % 5)
print(2 ** 10)

minutes = 135
print(minutes // 60, "hours", minutes % 60, "minutes")`,task:["You have 500 rupees and one notebook costs 45. Print how many you can buy and how much is left.","\u0906\u092A\u0915\u0947 \u092A\u093E\u0938 500 \u0930\u0941\u092A\u092F\u0947 \u0939\u0948\u0902 \u0914\u0930 \u090F\u0915 \u0915\u0949\u092A\u0940 45 \u0915\u0940 \u0939\u0948\u0964 \u0926\u093F\u0916\u093E\u090F\u0901 \u0915\u093F \u0915\u093F\u0924\u0928\u0940 \u0915\u0949\u092A\u093F\u092F\u093E\u0901 \u0906\u090F\u0901\u0917\u0940 \u0914\u0930 \u0915\u093F\u0924\u0928\u0947 \u0930\u0941\u092A\u092F\u0947 \u092C\u091A\u0947\u0902\u0917\u0947\u0964"],q:[["What is `20 % 6`?","`20 % 6` \u0915\u094D\u092F\u093E \u0939\u0948?",["3","2","3.33"],1,"6 goes into 20 three times, leaving 2.","6 \xD7 3 = 18, \u0936\u0947\u0937 2\u0964"],["What does `8 / 2` give?","`8 / 2` \u0915\u094D\u092F\u093E \u0926\u0947\u0924\u093E \u0939\u0948?",["4","4.0","2"],1,"/ always gives a float.","/ \u0939\u092E\u0947\u0936\u093E float \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],["How do you check that `n` is even?","`n` \u0938\u092E \u0939\u0948, \u092F\u0939 \u0915\u0948\u0938\u0947 \u091C\u093E\u0901\u091A\u0947\u0902\u0917\u0947?",["n % 2 == 0","n / 2 == 0","n // 2 == 0"],0,"An even number leaves no remainder when divided by 2.","\u0938\u092E \u0938\u0902\u0916\u094D\u092F\u093E \u0915\u094B 2 \u0938\u0947 \u092D\u093E\u0917 \u0926\u0947\u0928\u0947 \u092A\u0930 \u0936\u0947\u0937 0 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"]]},{id:"py04",t:["Working with text","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0938\u093E\u0925 \u0915\u093E\u092E"],b:["Text is called a **string**. You can join strings with `+`, repeat them with `*`, and measure them with `len()`.\n\nEvery character has a position, starting at 0. `s[0]` is the first character and `s[-1]` the last.\n\nAn **f-string** puts values inside text: write `f` before the quote and the variable in `{ }`.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B **string** \u0915\u0939\u0924\u0947 \u0939\u0948\u0902\u0964 `+` \u0938\u0947 \u091C\u094B\u0921\u093C\u0947\u0902, `*` \u0938\u0947 \u0926\u094B\u0939\u0930\u093E\u090F\u0901, \u0914\u0930 `len()` \u0938\u0947 \u0932\u0902\u092C\u093E\u0908 \u091C\u093E\u0928\u0947\u0902\u0964\n\n\u0939\u0930 \u0905\u0915\u094D\u0937\u0930 \u0915\u0940 \u090F\u0915 \u091C\u0917\u0939 \u0939\u094B\u0924\u0940 \u0939\u0948 \u091C\u094B 0 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964 `s[0]` \u092A\u0939\u0932\u093E \u0914\u0930 `s[-1]` \u0906\u0916\u093C\u093F\u0930\u0940 \u0905\u0915\u094D\u0937\u0930 \u0939\u0948\u0964\n\n**f-string** \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0905\u0902\u0926\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916\u0924\u093E \u0939\u0948: \u0915\u094B\u091F \u0938\u0947 \u092A\u0939\u0932\u0947 `f` \u0932\u093F\u0916\u0947\u0902 \u0914\u0930 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0915\u094B `{ }` \u092E\u0947\u0902\u0964"],code:`city = "Mumbai"
print(len(city))
print(city[0], city[-1])
print(city[0:3])
print(city.upper())

price = 49.5
print(f"A ticket in {city} costs {price} rupees")`,task:["Store your full name and print it in capital letters, then print how many characters it has.","\u0905\u092A\u0928\u093E \u092A\u0942\u0930\u093E \u0928\u093E\u092E \u0930\u0916\u0947\u0902 \u0914\u0930 \u092C\u0921\u093C\u0947 \u0905\u0915\u094D\u0937\u0930\u094B\u0902 \u092E\u0947\u0902 \u0926\u093F\u0916\u093E\u090F\u0901, \u092B\u093F\u0930 \u0926\u093F\u0916\u093E\u090F\u0901 \u0915\u093F \u0909\u0938\u092E\u0947\u0902 \u0915\u093F\u0924\u0928\u0947 \u0905\u0915\u094D\u0937\u0930 \u0939\u0948\u0902\u0964"],q:[['What is `"Python"[1]`?','`"Python"[1]` \u0915\u094D\u092F\u093E \u0939\u0948?',["P","y","t"],1,"Counting starts at 0, so position 1 is the second character.","\u0917\u093F\u0928\u0924\u0940 0 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948, \u0907\u0938\u0932\u093F\u090F 1 \u0926\u0942\u0938\u0930\u093E \u0905\u0915\u094D\u0937\u0930 \u0939\u0948\u0964"],['What does `"ha" * 3` give?','`"ha" * 3` \u0915\u094D\u092F\u093E \u0926\u0947\u0924\u093E \u0939\u0948?',["hahaha","ha3",["An error","\u090F\u0930\u0930"]],0,"* repeats text.","* \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u0926\u094B\u0939\u0930\u093E\u0924\u093E \u0939\u0948\u0964"],["Which line prints `Age: 15` when `age = 15`?","`age = 15` \u0939\u094B\u0928\u0947 \u092A\u0930 \u0915\u094C\u0928-\u0938\u0940 \u0932\u093E\u0907\u0928 `Age: 15` \u0926\u093F\u0916\u093E\u090F\u0917\u0940?",['print("Age: {age}")','print(f"Age: {age}")','print("Age: " + age)'],1,"The f before the quote is needed; joining text and a number with + is an error.","\u0915\u094B\u091F \u0938\u0947 \u092A\u0939\u0932\u0947 f \u091C\u093C\u0930\u0942\u0930\u0940 \u0939\u0948; \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0914\u0930 \u0928\u0902\u092C\u0930 \u0915\u094B + \u0938\u0947 \u091C\u094B\u0921\u093C\u0928\u093E \u090F\u0930\u0930 \u0939\u0948\u0964"]]},{id:"py05",t:["Asking for input","\u0907\u0928\u092A\u0941\u091F \u0932\u0947\u0928\u093E"],b:["`input()` waits for the person to type something and gives it to your program. The text inside the brackets is the question shown.\n\n`input()` **always gives text**. To do maths, turn it into a number with `int()` or `float()`.","`input()` \u0930\u0941\u0915\u0915\u0930 \u0907\u0902\u0924\u091C\u093C\u093E\u0930 \u0915\u0930\u0924\u093E \u0939\u0948 \u0915\u093F \u0915\u094B\u0908 \u0915\u0941\u091B \u0932\u093F\u0916\u0947, \u0914\u0930 \u0935\u0939 \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0915\u094B \u0926\u0947 \u0926\u0947\u0924\u093E \u0939\u0948\u0964 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0938\u0935\u093E\u0932 \u0915\u0940 \u0924\u0930\u0939 \u0926\u093F\u0916\u0924\u093E \u0939\u0948\u0964\n\n`input()` **\u0939\u092E\u0947\u0936\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0926\u0947\u0924\u093E \u0939\u0948**\u0964 \u0939\u093F\u0938\u093E\u092C \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0909\u0938\u0947 `int()` \u092F\u093E `float()` \u0938\u0947 \u0928\u0902\u092C\u0930 \u092C\u0928\u093E\u090F\u0901\u0964"],code:`name = input("Your name: ")
birth = int(input("Year of birth: "))
print(f"{name}, you turn {2030 - birth} in 2030")`,stdin:`Ravi
2010`,task:["Ask for two numbers and print their sum.","\u0926\u094B \u0928\u0902\u092C\u0930 \u092A\u0942\u091B\u0947\u0902 \u0914\u0930 \u0909\u0928\u0915\u093E \u091C\u094B\u0921\u093C \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["You type 5. What is `input() + input()` if you type 5 again?","\u0906\u092A\u0928\u0947 5 \u0932\u093F\u0916\u093E \u0914\u0930 \u092B\u093F\u0930 5 \u0932\u093F\u0916\u093E\u0964 `input() + input()` \u0915\u094D\u092F\u093E \u0926\u0947\u0917\u093E?",["10","55",["An error","\u090F\u0930\u0930"]],1,"Both are text, so + joins them.","\u0926\u094B\u0928\u094B\u0902 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0939\u0948\u0902, \u0907\u0938\u0932\u093F\u090F + \u0909\u0928\u094D\u0939\u0947\u0902 \u091C\u094B\u0921\u093C\u0915\u0930 \u0932\u093F\u0916 \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],["Which one reads a price such as 49.5?","49.5 \u091C\u0948\u0938\u0940 \u0915\u093C\u0940\u092E\u0924 \u092A\u0922\u093C\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0915\u094D\u092F\u093E \u0932\u093F\u0916\u0947\u0902\u0917\u0947?",["int(input())","float(input())","str(input())"],1,"float keeps the decimal part.","float \u0926\u0936\u092E\u0932\u0935 \u0935\u093E\u0932\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u0930\u0916\u0924\u093E \u0939\u0948\u0964"],['What happens with `int("ten")`?','`int("ten")` \u0938\u0947 \u0915\u094D\u092F\u093E \u0939\u094B\u0917\u093E?',[["It gives 10","10 \u092E\u093F\u0932\u0947\u0917\u093E"],["It gives 0","0 \u092E\u093F\u0932\u0947\u0917\u093E"],["ValueError","ValueError"]],2,"int() can only read digits.","int() \u0938\u093F\u0930\u094D\u092B\u093C \u0905\u0902\u0915 \u092A\u0922\u093C \u0938\u0915\u0924\u093E \u0939\u0948\u0964"]]},{id:"py06",t:["Making decisions with if","if \u0938\u0947 \u092B\u093C\u0948\u0938\u0932\u093E"],b:["`if` runs its lines only when a condition is true. `elif` checks another condition, and `else` runs when nothing above was true.\n\nEach of these lines ends with `:` and the lines inside begin with 4 spaces.\n\nCompare with `==` equal, `!=` not equal, `<`, `>`, `<=`, `>=`.","`if` \u0905\u092A\u0928\u0940 \u0932\u093E\u0907\u0928\u0947\u0902 \u0924\u092D\u0940 \u091A\u0932\u093E\u0924\u093E \u0939\u0948 \u091C\u092C \u0936\u0930\u094D\u0924 \u0938\u0939\u0940 \u0939\u094B\u0964 `elif` \u0926\u0942\u0938\u0930\u0940 \u0936\u0930\u094D\u0924 \u0926\u0947\u0916\u0924\u093E \u0939\u0948, \u0914\u0930 `else` \u0924\u092C \u091A\u0932\u0924\u093E \u0939\u0948 \u091C\u092C \u090A\u092A\u0930 \u0915\u0941\u091B \u0938\u0939\u0940 \u0928 \u0939\u094B\u0964\n\n\u0907\u0928 \u0938\u092D\u0940 \u0932\u093E\u0907\u0928\u094B\u0902 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 `:` \u0939\u094B\u0924\u093E \u0939\u0948 \u0914\u0930 \u0905\u0902\u0926\u0930 \u0915\u0940 \u0932\u093E\u0907\u0928\u0947\u0902 4 \u0938\u094D\u092A\u0947\u0938 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0902\u0964\n\n\u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u091A\u093F\u0939\u094D\u0928: `==` \u092C\u0930\u093E\u092C\u0930, `!=` \u092C\u0930\u093E\u092C\u0930 \u0928\u0939\u0940\u0902, `<`, `>`, `<=`, `>=`\u0964"],code:`marks = 72

if marks >= 75:
    print("Distinction")
elif marks >= 33:
    print("Pass")
else:
    print("Try again, you can do it")`,task:["Change `marks` and run it three times so that each message appears once. Then add a message for 60 and above.","`marks` \u092C\u0926\u0932\u0915\u0930 \u0924\u0940\u0928 \u092C\u093E\u0930 \u091A\u0932\u093E\u090F\u0901 \u0924\u093E\u0915\u093F \u0939\u0930 \u0938\u0902\u0926\u0947\u0936 \u090F\u0915 \u092C\u093E\u0930 \u0906\u090F\u0964 \u092B\u093F\u0930 60 \u0914\u0930 \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u0938\u0902\u0926\u0947\u0936 \u091C\u094B\u0921\u093C\u0947\u0902\u0964"],q:[["What must come at the end of an `if` line?","`if` \u0932\u093E\u0907\u0928 \u0915\u0947 \u0905\u0902\u0924 \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F?",[";",":","{"],1,"The colon starts the block.","\u0915\u094B\u0932\u0928 \u0938\u0947 \u092C\u094D\u0932\u0949\u0915 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],["Which one checks that `x` is equal to 10?","`x` 10 \u0915\u0947 \u092C\u0930\u093E\u092C\u0930 \u0939\u0948, \u092F\u0939 \u0915\u094C\u0928 \u091C\u093E\u0901\u091A\u0924\u093E \u0939\u0948?",["if x = 10:","if x == 10:","if x === 10:"],1,"One = stores, two == compare.","\u090F\u0915 = \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916\u0924\u093E \u0939\u0948, \u0926\u094B == \u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964"],["When does `else` run?","`else` \u0915\u092C \u091A\u0932\u0924\u093E \u0939\u0948?",[["Always","\u0939\u092E\u0947\u0936\u093E"],["When the conditions above are false","\u091C\u092C \u090A\u092A\u0930 \u0915\u0940 \u0936\u0930\u094D\u0924\u0947\u0902 \u0917\u093C\u0932\u0924 \u0939\u094B\u0902"],["When there is an error","\u091C\u092C \u090F\u0930\u0930 \u0939\u094B"]],1,"else is for everything the conditions did not cover.","else \u0909\u0928 \u0938\u092C \u0915\u0947 \u0932\u093F\u090F \u0939\u0948 \u091C\u094B \u0936\u0930\u094D\u0924\u094B\u0902 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0906\u090F\u0964"]]},{id:"py07",t:["and, or, not","and, or, not"],b:["A condition is either `True` or `False`. You can combine conditions:\n\n- `and` is true when **both** sides are true\n- `or` is true when **at least one** side is true\n- `not` turns true into false\n\nPython also lets you write a range naturally: `13 <= age <= 19`.","\u0936\u0930\u094D\u0924 \u092F\u093E \u0924\u094B `True` \u0939\u094B\u0924\u0940 \u0939\u0948 \u092F\u093E `False`\u0964 \u0936\u0930\u094D\u0924\u094B\u0902 \u0915\u094B \u091C\u094B\u0921\u093C \u0938\u0915\u0924\u0947 \u0939\u0948\u0902:\n\n- `and` \u0924\u092C \u0938\u0939\u0940 \u091C\u092C **\u0926\u094B\u0928\u094B\u0902** \u0938\u0939\u0940 \u0939\u094B\u0902\n- `or` \u0924\u092C \u0938\u0939\u0940 \u091C\u092C **\u0915\u092E \u0938\u0947 \u0915\u092E \u090F\u0915** \u0938\u0939\u0940 \u0939\u094B\n- `not` \u0938\u0939\u0940 \u0915\u094B \u0917\u093C\u0932\u0924 \u092C\u0928\u093E \u0926\u0947\u0924\u093E \u0939\u0948\n\nPython \u092E\u0947\u0902 \u0938\u0940\u092E\u093E \u0938\u0940\u0927\u0947 \u0932\u093F\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902: `13 <= age <= 19`\u0964"],code:`age = 16
has_id = True

print(age >= 18 and has_id)
print(age >= 18 or has_id)
print(not has_id)

if 13 <= age <= 19:
    print("Teenager")`,task:["A ride needs a height of at least 140 and an age of at least 10. Write the check and test it with different values.","\u090F\u0915 \u091D\u0942\u0932\u0947 \u0915\u0947 \u0932\u093F\u090F \u090A\u0901\u091A\u093E\u0908 \u0915\u092E \u0938\u0947 \u0915\u092E 140 \u0914\u0930 \u0909\u092E\u094D\u0930 \u0915\u092E \u0938\u0947 \u0915\u092E 10 \u091A\u093E\u0939\u093F\u090F\u0964 \u091C\u093E\u0901\u091A \u0932\u093F\u0916\u0947\u0902 \u0914\u0930 \u0905\u0932\u0917 \u0935\u0948\u0932\u094D\u092F\u0942 \u0938\u0947 \u092A\u0930\u0916\u0947\u0902\u0964"],q:[["`True and False` gives","`True and False` \u0926\u0947\u0924\u093E \u0939\u0948",["True","False"],1,"and needs both sides to be true.","and \u0915\u0947 \u0932\u093F\u090F \u0926\u094B\u0928\u094B\u0902 \u0915\u093E \u0938\u0939\u0940 \u0939\u094B\u0928\u093E \u091C\u093C\u0930\u0942\u0930\u0940 \u0939\u0948\u0964"],["`5 > 3 or 2 > 9` gives","`5 > 3 or 2 > 9` \u0926\u0947\u0924\u093E \u0939\u0948",["True","False"],0,"The first part is true, and one is enough for or.","\u092A\u0939\u0932\u093E \u092D\u093E\u0917 \u0938\u0939\u0940 \u0939\u0948, \u0914\u0930 or \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u0915\u093E\u092B\u093C\u0940 \u0939\u0948\u0964"],['Which one means "not a weekend"?','"\u091B\u0941\u091F\u094D\u091F\u0940 \u0915\u093E \u0926\u093F\u0928 \u0928\u0939\u0940\u0902" \u0915\u094C\u0928-\u0938\u093E \u0939\u0948?',["weekend == not","not weekend","weekend not"],1,"not goes before the condition.","not \u0936\u0930\u094D\u0924 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0906\u0924\u093E \u0939\u0948\u0964"]]},{id:"py08",t:["Repeating with for","for \u0938\u0947 \u0926\u094B\u0939\u0930\u093E\u0928\u093E"],b:["A `for` loop repeats its lines once for each item. `range(5)` gives 0, 1, 2, 3, 4: it starts at 0 and stops **before** 5.\n\n`range(1, 11)` goes from 1 to 10. `range(0, 20, 5)` jumps by 5.","`for` \u0932\u0942\u092A \u0939\u0930 \u091A\u0940\u091C\u093C \u0915\u0947 \u0932\u093F\u090F \u0905\u092A\u0928\u0940 \u0932\u093E\u0907\u0928\u0947\u0902 \u090F\u0915 \u092C\u093E\u0930 \u0926\u094B\u0939\u0930\u093E\u0924\u093E \u0939\u0948\u0964 `range(5)` \u0926\u0947\u0924\u093E \u0939\u0948 0, 1, 2, 3, 4: \u092F\u0939 0 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0915\u0930 5 \u0938\u0947 **\u092A\u0939\u0932\u0947** \u0930\u0941\u0915\u0924\u093E \u0939\u0948\u0964\n\n`range(1, 11)` 1 \u0938\u0947 10 \u0924\u0915 \u091C\u093E\u0924\u093E \u0939\u0948\u0964 `range(0, 20, 5)` 5 \u0915\u0940 \u091B\u0932\u093E\u0901\u0917 \u0932\u0917\u093E\u0924\u093E \u0939\u0948\u0964"],code:`for i in range(1, 6):
    print("7 x", i, "=", 7 * i)

total = 0
for n in range(1, 101):
    total = total + n
print("Sum of 1 to 100:", total)`,task:["Print the full table of any number from 1 to 10.","\u0915\u093F\u0938\u0940 \u092D\u0940 \u0928\u0902\u092C\u0930 \u0915\u093E 1 \u0938\u0947 10 \u0924\u0915 \u092A\u0942\u0930\u093E \u092A\u0939\u093E\u0921\u093C\u093E \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["What is the last number in `range(10)`?","`range(10)` \u0915\u093E \u0906\u0916\u093C\u093F\u0930\u0940 \u0928\u0902\u092C\u0930 \u0915\u094D\u092F\u093E \u0939\u0948?",["10","9","11"],1,"range stops before the end number.","range \u0905\u0902\u0924 \u0935\u093E\u0932\u0947 \u0928\u0902\u092C\u0930 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0930\u0941\u0915\u0924\u093E \u0939\u0948\u0964"],["How many times does `for i in range(2, 6)` run?","`for i in range(2, 6)` \u0915\u093F\u0924\u0928\u0940 \u092C\u093E\u0930 \u091A\u0932\u0947\u0917\u093E?",["4","5","6"],0,"For 2, 3, 4 and 5.","2, 3, 4 \u0914\u0930 5 \u0915\u0947 \u0932\u093F\u090F\u0964"],["What does `range(10, 0, -1)` do?","`range(10, 0, -1)` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Gives an error","\u090F\u0930\u0930 \u0926\u0947\u0924\u093E \u0939\u0948"],["Counts down from 10 to 1","10 \u0938\u0947 1 \u0924\u0915 \u0909\u0932\u094D\u091F\u0940 \u0917\u093F\u0928\u0924\u0940"],["Counts up from 0","0 \u0938\u0947 \u090A\u092A\u0930 \u0917\u093F\u0928\u0924\u0940"]],1,"A step of -1 goes backwards.","-1 \u0915\u093E \u092E\u0924\u0932\u092C \u0939\u0948 \u092A\u0940\u091B\u0947 \u0915\u0940 \u0913\u0930\u0964"]]},{id:"py09",t:["Repeating with while","while \u0938\u0947 \u0926\u094B\u0939\u0930\u093E\u0928\u093E"],b:["`while` repeats as long as its condition is true. Use it when you do not know how many times you need.\n\nSomething inside must change the condition, or the loop never ends. If that happens, tap **Stop**.\n\n`break` leaves the loop at once, and `continue` jumps to the next round.","`while` \u0924\u092C \u0924\u0915 \u0926\u094B\u0939\u0930\u093E\u0924\u093E \u0939\u0948 \u091C\u092C \u0924\u0915 \u0936\u0930\u094D\u0924 \u0938\u0939\u0940 \u0930\u0939\u0947\u0964 \u091C\u092C \u092A\u0924\u093E \u0928 \u0939\u094B \u0915\u093F \u0915\u093F\u0924\u0928\u0940 \u092C\u093E\u0930 \u091A\u0932\u093E\u0928\u093E \u0939\u0948, \u0924\u092C \u0907\u0938\u0915\u093E \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u0930\u0947\u0902\u0964\n\n\u0905\u0902\u0926\u0930 \u0915\u0941\u091B \u0910\u0938\u093E \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F \u091C\u094B \u0936\u0930\u094D\u0924 \u092C\u0926\u0932\u0947, \u0928\u0939\u0940\u0902 \u0924\u094B \u0932\u0942\u092A \u0915\u092D\u0940 \u0916\u093C\u0924\u094D\u092E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E\u0964 \u0910\u0938\u093E \u0939\u094B \u0924\u094B **Stop** \u0926\u092C\u093E\u090F\u0901\u0964\n\n`break` \u0932\u0942\u092A \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u092C\u093E\u0939\u0930 \u0928\u093F\u0915\u093E\u0932\u0924\u093E \u0939\u0948, \u0914\u0930 `continue` \u0905\u0917\u0932\u0947 \u091A\u0915\u094D\u0915\u0930 \u092A\u0930 \u091C\u093E\u0924\u093E \u0939\u0948\u0964"],code:`money = 1000
year = 0

while money < 2000:
    money = money * 1.10   # 10% growth
    year = year + 1

print("Doubled after", year, "years")

for n in range(1, 10):
    if n % 2 == 0:
        continue
    if n > 7:
        break
    print(n)`,task:['Print a countdown from 10 to 1 with `while`, then print "Go!".','`while` \u0938\u0947 10 \u0938\u0947 1 \u0924\u0915 \u0909\u0932\u094D\u091F\u0940 \u0917\u093F\u0928\u0924\u0940 \u0926\u093F\u0916\u093E\u090F\u0901, \u092B\u093F\u0930 "Go!" \u0926\u093F\u0916\u093E\u090F\u0901\u0964'],q:[["`x = 1` then `while x < 5: print(x)`. What happens?","`x = 1` \u092B\u093F\u0930 `while x < 5: print(x)`\u0964 \u0915\u094D\u092F\u093E \u0939\u094B\u0917\u093E?",[["Prints 1 to 4","1 \u0938\u0947 4 \u0926\u093F\u0916\u0947\u0917\u093E"],["Never ends","\u0915\u092D\u0940 \u0916\u093C\u0924\u094D\u092E \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E"],["Prints nothing","\u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u0926\u093F\u0916\u0947\u0917\u093E"]],1,"x never changes, so the condition stays true.","x \u092C\u0926\u0932\u0924\u093E \u0939\u0940 \u0928\u0939\u0940\u0902, \u0907\u0938\u0932\u093F\u090F \u0936\u0930\u094D\u0924 \u0938\u0939\u0940 \u092C\u0928\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0964"],["Which word leaves a loop at once?","\u0932\u0942\u092A \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u092C\u093E\u0939\u0930 \u0915\u094C\u0928 \u0928\u093F\u0915\u093E\u0932\u0924\u093E \u0939\u0948?",["stop","break","continue"],1,"continue only skips to the next round.","continue \u0938\u093F\u0930\u094D\u092B\u093C \u0905\u0917\u0932\u0947 \u091A\u0915\u094D\u0915\u0930 \u092A\u0930 \u0932\u0947 \u091C\u093E\u0924\u093E \u0939\u0948\u0964"],["When is `while` better than `for`?","`while` \u0915\u092C `for` \u0938\u0947 \u092C\u0947\u0939\u0924\u0930 \u0939\u0948?",[["When the number of rounds is not known","\u091C\u092C \u091A\u0915\u094D\u0915\u0930 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 \u092A\u0924\u093E \u0928 \u0939\u094B"],["When printing","\u091C\u092C print \u0915\u0930\u0928\u093E \u0939\u094B"],["Never","\u0915\u092D\u0940 \u0928\u0939\u0940\u0902"]],0,'For example, "ask again until the password is right".','\u091C\u0948\u0938\u0947, "\u0938\u0939\u0940 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u0906\u0928\u0947 \u0924\u0915 \u092A\u0942\u091B\u0924\u0947 \u0930\u0939\u094B"\u0964']]},{id:"py10",t:["Lists","\u0932\u093F\u0938\u094D\u091F"],b:["A list keeps many values in order, inside `[ ]`. Positions begin at 0.\n\n- `items.append(x)` adds at the end\n- `items.remove(x)` removes a value\n- `len(items)` counts them\n- `items.sort()` puts them in order\n- `sum(items)`, `max(items)`, `min(items)`","\u0932\u093F\u0938\u094D\u091F \u0915\u0908 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u0915\u094D\u0930\u092E \u0938\u0947 `[ ]` \u092E\u0947\u0902 \u0930\u0916\u0924\u0940 \u0939\u0948\u0964 \u091C\u0917\u0939\u0947\u0902 0 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0902\u0964\n\n- `items.append(x)` \u0905\u0902\u0924 \u092E\u0947\u0902 \u091C\u094B\u0921\u093C\u0924\u093E \u0939\u0948\n- `items.remove(x)` \u0935\u0948\u0932\u094D\u092F\u0942 \u0939\u091F\u093E\u0924\u093E \u0939\u0948\n- `len(items)` \u0917\u093F\u0928\u0924\u0940 \u092C\u0924\u093E\u0924\u093E \u0939\u0948\n- `items.sort()` \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0932\u0917\u093E\u0924\u093E \u0939\u0948\n- `sum(items)`, `max(items)`, `min(items)`"],code:`marks = [78, 92, 65, 88]
marks.append(71)

print(marks[0], marks[-1])
print("Highest:", max(marks))
print("Average:", sum(marks) / len(marks))

for m in marks:
    if m >= 75:
        print(m, "is a distinction")`,task:["Make a list of five friends and print them in alphabetical order, one on each line.","\u092A\u093E\u0901\u091A \u0926\u094B\u0938\u094D\u0924\u094B\u0902 \u0915\u0940 \u0932\u093F\u0938\u094D\u091F \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 \u0935\u0930\u094D\u0923\u092E\u093E\u0932\u093E \u0915\u0947 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u090F\u0915-\u090F\u0915 \u0932\u093E\u0907\u0928 \u092A\u0930 \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["`a = [4, 8, 6]`. What is `a[1]`?","`a = [4, 8, 6]`\u0964 `a[1]` \u0915\u094D\u092F\u093E \u0939\u0948?",["4","8","6"],1,"Position 1 is the second item.","\u091C\u0917\u0939 1 \u0926\u0942\u0938\u0930\u0940 \u091A\u0940\u091C\u093C \u0939\u0948\u0964"],["A list has 3 items. Which position gives an error?","\u0932\u093F\u0938\u094D\u091F \u092E\u0947\u0902 3 \u091A\u0940\u091C\u093C\u0947\u0902 \u0939\u0948\u0902\u0964 \u0915\u094C\u0928-\u0938\u0940 \u091C\u0917\u0939 \u090F\u0930\u0930 \u0926\u0947\u0917\u0940?",["a[2]","a[-1]","a[3]"],2,"The positions are 0, 1 and 2.","\u091C\u0917\u0939\u0947\u0902 0, 1 \u0914\u0930 2 \u0939\u0948\u0902\u0964"],["How do you add 5 at the end?","5 \u0915\u094B \u0905\u0902\u0924 \u092E\u0947\u0902 \u0915\u0948\u0938\u0947 \u091C\u094B\u0921\u093C\u0947\u0902\u0917\u0947?",["a.append(5)","a.add(5)","a + 5"],0,"add is for sets.","add \u0938\u0947\u091F \u0915\u0947 \u0932\u093F\u090F \u0939\u094B\u0924\u093E \u0939\u0948\u0964"]]},{id:"py11",t:["Slicing and list tricks","\u0938\u094D\u0932\u093E\u0907\u0938 \u0914\u0930 \u0932\u093F\u0938\u094D\u091F \u0915\u0940 \u0924\u0930\u0915\u0940\u092C\u0947\u0902"],b:["A **slice** takes a part: `a[start:end]` goes from start up to, but not including, end. Leave one out to go from the beginning or to the end. `a[::-1]` reverses.\n\nA **list comprehension** builds a new list in one line: `[x * 2 for x in a if x > 10]`.","**\u0938\u094D\u0932\u093E\u0907\u0938** \u090F\u0915 \u0939\u093F\u0938\u094D\u0938\u093E \u0932\u0947\u0924\u093E \u0939\u0948: `a[start:end]` start \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0915\u0930 end \u0938\u0947 \u092A\u0939\u0932\u0947 \u0924\u0915 \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u0915\u094B\u0908 \u090F\u0915 \u091B\u094B\u0921\u093C \u0926\u0947\u0902 \u0924\u094B \u0936\u0941\u0930\u0942 \u0938\u0947 \u092F\u093E \u0905\u0902\u0924 \u0924\u0915 \u091C\u093E\u0924\u093E \u0939\u0948\u0964 `a[::-1]` \u0909\u0932\u094D\u091F\u093E \u0915\u0930 \u0926\u0947\u0924\u093E \u0939\u0948\u0964\n\n**List comprehension** \u090F\u0915 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u0928\u0908 \u0932\u093F\u0938\u094D\u091F \u092C\u0928\u093E\u0924\u093E \u0939\u0948: `[x * 2 for x in a if x > 10]`\u0964"],code:`days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
print(days[0:5])
print(days[5:])
print(days[::-1])

squares = [n * n for n in range(1, 8)]
print(squares)
even = [n for n in squares if n % 2 == 0]
print(even)`,task:["From `[12, 45, 7, 33, 90]` build a new list with only the numbers above 30.","`[12, 45, 7, 33, 90]` \u0938\u0947 \u0928\u0908 \u0932\u093F\u0938\u094D\u091F \u092C\u0928\u093E\u090F\u0901 \u091C\u093F\u0938\u092E\u0947\u0902 \u0938\u093F\u0930\u094D\u092B\u093C 30 \u0938\u0947 \u092C\u0921\u093C\u0947 \u0928\u0902\u092C\u0930 \u0939\u094B\u0902\u0964"],q:[["`[1, 2, 3, 4][1:3]` gives","`[1, 2, 3, 4][1:3]` \u0926\u0947\u0924\u093E \u0939\u0948",["[1, 2, 3]","[2, 3]","[2, 3, 4]"],1,"Positions 1 and 2; the end is not included.","\u091C\u0917\u0939 1 \u0914\u0930 2; \u0905\u0902\u0924 \u0936\u093E\u092E\u093F\u0932 \u0928\u0939\u0940\u0902\u0964"],["How do you reverse the text `s`?","\u091F\u0947\u0915\u094D\u0938\u094D\u091F `s` \u0915\u094B \u0909\u0932\u094D\u091F\u093E \u0915\u0948\u0938\u0947 \u0915\u0930\u0947\u0902\u0917\u0947?",["s[::-1]","s.reverse()","s[-1]"],0,"Slices work on text too; text has no reverse().","\u0938\u094D\u0932\u093E\u0907\u0938 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092A\u0930 \u092D\u0940 \u091A\u0932\u0924\u093E \u0939\u0948; \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092E\u0947\u0902 reverse() \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964"],["`[x + 1 for x in [1, 2]]` gives","`[x + 1 for x in [1, 2]]` \u0926\u0947\u0924\u093E \u0939\u0948",["[1, 2, 1]","[2, 3]","[3]"],1,"Each item becomes x + 1.","\u0939\u0930 \u091A\u0940\u091C\u093C x + 1 \u092C\u0928 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964"]]},{id:"py12",t:["Dictionaries","\u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940"],b:['A dictionary stores pairs of **key** and **value** inside `{ }`, like a phone book: look up a name, get the number.\n\n- `d["key"]` reads a value\n- `d["key"] = value` adds or changes one\n- `d.get("key", 0)` gives 0 when the key is missing\n- `for k, v in d.items():` goes through all pairs','\u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 `{ }` \u092E\u0947\u0902 **key** \u0914\u0930 **value** \u0915\u0940 \u091C\u094B\u0921\u093C\u093F\u092F\u093E\u0901 \u0930\u0916\u0924\u0940 \u0939\u0948, \u091C\u0948\u0938\u0947 \u092B\u093C\u094B\u0928 \u092C\u0941\u0915: \u0928\u093E\u092E \u0922\u0942\u0901\u0922\u0947\u0902, \u0928\u0902\u092C\u0930 \u092A\u093E\u090F\u0901\u0964\n\n- `d["key"]` \u0935\u0948\u0932\u094D\u092F\u0942 \u092A\u0922\u093C\u0924\u093E \u0939\u0948\n- `d["key"] = value` \u091C\u094B\u0921\u093C\u0924\u093E \u092F\u093E \u092C\u0926\u0932\u0924\u093E \u0939\u0948\n- `d.get("key", 0)` key \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 0 \u0926\u0947\u0924\u093E \u0939\u0948\n- `for k, v in d.items():` \u0938\u092D\u0940 \u091C\u094B\u0921\u093C\u093F\u092F\u094B\u0902 \u092A\u0930 \u091A\u0932\u0924\u093E \u0939\u0948'],code:`price = {"pen": 10, "notebook": 45, "eraser": 5}
price["scale"] = 15

print(price["notebook"])
print(price.get("bag", "not in shop"))

word = "banana"
count = {}
for letter in word:
    count[letter] = count.get(letter, 0) + 1
print(count)`,task:["Make a dictionary of three subjects and marks, then print each subject with its marks.","\u0924\u0940\u0928 \u0935\u093F\u0937\u092F\u094B\u0902 \u0914\u0930 \u0905\u0902\u0915\u094B\u0902 \u0915\u0940 \u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 \u092C\u0928\u093E\u090F\u0901, \u092B\u093F\u0930 \u0939\u0930 \u0935\u093F\u0937\u092F \u0909\u0938\u0915\u0947 \u0905\u0902\u0915\u094B\u0902 \u0915\u0947 \u0938\u093E\u0925 \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["What do you use to look up a value?","\u0935\u0948\u0932\u094D\u092F\u0942 \u0922\u0942\u0901\u0922\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0915\u094D\u092F\u093E \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0939\u094B\u0924\u093E \u0939\u0948?",[["Its position","\u0909\u0938\u0915\u0940 \u091C\u0917\u0939"],["Its key","\u0909\u0938\u0915\u0940 key"],["Its length","\u0909\u0938\u0915\u0940 \u0932\u0902\u092C\u093E\u0908"]],1,"Dictionaries work by key, lists by position.","\u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 key \u0938\u0947, \u0932\u093F\u0938\u094D\u091F \u091C\u0917\u0939 \u0938\u0947 \u091A\u0932\u0924\u0940 \u0939\u0948\u0964"],['`d["x"]` when "x" is missing gives','"x" \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 `d["x"]` \u0926\u0947\u0924\u093E \u0939\u0948',["None","0","KeyError"],2,'Use d.get("x") to avoid the error.','\u090F\u0930\u0930 \u0938\u0947 \u092C\u091A\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F d.get("x") \u0932\u093F\u0916\u0947\u0902\u0964'],["How many values can one key have?","\u090F\u0915 key \u0915\u0940 \u0915\u093F\u0924\u0928\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0939\u094B \u0938\u0915\u0924\u0940 \u0939\u0948\u0902?",["1","2",["Any number","\u0915\u093F\u0924\u0928\u0940 \u092D\u0940"]],0,"One value, but that value can itself be a list.","\u090F\u0915 \u0939\u0940, \u092A\u0930 \u0935\u0939 \u0935\u0948\u0932\u094D\u092F\u0942 \u0916\u093C\u0941\u0926 \u0932\u093F\u0938\u094D\u091F \u0939\u094B \u0938\u0915\u0924\u0940 \u0939\u0948\u0964"]]},{id:"py13",t:["Tuples and sets","\u091F\u092A\u0932 \u0914\u0930 \u0938\u0947\u091F"],b:["A **tuple** `(3, 5)` is like a list that cannot be changed. It is good for things that belong together, such as a point on a map.\n\nA **set** `{1, 2, 3}` keeps each value only once and has no order. Use it to remove repeats and to compare groups: `a & b` common, `a | b` all, `a - b` only in a.","**\u091F\u092A\u0932** `(3, 5)` \u0910\u0938\u0940 \u0932\u093F\u0938\u094D\u091F \u091C\u0948\u0938\u093E \u0939\u0948 \u091C\u093F\u0938\u0947 \u092C\u0926\u0932\u093E \u0928\u0939\u0940\u0902 \u091C\u093E \u0938\u0915\u0924\u093E\u0964 \u092F\u0939 \u0938\u093E\u0925 \u0930\u0939\u0928\u0947 \u0935\u093E\u0932\u0940 \u091A\u0940\u091C\u093C\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0905\u091A\u094D\u091B\u093E \u0939\u0948, \u091C\u0948\u0938\u0947 \u0928\u0915\u093C\u094D\u0936\u0947 \u0915\u093E \u090F\u0915 \u092C\u093F\u0902\u0926\u0941\u0964\n\n**\u0938\u0947\u091F** `{1, 2, 3}` \u0939\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u090F\u0915 \u0939\u0940 \u092C\u093E\u0930 \u0930\u0916\u0924\u093E \u0939\u0948 \u0914\u0930 \u0909\u0938\u0915\u093E \u0915\u094B\u0908 \u0915\u094D\u0930\u092E \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964 \u0926\u094B\u0939\u0930\u093E\u0935 \u0939\u091F\u093E\u0928\u0947 \u0914\u0930 \u0938\u092E\u0942\u0939\u094B\u0902 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u0932\u093F\u090F: `a & b` \u0926\u094B\u0928\u094B\u0902 \u092E\u0947\u0902, `a | b` \u0938\u092D\u0940, `a - b` \u0938\u093F\u0930\u094D\u092B\u093C a \u092E\u0947\u0902\u0964"],code:`point = (19.07, 72.87)
lat, lon = point
print("Latitude:", lat)

cricket = {"Asha", "Ravi", "Meena"}
chess = {"Ravi", "John"}
print(cricket & chess)
print(len(cricket | chess))

numbers = [3, 1, 3, 2, 1]
print(sorted(set(numbers)))`,task:["Ask for a sentence and print how many different letters it uses.","\u090F\u0915 \u0935\u093E\u0915\u094D\u092F \u092A\u0942\u091B\u0947\u0902 \u0914\u0930 \u0926\u093F\u0916\u093E\u090F\u0901 \u0915\u093F \u0909\u0938\u092E\u0947\u0902 \u0915\u093F\u0924\u0928\u0947 \u0905\u0932\u0917-\u0905\u0932\u0917 \u0905\u0915\u094D\u0937\u0930 \u0939\u0948\u0902\u0964"],q:[["What does `len({1, 1, 2})` give?","`len({1, 1, 2})` \u0915\u094D\u092F\u093E \u0926\u0947\u0924\u093E \u0939\u0948?",["3","2","1"],1,"A set keeps 1 only once.","\u0938\u0947\u091F 1 \u0915\u094B \u090F\u0915 \u0939\u0940 \u092C\u093E\u0930 \u0930\u0916\u0924\u093E \u0939\u0948\u0964"],["Which one cannot be changed after it is made?","\u092C\u0928\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0915\u094C\u0928 \u0928\u0939\u0940\u0902 \u092C\u0926\u0932 \u0938\u0915\u0924\u093E?",[["List","\u0932\u093F\u0938\u094D\u091F"],["Tuple","\u091F\u092A\u0932"],["Dictionary","\u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940"]],1,"A tuple is fixed.","\u091F\u092A\u0932 \u0938\u094D\u0925\u093F\u0930 \u0930\u0939\u0924\u093E \u0939\u0948\u0964"],["`{1, 2, 3} & {2, 3, 4}` gives","`{1, 2, 3} & {2, 3, 4}` \u0926\u0947\u0924\u093E \u0939\u0948",["{2, 3}","{1, 2, 3, 4}","{1}"],0,"& keeps what both have.","& \u0935\u0939\u0940 \u0930\u0916\u0924\u093E \u0939\u0948 \u091C\u094B \u0926\u094B\u0928\u094B\u0902 \u092E\u0947\u0902 \u0939\u094B\u0964"]]},{id:"py14",t:["Functions","\u092B\u093C\u0902\u0915\u094D\u0936\u0928"],b:["A function is a named block that you can use again and again. Create it with `def`, then call it by its name with `( )`.\n\nThe names in the brackets are **parameters**: values that the function receives. `return` sends a result back and ends the function.\n\n`print` only shows a value; `return` gives it to the rest of your program.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u090F\u0915 \u0928\u093E\u092E \u0935\u093E\u0932\u093E \u092C\u094D\u0932\u0949\u0915 \u0939\u0948 \u091C\u093F\u0938\u0947 \u092C\u093E\u0930-\u092C\u093E\u0930 \u0907\u0938\u094D\u0924\u0947\u092E\u093E\u0932 \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964 \u0907\u0938\u0947 `def` \u0938\u0947 \u092C\u0928\u093E\u090F\u0901, \u092B\u093F\u0930 \u0928\u093E\u092E \u0914\u0930 `( )` \u0938\u0947 \u092C\u0941\u0932\u093E\u090F\u0901\u0964\n\n\u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0915\u0947 \u0928\u093E\u092E **\u092A\u0948\u0930\u093E\u092E\u0940\u091F\u0930** \u0939\u0948\u0902: \u0935\u0947 \u0935\u0948\u0932\u094D\u092F\u0942 \u091C\u094B \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094B \u092E\u093F\u0932\u0924\u0940 \u0939\u0948\u0902\u0964 `return` \u0928\u0924\u0940\u091C\u093E \u0935\u093E\u092A\u0938 \u092D\u0947\u091C\u0924\u093E \u0939\u0948 \u0914\u0930 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0916\u093C\u0924\u094D\u092E \u0915\u0930\u0924\u093E \u0939\u0948\u0964\n\n`print` \u0938\u093F\u0930\u094D\u092B\u093C \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948; `return` \u0935\u0948\u0932\u094D\u092F\u0942 \u092C\u093E\u0915\u093C\u0940 \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0915\u094B \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],code:`def area(length, width):
    return length * width

def greet(name="friend"):
    print(f"Hello, {name}!")

room = area(12, 10)
print("Area:", room)
print("Two rooms:", room * 2)
greet("Asha")
greet()`,task:["Write a function `to_fahrenheit(c)` that returns `c * 9 / 5 + 32`, and print the result for 37.","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 `to_fahrenheit(c)` \u0932\u093F\u0916\u0947\u0902 \u091C\u094B `c * 9 / 5 + 32` return \u0915\u0930\u0947, \u0914\u0930 37 \u0915\u0947 \u0932\u093F\u090F \u0928\u0924\u0940\u091C\u093E \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["A function without `return` gives back","\u092C\u093F\u0928\u093E `return` \u0935\u093E\u0932\u093E \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094D\u092F\u093E \u0932\u094C\u091F\u093E\u0924\u093E \u0939\u0948?",["0","None",'""'],1,'That is why `x = print("hi")` makes x None.','\u0907\u0938\u0940\u0932\u093F\u090F `x = print("hi")` \u0938\u0947 x None \u092C\u0928\u0924\u093E \u0939\u0948\u0964'],["In `def f(a, b=2)`, what is `f(5)` using for b?","`def f(a, b=2)` \u092E\u0947\u0902 `f(5)` \u0915\u0947 \u0932\u093F\u090F b \u0915\u094D\u092F\u093E \u0939\u094B\u0917\u093E?",["5","2",["An error","\u090F\u0930\u0930"]],1,"b has a default value.","b \u0915\u0940 \u092A\u0939\u0932\u0947 \u0938\u0947 \u0924\u092F \u0935\u0948\u0932\u094D\u092F\u0942 \u0939\u0948\u0964"],["Which word creates a function?","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u093F\u0938 \u0936\u092C\u094D\u0926 \u0938\u0947 \u092C\u0928\u0924\u093E \u0939\u0948?",["function","def","fun"],1,"def is short for define.","def, define \u0915\u093E \u091B\u094B\u091F\u093E \u0930\u0942\u092A \u0939\u0948\u0964"]]},{id:"py15",t:["Handling errors","\u090F\u0930\u0930 \u0938\u0901\u092D\u093E\u0932\u0928\u093E"],b:["Errors are normal. Read the **last line** first: it says what went wrong. The line number says where.\n\n`try` lets your program continue: if a line inside it fails, Python jumps to `except`. Catch only the error you expect, so real mistakes stay visible.","\u090F\u0930\u0930 \u0906\u0928\u093E \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0939\u0948\u0964 \u0938\u092C\u0938\u0947 \u092A\u0939\u0932\u0947 **\u0906\u0916\u093C\u093F\u0930\u0940 \u0932\u093E\u0907\u0928** \u092A\u0922\u093C\u0947\u0902: \u0935\u0939 \u092C\u0924\u093E\u0924\u0940 \u0939\u0948 \u0915\u093F \u0915\u094D\u092F\u093E \u0939\u0941\u0906\u0964 \u0932\u093E\u0907\u0928 \u0928\u0902\u092C\u0930 \u092C\u0924\u093E\u0924\u093E \u0939\u0948 \u0915\u093F \u0915\u0939\u093E\u0901\u0964\n\n`try` \u0938\u0947 \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u091A\u0932\u0924\u093E \u0930\u0939\u0924\u093E \u0939\u0948: \u0905\u0902\u0926\u0930 \u0915\u0940 \u0932\u093E\u0907\u0928 \u092B\u093C\u0947\u0932 \u0939\u094B \u0924\u094B Python `except` \u092A\u0930 \u091A\u0932\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u0938\u093F\u0930\u094D\u092B\u093C \u0935\u0939\u0940 \u090F\u0930\u0930 \u092A\u0915\u0921\u093C\u0947\u0902 \u091C\u093F\u0938\u0915\u0940 \u0909\u092E\u094D\u092E\u0940\u0926 \u0939\u094B, \u0924\u093E\u0915\u093F \u0905\u0938\u0932\u0940 \u0917\u093C\u0932\u0924\u093F\u092F\u093E\u0901 \u0926\u093F\u0916\u0924\u0940 \u0930\u0939\u0947\u0902\u0964"],code:`def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"

print(divide(10, 4))
print(divide(10, 0))

for text in ["42", "hello", "7"]:
    try:
        print(int(text) * 2)
    except ValueError:
        print(text, "is not a number")`,task:["Ask for a number again and again until the person types a real number.","\u0924\u092C \u0924\u0915 \u0928\u0902\u092C\u0930 \u092A\u0942\u091B\u0924\u0947 \u0930\u0939\u0947\u0902 \u091C\u092C \u0924\u0915 \u0915\u094B\u0908 \u0938\u0939\u0940 \u0928\u0902\u092C\u0930 \u0928 \u0932\u093F\u0916\u0947\u0964"],q:[["Which part of an error message should you read first?","\u090F\u0930\u0930 \u0938\u0902\u0926\u0947\u0936 \u0915\u093E \u0915\u094C\u0928-\u0938\u093E \u092D\u093E\u0917 \u092A\u0939\u0932\u0947 \u092A\u0922\u093C\u0947\u0902?",[["The first line","\u092A\u0939\u0932\u0940 \u0932\u093E\u0907\u0928"],["The last line","\u0906\u0916\u093C\u093F\u0930\u0940 \u0932\u093E\u0907\u0928"],["The file name","\u092B\u093C\u093E\u0907\u0932 \u0915\u093E \u0928\u093E\u092E"]],1,"It has the type of error and the reason.","\u0909\u0938\u092E\u0947\u0902 \u090F\u0930\u0930 \u0915\u093E \u092A\u094D\u0930\u0915\u093E\u0930 \u0914\u0930 \u0915\u093E\u0930\u0923 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],['`int("abc")` causes','`int("abc")` \u0938\u0947 \u0906\u0924\u093E \u0939\u0948',["TypeError","ValueError","NameError"],1,"The type (text) is fine, but the value is not a number.","\u092A\u094D\u0930\u0915\u093E\u0930 (\u091F\u0947\u0915\u094D\u0938\u094D\u091F) \u0920\u0940\u0915 \u0939\u0948, \u092A\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0928\u0902\u092C\u0930 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964"],["Why not write a plain `except:`?","\u0938\u093F\u0930\u094D\u092B\u093C `except:` \u0915\u094D\u092F\u094B\u0902 \u0928 \u0932\u093F\u0916\u0947\u0902?",[["It is slow","\u092F\u0939 \u0927\u0940\u092E\u093E \u0939\u0948"],["It hides real mistakes","\u092F\u0939 \u0905\u0938\u0932\u0940 \u0917\u093C\u0932\u0924\u093F\u092F\u093E\u0901 \u091B\u093F\u092A\u093E \u0926\u0947\u0924\u093E \u0939\u0948"],["It is not allowed","\u0907\u0938\u0915\u0940 \u0907\u091C\u093E\u091C\u093C\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948"]],1,"It catches everything, even typing mistakes in your code.","\u092F\u0939 \u0938\u092C \u0915\u0941\u091B \u092A\u0915\u0921\u093C \u0932\u0947\u0924\u093E \u0939\u0948, \u0906\u092A\u0915\u0947 \u0915\u094B\u0921 \u0915\u0940 \u0938\u094D\u092A\u0947\u0932\u093F\u0902\u0917 \u0915\u0940 \u0917\u093C\u0932\u0924\u0940 \u092D\u0940\u0964"]]},{id:"py16",t:["Files","\u092B\u093C\u093E\u0907\u0932\u0947\u0902"],b:['Variables disappear when the program ends. A file stays.\n\n`with open(name, "w") as f:` opens a file for writing and closes it for you. Modes: `"w"` write from the beginning, `"a"` add at the end, `"r"` read.\n\nFiles you create here appear in the Files panel of your project.','\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0924\u0947 \u0939\u0940 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092E\u093F\u091F \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964 \u092B\u093C\u093E\u0907\u0932 \u092C\u0928\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0964\n\n`with open(name, "w") as f:` \u0932\u093F\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u092B\u093C\u093E\u0907\u0932 \u0916\u094B\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0916\u093C\u0941\u0926 \u092C\u0902\u0926 \u0915\u0930 \u0926\u0947\u0924\u093E \u0939\u0948\u0964 \u092E\u094B\u0921: `"w"` \u0936\u0941\u0930\u0942 \u0938\u0947 \u0932\u093F\u0916\u0928\u093E, `"a"` \u0905\u0902\u0924 \u092E\u0947\u0902 \u091C\u094B\u0921\u093C\u0928\u093E, `"r"` \u092A\u0922\u093C\u0928\u093E\u0964\n\n\u092F\u0939\u093E\u0901 \u092C\u0928\u093E\u0908 \u0917\u0908 \u092B\u093C\u093E\u0907\u0932\u0947\u0902 \u0906\u092A\u0915\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0915\u0947 Files \u092A\u0948\u0928\u0932 \u092E\u0947\u0902 \u0926\u093F\u0916\u0924\u0940 \u0939\u0948\u0902\u0964'],code:`with open("tasks.txt", "w") as f:
    f.write("Finish homework\\n")
    f.write("Practise Python\\n")

with open("tasks.txt", "a") as f:
    f.write("Play cricket\\n")

with open("tasks.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())`,task:["Write the numbers 1 to 10 into a file, one on each line, then read them back and print their sum.","1 \u0938\u0947 10 \u0924\u0915 \u0915\u0947 \u0928\u0902\u092C\u0930 \u090F\u0915-\u090F\u0915 \u0932\u093E\u0907\u0928 \u092E\u0947\u0902 \u092B\u093C\u093E\u0907\u0932 \u092E\u0947\u0902 \u0932\u093F\u0916\u0947\u0902, \u092B\u093F\u0930 \u092A\u0922\u093C\u0915\u0930 \u0909\u0928\u0915\u093E \u091C\u094B\u0921\u093C \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["Which mode keeps the old text and adds more?","\u0915\u094C\u0928-\u0938\u093E \u092E\u094B\u0921 \u092A\u0941\u0930\u093E\u0928\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0930\u0916\u0915\u0930 \u0906\u0917\u0947 \u091C\u094B\u0921\u093C\u0924\u093E \u0939\u0948?",['"w"','"a"','"r"'],1,"a is for append; w erases first.","a \u092F\u093E\u0928\u0940 append; w \u092A\u0939\u0932\u0947 \u0938\u092C \u092E\u093F\u091F\u093E \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],["What does `with` do for you?","`with` \u0906\u092A\u0915\u0947 \u0932\u093F\u090F \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Closes the file","\u092B\u093C\u093E\u0907\u0932 \u092C\u0902\u0926 \u0915\u0930\u0924\u093E \u0939\u0948"],["Makes it faster","\u0924\u0947\u091C\u093C \u092C\u0928\u093E\u0924\u093E \u0939\u0948"],["Prints the file","\u092B\u093C\u093E\u0907\u0932 \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948"]],0,"Even when an error happens inside.","\u0905\u0902\u0926\u0930 \u090F\u0930\u0930 \u0906\u090F \u0924\u092C \u092D\u0940\u0964"],["What does `\\n` mean?","`\\n` \u0915\u093E \u092E\u0924\u0932\u092C \u0915\u094D\u092F\u093E \u0939\u0948?",[["A new line","\u0928\u0908 \u0932\u093E\u0907\u0928"],["The letter n","\u0905\u0915\u094D\u0937\u0930 n"],["End of file","\u092B\u093C\u093E\u0907\u0932 \u0915\u093E \u0905\u0902\u0924"]],0,"It moves to the next line.","\u092F\u0939 \u0905\u0917\u0932\u0940 \u0932\u093E\u0907\u0928 \u092A\u0930 \u0932\u0947 \u091C\u093E\u0924\u093E \u0939\u0948\u0964"]]},{id:"py17",t:["Modules","\u092E\u0949\u0921\u094D\u092F\u0942\u0932"],b:["A module is a file of ready-made code. `import math` gives you `math.sqrt()` and more. `from random import choice` brings in just one name.\n\nPython includes many: `math`, `random`, `datetime`, `statistics`, `json`. Your own file `tools.py` is a module too: `import tools`.","\u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0924\u0948\u092F\u093E\u0930 \u0915\u094B\u0921 \u0915\u0940 \u092B\u093C\u093E\u0907\u0932 \u0939\u0948\u0964 `import math` \u0938\u0947 `math.sqrt()` \u091C\u0948\u0938\u0940 \u091A\u0940\u091C\u093C\u0947\u0902 \u092E\u093F\u0932\u0924\u0940 \u0939\u0948\u0902\u0964 `from random import choice` \u0938\u093F\u0930\u094D\u092B\u093C \u090F\u0915 \u0928\u093E\u092E \u0932\u093E\u0924\u093E \u0939\u0948\u0964\n\nPython \u092E\u0947\u0902 \u092C\u0939\u0941\u0924-\u0938\u0947 \u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0939\u0948\u0902: `math`, `random`, `datetime`, `statistics`, `json`\u0964 \u0906\u092A\u0915\u0940 \u0905\u092A\u0928\u0940 \u092B\u093C\u093E\u0907\u0932 `tools.py` \u092D\u0940 \u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0939\u0948: `import tools`\u0964"],code:`import math
import random
from datetime import date

print(math.sqrt(144), round(math.pi, 3))
print("Dice:", random.randint(1, 6))
print("Lucky:", random.choice(["Asha", "Ravi", "Meena"]))

days = date(2027, 1, 26) - date(2027, 1, 1)
print(days.days, "days from New Year to Republic Day")`,task:["Roll two dice 5 times and print the total each time.","\u0926\u094B \u092A\u093E\u0938\u0947 5 \u092C\u093E\u0930 \u092B\u0947\u0902\u0915\u0947\u0902 \u0914\u0930 \u0939\u0930 \u092C\u093E\u0930 \u091C\u094B\u0921\u093C \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["After `import math`, how do you get the square root of 16?","`import math` \u0915\u0947 \u092C\u093E\u0926 16 \u0915\u093E \u0935\u0930\u094D\u0917\u092E\u0942\u0932 \u0915\u0948\u0938\u0947 \u0928\u093F\u0915\u093E\u0932\u0947\u0902\u0917\u0947?",["sqrt(16)","math.sqrt(16)","math(16)"],1,"Write the module name, a dot, then the function.","\u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0915\u093E \u0928\u093E\u092E, \u0921\u0949\u091F, \u092B\u093F\u0930 \u092B\u093C\u0902\u0915\u094D\u0936\u0928\u0964"],["`random.randint(1, 6)` can give","`random.randint(1, 6)` \u0926\u0947 \u0938\u0915\u0924\u093E \u0939\u0948",[["1 to 5","1 \u0938\u0947 5"],["1 to 6","1 \u0938\u0947 6"],["0 to 6","0 \u0938\u0947 6"]],1,"randint includes both ends.","randint \u092E\u0947\u0902 \u0926\u094B\u0928\u094B\u0902 \u0938\u093F\u0930\u0947 \u0936\u093E\u092E\u093F\u0932 \u0939\u0948\u0902\u0964"],["What should you never name your own file?","\u0905\u092A\u0928\u0940 \u092B\u093C\u093E\u0907\u0932 \u0915\u093E \u0928\u093E\u092E \u0915\u094D\u092F\u093E \u0928\u0939\u0940\u0902 \u0930\u0916\u0928\u093E \u091A\u093E\u0939\u093F\u090F?",["tools.py","random.py","game.py"],1,"It would hide the real random module.","\u092F\u0939 \u0905\u0938\u0932\u0940 random \u092E\u0949\u0921\u094D\u092F\u0942\u0932 \u0915\u094B \u091B\u093F\u092A\u093E \u0926\u0947\u0917\u093E\u0964"]]},{id:"py18",t:["Classes and objects","\u0915\u094D\u0932\u093E\u0938 \u0914\u0930 \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F"],b:["A **class** is a plan, and an **object** is a thing made from it. One plan of a bank account, many accounts.\n\n`__init__` runs when an object is made and stores its values in `self`. Functions inside a class are **methods**, and their first parameter is `self`, the object itself.","**\u0915\u094D\u0932\u093E\u0938** \u090F\u0915 \u0928\u0915\u093C\u094D\u0936\u093E \u0939\u0948, \u0914\u0930 **\u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F** \u0909\u0938\u0938\u0947 \u092C\u0928\u0940 \u091A\u0940\u091C\u093C\u0964 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u0915\u093E \u090F\u0915 \u0928\u0915\u093C\u094D\u0936\u093E, \u0915\u0908 \u0916\u093E\u0924\u0947\u0964\n\n`__init__` \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F \u092C\u0928\u0924\u0947 \u0938\u092E\u092F \u091A\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 `self` \u092E\u0947\u0902 \u0930\u0916\u0924\u093E \u0939\u0948\u0964 \u0915\u094D\u0932\u093E\u0938 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u0947 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 **\u092E\u0947\u0925\u0921** \u0939\u0948\u0902, \u0914\u0930 \u0909\u0928\u0915\u093E \u092A\u0939\u0932\u093E \u092A\u0948\u0930\u093E\u092E\u0940\u091F\u0930 `self` \u0939\u0948, \u092F\u093E\u0928\u0940 \u0935\u0939\u0940 \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F\u0964"],code:`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money")
        else:
            self.balance -= amount

a = Account("Asha", 500)
a.deposit(200)
a.withdraw(1000)
print(a.owner, a.balance)`,task:["Write a class `Student` with a name and a list of marks, and a method `average()`.","\u0915\u094D\u0932\u093E\u0938 `Student` \u0932\u093F\u0916\u0947\u0902 \u091C\u093F\u0938\u092E\u0947\u0902 \u0928\u093E\u092E \u0914\u0930 \u0905\u0902\u0915\u094B\u0902 \u0915\u0940 \u0932\u093F\u0938\u094D\u091F \u0939\u094B, \u0914\u0930 `average()` \u092E\u0947\u0925\u0921 \u0939\u094B\u0964"],q:[["When does `__init__` run?","`__init__` \u0915\u092C \u091A\u0932\u0924\u093E \u0939\u0948?",[["When the object is made","\u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F \u092C\u0928\u0924\u0947 \u0938\u092E\u092F"],["When the program ends","\u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0928\u0947 \u092A\u0930"],["Only if you call it","\u0938\u093F\u0930\u094D\u092B\u093C \u092C\u0941\u0932\u093E\u0928\u0947 \u092A\u0930"]],0,'Account("Asha") calls it for you.','Account("Asha") \u0907\u0938\u0947 \u0916\u093C\u0941\u0926 \u092C\u0941\u0932\u093E \u0926\u0947\u0924\u093E \u0939\u0948\u0964'],["What is `self`?","`self` \u0915\u094D\u092F\u093E \u0939\u0948?",[["The class","\u0915\u094D\u0932\u093E\u0938"],["The object the method is working on","\u0935\u0939 \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F \u091C\u093F\u0938 \u092A\u0930 \u092E\u0947\u0925\u0921 \u091A\u0932 \u0930\u0939\u093E \u0939\u0948"],["A file","\u090F\u0915 \u092B\u093C\u093E\u0907\u0932"]],1,"In a.deposit(200), self is a.","a.deposit(200) \u092E\u0947\u0902 self, a \u0939\u0948\u0964"],["Two objects of the same class have","\u090F\u0915 \u0939\u0940 \u0915\u094D\u0932\u093E\u0938 \u0915\u0947 \u0926\u094B \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F \u0915\u0947 \u092A\u093E\u0938",[["the same values","\u090F\u0915 \u091C\u0948\u0938\u0940 \u0935\u0948\u0932\u094D\u092F\u0942"],["their own values","\u0905\u092A\u0928\u0940-\u0905\u092A\u0928\u0940 \u0935\u0948\u0932\u094D\u092F\u0942"]],1,"Each object keeps its own data.","\u0939\u0930 \u0911\u092C\u094D\u091C\u0947\u0915\u094D\u091F \u0905\u092A\u0928\u093E \u0921\u0947\u091F\u093E \u0930\u0916\u0924\u093E \u0939\u0948\u0964"]]},{id:"py19",t:["Tables with Pandas","Pandas \u0938\u0947 \u091F\u0947\u092C\u0932"],b:['**Pandas** works with tables, like a spreadsheet that you control with code. A table is a `DataFrame`.\n\n- `df["marks"]` takes one column\n- `df[df["marks"] > 80]` keeps matching rows\n- `df["marks"].mean()` gives the average\n- `df.groupby("city")` makes groups\n\nIt also reads files: `pd.read_csv("data.csv")`. The first run takes longer while Pandas loads.','**Pandas** \u091F\u0947\u092C\u0932 \u0915\u0947 \u0938\u093E\u0925 \u0915\u093E\u092E \u0915\u0930\u0924\u093E \u0939\u0948, \u091C\u0948\u0938\u0947 \u0915\u094B\u0921 \u0938\u0947 \u091A\u0932\u0928\u0947 \u0935\u093E\u0932\u0940 \u0938\u094D\u092A\u094D\u0930\u0947\u0921\u0936\u0940\u091F\u0964 \u091F\u0947\u092C\u0932 \u0915\u094B `DataFrame` \u0915\u0939\u0924\u0947 \u0939\u0948\u0902\u0964\n\n- `df["marks"]` \u090F\u0915 \u0915\u0949\u0932\u092E \u0932\u0947\u0924\u093E \u0939\u0948\n- `df[df["marks"] > 80]` \u092E\u0947\u0932 \u0916\u093E\u0924\u0940 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0901 \u0930\u0916\u0924\u093E \u0939\u0948\n- `df["marks"].mean()` \u0914\u0938\u0924 \u0926\u0947\u0924\u093E \u0939\u0948\n- `df.groupby("city")` \u0938\u092E\u0942\u0939 \u092C\u0928\u093E\u0924\u093E \u0939\u0948\n\n\u092F\u0939 \u092B\u093C\u093E\u0907\u0932\u0947\u0902 \u092D\u0940 \u092A\u0922\u093C\u0924\u093E \u0939\u0948: `pd.read_csv("data.csv")`\u0964 \u092A\u0939\u0932\u0940 \u092C\u093E\u0930 Pandas \u0932\u094B\u0921 \u0939\u094B\u0928\u0947 \u092E\u0947\u0902 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0938\u092E\u092F \u0932\u0917\u0924\u093E \u0939\u0948\u0964'],code:`import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meena", "John"],
    "city": ["Pune", "Delhi", "Pune", "Delhi"],
    "marks": [88, 71, 94, 65],
})
print(df)
print("Average:", df["marks"].mean())
print(df[df["marks"] > 80])
print(df.groupby("city")["marks"].mean())`,task:['Add a column `result` that says "Pass" for 70 and above, and "Improve" for the rest.','`result` \u0915\u0949\u0932\u092E \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u093F\u0938\u092E\u0947\u0902 70 \u0914\u0930 \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 "Pass" \u0914\u0930 \u092C\u093E\u0915\u093C\u0940 \u0915\u0947 \u0932\u093F\u090F "Improve" \u0939\u094B\u0964'],q:[["What is a Pandas table called?","Pandas \u0915\u0940 \u091F\u0947\u092C\u0932 \u0915\u094B \u0915\u094D\u092F\u093E \u0915\u0939\u0924\u0947 \u0939\u0948\u0902?",["Sheet","DataFrame","Array"],1,"Each column of it is a Series.","\u0909\u0938\u0915\u093E \u0939\u0930 \u0915\u0949\u0932\u092E Series \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],["Which one gives rows with marks above 80?","80 \u0938\u0947 \u090A\u092A\u0930 \u0935\u093E\u0932\u0940 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0901 \u0915\u094C\u0928 \u0926\u0947\u0924\u093E \u0939\u0948?",['df["marks"] > 80','df[df["marks"] > 80]',"df.marks(80)"],1,"The condition goes inside df[ ].","\u0936\u0930\u094D\u0924 df[ ] \u0915\u0947 \u0905\u0902\u0926\u0930 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964"],["Which function reads a CSV file?","CSV \u092B\u093C\u093E\u0907\u0932 \u0915\u094C\u0928 \u092A\u0922\u093C\u0924\u093E \u0939\u0948?",["pd.open()","pd.read_csv()","pd.csv()"],1,"The file must be in your project.","\u092B\u093C\u093E\u0907\u0932 \u0906\u092A\u0915\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u0939\u094B\u0928\u0940 \u091A\u093E\u0939\u093F\u090F\u0964"]]},{id:"py20",t:["Charts with Matplotlib","Matplotlib \u0938\u0947 \u091A\u093E\u0930\u094D\u091F"],b:["A chart shows a pattern faster than numbers. **Matplotlib** draws them:\n\n- `plt.plot(x, y)` line, for change over time\n- `plt.bar(names, values)` bars, to compare\n- `plt.scatter(x, y)` dots, to see how two things are related\n\nAlways add a title and axis labels, then `plt.show()`. The chart appears in the output.","\u091A\u093E\u0930\u094D\u091F \u0928\u0902\u092C\u0930\u094B\u0902 \u0938\u0947 \u091C\u0932\u094D\u0926\u0940 \u092A\u0948\u091F\u0930\u094D\u0928 \u0926\u093F\u0916\u093E \u0926\u0947\u0924\u093E \u0939\u0948\u0964 **Matplotlib** \u0907\u0928\u094D\u0939\u0947\u0902 \u092C\u0928\u093E\u0924\u093E \u0939\u0948:\n\n- `plt.plot(x, y)` \u0932\u093E\u0907\u0928, \u0938\u092E\u092F \u0915\u0947 \u0938\u093E\u0925 \u092C\u0926\u0932\u093E\u0935\n- `plt.bar(names, values)` \u092C\u093E\u0930, \u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u0932\u093F\u090F\n- `plt.scatter(x, y)` \u092C\u093F\u0902\u0926\u0941, \u0926\u094B \u091A\u0940\u091C\u093C\u094B\u0902 \u0915\u093E \u0938\u0902\u092C\u0902\u0927\n\n\u0939\u092E\u0947\u0936\u093E \u0936\u0940\u0930\u094D\u0937\u0915 \u0914\u0930 \u0926\u094B\u0928\u094B\u0902 \u0913\u0930 \u0915\u0947 \u0928\u093E\u092E \u0932\u093F\u0916\u0947\u0902, \u092B\u093F\u0930 `plt.show()`\u0964 \u091A\u093E\u0930\u094D\u091F \u0906\u0909\u091F\u092A\u0941\u091F \u092E\u0947\u0902 \u0926\u093F\u0916\u0947\u0917\u093E\u0964"],code:`import matplotlib.pyplot as plt

months = ["Jun", "Jul", "Aug", "Sep"]
rain = [530, 840, 580, 340]

plt.figure(figsize=(5, 3))
plt.bar(months, rain, color="#1F4E96")
plt.title("Example rainfall (mm)")
plt.ylabel("mm")
plt.show()
print("Most rain:", months[rain.index(max(rain))])`,task:["Draw a line chart of your marks in five tests, with a title and labels.","\u092A\u093E\u0901\u091A \u091F\u0947\u0938\u094D\u091F \u0915\u0947 \u0905\u092A\u0928\u0947 \u0905\u0902\u0915\u094B\u0902 \u0915\u093E \u0932\u093E\u0907\u0928 \u091A\u093E\u0930\u094D\u091F \u092C\u0928\u093E\u090F\u0901, \u0936\u0940\u0930\u094D\u0937\u0915 \u0914\u0930 \u0928\u093E\u092E\u094B\u0902 \u0915\u0947 \u0938\u093E\u0925\u0964"],q:[["Which chart is best for comparing 5 shops?","5 \u0926\u0941\u0915\u093E\u0928\u094B\u0902 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0915\u0947 \u0932\u093F\u090F \u0915\u094C\u0928-\u0938\u093E \u091A\u093E\u0930\u094D\u091F \u0938\u092C\u0938\u0947 \u0905\u091A\u094D\u091B\u093E \u0939\u0948?",[["Bar","\u092C\u093E\u0930"],["Scatter","\u0938\u094D\u0915\u0948\u091F\u0930"],["None","\u0915\u094B\u0908 \u0928\u0939\u0940\u0902"]],0,"Bars make sizes easy to compare.","\u092C\u093E\u0930 \u0938\u0947 \u0906\u0915\u093E\u0930 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0906\u0938\u093E\u0928 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],["What does `plt.show()` do?","`plt.show()` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Saves a file","\u092B\u093C\u093E\u0907\u0932 \u0938\u0947\u0935 \u0915\u0930\u0924\u093E \u0939\u0948"],["Displays the chart","\u091A\u093E\u0930\u094D\u091F \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948"],["Clears the data","\u0921\u0947\u091F\u093E \u092E\u093F\u091F\u093E\u0924\u093E \u0939\u0948"]],1,"Call it after adding titles.","\u0936\u0940\u0930\u094D\u0937\u0915 \u0932\u0917\u093E\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0907\u0938\u0947 \u092C\u0941\u0932\u093E\u090F\u0901\u0964"],["Why add axis labels?","\u0926\u094B\u0928\u094B\u0902 \u0913\u0930 \u0928\u093E\u092E \u0915\u094D\u092F\u094B\u0902 \u0932\u093F\u0916\u0947\u0902?",[["The code needs them","\u0915\u094B\u0921 \u0915\u094B \u091A\u093E\u0939\u093F\u090F"],["So the reader knows what the numbers mean","\u0924\u093E\u0915\u093F \u092A\u0922\u093C\u0928\u0947 \u0935\u093E\u0932\u093E \u0928\u0902\u092C\u0930\u094B\u0902 \u0915\u093E \u092E\u0924\u0932\u092C \u0938\u092E\u091D\u0947"]],1,"A chart without units can mislead.","\u092C\u093F\u0928\u093E \u0907\u0915\u093E\u0908 \u0915\u093E \u091A\u093E\u0930\u094D\u091F \u092D\u094D\u0930\u092E \u092A\u0948\u0926\u093E \u0915\u0930 \u0938\u0915\u0924\u093E \u0939\u0948\u0964"]]}];var ei=[{id:"web01",t:["Your first web page","\u0906\u092A\u0915\u093E \u092A\u0939\u0932\u093E \u0935\u0947\u092C \u092A\u0947\u091C"],b:["HTML describes what is on a page. It uses **tags** such as `<p>` that open and close: `<p>Hello</p>`.\n\nThings people see go inside `<body>`. Things about the page, like its title, go inside `<head>`.\n\n`<h1>` is the main heading, `<p>` a paragraph, and `<strong>` marks important words.","HTML \u092C\u0924\u093E\u0924\u093E \u0939\u0948 \u0915\u093F \u092A\u0947\u091C \u092A\u0930 \u0915\u094D\u092F\u093E \u0939\u0948\u0964 \u0907\u0938\u092E\u0947\u0902 `<p>` \u091C\u0948\u0938\u0947 **\u091F\u0948\u0917** \u0939\u094B\u0924\u0947 \u0939\u0948\u0902 \u091C\u094B \u0916\u0941\u0932\u0924\u0947 \u0914\u0930 \u092C\u0902\u0926 \u0939\u094B\u0924\u0947 \u0939\u0948\u0902: `<p>Hello</p>`\u0964\n\n\u091C\u094B \u0932\u094B\u0917\u094B\u0902 \u0915\u094B \u0926\u093F\u0916\u0924\u093E \u0939\u0948 \u0935\u0939 `<body>` \u092E\u0947\u0902 \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u092A\u0947\u091C \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u091C\u093E\u0928\u0915\u093E\u0930\u0940, \u091C\u0948\u0938\u0947 \u0936\u0940\u0930\u094D\u0937\u0915, `<head>` \u092E\u0947\u0902 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964\n\n`<h1>` \u092E\u0941\u0916\u094D\u092F \u0936\u0940\u0930\u094D\u0937\u0915, `<p>` \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B\u093C, \u0914\u0930 `<strong>` \u091C\u093C\u0930\u0942\u0930\u0940 \u0936\u092C\u094D\u0926\u094B\u0902 \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first page</title>
</head>
<body>
  <h1>Namaste!</h1>
  <p>I made this page on my <strong>phone</strong>.</p>
</body>
</html>`},task:["Add a second heading with `<h2>` and a paragraph about your school.","`<h2>` \u0938\u0947 \u0926\u0942\u0938\u0930\u093E \u0936\u0940\u0930\u094D\u0937\u0915 \u0914\u0930 \u0905\u092A\u0928\u0947 \u0938\u094D\u0915\u0942\u0932 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u090F\u0915 \u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B\u093C \u091C\u094B\u0921\u093C\u0947\u0902\u0964"],q:[["Where does visible content go?","\u0926\u093F\u0916\u0928\u0947 \u0935\u093E\u0932\u0940 \u091A\u0940\u091C\u093C\u0947\u0902 \u0915\u0939\u093E\u0901 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902?",["<head>","<body>","<title>"],1,"head is for information about the page.","head \u092A\u0947\u091C \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"],["How is a paragraph closed?","\u092A\u0948\u0930\u093E\u0917\u094D\u0930\u093E\u092B\u093C \u0915\u0948\u0938\u0947 \u092C\u0902\u0926 \u0939\u094B\u0924\u093E \u0939\u0948?",["<p/>","</p>","<end p>"],1,"A closing tag has a slash before the name.","\u092C\u0902\u0926 \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u0947 \u091F\u0948\u0917 \u092E\u0947\u0902 \u0928\u093E\u092E \u0938\u0947 \u092A\u0939\u0932\u0947 / \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],["Which tag is the main heading?","\u092E\u0941\u0916\u094D\u092F \u0936\u0940\u0930\u094D\u0937\u0915 \u0915\u093E \u091F\u0948\u0917 \u0915\u094C\u0928-\u0938\u093E \u0939\u0948?",["<h1>","<h6>","<header>"],0,"h1 is the biggest level; h6 the smallest.","h1 \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E \u0938\u094D\u0924\u0930 \u0939\u0948, h6 \u0938\u092C\u0938\u0947 \u091B\u094B\u091F\u093E\u0964"]]},{id:"web02",t:["Lists and links","\u0932\u093F\u0938\u094D\u091F \u0914\u0930 \u0932\u093F\u0902\u0915"],b:['`<ul>` makes a bulleted list and `<ol>` a numbered one. Each item is an `<li>`.\n\nA link is `<a href="address">text</a>`. The `href` is an **attribute**: extra information written inside the opening tag. A link can open another site, or another page of your project such as `about.html`.','`<ul>` \u092C\u093F\u0902\u0926\u0941\u0913\u0902 \u0935\u093E\u0932\u0940 \u0914\u0930 `<ol>` \u0928\u0902\u092C\u0930 \u0935\u093E\u0932\u0940 \u0932\u093F\u0938\u094D\u091F \u092C\u0928\u093E\u0924\u093E \u0939\u0948\u0964 \u0939\u0930 \u091A\u0940\u091C\u093C `<li>` \u092E\u0947\u0902 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964\n\n\u0932\u093F\u0902\u0915 \u0910\u0938\u0947 \u092C\u0928\u0924\u093E \u0939\u0948: `<a href="\u092A\u0924\u093E">\u091F\u0947\u0915\u094D\u0938\u094D\u091F</a>`\u0964 `href` \u090F\u0915 **attribute** \u0939\u0948: \u0916\u0941\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u091F\u0948\u0917 \u0915\u0947 \u0905\u0902\u0926\u0930 \u0932\u093F\u0916\u0940 \u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u091C\u093E\u0928\u0915\u093E\u0930\u0940\u0964 \u0932\u093F\u0902\u0915 \u0926\u0942\u0938\u0930\u0940 \u0938\u093E\u0907\u091F \u092F\u093E \u0905\u092A\u0928\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0915\u093E \u0926\u0942\u0938\u0930\u093E \u092A\u0947\u091C, \u091C\u0948\u0938\u0947 `about.html`, \u0916\u094B\u0932 \u0938\u0915\u0924\u093E \u0939\u0948\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lists</title>
</head>
<body>
  <h1>My week</h1>
  <ol>
    <li>Learn HTML</li>
    <li>Practise CSS</li>
  </ol>
  <ul>
    <li>Cricket</li>
    <li>Music</li>
  </ul>
  <p><a href="about.html">About me</a></p>
</body>
</html>`,"about.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About</title>
</head>
<body>
  <h1>About me</h1>
  <p><a href="index.html">Back</a></p>
</body>
</html>`},task:["Make a numbered list of the steps to make tea.","\u091A\u093E\u092F \u092C\u0928\u093E\u0928\u0947 \u0915\u0947 \u091A\u0930\u0923\u094B\u0902 \u0915\u0940 \u0928\u0902\u092C\u0930 \u0935\u093E\u0932\u0940 \u0932\u093F\u0938\u094D\u091F \u092C\u0928\u093E\u090F\u0901\u0964"],q:[["Which tag makes a numbered list?","\u0928\u0902\u092C\u0930 \u0935\u093E\u0932\u0940 \u0932\u093F\u0938\u094D\u091F \u0915\u094C\u0928 \u092C\u0928\u093E\u0924\u093E \u0939\u0948?",["<ul>","<ol>","<li>"],1,"ol means ordered list.","ol \u092F\u093E\u0928\u0940 ordered list\u0964"],["Which attribute holds the address of a link?","\u0932\u093F\u0902\u0915 \u0915\u093E \u092A\u0924\u093E \u0915\u093F\u0938 attribute \u092E\u0947\u0902 \u0939\u094B\u0924\u093E \u0939\u0948?",["src","href","link"],1,"src is for images and scripts.","src \u091A\u093F\u0924\u094D\u0930 \u0914\u0930 script \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"],["What goes directly inside `<ul>`?","`<ul>` \u0915\u0947 \u0920\u0940\u0915 \u0905\u0902\u0926\u0930 \u0915\u094D\u092F\u093E \u0906\u0924\u093E \u0939\u0948?",["<li>","<p>","<a>"],0,"Put other tags inside the li.","\u0926\u0942\u0938\u0930\u0947 \u091F\u0948\u0917 li \u0915\u0947 \u0905\u0902\u0926\u0930 \u0930\u0916\u0947\u0902\u0964"]]},{id:"web03",t:["Images","\u091A\u093F\u0924\u094D\u0930"],b:['`<img src="file.png" alt="description">` shows a picture. It has no closing tag.\n\n`alt` describes the picture in words. Screen readers speak it to blind people, and it appears if the picture cannot load. Always write it.\n\nAdd a photo to your project from the Files panel. This example draws an **SVG**, a picture made with code.','`<img src="file.png" alt="\u0935\u093F\u0935\u0930\u0923">` \u091A\u093F\u0924\u094D\u0930 \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948\u0964 \u0907\u0938\u0915\u093E \u092C\u0902\u0926 \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u093E \u091F\u0948\u0917 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E\u0964\n\n`alt` \u091A\u093F\u0924\u094D\u0930 \u0915\u094B \u0936\u092C\u094D\u0926\u094B\u0902 \u092E\u0947\u0902 \u092C\u0924\u093E\u0924\u093E \u0939\u0948\u0964 \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u0930\u0940\u0921\u0930 \u0907\u0938\u0947 \u0926\u0943\u0937\u094D\u091F\u093F\u0939\u0940\u0928 \u0932\u094B\u0917\u094B\u0902 \u0915\u094B \u092A\u0922\u093C\u0915\u0930 \u0938\u0941\u0928\u093E\u0924\u093E \u0939\u0948, \u0914\u0930 \u091A\u093F\u0924\u094D\u0930 \u0932\u094B\u0921 \u0928 \u0939\u094B \u0924\u094B \u092F\u0939\u0940 \u0926\u093F\u0916\u0924\u093E \u0939\u0948\u0964 \u0907\u0938\u0947 \u0939\u092E\u0947\u0936\u093E \u0932\u093F\u0916\u0947\u0902\u0964\n\nFiles \u092A\u0948\u0928\u0932 \u0938\u0947 \u0905\u092A\u0928\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u092B\u093C\u094B\u091F\u094B \u091C\u094B\u0921\u093C\u0947\u0902\u0964 \u0907\u0938 \u0909\u0926\u093E\u0939\u0930\u0923 \u092E\u0947\u0902 **SVG** \u0939\u0948, \u092F\u093E\u0928\u0940 \u0915\u094B\u0921 \u0938\u0947 \u092C\u0928\u093E \u091A\u093F\u0924\u094D\u0930\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Images</title>
</head>
<body>
  <h1>Sunrise</h1>
  <img src="sun.svg" alt="A yellow sun over blue water" width="240">
  <p>Drawn with code.</p>
</body>
</html>`,"sun.svg":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
  <rect width="240" height="160" fill="#dfeefc"/>
  <circle cx="120" cy="90" r="40" fill="#f2b632"/>
  <rect y="95" width="240" height="65" fill="#1f4e96"/>
</svg>`},task:["Change the colours in `sun.svg` so that it looks like night.","`sun.svg` \u0915\u0947 \u0930\u0902\u0917 \u092C\u0926\u0932\u0947\u0902 \u0924\u093E\u0915\u093F \u0930\u093E\u0924 \u091C\u0948\u0938\u093E \u0926\u093F\u0916\u0947\u0964"],q:[["What is `alt` for?","`alt` \u0915\u093F\u0938\u0932\u093F\u090F \u0939\u0948?",[["The size of the picture","\u091A\u093F\u0924\u094D\u0930 \u0915\u093E \u0906\u0915\u093E\u0930"],["A description in words","\u0936\u092C\u094D\u0926\u094B\u0902 \u092E\u0947\u0902 \u0935\u093F\u0935\u0930\u0923"],["A second picture","\u0926\u0942\u0938\u0930\u093E \u091A\u093F\u0924\u094D\u0930"]],1,"It helps screen readers and slow connections.","\u092F\u0939 \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u0930\u0940\u0921\u0930 \u0914\u0930 \u0927\u0940\u092E\u0947 \u0907\u0902\u091F\u0930\u0928\u0947\u091F \u092E\u0947\u0902 \u092E\u0926\u0926 \u0915\u0930\u0924\u093E \u0939\u0948\u0964"],["Which one is correct?","\u0915\u094C\u0928-\u0938\u093E \u0938\u0939\u0940 \u0939\u0948?",['<img href="a.png">','<img src="a.png" alt="A cat">',"<image>a.png</image>"],1,"img needs src, and alt should always be there.","img \u0915\u094B src \u091A\u093E\u0939\u093F\u090F, \u0914\u0930 alt \u0939\u092E\u0947\u0936\u093E \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964"],["The file is `Photo.JPG` and you write `photo.jpg`. What happens?","\u092B\u093C\u093E\u0907\u0932 `Photo.JPG` \u0939\u0948 \u0914\u0930 \u0906\u092A\u0928\u0947 `photo.jpg` \u0932\u093F\u0916\u093E\u0964 \u0915\u094D\u092F\u093E \u0939\u094B\u0917\u093E?",[["It works","\u091A\u0932 \u091C\u093E\u090F\u0917\u093E"],["It does not load","\u0932\u094B\u0921 \u0928\u0939\u0940\u0902 \u0939\u094B\u0917\u093E"]],1,"Capital letters matter in file names.","\u092B\u093C\u093E\u0907\u0932 \u0915\u0947 \u0928\u093E\u092E \u092E\u0947\u0902 \u092C\u0921\u093C\u0947-\u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u092E\u093E\u092F\u0928\u0947 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964"]]},{id:"web04",t:["Adding style with CSS","CSS \u0938\u0947 \u0938\u091C\u093E\u0935\u091F"],b:['CSS controls how a page looks. A **rule** picks elements and gives them properties:\n\n```\nh1 { color: navy; }\n```\n\n`h1` is the **selector**. Use `.name` for a class and `#name` for an id. Keep CSS in its own file and connect it with `<link rel="stylesheet" href="style.css">` in the head.','CSS \u0924\u092F \u0915\u0930\u0924\u093E \u0939\u0948 \u0915\u093F \u092A\u0947\u091C \u0915\u0948\u0938\u093E \u0926\u093F\u0916\u0947\u0964 \u090F\u0915 **\u0928\u093F\u092F\u092E** element \u091A\u0941\u0928\u0924\u093E \u0939\u0948 \u0914\u0930 \u0909\u0938\u0947 \u0917\u0941\u0923 \u0926\u0947\u0924\u093E \u0939\u0948:\n\n```\nh1 { color: navy; }\n```\n\n`h1` **selector** \u0939\u0948\u0964 class \u0915\u0947 \u0932\u093F\u090F `.name` \u0914\u0930 id \u0915\u0947 \u0932\u093F\u090F `#name` \u0932\u093F\u0916\u0947\u0902\u0964 CSS \u0915\u094B \u0905\u0932\u0917 \u092B\u093C\u093E\u0907\u0932 \u092E\u0947\u0902 \u0930\u0916\u0947\u0902 \u0914\u0930 head \u092E\u0947\u0902 `<link rel="stylesheet" href="style.css">` \u0938\u0947 \u091C\u094B\u0921\u093C\u0947\u0902\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Style</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Mango facts</h1>
  <p>The mango is the national fruit of India.</p>
  <p class="note">This paragraph has a class.</p>
</body>
</html>`,"style.css":`body {
  font-family: sans-serif;
  background: #fff8e6;
  color: #333;
}

h1 {
  color: #c76a00;
}

.note {
  background: #ffe2a8;
  padding: 12px;
}`},task:["Change the colours to your favourite ones and make the heading bigger with `font-size`.","\u0930\u0902\u0917 \u0905\u092A\u0928\u0940 \u092A\u0938\u0902\u0926 \u0915\u0947 \u0915\u0930\u0947\u0902 \u0914\u0930 `font-size` \u0938\u0947 \u0936\u0940\u0930\u094D\u0937\u0915 \u092C\u0921\u093C\u093E \u0915\u0930\u0947\u0902\u0964"],q:[['How do you select `class="card"`?','`class="card"` \u0915\u094B \u0915\u0948\u0938\u0947 \u091A\u0941\u0928\u0947\u0902\u0917\u0947?',["card",".card","#card"],1,"A dot for a class, # for an id.","class \u0915\u0947 \u0932\u093F\u090F \u0921\u0949\u091F, id \u0915\u0947 \u0932\u093F\u090F #\u0964"],["What separates one property from the next?","\u090F\u0915 \u0917\u0941\u0923 \u0915\u094B \u0926\u0942\u0938\u0930\u0947 \u0938\u0947 \u0915\u094D\u092F\u093E \u0905\u0932\u0917 \u0915\u0930\u0924\u093E \u0939\u0948?",[",",";",":"],1,"The colon goes between the name and the value.","\u0915\u094B\u0932\u0928 \u0928\u093E\u092E \u0914\u0930 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0947 \u092C\u0940\u091A \u0906\u0924\u093E \u0939\u0948\u0964"],['Where does `<link rel="stylesheet">` go?','`<link rel="stylesheet">` \u0915\u0939\u093E\u0901 \u091C\u093E\u0924\u093E \u0939\u0948?',["<head>","<body>",["In the CSS file","CSS \u092B\u093C\u093E\u0907\u0932 \u092E\u0947\u0902"]],0,"So the style is ready before the page appears.","\u0924\u093E\u0915\u093F \u092A\u0947\u091C \u0926\u093F\u0916\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 style \u0924\u0948\u092F\u093E\u0930 \u0939\u094B\u0964"]]},{id:"web05",t:["The box model","\u092C\u0949\u0915\u094D\u0938 \u092E\u0949\u0921\u0932"],b:[`Every element is a box. From inside to outside:

- **content**: the text or picture
- **padding**: space inside the border
- **border**: the edge
- **margin**: space outside, between boxes

Write \`box-sizing: border-box\` once for everything, so that \`width\` includes padding and border.`,`\u0939\u0930 element \u090F\u0915 \u0921\u093F\u092C\u094D\u092C\u093E \u0939\u0948\u0964 \u0905\u0902\u0926\u0930 \u0938\u0947 \u092C\u093E\u0939\u0930 \u0915\u0940 \u0913\u0930:

- **content**: \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092F\u093E \u091A\u093F\u0924\u094D\u0930
- **padding**: border \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u0940 \u091C\u0917\u0939
- **border**: \u0915\u093F\u0928\u093E\u0930\u093E
- **margin**: \u092C\u093E\u0939\u0930 \u0915\u0940 \u091C\u0917\u0939, \u0921\u093F\u092C\u094D\u092C\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A

\u0938\u092C\u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u092C\u093E\u0930 \`box-sizing: border-box\` \u0932\u093F\u0916\u0947\u0902, \u0924\u093E\u0915\u093F \`width\` \u092E\u0947\u0902 padding \u0914\u0930 border \u0936\u093E\u092E\u093F\u0932 \u0939\u094B\u0902\u0964`],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Boxes</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="card">I have padding, a border and a margin.</div>
  <div class="card">So do I.</div>
</body>
</html>`,"style.css":`* {
  box-sizing: border-box;
}

body {
  font-family: sans-serif;
  margin: 0;
}

.card {
  width: 80%;
  padding: 20px;
  border: 3px solid #1f8f82;
  border-radius: 10px;
  margin: 24px auto;
}`},task:["Set `padding` to 0, then to 40px. Watch what changes and what stays the same.","`padding` \u0915\u094B 0 \u0915\u0930\u0947\u0902, \u092B\u093F\u0930 40px\u0964 \u0926\u0947\u0916\u0947\u0902 \u0915\u094D\u092F\u093E \u092C\u0926\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0915\u094D\u092F\u093E \u0935\u0948\u0938\u093E \u0939\u0940 \u0930\u0939\u0924\u093E \u0939\u0948\u0964"],q:[["Which one is the space outside the border?","border \u0915\u0947 \u092C\u093E\u0939\u0930 \u0915\u0940 \u091C\u0917\u0939 \u0915\u094C\u0928-\u0938\u0940 \u0939\u0948?",["padding","margin","content"],1,"Padding is inside.","Padding \u0905\u0902\u0926\u0930 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],["What does `margin: 0 auto` do to a box with a width?","width \u0935\u093E\u0932\u0947 \u0921\u093F\u092C\u094D\u092C\u0947 \u092A\u0930 `margin: 0 auto` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Hides it","\u091B\u093F\u092A\u093E\u0924\u093E \u0939\u0948"],["Centres it","\u092C\u0940\u091A \u092E\u0947\u0902 \u0932\u093E\u0924\u093E \u0939\u0948"],["Makes it full width","\u092A\u0942\u0930\u0940 \u091A\u094C\u0921\u093C\u093E\u0908 \u0926\u0947\u0924\u093E \u0939\u0948"]],1,"The free space is shared equally on both sides.","\u092C\u091A\u0940 \u091C\u0917\u0939 \u0926\u094B\u0928\u094B\u0902 \u0913\u0930 \u092C\u0930\u093E\u092C\u0930 \u092C\u0901\u091F \u091C\u093E\u0924\u0940 \u0939\u0948\u0964"],["`padding: 10px 20px` means","`padding: 10px 20px` \u0915\u093E \u092E\u0924\u0932\u092C",[["10 left, 20 right","\u092C\u093E\u090F\u0901 10, \u0926\u093E\u090F\u0901 20"],["10 top and bottom, 20 left and right","\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 10, \u092C\u093E\u090F\u0901-\u0926\u093E\u090F\u0901 20"]],1,"First vertical, then horizontal.","\u092A\u0939\u0932\u0947 \u090A\u092A\u0930-\u0928\u0940\u091A\u0947, \u092B\u093F\u0930 \u0926\u093E\u090F\u0901-\u092C\u093E\u090F\u0901\u0964"]]},{id:"web06",t:["Rows with Flexbox","Flexbox \u0938\u0947 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0901"],b:["`display: flex` on a parent puts its children in a row.\n\n- `gap` is the space between them\n- `justify-content` places them along the row\n- `align-items` places them from top to bottom\n- `flex-wrap: wrap` lets them move to the next line\n- `flex: 1` on a child makes it grow to fill space","parent \u092A\u0930 `display: flex` \u0932\u0917\u093E\u0928\u0947 \u0938\u0947 \u0909\u0938\u0915\u0947 children \u090F\u0915 \u092A\u0902\u0915\u094D\u0924\u093F \u092E\u0947\u0902 \u0906 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964\n\n- `gap` \u0909\u0928\u0915\u0947 \u092C\u0940\u091A \u0915\u0940 \u091C\u0917\u0939\n- `justify-content` \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u0940 \u0926\u093F\u0936\u093E \u092E\u0947\u0902 \u091C\u0917\u0939 \u0924\u092F \u0915\u0930\u0924\u093E \u0939\u0948\n- `align-items` \u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0924\u092F \u0915\u0930\u0924\u093E \u0939\u0948\n- `flex-wrap: wrap` \u0938\u0947 \u0935\u0947 \u0905\u0917\u0932\u0940 \u0932\u093E\u0907\u0928 \u092A\u0930 \u091C\u093E \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\n- child \u092A\u0930 `flex: 1` \u0909\u0938\u0947 \u092C\u091A\u0940 \u091C\u0917\u0939 \u092D\u0930\u0928\u0947 \u0926\u0947\u0924\u093E \u0939\u0948"],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Flexbox</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav>
    <strong>Dukaan</strong>
    <a href="#">Home</a>
    <a href="#">Cart</a>
  </nav>
  <div class="row">
    <div class="item">Rice</div>
    <div class="item">Dal</div>
    <div class="item">Atta</div>
  </div>
</body>
</html>`,"style.css":`body { font-family: sans-serif; margin: 0; }

nav {
  display: flex;
  gap: 16px;
  align-items: center;
  background: #10223f;
  color: white;
  padding: 14px;
}
nav strong { flex: 1; }
nav a { color: #ffd479; }

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
}
.item {
  flex: 1;
  min-width: 110px;
  background: #e4f3f1;
  padding: 24px;
  text-align: center;
}`},task:["Add three more items and see how they wrap. Then try the phone and computer preview sizes in a project.","\u0924\u0940\u0928 \u0914\u0930 \u091A\u0940\u091C\u093C\u0947\u0902 \u091C\u094B\u0921\u093C\u0947\u0902 \u0914\u0930 \u0926\u0947\u0916\u0947\u0902 \u0915\u093F \u0935\u0947 \u0905\u0917\u0932\u0940 \u0932\u093E\u0907\u0928 \u092A\u0930 \u0915\u0948\u0938\u0947 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902\u0964 \u092B\u093F\u0930 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u092B\u093C\u094B\u0928 \u0914\u0930 \u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0915\u0947 \u0906\u0915\u093E\u0930 \u092E\u0947\u0902 \u0926\u0947\u0916\u0947\u0902\u0964"],q:[["Where do you write `display: flex`?","`display: flex` \u0915\u0939\u093E\u0901 \u0932\u093F\u0916\u0924\u0947 \u0939\u0948\u0902?",[["On the parent","parent \u092A\u0930"],["On each child","\u0939\u0930 child \u092A\u0930"]],0,"The parent arranges its children.","parent \u0905\u092A\u0928\u0947 children \u0915\u094B \u0938\u091C\u093E\u0924\u093E \u0939\u0948\u0964"],["Which one adds space between items?","\u091A\u0940\u091C\u093C\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A \u091C\u0917\u0939 \u0915\u094C\u0928 \u0926\u0947\u0924\u093E \u0939\u0948?",["gap","space","wrap"],0,"gap works for flex and grid.","gap flex \u0914\u0930 grid \u0926\u094B\u0928\u094B\u0902 \u092E\u0947\u0902 \u091A\u0932\u0924\u093E \u0939\u0948\u0964"],["How do you centre items along the row?","\u092A\u0902\u0915\u094D\u0924\u093F \u092E\u0947\u0902 \u091A\u0940\u091C\u093C\u094B\u0902 \u0915\u094B \u092C\u0940\u091A \u092E\u0947\u0902 \u0915\u0948\u0938\u0947 \u0932\u093E\u090F\u0901\u0917\u0947?",["align-items: center","justify-content: center","text-align: middle"],1,"align-items is for the other direction.","align-items \u0926\u0942\u0938\u0930\u0940 \u0926\u093F\u0936\u093E \u0915\u0947 \u0932\u093F\u090F \u0939\u0948\u0964"]]},{id:"web07",t:["Pages that fit every screen","\u0939\u0930 \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u092A\u0930 \u0938\u0939\u0940 \u092A\u0947\u091C"],b:["More people open websites on phones than on computers, so begin with the phone.\n\n1. Keep the `viewport` line in the head.\n2. Use `%`, `max-width` and `rem` instead of large fixed widths.\n3. Add changes for bigger screens with a **media query**: `@media (min-width: 700px) { ... }`\n\n**Grid** makes columns: `grid-template-columns: 1fr 1fr`.","\u091C\u093C\u094D\u092F\u093E\u0926\u093E\u0924\u0930 \u0932\u094B\u0917 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092B\u093C\u094B\u0928 \u092A\u0930 \u0916\u094B\u0932\u0924\u0947 \u0939\u0948\u0902, \u0907\u0938\u0932\u093F\u090F \u0936\u0941\u0930\u0941\u0906\u0924 \u092B\u093C\u094B\u0928 \u0938\u0947 \u0915\u0930\u0947\u0902\u0964\n\n1. head \u092E\u0947\u0902 `viewport` \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0930\u0916\u0947\u0902\u0964\n2. \u092C\u0921\u093C\u0940 \u0924\u092F \u091A\u094C\u0921\u093C\u093E\u0908 \u0915\u0940 \u091C\u0917\u0939 `%`, `max-width` \u0914\u0930 `rem` \u0932\u093F\u0916\u0947\u0902\u0964\n3. \u092C\u0921\u093C\u0940 \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u0915\u0947 \u0932\u093F\u090F **media query** \u0938\u0947 \u092C\u0926\u0932\u093E\u0935 \u0915\u0930\u0947\u0902: `@media (min-width: 700px) { ... }`\n\n**Grid** \u0915\u0949\u0932\u092E \u092C\u0928\u093E\u0924\u093E \u0939\u0948: `grid-template-columns: 1fr 1fr`\u0964"],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Responsive</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <section>One</section>
    <section>Two</section>
    <section>Three</section>
    <section>Four</section>
  </main>
</body>
</html>`,"style.css":`body { font-family: sans-serif; margin: 0; }

main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px;
  display: grid;
  gap: 16px;
}
section {
  background: #1f4e96;
  color: white;
  padding: 32px;
  font-size: 1.5rem;
}

@media (min-width: 700px) {
  main { grid-template-columns: 1fr 1fr; }
}`},task:["Add a second media query for 1000px and above that shows four columns.","1000px \u0914\u0930 \u0909\u0938\u0938\u0947 \u090A\u092A\u0930 \u0915\u0947 \u0932\u093F\u090F \u0926\u0942\u0938\u0930\u0940 media query \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u094B \u091A\u093E\u0930 \u0915\u0949\u0932\u092E \u0926\u093F\u0916\u093E\u090F\u0964"],q:[["What does the viewport line do?","viewport \u0935\u093E\u0932\u0940 \u0932\u093E\u0907\u0928 \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u0940 \u0939\u0948?",[["Makes the page fit the phone width","\u092A\u0947\u091C \u0915\u094B \u092B\u093C\u094B\u0928 \u0915\u0940 \u091A\u094C\u0921\u093C\u093E\u0908 \u092E\u0947\u0902 \u0932\u093E\u0924\u0940 \u0939\u0948"],["Makes it load faster","\u091C\u0932\u094D\u0926\u0940 \u0932\u094B\u0921 \u0915\u0930\u0924\u0940 \u0939\u0948"],["Adds a border","\u0915\u093F\u0928\u093E\u0930\u093E \u091C\u094B\u0921\u093C\u0924\u0940 \u0939\u0948"]],0,"Without it, the phone shows a tiny computer page.","\u0907\u0938\u0915\u0947 \u092C\u093F\u0928\u093E \u092B\u093C\u094B\u0928 \u091B\u094B\u091F\u093E-\u0938\u093E \u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u092A\u0947\u091C \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948\u0964"],["`@media (min-width: 700px)` applies when the screen is","`@media (min-width: 700px)` \u0924\u092C \u091A\u0932\u0924\u093E \u0939\u0948 \u091C\u092C \u0938\u094D\u0915\u094D\u0930\u0940\u0928",[["narrower than 700px","700px \u0938\u0947 \u0915\u092E \u091A\u094C\u0921\u093C\u0940 \u0939\u094B"],["700px or wider","700px \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u091A\u094C\u0921\u093C\u0940 \u0939\u094B"]],1,"min means at least.","min \u092F\u093E\u0928\u0940 \u0915\u092E \u0938\u0947 \u0915\u092E\u0964"],["What does `1fr 2fr` make?","`1fr 2fr` \u0915\u094D\u092F\u093E \u092C\u0928\u093E\u0924\u093E \u0939\u0948?",[["Two equal columns","\u0926\u094B \u092C\u0930\u093E\u092C\u0930 \u0915\u0949\u0932\u092E"],["Two columns, the second twice as wide","\u0926\u094B \u0915\u0949\u0932\u092E, \u0926\u0942\u0938\u0930\u093E \u0926\u094B\u0917\u0941\u0928\u093E \u091A\u094C\u0921\u093C\u093E"]],1,"fr shares the free space.","fr \u092C\u091A\u0940 \u091C\u0917\u0939 \u092C\u093E\u0901\u091F\u0924\u093E \u0939\u0948\u0964"]]},{id:"web08",t:["Forms","\u092B\u093C\u0949\u0930\u094D\u092E"],b:['Forms collect information. Every field needs a `<label>`, connected with `for` and `id`, so that tapping the label selects the field and screen readers can name it.\n\nThe `type` helps the phone: `type="tel"` opens the number pad and `type="email"` checks for an @. `required` stops an empty form.','\u092B\u093C\u0949\u0930\u094D\u092E \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0932\u0947\u0924\u0947 \u0939\u0948\u0902\u0964 \u0939\u0930 \u092B\u093C\u0940\u0932\u094D\u0921 \u0915\u094B `<label>` \u091A\u093E\u0939\u093F\u090F, \u091C\u094B `for` \u0914\u0930 `id` \u0938\u0947 \u091C\u0941\u0921\u093C\u0924\u093E \u0939\u0948, \u0924\u093E\u0915\u093F label \u0926\u092C\u093E\u0928\u0947 \u0938\u0947 \u092B\u093C\u0940\u0932\u094D\u0921 \u091A\u0941\u0928\u093E \u091C\u093E\u090F \u0914\u0930 \u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u0930\u0940\u0921\u0930 \u0909\u0938\u0915\u093E \u0928\u093E\u092E \u092C\u094B\u0932 \u0938\u0915\u0947\u0964\n\n`type` \u092B\u093C\u094B\u0928 \u0915\u0940 \u092E\u0926\u0926 \u0915\u0930\u0924\u093E \u0939\u0948: `type="tel"` \u0928\u0902\u092C\u0930 \u0935\u093E\u0932\u093E \u0915\u0940\u092C\u094B\u0930\u094D\u0921 \u0916\u094B\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 `type="email"` @ \u0915\u0940 \u091C\u093E\u0901\u091A \u0915\u0930\u0924\u093E \u0939\u0948\u0964 `required` \u0916\u093C\u093E\u0932\u0940 \u092B\u093C\u0949\u0930\u094D\u092E \u0930\u094B\u0915\u0924\u093E \u0939\u0948\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Form</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <form>
    <label for="name">Name</label>
    <input id="name" name="name" required>

    <label for="phone">Phone</label>
    <input id="phone" name="phone" type="tel">

    <label for="class">Class</label>
    <select id="class" name="class">
      <option>9</option>
      <option>10</option>
      <option>11</option>
    </select>

    <button>Join the club</button>
  </form>
</body>
</html>`,"style.css":`body { font-family: sans-serif; }
form { display: grid; gap: 8px; max-width: 320px; margin: 20px auto; }
input, select, button { font: inherit; padding: 12px; }
button { background: #1f8f82; color: white; border: 0; margin-top: 8px; }`},task:["Add an email field with a label, and make it required.","label \u0915\u0947 \u0938\u093E\u0925 \u0908\u092E\u0947\u0932 \u092B\u093C\u0940\u0932\u094D\u0921 \u091C\u094B\u0921\u093C\u0947\u0902 \u0914\u0930 \u0909\u0938\u0947 \u091C\u093C\u0930\u0942\u0930\u0940 \u092C\u0928\u093E\u090F\u0901\u0964"],q:[["What connects a label to its field?","label \u0915\u094B \u092B\u093C\u0940\u0932\u094D\u0921 \u0938\u0947 \u0915\u094D\u092F\u093E \u091C\u094B\u0921\u093C\u0924\u093E \u0939\u0948?",[["for and id","for \u0914\u0930 id"],["class","class"],["name and type","name \u0914\u0930 type"]],0,"for has the same text as the id.","for \u092E\u0947\u0902 \u0935\u0939\u0940 \u0932\u093F\u0916\u093E \u0939\u094B\u0924\u093E \u0939\u0948 \u091C\u094B id \u092E\u0947\u0902 \u0939\u0948\u0964"],["Which type opens the number pad?","\u0928\u0902\u092C\u0930 \u0935\u093E\u0932\u093E \u0915\u0940\u092C\u094B\u0930\u094D\u0921 \u0915\u094C\u0928 \u0916\u094B\u0932\u0924\u093E \u0939\u0948?",["text","tel","password"],1,"It suits phone numbers.","\u092F\u0939 \u092B\u093C\u094B\u0928 \u0928\u0902\u092C\u0930 \u0915\u0947 \u0932\u093F\u090F \u0920\u0940\u0915 \u0939\u0948\u0964"],["What does `required` do?","`required` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Hides the field","\u092B\u093C\u0940\u0932\u094D\u0921 \u091B\u093F\u092A\u093E\u0924\u093E \u0939\u0948"],["Stops sending while the field is empty","\u0916\u093C\u093E\u0932\u0940 \u0939\u094B\u0928\u0947 \u092A\u0930 \u092D\u0947\u091C\u0928\u0947 \u0938\u0947 \u0930\u094B\u0915\u0924\u093E \u0939\u0948"]],1,"The browser shows the message for you.","\u0938\u0902\u0926\u0947\u0936 \u092C\u094D\u0930\u093E\u0909\u091C\u093C\u0930 \u0916\u093C\u0941\u0926 \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948\u0964"]]},{id:"web09",t:["Starting with JavaScript","JavaScript \u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924"],b:['HTML is the content, CSS the look, and **JavaScript** the behaviour.\n\nUse `const` for values that stay the same and `let` for values that change. `console.log()` writes to the Console tab, the best place to check your work.\n\nPut `<script src="script.js"><\/script>` just before `</body>`. Text in backticks can hold values: `` `Hello ${name}` ``.','HTML \u0938\u093E\u092E\u0917\u094D\u0930\u0940 \u0939\u0948, CSS \u0930\u0942\u092A, \u0914\u0930 **JavaScript** \u0935\u094D\u092F\u0935\u0939\u093E\u0930\u0964\n\n\u091C\u094B \u0935\u0948\u0932\u094D\u092F\u0942 \u0928 \u092C\u0926\u0932\u0947 \u0909\u0938\u0915\u0947 \u0932\u093F\u090F `const`, \u0914\u0930 \u092C\u0926\u0932\u0928\u0947 \u0935\u093E\u0932\u0940 \u0915\u0947 \u0932\u093F\u090F `let` \u0932\u093F\u0916\u0947\u0902\u0964 `console.log()` Console \u091F\u0948\u092C \u092E\u0947\u0902 \u0932\u093F\u0916\u0924\u093E \u0939\u0948, \u091C\u0939\u093E\u0901 \u0905\u092A\u0928\u093E \u0915\u093E\u092E \u091C\u093E\u0901\u091A\u0928\u093E \u0938\u092C\u0938\u0947 \u0906\u0938\u093E\u0928 \u0939\u0948\u0964\n\n`<script src="script.js"><\/script>` \u0915\u094B `</body>` \u0938\u0947 \u0920\u0940\u0915 \u092A\u0939\u0932\u0947 \u0930\u0916\u0947\u0902\u0964 \u092C\u0948\u0915\u091F\u093F\u0915 \u0935\u093E\u0932\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092E\u0947\u0902 \u0935\u0948\u0932\u094D\u092F\u0942 \u0930\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902: `` `Hello ${name}` ``\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>JavaScript</title>
</head>
<body>
  <h1>Open the Console tab</h1>
  <script src="script.js"><\/script>
</body>
</html>`,"script.js":`const name = "Asha";
let score = 10;
score = score + 5;

console.log(\`Hello \${name}, your score is \${score}\`);

if (score >= 15) {
  console.log("Level up!");
} else {
  console.log("Keep going");
}

for (let i = 1; i <= 3; i++) {
  console.log("Round", i);
}`},task:["Store the price and quantity of something and log the total.","\u0915\u093F\u0938\u0940 \u091A\u0940\u091C\u093C \u0915\u0940 \u0915\u093C\u0940\u092E\u0924 \u0914\u0930 \u092E\u093E\u0924\u094D\u0930\u093E \u0930\u0916\u0947\u0902 \u0914\u0930 \u0915\u0941\u0932 \u0926\u093E\u092E console \u092E\u0947\u0902 \u0926\u093F\u0916\u093E\u090F\u0901\u0964"],q:[["Which one can change later?","\u092C\u093E\u0926 \u092E\u0947\u0902 \u0915\u094C\u0928 \u092C\u0926\u0932 \u0938\u0915\u0924\u093E \u0939\u0948?",["const","let"],1,"const keeps the same value.","const \u0915\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0935\u0939\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0964"],["Which one compares safely?","\u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u0924\u0941\u0932\u0928\u093E \u0915\u094C\u0928 \u0915\u0930\u0924\u093E \u0939\u0948?",["a = b","a === b","a => b"],1,"=== checks the value and the type.","=== \u0935\u0948\u0932\u094D\u092F\u0942 \u0914\u0930 \u092A\u094D\u0930\u0915\u093E\u0930 \u0926\u094B\u0928\u094B\u0902 \u0926\u0947\u0916\u0924\u093E \u0939\u0948\u0964"],["Where does `console.log` write?","`console.log` \u0915\u0939\u093E\u0901 \u0932\u093F\u0916\u0924\u093E \u0939\u0948?",[["On the page","\u092A\u0947\u091C \u092A\u0930"],["In the Console","Console \u092E\u0947\u0902"],["In a file","\u092B\u093C\u093E\u0907\u0932 \u092E\u0947\u0902"]],1,"Visitors do not see it.","\u092A\u0947\u091C \u0926\u0947\u0916\u0928\u0947 \u0935\u093E\u0932\u094B\u0902 \u0915\u094B \u092F\u0939 \u0928\u0939\u0940\u0902 \u0926\u093F\u0916\u0924\u093E\u0964"]]},{id:"web10",t:["Changing the page","\u092A\u0947\u091C \u0915\u094B \u092C\u0926\u0932\u0928\u093E"],b:['JavaScript sees the page as a tree of elements called the **DOM**.\n\n- `document.querySelector("#title")` finds an element with the same selectors as CSS\n- `el.textContent = "..."` changes its text\n- `el.style.color = "red"` changes a style\n- `el.classList.add("on")` adds a class, which is usually neater\n- `document.createElement("li")` makes a new element, and `parent.append(li)` puts it on the page','JavaScript \u092A\u0947\u091C \u0915\u094B elements \u0915\u0947 \u092A\u0947\u0921\u093C \u0915\u0940 \u0924\u0930\u0939 \u0926\u0947\u0916\u0924\u093E \u0939\u0948, \u091C\u093F\u0938\u0947 **DOM** \u0915\u0939\u0924\u0947 \u0939\u0948\u0902\u0964\n\n- `document.querySelector("#title")` CSS \u0935\u093E\u0932\u0947 selector \u0938\u0947 element \u0922\u0942\u0901\u0922\u0924\u093E \u0939\u0948\n- `el.textContent = "..."` \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092C\u0926\u0932\u0924\u093E \u0939\u0948\n- `el.style.color = "red"` style \u092C\u0926\u0932\u0924\u093E \u0939\u0948\n- `el.classList.add("on")` class \u091C\u094B\u0921\u093C\u0924\u093E \u0939\u0948, \u091C\u094B \u0905\u0915\u094D\u0938\u0930 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0938\u093E\u092B\u093C \u0924\u0930\u0940\u0915\u093C\u093E \u0939\u0948\n- `document.createElement("li")` \u0928\u092F\u093E element \u092C\u0928\u093E\u0924\u093E \u0939\u0948, \u0914\u0930 `parent.append(li)` \u0909\u0938\u0947 \u092A\u0947\u091C \u092A\u0930 \u0930\u0916\u0924\u093E \u0939\u0948'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>DOM</title>
  <style>.done { color: #1f8f82; font-weight: bold; }</style>
</head>
<body>
  <h1 id="title">Loading...</h1>
  <ul id="list"></ul>
  <script src="script.js"><\/script>
</body>
</html>`,"script.js":`const title = document.querySelector("#title");
title.textContent = "Planets";
title.classList.add("done");

const planets = ["Mercury", "Venus", "Earth", "Mars"];
const list = document.querySelector("#list");

for (const planet of planets) {
  const li = document.createElement("li");
  li.textContent = planet;
  list.append(li);
}`},task:["Add the other four planets, and make Earth green.","\u092C\u093E\u0915\u093C\u0940 \u091A\u093E\u0930 \u0917\u094D\u0930\u0939 \u091C\u094B\u0921\u093C\u0947\u0902 \u0914\u0930 Earth \u0915\u094B \u0939\u0930\u093E \u0915\u0930\u0947\u0902\u0964"],q:[['What does `querySelector(".box")` find?','`querySelector(".box")` \u0915\u094D\u092F\u093E \u0922\u0942\u0901\u0922\u0924\u093E \u0939\u0948?',[["The first element with class box","class box \u0935\u093E\u0932\u093E \u092A\u0939\u0932\u093E element"],["An element with id box","id box \u0935\u093E\u0932\u093E element"],["All boxes","\u0938\u093E\u0930\u0947 box"]],0,"Use querySelectorAll for all of them.","\u0938\u092C\u0915\u0947 \u0932\u093F\u090F querySelectorAll \u0932\u093F\u0916\u0947\u0902\u0964"],["Nothing is found. What do you get?","\u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E \u0924\u094B \u0915\u094D\u092F\u093E \u092E\u093F\u0932\u0924\u093E \u0939\u0948?",["0","null",'""'],1,"Using a dot on null gives the most common beginner error.","null \u092A\u0930 \u0921\u0949\u091F \u0932\u0917\u093E\u0928\u093E \u0936\u0941\u0930\u0941\u0906\u0924 \u0915\u0940 \u0938\u092C\u0938\u0947 \u0906\u092E \u0917\u093C\u0932\u0924\u0940 \u0939\u0948\u0964"],["Why use textContent for text typed by a user?","\u0915\u093F\u0938\u0940 \u0915\u0947 \u0932\u093F\u0916\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0932\u093F\u090F textContent \u0915\u094D\u092F\u094B\u0902?",[["It is shorter","\u092F\u0939 \u091B\u094B\u091F\u093E \u0939\u0948"],["It never runs the text as HTML","\u092F\u0939 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B HTML \u0915\u0940 \u0924\u0930\u0939 \u0928\u0939\u0940\u0902 \u091A\u0932\u093E\u0924\u093E"]],1,"innerHTML with typed text is a security risk.","\u0932\u093F\u0916\u0947 \u0939\u0941\u090F \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0938\u093E\u0925 innerHTML \u0938\u0941\u0930\u0915\u094D\u0937\u093E \u0915\u0947 \u0932\u093F\u090F \u0916\u093C\u0924\u0930\u093E \u0939\u0948\u0964"]]},{id:"web11",t:["Buttons and events","\u092C\u091F\u0928 \u0914\u0930 event"],b:['An **event** is something that happens: a tap, a key, a form being sent. You give the page a function to run when it happens:\n\n```\nbutton.addEventListener("click", () => { ... });\n```\n\nCommon events: `click`, `input` (text changes), `submit` (form), `keydown`. For forms, call `event.preventDefault()` so that the page does not reload.','**Event** \u092F\u093E\u0928\u0940 \u0915\u0941\u091B \u0939\u094B\u0928\u093E: \u091F\u0948\u092A, \u0915\u094B\u0908 key, \u092B\u093C\u0949\u0930\u094D\u092E \u092D\u0947\u091C\u0928\u093E\u0964 \u0906\u092A \u092A\u0947\u091C \u0915\u094B \u090F\u0915 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0926\u0947\u0924\u0947 \u0939\u0948\u0902 \u091C\u094B \u0924\u092C \u091A\u0932\u0947:\n\n```\nbutton.addEventListener("click", () => { ... });\n```\n\n\u0906\u092E event: `click`, `input` (\u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092C\u0926\u0932\u0928\u093E), `submit` (\u092B\u093C\u0949\u0930\u094D\u092E), `keydown`\u0964 \u092B\u093C\u0949\u0930\u094D\u092E \u092E\u0947\u0902 `event.preventDefault()` \u0932\u093F\u0916\u0947\u0902 \u0924\u093E\u0915\u093F \u092A\u0947\u091C \u0926\u094B\u092C\u093E\u0930\u093E \u0932\u094B\u0921 \u0928 \u0939\u094B\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Counter</title>
  <style>
    body { font-family: sans-serif; text-align: center; }
    #count { font-size: 5rem; margin: 20px; }
    button { font-size: 1.5rem; padding: 12px 28px; }
  </style>
</head>
<body>
  <p id="count">0</p>
  <button id="minus">-</button>
  <button id="plus">+</button>
  <script src="script.js"><\/script>
</body>
</html>`,"script.js":`let count = 0;
const text = document.querySelector("#count");

function change(by) {
  count = count + by;
  text.textContent = count;
  text.style.color = count < 0 ? "crimson" : "black";
}

document.querySelector("#plus").addEventListener("click", () => change(1));
document.querySelector("#minus").addEventListener("click", () => change(-1));`},task:["Add a Reset button that sets the count back to 0.","\u090F\u0915 Reset \u092C\u091F\u0928 \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u094B \u0917\u093F\u0928\u0924\u0940 \u0915\u094B 0 \u0915\u0930 \u0926\u0947\u0964"],q:[["Which event runs on a tap?","\u091F\u0948\u092A \u0915\u0930\u0928\u0947 \u092A\u0930 \u0915\u094C\u0928-\u0938\u093E event \u091A\u0932\u0924\u093E \u0939\u0948?",["tap","click","press"],1,"click works for mouse, touch and keyboard.","click \u092E\u093E\u0909\u0938, \u091F\u091A \u0914\u0930 \u0915\u0940\u092C\u094B\u0930\u094D\u0921 \u0924\u0940\u0928\u094B\u0902 \u092E\u0947\u0902 \u091A\u0932\u0924\u093E \u0939\u0948\u0964"],['What is wrong with `addEventListener("click", save())`?','`addEventListener("click", save())` \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0917\u093C\u0932\u0924 \u0939\u0948?',[["Nothing","\u0915\u0941\u091B \u0928\u0939\u0940\u0902"],["save runs at once instead of on click","save \u0915\u094D\u0932\u093F\u0915 \u0915\u0940 \u091C\u0917\u0939 \u0924\u0941\u0930\u0902\u0924 \u091A\u0932 \u091C\u093E\u0924\u093E \u0939\u0948"]],1,"Pass the function itself: save, without ( ).","\u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0916\u093C\u0941\u0926 \u0926\u0947\u0902: save, \u092C\u093F\u0928\u093E ( ) \u0915\u0947\u0964"],["Why call `event.preventDefault()` on submit?","submit \u092A\u0930 `event.preventDefault()` \u0915\u094D\u092F\u094B\u0902?",[["To stop the page reloading","\u092A\u0947\u091C \u0915\u094B \u0926\u094B\u092C\u093E\u0930\u093E \u0932\u094B\u0921 \u0939\u094B\u0928\u0947 \u0938\u0947 \u0930\u094B\u0915\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"],["To clear the form","\u092B\u093C\u0949\u0930\u094D\u092E \u0916\u093C\u093E\u0932\u0940 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"]],0,"Then your code can handle the form itself.","\u092B\u093F\u0930 \u0906\u092A\u0915\u093E \u0915\u094B\u0921 \u092B\u093C\u0949\u0930\u094D\u092E \u0938\u0901\u092D\u093E\u0932 \u0938\u0915\u0924\u093E \u0939\u0948\u0964"]]},{id:"web12",t:["Arrays and objects","Array \u0914\u0930 object"],b:['An **array** is an ordered list: `[3, 5, 8]`. An **object** groups named values: `{ name: "Asha", marks: 88 }`. Real data is usually an array of objects.\n\n- `map` changes every item\n- `filter` keeps some items\n- `reduce` combines them into one value\n- `find` returns the first match\n\nEach takes a small function, called once for every item.','**Array** \u0915\u094D\u0930\u092E \u0935\u093E\u0932\u0940 \u0938\u0942\u091A\u0940 \u0939\u0948: `[3, 5, 8]`\u0964 **Object** \u0928\u093E\u092E \u0935\u093E\u0932\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u0938\u093E\u0925 \u0930\u0916\u0924\u093E \u0939\u0948: `{ name: "Asha", marks: 88 }`\u0964 \u0905\u0938\u0932\u0940 \u0921\u0947\u091F\u093E \u0905\u0915\u094D\u0938\u0930 object \u0915\u093E array \u0939\u094B\u0924\u093E \u0939\u0948\u0964\n\n- `map` \u0939\u0930 \u091A\u0940\u091C\u093C \u0915\u094B \u092C\u0926\u0932\u0924\u093E \u0939\u0948\n- `filter` \u0915\u0941\u091B \u091A\u0940\u091C\u093C\u0947\u0902 \u0930\u0916\u0924\u093E \u0939\u0948\n- `reduce` \u0938\u092C\u0915\u094B \u092E\u093F\u0932\u093E\u0915\u0930 \u090F\u0915 \u0935\u0948\u0932\u094D\u092F\u0942 \u092C\u0928\u093E\u0924\u093E \u0939\u0948\n- `find` \u092A\u0939\u0932\u093E \u092E\u0947\u0932 \u0932\u094C\u091F\u093E\u0924\u093E \u0939\u0948\n\n\u0939\u0930 \u090F\u0915 \u0915\u094B \u091B\u094B\u091F\u093E \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0926\u093F\u092F\u093E \u091C\u093E\u0924\u093E \u0939\u0948, \u091C\u094B \u0939\u0930 \u091A\u0940\u091C\u093C \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u092C\u093E\u0930 \u091A\u0932\u0924\u093E \u0939\u0948\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Data</title>
</head>
<body>
  <h1>Top students</h1>
  <ul id="best"></ul>
  <script src="script.js"><\/script>
</body>
</html>`,"script.js":`const students = [
  { name: "Asha", marks: 88 },
  { name: "Ravi", marks: 71 },
  { name: "Meena", marks: 94 },
];

const best = students.filter((s) => s.marks > 80);
document.querySelector("#best").innerHTML = best
  .map((s) => \`<li>\${s.name}: \${s.marks}</li>\`)
  .join("");

const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Average:", (total / students.length).toFixed(1));
console.log(students.find((s) => s.name === "Ravi"));`},task:["Sort the students from highest to lowest marks before showing them.","\u0926\u093F\u0916\u093E\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u091B\u093E\u0924\u094D\u0930\u094B\u0902 \u0915\u094B \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0938\u0947 \u0915\u092E \u0905\u0902\u0915\u094B\u0902 \u0915\u0947 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0932\u0917\u093E\u090F\u0901\u0964"],q:[["`[1, 2, 3].map(x => x * 2)` gives","`[1, 2, 3].map(x => x * 2)` \u0926\u0947\u0924\u093E \u0939\u0948",["[2, 4, 6]","6","[1, 2, 3, 2]"],0,"map returns a new array of the same length.","map \u0909\u0924\u0928\u0940 \u0939\u0940 \u0932\u0902\u092C\u093E\u0908 \u0915\u093E \u0928\u092F\u093E array \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],["Which one keeps only some items?","\u0938\u093F\u0930\u094D\u092B\u093C \u0915\u0941\u091B \u091A\u0940\u091C\u093C\u0947\u0902 \u0915\u094C\u0928 \u0930\u0916\u0924\u093E \u0939\u0948?",["map","filter","push"],1,"It keeps those for which the function returns true.","\u091C\u093F\u0928\u0915\u0947 \u0932\u093F\u090F \u092B\u093C\u0902\u0915\u094D\u0936\u0928 true \u0926\u0947, \u0935\u0939\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0902\u0964"],['How do you read the name in `s = {name: "Asha"}`?','`s = {name: "Asha"}` \u092E\u0947\u0902 \u0928\u093E\u092E \u0915\u0948\u0938\u0947 \u092A\u0922\u093C\u0947\u0902\u0917\u0947?',["s[0]","s.name","s(name)"],1,'s["name"] works too.','s["name"] \u092D\u0940 \u091A\u0932\u0924\u093E \u0939\u0948\u0964']]},{id:"web13",t:["Remembering with localStorage","localStorage \u0938\u0947 \u092F\u093E\u0926 \u0930\u0916\u0928\u093E"],b:['Variables are lost when a page reloads. `localStorage` keeps text in the browser.\n\n- `localStorage.setItem("key", text)` saves\n- `localStorage.getItem("key")` reads, or gives `null`\n\nIt can store only text. Turn arrays and objects into text with `JSON.stringify()` and back with `JSON.parse()`. Never store passwords in it.','\u092A\u0947\u091C \u0926\u094B\u092C\u093E\u0930\u093E \u0932\u094B\u0921 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092E\u093F\u091F \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964 `localStorage` \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u092C\u094D\u0930\u093E\u0909\u091C\u093C\u0930 \u092E\u0947\u0902 \u0930\u0916\u0924\u093E \u0939\u0948\u0964\n\n- `localStorage.setItem("key", text)` \u0938\u0947\u0935 \u0915\u0930\u0924\u093E \u0939\u0948\n- `localStorage.getItem("key")` \u092A\u0922\u093C\u0924\u093E \u0939\u0948, \u092F\u093E `null` \u0926\u0947\u0924\u093E \u0939\u0948\n\n\u092F\u0939 \u0938\u093F\u0930\u094D\u092B\u093C \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0930\u0916\u0924\u093E \u0939\u0948\u0964 array \u0914\u0930 object \u0915\u094B `JSON.stringify()` \u0938\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092C\u0928\u093E\u090F\u0901 \u0914\u0930 `JSON.parse()` \u0938\u0947 \u0935\u093E\u092A\u0938 \u0932\u093E\u090F\u0901\u0964 \u0907\u0938\u092E\u0947\u0902 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u0915\u092D\u0940 \u0928 \u0930\u0916\u0947\u0902\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>To-do</title>
  <style>
    body { font-family: sans-serif; padding: 16px; }
    input, button { font: inherit; padding: 10px; }
    li { padding: 8px 0; }
  </style>
</head>
<body>
  <h1>To-do</h1>
  <form><input aria-label="New task" required> <button>Add</button></form>
  <ul></ul>
  <p>Tap a task when it is done.</p>
  <script src="script.js"><\/script>
</body>
</html>`,"script.js":`let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const list = document.querySelector("ul");
const input = document.querySelector("input");

function show() {
  list.replaceChildren();
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.addEventListener("click", () => {
      tasks.splice(i, 1);
      save();
    });
    list.append(li);
  });
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  show();
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  tasks.push(input.value);
  input.value = "";
  save();
});

show();`},task:["Show how many tasks are left, and update it after every change.","\u0926\u093F\u0916\u093E\u090F\u0901 \u0915\u093F \u0915\u093F\u0924\u0928\u0947 \u0915\u093E\u092E \u092C\u093E\u0915\u093C\u0940 \u0939\u0948\u0902, \u0914\u0930 \u0939\u0930 \u092C\u0926\u0932\u093E\u0935 \u0915\u0947 \u092C\u093E\u0926 \u0909\u0938\u0947 \u0905\u092A\u0921\u0947\u091F \u0915\u0930\u0947\u0902\u0964"],q:[["What can localStorage hold?","localStorage \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0930\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902?",[["Only text","\u0938\u093F\u0930\u094D\u092B\u093C \u091F\u0947\u0915\u094D\u0938\u094D\u091F"],["Any value","\u0915\u094B\u0908 \u092D\u0940 \u0935\u0948\u0932\u094D\u092F\u0942"]],0,"That is why JSON.stringify is needed.","\u0907\u0938\u0940\u0932\u093F\u090F JSON.stringify \u091A\u093E\u0939\u093F\u090F\u0964"],["`getItem` for a key that was never saved gives","\u091C\u094B key \u0938\u0947\u0935 \u0928\u0939\u0940\u0902 \u0939\u0941\u0908, \u0909\u0938\u0915\u0947 \u0932\u093F\u090F `getItem` \u0926\u0947\u0924\u093E \u0939\u0948",['""',"null",["An error","\u090F\u0930\u0930"]],1,'So write || "[]" to give a starting value.','\u0907\u0938\u0932\u093F\u090F \u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0947 \u0932\u093F\u090F || "[]" \u0932\u093F\u0916\u0947\u0902\u0964'],["Is it safe for passwords?","\u0915\u094D\u092F\u093E \u092F\u0939 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u0915\u0947 \u0932\u093F\u090F \u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u0939\u0948?",[["Yes","\u0939\u093E\u0901"],["No","\u0928\u0939\u0940\u0902"]],1,"Any script on the page can read it.","\u092A\u0947\u091C \u0915\u0940 \u0915\u094B\u0908 \u092D\u0940 script \u0907\u0938\u0947 \u092A\u0922\u093C \u0938\u0915\u0924\u0940 \u0939\u0948\u0964"]]},{id:"web14",t:["Loading data with fetch","fetch \u0938\u0947 \u0921\u0947\u091F\u093E \u0932\u093E\u0928\u093E"],b:['`fetch()` gets data from a file or a server. It takes time, so it returns a **promise**. `await` waits for it without freezing the page, and works inside an `async` function.\n\n```\nconst response = await fetch("data.json");\nconst data = await response.json();\n```\n\nNetworks fail, so check `response.ok` and use `try` and `catch`. This example reads a file from the project, so it works offline.','`fetch()` \u092B\u093C\u093E\u0907\u0932 \u092F\u093E \u0938\u0930\u094D\u0935\u0930 \u0938\u0947 \u0921\u0947\u091F\u093E \u0932\u093E\u0924\u093E \u0939\u0948\u0964 \u0907\u0938\u092E\u0947\u0902 \u0938\u092E\u092F \u0932\u0917\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u092F\u0939 **promise** \u0932\u094C\u091F\u093E\u0924\u093E \u0939\u0948\u0964 `await` \u092A\u0947\u091C \u0915\u094B \u0930\u094B\u0915\u0947 \u092C\u093F\u0928\u093E \u0907\u0902\u0924\u091C\u093C\u093E\u0930 \u0915\u0930\u0924\u093E \u0939\u0948, \u0914\u0930 `async` \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u0947 \u0905\u0902\u0926\u0930 \u091A\u0932\u0924\u093E \u0939\u0948\u0964\n\n```\nconst response = await fetch("data.json");\nconst data = await response.json();\n```\n\n\u0928\u0947\u091F\u0935\u0930\u094D\u0915 \u092B\u093C\u0947\u0932 \u0939\u094B \u0938\u0915\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F `response.ok` \u0926\u0947\u0916\u0947\u0902 \u0914\u0930 `try`, `catch` \u0932\u093F\u0916\u0947\u0902\u0964 \u092F\u0939 \u0909\u0926\u093E\u0939\u0930\u0923 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0915\u0940 \u092B\u093C\u093E\u0907\u0932 \u092A\u0922\u093C\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u092C\u093F\u0928\u093E \u0907\u0902\u091F\u0930\u0928\u0947\u091F \u091A\u0932\u0924\u093E \u0939\u0948\u0964'],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fetch</title>
</head>
<body>
  <h1>Rivers</h1>
  <p id="status">Loading...</p>
  <ul id="list"></ul>
  <script src="script.js"><\/script>
</body>
</html>`,"rivers.json":`[
  { "name": "Ganga", "km": 2525 },
  { "name": "Godavari", "km": 1465 },
  { "name": "Krishna", "km": 1400 }
]`,"script.js":`const status = document.querySelector("#status");

async function load() {
  try {
    const response = await fetch("rivers.json");
    if (!response.ok) throw new Error("File not found");
    const rivers = await response.json();
    for (const r of rivers) {
      const li = document.createElement("li");
      li.textContent = \`\${r.name}, \${r.km} km\`;
      document.querySelector("#list").append(li);
    }
    status.textContent = \`\${rivers.length} rivers\`;
  } catch (error) {
    status.textContent = "Could not load: " + error.message;
  }
}

load();`},task:["Change the file name to one that does not exist. What does the page show? Then change it back.","\u092B\u093C\u093E\u0907\u0932 \u0915\u093E \u0928\u093E\u092E \u0910\u0938\u093E \u0915\u0930\u0947\u0902 \u091C\u094B \u092E\u094C\u091C\u0942\u0926 \u0928 \u0939\u094B\u0964 \u092A\u0947\u091C \u0915\u094D\u092F\u093E \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948? \u092B\u093F\u0930 \u0935\u093E\u092A\u0938 \u0920\u0940\u0915 \u0915\u0930\u0947\u0902\u0964"],q:[["What does `await` do?","`await` \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u093E \u0939\u0948?",[["Waits for the result","\u0928\u0924\u0940\u091C\u0947 \u0915\u093E \u0907\u0902\u0924\u091C\u093C\u093E\u0930 \u0915\u0930\u0924\u093E \u0939\u0948"],["Stops the whole page","\u092A\u0942\u0930\u093E \u092A\u0947\u091C \u0930\u094B\u0915 \u0926\u0947\u0924\u093E \u0939\u0948"],["Repeats the request","\u0905\u0928\u0941\u0930\u094B\u0927 \u0926\u094B\u0939\u0930\u093E\u0924\u093E \u0939\u0948"]],0,"The rest of the page keeps working.","\u092C\u093E\u0915\u093C\u0940 \u092A\u0947\u091C \u091A\u0932\u0924\u093E \u0930\u0939\u0924\u093E \u0939\u0948\u0964"],["Where can you use `await`?","`await` \u0915\u0939\u093E\u0901 \u0932\u093F\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902?",[["Inside an async function","async \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u0947 \u0905\u0902\u0926\u0930"],["Inside any function","\u0915\u093F\u0938\u0940 \u092D\u0940 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u092E\u0947\u0902"]],0,"It also works at the top of a module.","\u092F\u0939 module \u0915\u0947 \u0938\u092C\u0938\u0947 \u090A\u092A\u0930 \u092D\u0940 \u091A\u0932\u0924\u093E \u0939\u0948\u0964"],["Why check `response.ok`?","`response.ok` \u0915\u094D\u092F\u094B\u0902 \u0926\u0947\u0916\u0947\u0902?",[['fetch does not fail on "404 not found"','"404 not found" \u092A\u0930 fetch \u092B\u093C\u0947\u0932 \u0928\u0939\u0940\u0902 \u0939\u094B\u0924\u093E'],["To make it faster","\u0924\u0947\u091C\u093C \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F"]],0,"fetch only fails when there is no answer at all.","fetch \u0924\u092D\u0940 \u092B\u093C\u0947\u0932 \u0939\u094B\u0924\u093E \u0939\u0948 \u091C\u092C \u0915\u094B\u0908 \u091C\u0935\u093E\u092C \u0939\u0940 \u0928 \u0906\u090F\u0964"]]},{id:"web15",github:!0,t:["Putting your site online","\u0905\u092A\u0928\u0940 \u0938\u093E\u0907\u091F \u0907\u0902\u091F\u0930\u0928\u0947\u091F \u092A\u0930 \u0921\u093E\u0932\u0928\u093E"],b:[`Your project is a real website. To publish it from CodeTakhti:

1. Name the main page \`index.html\`.
2. Open the project menu and tap **GitHub**, then sign in with the code.
3. Tap **Create repository**. Choose public.
4. Tap **Publish website**. In a minute or two you get an address like \`yourname.github.io/project\`.

Before sharing, check: does it fit a phone, does every picture have \`alt\`, do all links work, and is there anything private in the code? Everyone can read a public repository.`,`\u0906\u092A\u0915\u093E \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u090F\u0915 \u0905\u0938\u0932\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0939\u0948\u0964 CodeTakhti \u0938\u0947 \u0907\u0938\u0947 \u092A\u094D\u0930\u0915\u093E\u0936\u093F\u0924 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F:

1. \u092E\u0941\u0916\u094D\u092F \u092A\u0947\u091C \u0915\u093E \u0928\u093E\u092E \`index.html\` \u0930\u0916\u0947\u0902\u0964
2. \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0928\u094D\u092F\u0942 \u0916\u094B\u0932\u0947\u0902, **GitHub** \u0926\u092C\u093E\u090F\u0901 \u0914\u0930 \u0915\u094B\u0921 \u0938\u0947 \u0938\u093E\u0907\u0928 \u0907\u0928 \u0915\u0930\u0947\u0902\u0964
3. **Repository \u092C\u0928\u093E\u090F\u0901** \u0926\u092C\u093E\u090F\u0901\u0964 public \u091A\u0941\u0928\u0947\u0902\u0964
4. **\u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092A\u094D\u0930\u0915\u093E\u0936\u093F\u0924 \u0915\u0930\u0947\u0902** \u0926\u092C\u093E\u090F\u0901\u0964 \u090F\u0915-\u0926\u094B \u092E\u093F\u0928\u091F \u092E\u0947\u0902 \`yourname.github.io/project\` \u091C\u0948\u0938\u093E \u092A\u0924\u093E \u092E\u093F\u0932\u0947\u0917\u093E\u0964

\u0938\u093E\u091D\u093E \u0915\u0930\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0926\u0947\u0916\u0947\u0902: \u092B\u093C\u094B\u0928 \u092A\u0930 \u0920\u0940\u0915 \u0926\u093F\u0916\u0924\u093E \u0939\u0948 \u092F\u093E \u0928\u0939\u0940\u0902, \u0939\u0930 \u091A\u093F\u0924\u094D\u0930 \u092E\u0947\u0902 \`alt\` \u0939\u0948 \u092F\u093E \u0928\u0939\u0940\u0902, \u0938\u093E\u0930\u0947 \u0932\u093F\u0902\u0915 \u091A\u0932\u0924\u0947 \u0939\u0948\u0902 \u092F\u093E \u0928\u0939\u0940\u0902, \u0914\u0930 \u0915\u094B\u0921 \u092E\u0947\u0902 \u0915\u0941\u091B \u0928\u093F\u091C\u0940 \u0924\u094B \u0928\u0939\u0940\u0902? Public repository \u0915\u094B \u0915\u094B\u0908 \u092D\u0940 \u092A\u0922\u093C \u0938\u0915\u0924\u093E \u0939\u0948\u0964`],code:{"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Projects by a student developer">
  <title>My portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Your name</h1>
    <p>I build things with code.</p>
  </header>
  <main>
    <article>
      <h2>To-do app</h2>
      <p>Keeps my homework list.</p>
    </article>
    <article>
      <h2>Quiz</h2>
      <p>Ten questions about India.</p>
    </article>
  </main>
</body>
</html>`,"style.css":`body { font-family: Georgia, serif; margin: 0; color: #10223f; }
header { padding: 48px 20px; background: #10223f; color: white; }
main { display: grid; gap: 16px; padding: 20px; max-width: 900px; margin: auto; }
article { border-left: 4px solid #d9a12b; padding: 4px 16px; }
@media (min-width: 700px) { main { grid-template-columns: 1fr 1fr; } }`},task:["Copy this example into a project, put in your own work, and publish it.","\u0907\u0938 \u0909\u0926\u093E\u0939\u0930\u0923 \u0915\u094B \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u092E\u0947\u0902 \u0915\u0949\u092A\u0940 \u0915\u0930\u0947\u0902, \u0905\u092A\u0928\u093E \u0915\u093E\u092E \u0921\u093E\u0932\u0947\u0902, \u0914\u0930 \u092A\u094D\u0930\u0915\u093E\u0936\u093F\u0924 \u0915\u0930\u0947\u0902\u0964"],q:[["Which file opens first on a website?","\u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092A\u0930 \u092A\u0939\u0932\u0947 \u0915\u094C\u0928-\u0938\u0940 \u092B\u093C\u093E\u0907\u0932 \u0916\u0941\u0932\u0924\u0940 \u0939\u0948?",["main.html","index.html","home.html"],1,"Web servers look for index.html.","\u0935\u0947\u092C \u0938\u0930\u094D\u0935\u0930 index.html \u0916\u094B\u091C\u0924\u0947 \u0939\u0948\u0902\u0964"],["Who can read a public repository?","Public repository \u0915\u094C\u0928 \u092A\u0922\u093C \u0938\u0915\u0924\u093E \u0939\u0948?",[["Only you","\u0938\u093F\u0930\u094D\u092B\u093C \u0906\u092A"],["Everyone","\u0938\u092C \u0932\u094B\u0917"],["Your teacher","\u0906\u092A\u0915\u0947 \u0936\u093F\u0915\u094D\u0937\u0915"]],1,"So never put passwords or keys in it.","\u0907\u0938\u0932\u093F\u090F \u0909\u0938\u092E\u0947\u0902 \u092A\u093E\u0938\u0935\u0930\u094D\u0921 \u092F\u093E key \u0915\u092D\u0940 \u0928 \u0930\u0916\u0947\u0902\u0964"],["What should you check before sharing?","\u0938\u093E\u091D\u093E \u0915\u0930\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0915\u094D\u092F\u093E \u0926\u0947\u0916\u0947\u0902?",[["How it looks on a phone","\u092B\u093C\u094B\u0928 \u092A\u0930 \u0915\u0948\u0938\u093E \u0926\u093F\u0916\u0924\u093E \u0939\u0948"],["The number of files","\u092B\u093C\u093E\u0907\u0932\u094B\u0902 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940"]],0,"Most visitors will use one.","\u091C\u093C\u094D\u092F\u093E\u0926\u093E\u0924\u0930 \u0932\u094B\u0917 \u092B\u093C\u094B\u0928 \u0938\u0947 \u0939\u0940 \u0916\u094B\u0932\u0947\u0902\u0917\u0947\u0964"]]}];var L=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},I=n=>[n],Ue=(n,e=`#include <stdio.h>
`)=>`${e}
int main(void) {
${n.split(`
`).map(t=>t&&"    "+t).join(`
`)}
    return 0;
}`,ti=[{id:"c01",t:"Your first C program",b:"C is the language behind most operating systems, and the first language in many colleges. A C program is written as text, then a **compiler** turns it into something the machine can run. CodeTakhti does both when you tap Run.\n\n- `#include <stdio.h>` brings in the tools for input and output.\n- `int main(void)` is where every program starts.\n- `printf()` shows text on the screen, and `\\n` begins a new line.\n- Every statement ends with a semicolon `;`.\n- `return 0;` says that all went well.\n\nText between `/*` and `*/`, or after `//`, is a **comment**. The compiler skips it.",code:Ue(`// My first C program
printf("Namaste, world!\\n");
printf("I am learning C\\n");
printf("Two\\nlines\\n");`),task:"Print your name, your college and your city on three separate lines.",q:[L("Where does a C program start?",[I("At the first line"),I("At main()"),I("At printf()")],1,"The computer looks for main() and begins there, wherever it is in the file."),L("What does `\\n` do?",[I("Prints the letter n"),I("Ends the program"),I("Begins a new line")],2,"\\n is the new-line character."),L("Which line is correct?",['printf("Hi")','printf("Hi");','Printf("Hi");'],1,"The statement needs a semicolon, and C treats printf and Printf as different names.")]},{id:"c02",t:"Variables and data types",practise:["c01"],b:"A variable is a named place in memory. In C you must say what **type** of value it holds before you use it.\n\n- `int` holds whole numbers. Print it with `%d`.\n- `float` and `double` hold decimals. Print them with `%f`, or `%.2f` for two digits after the point.\n- `char` holds one character in single quotes. Print it with `%c`.\n\nThe marks that begin with `%` are **format specifiers**. `printf` replaces each one with the next value in the list.",code:Ue(`int age = 19;
float marks = 87.5;
char grade = 'A';

printf("Age: %d\\n", age);
printf("Marks: %.1f\\n", marks);
printf("Grade: %c\\n", grade);

age = age + 1;
printf("Next year: %d\\n", age);`),task:"Add a `double` variable called `fees` and print it with two digits after the point.",q:[L("Which type fits a price such as 49.50?",["int","char","float"],2,"int would drop the part after the point."),L("Which specifier prints an `int`?",["%d","%c","%f"],0,"%d is for whole numbers in decimal."),L("How is a single character written?",['"A"',"'A'","A"],1,"Single quotes hold one character. Double quotes hold a string.")]},{id:"c03",t:"Operators and maths",practise:["c02"],b:"The operators are `+`, `-`, `*`, `/` and `%`. The last one gives the **remainder**.\n\nWhen both numbers are whole, `/` gives a whole number and drops the rest: `7 / 2` is `3`. If one of them is a decimal, the answer is a decimal: `7 / 2.0` is `3.5`.\n\nTo treat a whole number as a decimal, write the type in brackets before it: `(float) total / 3`. This is called a **cast**.\n\n`x++` adds 1 to `x`, and `x += 5` adds 5. With `#include <math.h>` you also get `sqrt()` and `pow()`.",code:Ue(`int total = 250, people = 4;

printf("Whole part: %d\\n", total / people);
printf("Remainder: %d\\n", total % people);
printf("Exact: %.2f\\n", (float) total / people);

printf("Square root of 144: %.0f\\n", sqrt(144));
printf("2 to the power 10: %.0f\\n", pow(2, 10));`,`#include <stdio.h>
#include <math.h>
`),task:"Turn 135 minutes into hours and minutes with `/` and `%`.",q:[L("What is `9 / 2` in C?",["4.5","4","5"],1,"Both are whole numbers, so the part after the point is dropped."),L("What is `17 % 5`?",["3","2","3.4"],1,"5 goes into 17 three times and leaves 2."),L("Which one gives 4.5?",["9 / 2","(float) 9 / 2","(float) (9 / 2)"],1,"The cast must happen before the division. In the last one 9 / 2 is already 4.")]},{id:"c04",t:"Reading input with scanf",practise:["c01","c02"],b:'`scanf()` waits for the person to type and stores the value in a variable.\n\nPut `&` before the variable name. It means **address of**: `scanf` needs to know where in memory to store the value. Forgetting `&` is the most common mistake in a first C course.\n\nThe specifiers must match the types: `%d` for `int`, `%f` for `float`, `%lf` for `double`. To read one character, write `" %c"` with a space first, so that leftover spaces and new lines are skipped.',code:Ue(`int length, width;

printf("Length: ");
scanf("%d", &length);
printf("Width: ");
scanf("%d", &width);

printf("Area = %d\\n", length * width);`),stdin:`12
5`,task:"Read the price of one pen and the number of pens, then print the total cost.",q:[L('What is missing in `scanf("%d", n);`?',[I("& before n"),I("A second semicolon"),I("The word int")],0,"scanf needs the address: &n."),L("Which specifier reads a `double`?",["%f","%d","%lf"],2,"scanf uses %f for float and %lf for double."),L("Which line reads two whole numbers?",['scanf("%d %d", &a, &b);','scanf("%d", &a, &b);','scanf("%d %d", a, b);'],0,"One specifier and one address for each value.")]},{id:"c05",t:"Decisions with if and else",practise:["c03","c04"],b:"`if` runs a block only when its condition is true. `else` runs when it is not, and `else if` checks another condition.\n\nCompare with `==`, `!=`, `<`, `>`, `<=` and `>=`. Join conditions with `&&` (and), `||` (or) and turn them around with `!` (not).\n\nBe careful: `=` stores a value and `==` compares. `if (x = 5)` is allowed in C, but it stores 5 and is always true.",code:Ue(`int marks;

printf("Marks: ");
scanf("%d", &marks);

if (marks < 0 || marks > 100) {
    printf("Not possible\\n");
} else if (marks >= 75) {
    printf("Distinction\\n");
} else if (marks >= 40) {
    printf("Pass\\n");
} else {
    printf("Try again\\n");
}`),stdin:"82",task:"Read an age and print whether the person can vote (18 or older).",q:[L("Which one compares `a` and `b`?",["a = b","a == b","a =! b"],1,"= stores, == compares."),L("When is `x > 0 && x < 10` true?",[I("When x is between 1 and 9"),I("When x is 0 or 10"),I("Always")],0,"&& needs both sides to be true."),L("How many blocks of one `if / else if / else` chain run?",[I("All that are true"),I("Exactly one"),I("None")],1,"C stops at the first condition that is true.")]},{id:"c06",t:"Choosing with switch",practise:["c05"],b:"`switch` picks a block by comparing one whole number or character with fixed values. It is tidy when there are many choices, such as a menu.\n\nEach choice is a `case`, and `break` leaves the switch. Without `break`, C carries on into the next case. `default` runs when nothing matched.\n\n`switch` works with `int` and `char`. It does not work with decimals or strings.",code:Ue(`float a, b;
char op;

printf("Type a sum such as 6 * 7: ");
scanf("%f %c %f", &a, &op, &b);

switch (op) {
    case '+': printf("%.2f\\n", a + b); break;
    case '-': printf("%.2f\\n", a - b); break;
    case '*': printf("%.2f\\n", a * b); break;
    case '/':
        if (b == 0) printf("Cannot divide by zero\\n");
        else printf("%.2f\\n", a / b);
        break;
    default: printf("Unknown operator\\n");
}`),stdin:"6 * 7",task:"Write a switch that prints the number of days in a month from 1 to 12.",q:[L("What happens without `break`?",[I("An error"),I("The next case runs too"),I("The program ends")],1,"This is called fall-through."),L("When does `default` run?",[I("When no case matches"),I("Always at the end"),I("Before the cases")],0,"It is like the last else."),L("Which value can a switch check?",["3.5",'"red"',"'r'"],2,"Only whole numbers and characters.")]},{id:"c07",t:"Repeating with for",practise:["c06","c07"],b:"A `for` loop has three parts in its brackets, separated by semicolons:\n\n- the start, such as `i = 1`\n- the condition: the loop goes on while it is true\n- the step, such as `i++`\n\nTo add up numbers, start a variable at 0 before the loop and add to it inside. A variable that is never given a first value holds rubbish, so always write `int sum = 0;`.",code:Ue(`int i, n = 5, sum = 0;

for (i = 1; i <= n; i++) {
    printf("%d squared is %d\\n", i, i * i);
    sum = sum + i;
}
printf("Sum from 1 to %d is %d\\n", n, sum);`),task:"Print all even numbers from 2 to 20 on one line.",q:[L("How many times does `for (i = 0; i < 5; i++)` run?",["4","5","6"],1,"i takes the values 0, 1, 2, 3 and 4."),L("What does `for (i = 1; i <= 3; i++);` do with the next line?",[I("Repeats it three times"),I("Runs it once"),I("Skips it")],1,"The semicolon ends the loop, so the loop repeats nothing."),L("Which loop counts down from 10 to 1?",["for (i = 10; i >= 1; i--)","for (i = 10; i <= 1; i--)","for (i = 1; i <= 10; i--)"],0,"It goes on while i is at least 1.")]},{id:"c08",t:"while and do while",practise:["c09"],b:"Use `while` when you do not know how many turns are needed. The condition is checked **before** each turn, so the block may never run.\n\n`do { } while (condition);` checks **after** each turn, so the block always runs at least once. Note the semicolon at the end.\n\n`break` leaves a loop at once. `continue` jumps to the next turn.\n\nThe example uses `n % 10` to get the last digit and `n / 10` to remove it. Many exam programs use this trick.",code:Ue(`int n, count = 0, sum = 0;

printf("A number: ");
scanf("%d", &n);

while (n > 0) {
    sum = sum + n % 10;   // add the last digit
    n = n / 10;           // remove it
    count++;
}
printf("Digits: %d\\nSum of digits: %d\\n", count, sum);`),stdin:"4096",task:"Use do while to keep asking for a password number until the person types 1234.",q:[L("Which loop always runs at least once?",["while","for","do while"],2,"Its condition is checked at the end."),L("What is `258 / 10` for whole numbers?",["25","25.8","8"],0,"The last digit is dropped."),L("What does `break` do inside a loop?",[I("Skips one turn"),I("Leaves the loop"),I("Ends the program")],1,"continue skips one turn; break leaves.")]},{id:"c09",t:"Loops inside loops",practise:["c08"],b:'A loop can contain another loop. For each turn of the outer loop, the inner loop runs from start to end.\n\nIn patterns, the outer loop counts the **rows** and the inner loop prints what is **in** the row. After the inner loop, `printf("\\n")` ends the row.\n\nTo find the pattern, write down how many spaces and stars each row has, and look for the rule in terms of the row number `i`.',code:Ue(`int i, j, rows = 5;

for (i = 1; i <= rows; i++) {
    for (j = 1; j <= rows - i; j++) printf(" ");
    for (j = 1; j <= 2 * i - 1; j++) printf("*");
    printf("\\n");
}`),task:"Change the program so that the pyramid stands on its tip.",q:[L("The outer loop runs 3 times and the inner one 4 times. How often does the inside run?",["7","12","4"],1,"3 \xD7 4 turns."),L('Where does `printf("\\n")` belong to end each row?',[I("Inside the inner loop"),I("After the inner loop, inside the outer one"),I("After both loops")],1,"It must run once for every row."),L("In a pyramid of 5 rows, how many stars are in row 3?",["3","5","6"],1,"2 \xD7 3 \u2212 1 = 5.")]},{id:"c10",t:"Arrays",practise:["c14","c15"],b:"An array keeps many values of the same type under one name. `int marks[5];` makes five places, numbered from **0 to 4**.\n\nUse a loop to go through them. The condition is `i < 5`, not `i <= 5`.\n\nC itself does not stop you from using `marks[5]`, and in most compilers the program quietly reads or changes other memory. CodeTakhti checks arrays that have a fixed size and tells you the line.",code:Ue(`int marks[5] = {72, 88, 95, 61, 79};
int i, sum = 0, best = marks[0];

for (i = 0; i < 5; i++) {
    sum += marks[i];
    if (marks[i] > best) best = marks[i];
}
printf("Average: %.1f\\n", sum / 5.0);
printf("Best: %d\\n", best);`),task:"Read five numbers into an array and print them in reverse order.",q:[L("What is the last position of `int a[10];`?",["a[10]","a[9]","a[11]"],1,"Counting starts at 0."),L("What does `int a[4] = {5};` store?",["5 5 5 5","5 0 0 0",["Only one value"]],1,"The places that are not listed become 0."),L("Why does the example divide by `5.0`?",[I("To get a decimal answer"),I("To round up"),I("It is a rule for arrays")],0,"sum / 5 would drop the part after the point.")]},{id:"c11",t:"Tables: two-dimensional arrays",practise:["c18"],b:"A two-dimensional array is a table with rows and columns. `int m[2][3];` has 2 rows and 3 columns, and `m[1][2]` is row 1, column 2, counting from 0.\n\nTwo loops go through it: the outer one for rows and the inner one for columns.\n\nMatrix addition adds the numbers in the same place. In matrix multiplication, each answer is a row of the first table multiplied with a column of the second and added up, which needs a third loop.",code:Ue(`int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
int b[2][3] = {{10, 20, 30}, {40, 50, 60}};
int i, j;

for (i = 0; i < 2; i++) {
    for (j = 0; j < 3; j++) {
        printf("%4d", a[i][j] + b[i][j]);
    }
    printf("\\n");
}`),task:"Print the transpose of `a`: its rows become columns, so the result has 3 rows and 2 columns.",q:[L("How many values fit in `int m[3][4];`?",["7","12","34"],1,"3 rows \xD7 4 columns."),L("In `m[2][0]`, what is 2?",[I("The row"),I("The column"),I("The value")],0,"The row comes first."),L("What does `%4d` do?",[I("Prints 4 numbers"),I("Prints the number in 4 places"),I("Multiplies by 4")],1,"Spaces are added on the left, so columns line up.")]},{id:"c12",t:"Strings",practise:["c17"],b:'C has no separate string type. A string is an array of `char` that ends with a hidden zero, `\'\\0\'`. That is why `"Asha"` needs 5 places.\n\n- `scanf("%s", name)` reads one **word**. An array needs no `&`.\n- `fgets(line, sizeof line, stdin)` reads a whole **line**, including the new line at its end.\n\nFrom `<string.h>`: `strlen()` counts characters, `strcpy()` copies, `strcat()` joins, and `strcmp()` gives 0 when two strings are equal. You cannot compare strings with `==`.',code:Ue(`char name[30];
int i, length;

printf("Your first name: ");
scanf("%29s", name);

length = strlen(name);
printf("%s has %d letters\\n", name, length);

printf("Backwards: ");
for (i = length - 1; i >= 0; i--) printf("%c", name[i]);
printf("\\n");

if (strcmp(name, "Asha") == 0) printf("Hello again, Asha!\\n");`,`#include <stdio.h>
#include <string.h>
`),stdin:"Meena",task:"Count how many times the letter `a` appears in the name.",q:[L('How many places does `"Pune"` need?',["4","5","6"],1,"Four letters and the hidden zero at the end."),L("How do you check that two strings are equal?",["a == b","strcmp(a, b) == 0","strlen(a) == strlen(b)"],1,"strcmp gives 0 for equal strings."),L("Which one reads a full line with spaces?",['scanf("%s", s)',"fgets(s, sizeof s, stdin)","getchar(s)"],1,"%s stops at the first space.")]},{id:"c13",t:"Functions",practise:["c10","c11"],b:"A function is a named block that does one job. It has a **return type**, a name and **parameters**:\n\n`int square(int n)` takes one whole number and gives one back. `return` sends the answer to the place that called it. A function that gives nothing back has the type `void`.\n\nThe compiler reads from top to bottom, so it must know a function before it is used. Either write it above `main`, or put a **declaration** there: `int square(int n);`.\n\nA function gets **copies** of the values. Changing `n` inside does not change the variable outside.",code:`#include <stdio.h>

int is_prime(int n);          // declaration

int main(void) {
    int i;
    printf("Primes up to 30:");
    for (i = 1; i <= 30; i++) {
        if (is_prime(i)) printf(" %d", i);
    }
    printf("\\n");
    return 0;
}

// Gives 1 when n is prime, otherwise 0
int is_prime(int n) {
    int d;
    if (n < 2) return 0;
    for (d = 2; d * d <= n; d++) {
        if (n % d == 0) return 0;
    }
    return 1;
}`,task:"Write a function `float average(int a, int b, int c)` and call it from `main`.",q:[L("What does `void` mean before a function name?",[I("It takes nothing"),I("It returns nothing"),I("It is empty")],1,"The word before the name is the return type."),L("`void f(int x) { x = 9; }` is called with `a = 5`. What is `a` afterwards?",["9","5","0"],1,"The function changed only its copy."),L("Why is `int add(int a, int b);` written above `main`?",[I("To run it first"),I("So the compiler knows it before it is used"),I("To make it faster")],1,"It is a declaration; the body can come later.")]},{id:"c14",t:"Recursion",practise:["c13","c12"],b:"A function may call itself. This is **recursion**. It suits problems that contain a smaller copy of themselves: `5! = 5 \xD7 4!`.\n\nEvery recursive function needs two parts:\n\n- a **base case** that answers directly, such as `n <= 1`\n- a call with a **smaller** problem, such as `factorial(n - 1)`\n\nWithout a base case the calls never end, and the program stops with a full stack. Try removing the `if` line to see the message.\n\nFactorials grow fast. `int` is too small after 12!, so the example uses `long long`, printed with `%lld`.",code:`#include <stdio.h>

long long factorial(int n) {
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // a smaller problem
}

void countdown(int n) {
    if (n == 0) { printf("Go!\\n"); return; }
    printf("%d ", n);
    countdown(n - 1);
}

int main(void) {
    countdown(5);
    printf("5! = %lld\\n", factorial(5));
    printf("20! = %lld\\n", factorial(20));
    return 0;
}`,task:"Write a recursive function that adds the numbers from 1 to n.",q:[L("What stops a recursion?",[I("A break statement"),I("The base case"),I("The end of main")],1,"It returns without calling again."),L("How many times is `factorial` called for `factorial(4)`?",["3","4","24"],1,"For 4, 3, 2 and 1."),L("What happens without a base case?",[I("The answer is 0"),I("The compiler refuses it"),I("The stack fills up and the program stops")],2,"Every call needs a little memory until it returns.")]},{id:"c15",t:"Pointers",practise:["c19"],b:'Every variable lives at an **address** in memory. A pointer is a variable that stores an address.\n\n- `&x` gives the address of `x`.\n- `int *p = &x;` makes `p` point to `x`.\n- `*p` is the value at that address. Writing `*p = 50;` changes `x`.\n\nRead `*p` as "the thing p points to".\n\nA pointer that points to nothing should be set to `NULL`. Using `*p` when `p` is `NULL` stops the program.',code:Ue(`int x = 10;
int *p = &x;

printf("x is %d\\n", x);
printf("*p is %d\\n", *p);

*p = 50;                 // change x through the pointer
printf("now x is %d\\n", x);

printf("Address in x: %p\\n", (void *) &x);
printf("Stored in p:  %p\\n", (void *) p);`),task:"Make a second variable `y`, point `p` to it, and change `y` through `p`.",q:[L("What does `&x` give?",[I("The value of x"),I("The address of x"),I("A copy of x")],1,"& means address of."),L("After `int a = 3; int *p = &a; *p = 8;`, what is `a`?",["3","8",["An address"]],1,"*p is the variable a itself."),L("How do you declare a pointer to an `int`?",["int p*;","pointer int p;","int *p;"],2,"The star stands before the name.")]},{id:"c16",t:"Pointers, functions and arrays",practise:["c19","c16"],b:"A function gets copies, so it cannot change your variables. If you give it their **addresses**, it can. This is known as **call by reference**, and it is why `scanf` needs `&`.\n\nThe name of an array already is the address of its first element. So `a[i]` and `*(a + i)` mean the same, and `p++` moves a pointer to the next element.\n\nWhen you pass an array to a function, only the address goes in. The function does not know how long the array is, so pass the length too. Changes inside the function stay.",code:`#include <stdio.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

void double_all(int *a, int n) {
    int i;
    for (i = 0; i < n; i++) a[i] = a[i] * 2;
}

int main(void) {
    int x = 1, y = 2, i;
    int nums[4] = {5, 10, 15, 20};

    swap(&x, &y);
    printf("x = %d, y = %d\\n", x, y);

    double_all(nums, 4);
    for (i = 0; i < 4; i++) printf("%d ", *(nums + i));
    printf("\\n");
    return 0;
}`,task:"Write `void min_max(int *a, int n, int *min, int *max)` that finds both values in one call.",q:[L("How do you call `void swap(int *a, int *b)` for `x` and `y`?",["swap(x, y);","swap(*x, *y);","swap(&x, &y);"],2,"It needs the two addresses."),L("`int a[3] = {4, 5, 6};` What is `*(a + 1)`?",["4","5","6"],1,"One step after the first element."),L("Why is the length passed together with the array?",[I("The function gets only an address"),I("To make a copy"),I("Arrays have no type")],0,"An address does not say how many elements follow.")]},{id:"c17",t:"Structures",practise:["c20"],b:"A `struct` joins values of different types into one record, such as a student with a roll number, a name and marks.\n\nReach a member with a dot: `s.marks`. If you have a pointer to the structure, use an arrow: `p->marks`.\n\n`typedef` gives the type a short name, so you can write `Student s;` instead of `struct Student s;`.\n\nAn array of structures is a simple table of records: `class[i].name`.",code:`#include <stdio.h>

typedef struct {
    int roll;
    char name[20];
    float marks;
} Student;

void give_grace(Student *s) {
    s->marks = s->marks + 5;
}

int main(void) {
    Student group[3] = {{1, "Asha", 82.5}, {2, "Ravi", 34}, {3, "Meena", 91}};
    int i;

    give_grace(&group[1]);
    printf("Roll  Name      Marks\\n");
    for (i = 0; i < 3; i++) {
        printf("%-5d %-9s %.1f\\n", group[i].roll, group[i].name, group[i].marks);
    }
    return 0;
}`,task:"Add a member `char city[20]` and print it as a fourth column.",q:[L("How do you read the member `age` of a structure `s`?",["s->age","s.age","age.s"],1,"A dot for a structure, an arrow for a pointer."),L("`p` points to a structure. Which is correct?",["p.age","*p.age","p->age"],2,"p->age is short for (*p).age."),L("What is a structure good for?",[I("Keeping related values together"),I("Repeating code"),I("Saving files")],0,"One student, one record.")]},{id:"c18",t:"Memory while the program runs",practise:["c14"],b:"Sometimes you know the size only when the program runs. `malloc()` from `<stdlib.h>` asks for memory and gives a pointer to it:\n\n`int *a = malloc(n * sizeof(int));`\n\n- `sizeof(int)` is the number of bytes in one `int`.\n- If there is not enough memory, `malloc` gives `NULL`, so check it.\n- `calloc(n, size)` does the same and fills the memory with zeros.\n- `realloc` changes the size.\n- When you are done, call `free(a)`. Memory that is never freed is a **memory leak**.",code:Ue(`int n, i, sum = 0;

printf("How many numbers? ");
scanf("%d", &n);

int *a = malloc(n * sizeof(int));
if (a == NULL) {
    printf("Not enough memory\\n");
    return 1;
}

for (i = 0; i < n; i++) {
    a[i] = (i + 1) * 10;
    sum += a[i];
}
printf("Last: %d, sum: %d\\n", a[n - 1], sum);
free(a);`,`#include <stdio.h>
#include <stdlib.h>
`),stdin:"6",task:"Read `n` numbers into memory from `malloc` and print the largest.",q:[L("What does `malloc` return?",[I("The number of bytes"),I("A pointer to the memory"),I("An array of zeros")],1,"You reach the memory through that pointer."),L("How much memory do 10 `int` values need?",["malloc(10)","malloc(10 * sizeof(int))","malloc(int * 10)"],1,"malloc counts in bytes."),L("What must you do at the end?",["free(a);","delete a;","a = 0;"],0,"free gives the memory back.")]},{id:"c19",t:"Reading and writing files",b:'Files keep data after the program ends. Work in three steps: open, use, close.\n\n`FILE *f = fopen("marks.txt", "w");`\n\n- `"w"` writes a new file and erases an old one.\n- `"a"` adds to the end.\n- `"r"` reads. If the file does not exist, `fopen` gives `NULL`.\n\n`fprintf` and `fscanf` work like `printf` and `scanf`, with the file as the first argument. `fgets` reads one line. Finish with `fclose(f)`, or the last lines may be lost.\n\nIn a project, the new file appears in the Files panel after the run.',code:Ue(`FILE *f = fopen("marks.txt", "w");
char name[20];
int marks, total = 0;

fprintf(f, "Asha 82\\nRavi 67\\nMeena 91\\n");
fclose(f);

f = fopen("marks.txt", "r");
if (f == NULL) {
    printf("Could not open the file\\n");
    return 1;
}
while (fscanf(f, "%19s %d", name, &marks) == 2) {
    printf("%s got %d\\n", name, marks);
    total += marks;
}
fclose(f);
printf("Total: %d\\n", total);`),task:'Open the file again with `"a"`, add one more student, and read it all once more.',q:[L("Which mode adds to the end of a file?",['"w"','"r"','"a"'],2,"a stands for append."),L("What does `fopen` give when the file cannot be opened?",["0 bytes","NULL","EOF"],1,"Always check before you use it."),L("Why does the loop compare with 2?",[I("Two values were read"),I("There are two files"),I("It is the second line")],0,"fscanf returns how many values it could read.")]},{id:"c20",t:"Macros and your own header files",b:'Lines that begin with `#` are handled by the **preprocessor**, before the real compiling.\n\n- `#define PI 3.14159` replaces `PI` everywhere. No `=` and no `;`.\n- `#include <stdio.h>` adds a header that belongs to C. `#include "shapes.h"` adds one of yours.\n\nLarge programs are split into files. The **header** (`.h`) lists what exists, and a **source** file (`.c`) holds the code. The lines with `#ifndef` stop a header from being added twice.\n\nRun `main.c`: CodeTakhti finds and compiles the other `.c` files of the project by itself.',code:{"main.c":`#include <stdio.h>
#include "shapes.h"

int main(void) {
    printf("Circle: %.2f\\n", circle_area(5));
    printf("Rectangle: %.2f\\n", rectangle_area(4, 2.5));
    printf("Bigger: %d\\n", MAX(12, 7));
    return 0;
}
`,"shapes.h":`#ifndef SHAPES_H
#define SHAPES_H

#define PI 3.14159
#define MAX(a, b) ((a) > (b) ? (a) : (b))

double circle_area(double r);
double rectangle_area(double w, double h);

#endif
`,"shapes.c":`#include "shapes.h"

double circle_area(double r) {
    return PI * r * r;
}

double rectangle_area(double w, double h) {
    return w * h;
}
`},task:"Add `triangle_area(base, height)` to `shapes.h` and `shapes.c`, and call it in `main.c`.",q:[L("Which line is correct?",["#define SIZE = 10;","#define SIZE 10","define SIZE 10"],1,"A macro is plain replacement: no = and no semicolon."),L("What belongs in a header file?",[I("Declarations"),I("The main function"),I("The output")],0,"The code itself goes into a .c file."),L("Which include is for your own file?",["#include <maths.h>",'#include "maths.h"',"#include maths.h"],1,"Quotes mean: look in my project first.")]}];var M=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},T=n=>[n],xe=(n,e=`#include <iostream>
`,t="")=>`${e}using namespace std;

${t}int main() {
${n.split(`
`).map(a=>a&&"    "+a).join(`
`)}
    return 0;
}`,ni=[{id:"cpp01",t:"Your first C++ program",b:'C++ grew out of C and added classes, safer strings and a large library. Games, browsers and competition programs are written in it.\n\n- `#include <iostream>` brings in `cin` and `cout`.\n- `using namespace std;` lets you write `cout` instead of `std::cout`.\n- Every program starts at `int main()`.\n- `cout << "text"` prints. You can chain many values with more `<<`.\n- `endl` or `"\\n"` begins a new line.\n- Statements end with a semicolon `;`.\n\nA line after `//` is a comment.',code:xe(`// My first C++ program
cout << "Namaste, world!" << endl;
cout << "7 + 5 = " << 7 + 5 << endl;
cout << "Two\\nlines" << endl;`),task:"Print your name and your city in one `cout` statement, on two lines.",q:[M("Which operator sends a value to `cout`?",["<<",">>","=="],0,"The arrows point the way the data goes: into cout."),M("What does `#include <iostream>` do?",[T("Starts the program"),T("Brings in cin and cout"),T("Prints a line")],1,"Without it the compiler does not know cout."),M("What does `cout << 2 + 3;` print?",["2 + 3","5","23"],1,"Without quotes it is a sum, and C++ works it out first.")]},{id:"cpp02",t:"Variables and types",practise:["cpp01"],b:"Every variable has a type, which you write before its name.\n\n- `int` holds whole numbers, `double` holds decimals.\n- `char` holds one character in single quotes.\n- `bool` holds `true` or `false`, printed as 1 or 0.\n- `string` holds text in double quotes.\n\n`auto` lets the compiler choose the type from the value: `auto price = 9.5;` is a `double`.\n\nAdd `const` when a value must never change. Unlike `printf` in C, `cout` finds the right way to print each type by itself.",code:xe(`string name = "Asha";
int age = 19;
double marks = 87.5;
char grade = 'A';
bool passed = true;
const double PI = 3.14159;

cout << name << " is " << age << endl;
cout << "Marks: " << marks << ", grade " << grade << endl;
cout << "Passed: " << passed << endl;
cout << "Circle: " << PI * 2 * 2 << endl;`,`#include <iostream>
#include <string>
`),task:"Add a `string` for your college and an `int` for the year you finish, and print both.",q:[M("Which type holds a whole sentence?",["char","string","bool"],1,"char holds only one character."),M("What type does `auto x = 5;` give to `x`?",["int","double","string"],0,"5 is a whole number."),M("What happens when you change a `const` variable?",[T("It becomes 0"),T("The compiler reports an error"),T("Nothing")],1,"const is a promise that the compiler checks.")]},{id:"cpp03",t:"Input with cin",practise:["cpp01","cpp02"],b:"`cin >> x` waits for the person to type and stores the value in `x`. The arrows point into the variable. There is no `&` and no `%d`.\n\n`cin >> a >> b;` reads two values, separated by a space or a new line.\n\n`cin >>` stops at a space. To read a whole line with spaces, use `getline(cin, name)`. If you use `getline` after `cin >>`, first write `cin.ignore();` to skip the leftover new line.",code:xe(`int age;
string name;

cout << "Your age: ";
cin >> age;
cin.ignore();

cout << "Your full name: ";
getline(cin, name);

cout << name << ", you turn " << age + 1 << " next year." << endl;`,`#include <iostream>
#include <string>
`),stdin:`19
Meena Kumari`,task:"Read the length and width of a room and print its area.",q:[M("Which line reads into `n`?",["cin << n;","cin >> n;","cout >> n;"],1,"The data goes from cin into n."),M("The person types `Asha Rao`. What does `cin >> name;` store?",["Asha","Asha Rao","Rao"],0,"cin >> stops at the first space."),M("Which one reads a full line?",["cin >> line","getline(cin, line)","read(line)"],1,"getline reads up to the new line.")]},{id:"cpp04",t:"Decisions",practise:["cpp03"],b:"`if`, `else if` and `else` choose which block runs. Compare with `==`, `!=`, `<`, `>`, `<=`, `>=`, and join conditions with `&&`, `||` and `!`.\n\nFor many fixed choices use `switch` with `case` and `break`.\n\nThe short form `condition ? a : b` gives `a` when the condition is true and `b` when it is not. It is handy inside `cout`.\n\nStrings can be compared with `==` in C++, which is not possible in C.",code:xe(`int marks;
cout << "Marks: ";
cin >> marks;

if (marks < 0 || marks > 100) {
    cout << "Not possible" << endl;
} else if (marks >= 75) {
    cout << "Distinction" << endl;
} else {
    cout << (marks >= 40 ? "Pass" : "Try again") << endl;
}

string city = "Pune";
if (city == "Pune") cout << "Welcome to " << city << endl;`,`#include <iostream>
#include <string>
`),stdin:"82",task:"Read a year and print whether it is a leap year.",q:[M('What does `x > 5 ? "big" : "small"` give for `x = 3`?',["big","small",["An error"]],1,"3 > 5 is false, so the part after the colon is used."),M("How do you compare two `string` values?",["a == b","a = b","strcmp a b"],0,"The string class knows how to compare."),M("What is wrong with `if (x = 5)`?",[T("Nothing"),T("It stores 5 instead of comparing"),T("x must be a string")],1,"Comparing needs ==.")]},{id:"cpp05",t:"Loops",practise:["cpp04","cpp05"],b:'C++ has the same loops as C: `for`, `while` and `do while`. You can create the counter inside the loop: `for (int i = 0; i < n; i++)`. It then exists only in that loop.\n\nThe **range for** goes through every item of a string or a list, without a counter:\n\n`for (char c : word)` means "for each character c in word".\n\n`break` leaves a loop and `continue` starts the next turn.',code:xe(`for (int i = 1; i <= 5; i++) {
    cout << i * i << " ";
}
cout << endl;

string word = "programming";
int vowels = 0;
for (char c : word) {
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
}
cout << word << " has " << vowels << " vowels" << endl;

int n = 40;
while (n > 1) {
    n = n / 2;
    cout << n << " ";
}
cout << endl;`,`#include <iostream>
#include <string>
`),task:"Print a triangle of stars with 5 rows, using one loop inside another.",q:[M("What does `for (char c : word)` do?",[T("Runs once for each character"),T("Counts the characters"),T("Changes the word")],0,"c is each character in turn."),M("Where can you use `i` from `for (int i = 0; ...)`?",[T("Everywhere in main"),T("Only inside the loop"),T("In every function")],1,"It is created for the loop and ends with it."),M("How often does `for (int i = 0; i < 4; i++)` run?",["3","4","5"],1,"For 0, 1, 2 and 3.")]},{id:"cpp06",t:"Functions and references",practise:["cpp06","cpp07"],b:"A function has a return type, a name and parameters. In C++ parameters can have a **default value**, used when the call leaves them out.\n\nTwo functions may share a name if their parameters differ. This is **function overloading**: the compiler picks the one that fits.\n\nNormally a function gets copies. With `&` after the type, the parameter is a **reference**: another name for the original variable, so changes stay. `const string &s` avoids a copy and promises not to change it.",code:xe(`int x = 1, y = 2;
swap_values(x, y);
cout << "x = " << x << ", y = " << y << endl;

cout << area(5) << endl;          // a square
cout << area(5, 3) << endl;       // a rectangle
greet("Asha");
greet("Ravi", "Good morning");`,`#include <iostream>
#include <string>
`,`void swap_values(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

int area(int side) { return side * side; }
int area(int w, int h) { return w * h; }      // same name, other parameters

void greet(const string &name, const string &word = "Namaste") {
    cout << word << ", " << name << "!" << endl;
}

`),task:"Write a function that takes two numbers by reference and doubles both.",q:[M("What does `&` mean in `void f(int &n)`?",[T("The address of n"),T("n is another name for the original variable"),T("n cannot change")],1,"Changes to n change the variable of the caller."),M("What is function overloading?",[T("Same name, different parameters"),T("A function that calls itself"),T("Too much code in one function")],0,"The compiler chooses by the arguments."),M("`int add(int a, int b = 10);` What does `add(5)` use for `b`?",["0","5","10"],2,"The default value fills the gap.")]},{id:"cpp07",t:"Arrays and vectors",practise:["cpp08","cpp09"],b:"An array has a fixed size. A **vector** from `<vector>` can grow, and it knows its own size, so it is the usual choice in C++.\n\n- `vector<int> v;` is an empty list of whole numbers.\n- `v.push_back(5)` adds at the end, and `v.pop_back()` removes the last one.\n- `v[0]` is the first item and `v.back()` the last.\n- `v.size()` is the number of items.\n\n`v[i]` does not promise to check the position. `v.at(i)` checks and throws an exception. CodeTakhti checks both and shows you the line.",code:xe(`vector<int> marks = {72, 88, 95};
marks.push_back(61);
marks[0] = 75;

int sum = 0;
for (int m : marks) sum += m;

cout << "Items: " << marks.size() << endl;
cout << "Last: " << marks.back() << endl;
cout << "Average: " << (double) sum / marks.size() << endl;`,`#include <iostream>
#include <vector>
`),task:"Read numbers until the person types 0, keep them in a vector, and print them in reverse.",q:[M("How do you add 7 to the end of a vector `v`?",["v.add(7)","v.push_back(7)","v[7]"],1,"push_back makes the vector one longer."),M("A vector has 4 items. What is the last position?",["3","4","5"],0,"Counting starts at 0."),M("What can a vector do that an array cannot?",[T("Hold numbers"),T("Grow while the program runs"),T("Be used in a loop")],1,"An array keeps its size.")]},{id:"cpp08",t:"Strings",practise:["cpp10","cpp11"],b:'A `string` is an object with many useful abilities.\n\n- `s.length()` counts the characters, and `s[0]` is the first one.\n- `+` joins strings, and `+=` adds to the end.\n- `s.substr(2, 3)` gives 3 characters from position 2.\n- `s.find("an")` gives the position, or `string::npos` if it is not there.\n- `to_string(25)` turns a number into text, and `stoi("25")` turns text into a number.\n\nFrom `<cctype>`: `toupper(c)` and `isdigit(c)` work on one character.',code:xe(`string s = "banana";

cout << s.length() << " letters, first " << s[0] << endl;
cout << s.substr(1, 3) << endl;
cout << "'nan' is at " << s.find("nan") << endl;

string up;
for (char c : s) up += toupper(c);
cout << up << endl;

string back(s.rbegin(), s.rend());
cout << back << endl;

int year = stoi("2026") + 1;
cout << "Happy " + to_string(year) << endl;`,`#include <iostream>
#include <string>
#include <cctype>
`),task:"Read a sentence with `getline` and count how many words it has.",q:[M('What is `string("Mumbai").substr(0, 3)`?',["Mum","Mumb","umb"],0,"Three characters from position 0."),M('How do you turn the text `"42"` into a number?',['int("42")','stoi("42")',"to_string(42)"],1,"stoi means string to int."),M("What does `find` give when the text is not there?",["0","string::npos","false"],1,"Compare the result with string::npos.")]},{id:"cpp09",t:"Classes and objects",practise:["cpp12"],b:"A **class** describes a new type: its data and what it can do. An **object** is one thing of that type.\n\n- **Data members** hold values, such as `balance`.\n- **Member functions** work with them, such as `deposit()`.\n- `private:` members can be used only inside the class. `public:` members can be used from outside.\n\nKeeping data private and changing it only through functions is called **encapsulation**. The class can then refuse wrong values.\n\nNote the semicolon after the closing bracket of a class.",code:xe(`Account a;
a.deposit(500);
a.deposit(-50);          // refused
a.withdraw(120);
cout << "Balance: " << a.get_balance() << endl;`,`#include <iostream>
`,`class Account {
private:
    int balance = 0;

public:
    void deposit(int amount) {
        if (amount > 0) balance += amount;
        else cout << "Refused" << endl;
    }
    void withdraw(int amount) {
        if (amount <= balance) balance -= amount;
        else cout << "Not enough money" << endl;
    }
    int get_balance() const { return balance; }
};

`),task:"Try `a.balance = 9999;` in `main` and read the message. Then remove it and withdraw 1000.",q:[M("What is an object?",[T("A description of a type"),T("One thing made from a class"),T("A function in a class")],1,"Account is the class; a is an object."),M("Who can use a `private` member?",[T("Everybody"),T("Only main"),T("Only functions of the class")],2,"That protects it from wrong changes."),M("What must follow the closing bracket of a class?",[";",":",","],0,"A class definition ends with a semicolon.")]},{id:"cpp10",t:"Constructors and destructors",practise:["cpp12"],b:`A **constructor** runs by itself when an object is created. It has the same name as the class and no return type.

The part after the colon, \`: name(n), price(p)\`, is the **initializer list**. It gives the members their first values.

A class can have several constructors with different parameters. One without parameters is the **default constructor**.

A **destructor**, written \`~Book()\`, runs when the object ends, for example at the end of its block. It is the place to clean up.`,code:xe(`Book a("C++ Basics", 350);
Book b;
a.show();
b.show();
{
    Book c("Short life", 10);
    cout << "end of the block" << endl;
}
cout << "end of main" << endl;`,`#include <iostream>
#include <string>
`,`class Book {
    string title;
    int price;

public:
    Book() : title("Untitled"), price(0) {}
    Book(string t, int p) : title(t), price(p) {}
    ~Book() { cout << "Goodbye, " << title << endl; }

    void show() const { cout << title << ": " << price << " rupees" << endl; }
};

`),task:"Add a constructor that takes only a title and sets the price to 100.",q:[M("What is the name of the constructor of `class Car`?",["Car","create","~Car"],0,"It is the name of the class."),M("When does a destructor run?",[T("When the object is created"),T("When the object ends"),T("Only if you call it")],1,"C++ calls it by itself."),M("What does `: price(p)` do in a constructor?",[T("Prints the price"),T("Sets the member price to p"),T("Calls a function named price")],1,"It is the initializer list.")]},{id:"cpp11",t:"Inheritance",practise:["cpp13"],b:"A class can be built on another one. `class Student : public Person` means that a Student **is a** Person: it has everything a Person has, and more.\n\n- `Person` is the **base class**, `Student` the **derived class**.\n- `protected:` members can be used in the class and in the classes derived from it, but not from outside.\n- The constructor of the derived class calls the one of the base class: `: Person(n)`.\n\nConstructors run from base to derived, and destructors the other way round.",code:xe(`Student s("Asha", 21, "CSE");
Teacher t("Mr. Rao", "Physics");

s.introduce();       // comes from Person
s.study();
t.introduce();
t.teach();`,`#include <iostream>
#include <string>
`,`class Person {
protected:
    string name;

public:
    Person(string n) : name(n) {}
    void introduce() const { cout << "I am " << name << endl; }
};

class Student : public Person {
    int roll;
    string branch;

public:
    Student(string n, int r, string b) : Person(n), roll(r), branch(b) {}
    void study() const { cout << name << " (" << roll << ") studies " << branch << endl; }
};

class Teacher : public Person {
    string subject;

public:
    Teacher(string n, string s) : Person(n), subject(s) {}
    void teach() const { cout << name << " teaches " << subject << endl; }
};

`),task:"Add a class `Monitor` derived from `Student`, with a function that prints which class the monitor looks after.",q:[M("Which line makes `Dog` a kind of `Animal`?",["class Dog : public Animal","class Animal : public Dog","class Dog = Animal"],0,"The new class stands first, the base after the colon."),M("Who can use a `protected` member?",[T("Only main"),T("The class and the classes derived from it"),T("Everybody")],1,"private is stricter: derived classes cannot use it."),M("Which constructor runs first for a `Student`?",["Student","Person",["Both at once"]],1,"The base part must exist before the rest.")]},{id:"cpp12",t:"Virtual functions and polymorphism",practise:["cpp13"],b:"A pointer or reference to a base class can point to an object of any derived class. If a function is `virtual`, the **object** decides which version runs, not the type of the pointer. This is **polymorphism**.\n\n- `virtual double area() const = 0;` is a **pure virtual** function: it has no body, and every derived class must write it.\n- A class with such a function is **abstract**. You cannot create objects of it.\n- `override` asks the compiler to check that you really replace a function of the base class.\n\nGive a base class a `virtual` destructor, so that `delete` through a base pointer cleans up everything.",code:xe(`vector<Shape *> shapes = {new Circle(2), new Rectangle(3, 4), new Circle(1)};
double total = 0;

for (Shape *s : shapes) {
    cout << s->name() << ": " << s->area() << endl;
    total += s->area();
}
cout << "Total: " << total << endl;

for (Shape *s : shapes) delete s;`,`#include <iostream>
#include <string>
#include <vector>
`,`class Shape {
public:
    virtual double area() const = 0;
    virtual string name() const { return "Shape"; }
    virtual ~Shape() {}
};

class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() const override { return 3.14159 * r * r; }
    string name() const override { return "Circle"; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
    string name() const override { return "Rectangle"; }
};

`),task:"Add a class `Triangle` and put one into the list, without changing the loop.",q:[M("What does `= 0` after a virtual function mean?",[T("It returns 0"),T("It has no body here; derived classes must write it"),T("It is switched off")],1,"It is a pure virtual function."),M("Can you create an object of an abstract class?",[T("Yes"),T("No"),T("Only with new")],1,"Something would be missing from it."),M("Without `virtual`, which `area()` runs through a `Shape *`?",[T("The one of Shape"),T("The one of the object"),T("Both")],0,"Then the type of the pointer decides.")]},{id:"cpp13",t:"Operators for your own types",practise:["cpp14"],b:"You can teach operators to work with your classes. This is **operator overloading**. `a + b` then calls a function named `operator+`.\n\n- Inside the class, `a + b` is `a.operator+(b)`: the left side is the object itself.\n- For `cout << a`, the left side is `cout`, so the function stands outside the class. It returns the stream so that you can chain more `<<`.\n- `friend` lets an outside function use the private members.\n\nUse this only where the meaning is clear, as for fractions, points or money.",code:xe(`Fraction a(1, 2), b(3, 4);
cout << a << " + " << b << " = " << a + b << endl;
cout << a << " * " << b << " = " << a * b << endl;
if (a == Fraction(2, 4)) cout << "1/2 equals 2/4" << endl;`,`#include <iostream>
#include <numeric>
`,`class Fraction {
    int top, bottom;

public:
    Fraction(int t, int b) {
        int g = gcd(t, b);
        top = t / g;
        bottom = b / g;
    }
    Fraction operator+(const Fraction &o) const {
        return Fraction(top * o.bottom + o.top * bottom, bottom * o.bottom);
    }
    Fraction operator*(const Fraction &o) const { return Fraction(top * o.top, bottom * o.bottom); }
    bool operator==(const Fraction &o) const { return top == o.top && bottom == o.bottom; }

    friend ostream &operator<<(ostream &out, const Fraction &f) {
        return out << f.top << "/" << f.bottom;
    }
};

`),task:"Add `operator-` and print `b - a`.",q:[M("Which function runs for `a + b`?",["operator+","plus","add"],0,"The word operator, then the sign."),M("Why does `operator<<` return the stream?",[T("To print faster"),T("So that more << can follow"),T("It is a rule for friends")],1,"cout << a << b first gives back cout."),M("What does `friend` allow?",[T("Using the private members"),T("Deriving the class"),T("Copying the object")],0,"The function is outside but trusted.")]},{id:"cpp14",t:"Memory, pointers and smart pointers",practise:["cpp15"],b:"`new` creates an object that lives until you `delete` it, and gives a pointer to it. For arrays use `new int[n]` and `delete[] a`. Forgetting `delete` is a **memory leak**. A pointer to nothing is `nullptr`.\n\nModern C++ does this for you with **smart pointers** from `<memory>`:\n\n- `unique_ptr` has one owner. The object is deleted when the pointer ends.\n- `shared_ptr` can have many owners. The last one deletes the object.\n\nCreate them with `make_unique` and `make_shared`. Use them, or simply a `vector`, whenever you can.",code:xe(`int *p = new int(42);
cout << "Value: " << *p << endl;
delete p;
p = nullptr;

{
    unique_ptr<Toy> a = make_unique<Toy>("robot");
    a->play();
}                       // the robot is deleted here

shared_ptr<Toy> b = make_shared<Toy>("ball");
shared_ptr<Toy> c = b;
cout << "Owners of the ball: " << b.use_count() << endl;`,`#include <iostream>
#include <memory>
#include <string>
`,`class Toy {
    string name;
public:
    Toy(string n) : name(n) { cout << name << " made" << endl; }
    ~Toy() { cout << name << " deleted" << endl; }
    void play() const { cout << "playing with the " << name << endl; }
};

`),task:"Set `p` to `nullptr` and then print `*p`. Read what the message says about the line.",q:[M("What belongs to `new int[10]`?",["delete p;","delete[] p;","free(p);"],1,"Arrays are deleted with the square brackets."),M("When does a `unique_ptr` delete its object?",[T("Never"),T("When the pointer itself ends"),T("After one use")],1,"You do not write delete."),M("What does `nullptr` mean?",[T("The pointer points to nothing"),T("The value is 0"),T("The memory is full")],0,"Check for it before using *p.")]},{id:"cpp15",t:"Templates",practise:["cpp16"],b:"A **template** is a pattern for functions or classes that works with any type. You write it once, and the compiler makes a version for each type you use.\n\n`template <typename T>` stands before it, and `T` is the type that is not known yet.\n\nFor a function, the compiler finds `T` from the arguments: `largest(3, 7)`. For a class you name it: `Box<string>`.\n\n`vector<int>` is a template class too. The whole **Standard Template Library**, STL for short, is built like this.",code:xe(`cout << largest(3, 7) << endl;
cout << largest(2.5, 1.5) << endl;
cout << largest(string("apple"), string("mango")) << endl;

Pair<string, int> p("Asha", 91);
p.show();
Pair<int, double> r(1, 9.5);
r.show();`,`#include <iostream>
#include <string>
`,`template <typename T>
T largest(T a, T b) {
    return a > b ? a : b;
}

template <typename A, typename B>
class Pair {
    A first;
    B second;
public:
    Pair(A a, B b) : first(a), second(b) {}
    void show() const { cout << first << " -> " << second << endl; }
};

`),task:"Write a template function that prints every item of an array of any type.",q:[M("What is `T` in `template <typename T>`?",[T("A variable"),T("A type that is chosen later"),T("The name of the function")],1,"It is filled in when the template is used."),M("How do you make a `Box` for text?",["Box(string) b;","Box<string> b;","string Box b;"],1,"The type stands in angle brackets."),M("What is the main use of templates?",[T("One piece of code for many types"),T("Faster printing"),T("Hiding data")],0,"You do not write the same function again for each type.")]},{id:"cpp16",t:"Map and set",practise:["cpp17"],b:'The STL has containers for many needs.\n\nA **map** from `<map>` stores pairs of a key and a value, sorted by key. `m["pen"] = 10;` adds or changes, and `m["pen"]` reads. A key that is not there yet starts with 0, which makes counting easy.\n\nA **set** from `<set>` keeps each value only once, also sorted.\n\n- `m.count(key)` or `s.count(value)` tells whether it is there (1 or 0).\n- `for (auto &[key, value] : m)` goes through a map.\n\n`unordered_map` and `unordered_set` do the same without sorting, and are faster for much data.',code:xe(`string text = "the cat and the dog and the bird";
map<string, int> count;
set<char> letters;
string word;

stringstream in(text);
while (in >> word) count[word]++;
for (char c : text) if (c != ' ') letters.insert(c);

for (auto &[w, n] : count) cout << w << ": " << n << endl;
cout << "Different letters: " << letters.size() << endl;
cout << "Is there a fish? " << (count.count("fish") ? "yes" : "no") << endl;`,`#include <iostream>
#include <map>
#include <set>
#include <sstream>
#include <string>
`),task:'Make a phone book: a map from names to numbers. Read a name and print its number, or "not found".',q:[M("What does a `set` do with a value that is already in it?",[T("Keeps it twice"),T("Ignores it"),T("Gives an error")],1,"Every value is in a set only once."),M('`map<string, int> m;` What is `m["x"]++` for a new key?',[T("An error"),T("It becomes 1"),T("It becomes 0")],1,"A new int value starts at 0, then ++ adds 1."),M("In which order does a `map` go through its keys?",[T("Sorted"),T("As they were added"),T("Random")],0,"unordered_map gives no order.")]},{id:"cpp17",t:"Algorithms and lambdas",practise:["cpp18","cpp08"],b:"`<algorithm>` has ready functions for the work you do again and again. Most take the start and the end: `v.begin()` and `v.end()`.\n\n- `sort(v.begin(), v.end())` sorts from small to large.\n- `reverse`, `count`, `find`, `max_element` and `min_element` do what they say. The last three give an **iterator**, a kind of pointer; read it with `*`.\n- `accumulate` from `<numeric>` adds up.\n\nA **lambda** is a small function without a name, written where it is needed: `[](int a, int b) { return a > b; }`. Give it to `sort` to choose the order.",code:xe(`vector<int> v = {5, 2, 9, 1, 7};

sort(v.begin(), v.end());
for (int x : v) cout << x << " ";
cout << endl;

sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
for (int x : v) cout << x << " ";
cout << endl;

cout << "Largest: " << *max_element(v.begin(), v.end()) << endl;
cout << "Sum: " << accumulate(v.begin(), v.end(), 0) << endl;
int big = count_if(v.begin(), v.end(), [](int x) { return x > 4; });
cout << "Above 4: " << big << endl;`,`#include <iostream>
#include <algorithm>
#include <numeric>
#include <vector>
`),task:"Sort a vector of names by their length, shortest first.",q:[M("What does `sort(v.begin(), v.end())` do?",[T("Sorts from small to large"),T("Sorts from large to small"),T("Mixes the items")],0,"Give it a lambda for another order."),M("How do you read the value of `max_element(...)`?",[T("Directly"),T("With * before it"),T("With &")],1,"It gives a position, and * reads what is there."),M("What is `[](int x) { return x * 2; }`?",[T("An array"),T("A function without a name"),T("A class")],1,"It is a lambda.")]},{id:"cpp18",t:"Stack, queue and priority queue",practise:["cpp19"],b:"These containers let you reach only one end, and that is what makes them useful.\n\n- A **stack** gives back the newest item first (last in, first out), like a pile of plates: `push`, `top`, `pop`.\n- A **queue** gives back the oldest first (first in, first out), like people in a line: `push`, `front`, `pop`.\n- A **priority_queue** always gives the largest first: `push`, `top`, `pop`.\n\n`pop()` only removes. Read the item with `top()` or `front()` before that, and check `empty()` first.",code:xe(`stack<string> pages;
pages.push("home");
pages.push("lessons");
pages.push("quiz");
pages.pop();                              // the Back button
cout << "You are on: " << pages.top() << endl;

queue<string> line;
line.push("Asha");
line.push("Ravi");
cout << "Next in line: " << line.front() << endl;

priority_queue<int> scores;
for (int s : {40, 95, 70}) scores.push(s);
while (!scores.empty()) {
    cout << scores.top() << " ";
    scores.pop();
}
cout << endl;`,`#include <iostream>
#include <queue>
#include <stack>
#include <string>
`),task:"Use a stack to print a word backwards.",q:[M("You push 1, 2, 3 on a stack. What is `top()`?",["1","2","3"],2,"The newest item is on top."),M("You push 1, 2, 3 into a queue. What is `front()`?",["1","2","3"],0,"The one that waited longest comes first."),M("What does `pop()` return?",[T("The item"),T("Nothing"),T("The size")],1,"Read it with top() or front() first.")]},{id:"cpp19",t:"Exceptions",practise:["cpp20"],b:'When something goes wrong, a function can **throw** an exception. The program jumps out of the functions until a **catch** that fits.\n\n- `throw runtime_error("message");` reports a problem. The type is in `<stdexcept>`.\n- `try { }` surrounds the code that may fail.\n- `catch (const exception &e)` handles it, and `e.what()` gives the message.\n- `catch (...)` handles everything else. Write it last.\n\nIf nothing catches the exception, the program ends. CodeTakhti then shows the line that threw it. Many library functions throw, such as `v.at(99)` and `stoi("abc")`.',code:xe(`for (int b : {4, 0}) {
    try {
        cout << "20 / " << b << " = " << divide(20, b) << endl;
    } catch (const exception &e) {
        cout << "Problem: " << e.what() << endl;
    }
}

try {
    vector<int> v = {1, 2, 3};
    cout << v.at(5) << endl;
} catch (const out_of_range &e) {
    cout << "There is no such position" << endl;
}
cout << "The program goes on" << endl;`,`#include <iostream>
#include <stdexcept>
#include <vector>
`,`double divide(double a, double b) {
    if (b == 0) throw runtime_error("cannot divide by zero");
    return a / b;
}

`),task:"Write a function that throws when an age is below 0 or above 130, and catch it in `main`.",q:[M("Which word reports a problem?",["catch","throw","try"],1,"throw sends the exception."),M("What happens when nothing catches an exception?",[T("It is ignored"),T("The program ends"),T("The line runs again")],1,"The message names the exception and the line."),M("Where does `catch (...)` belong?",[T("First"),T("Last"),T("Outside main")],1,"It takes everything, so later ones would never run.")]},{id:"cpp20",t:"Files and a small project",b:'Files work like `cin` and `cout`. With `<fstream>`:\n\n- `ofstream out("marks.txt");` opens a file for writing, and `out << ...` writes.\n- `ifstream in("marks.txt");` opens it for reading, and `in >> x` or `getline(in, line)` reads.\n- `if (!in)` is true when the file could not be opened.\n- `ofstream out("marks.txt", ios::app);` adds to the end.\n\nThe file closes by itself when the object ends.\n\nThe example puts together what you have learned: a structure, a vector, functions, a file and sorting. In a project, the new file appears in the Files panel.',code:xe(`save({{"Asha", 82}, {"Ravi", 67}, {"Meena", 91}});

vector<Student> list = load();
sort(list.begin(), list.end(), [](const Student &a, const Student &b) { return a.marks > b.marks; });

int place = 1;
for (const Student &s : list) {
    cout << place++ << ". " << left << setw(8) << s.name << s.marks << endl;
}`,`#include <algorithm>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>
`,`struct Student {
    string name;
    int marks;
};

void save(const vector<Student> &list) {
    ofstream out("marks.txt");
    for (const Student &s : list) out << s.name << " " << s.marks << "\\n";
}

vector<Student> load() {
    vector<Student> list;
    ifstream in("marks.txt");
    Student s;
    while (in >> s.name >> s.marks) list.push_back(s);
    return list;
}

`),task:"Add a function that prints the average marks, and one more student with `ios::app`.",q:[M("Which type writes to a file?",["ifstream","ofstream","iostream"],1,"o stands for output."),M("What does `while (in >> name >> marks)` do?",[T("Reads until nothing is left"),T("Reads one line"),T("Never ends")],0,"The condition becomes false at the end of the file."),M("What does `ios::app` do?",[T("Opens an app"),T("Adds to the end of the file"),T("Deletes the file")],1,"app stands for append.")]}];var q=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},S=n=>[n],ai=(n,e)=>n.split(`
`).map(t=>t&&" ".repeat(e)+t).join(`
`),je=(n,{inc:e="",more:t="",after:a="",throws:s=""}={})=>`${e?e+`

`:""}public class Main {
${t?ai(t,4)+`

`:""}    public static void main(String[] args)${s?" throws "+s:""} {
${ai(n,8)}
    }
}${a?`

`+a:""}`,Uo="import java.util.Scanner;",si=[{id:"java01",t:"Your first Java program",b:'Java runs on phones, servers and bank computers. A Java program is made of **classes**, and every line of code stands inside one.\n\n- `public class Main` begins the class. The file has the same name: `Main.java`.\n- `public static void main(String[] args)` is where the program starts.\n- `System.out.println("text");` prints a line.\n- `System.out.print("text");` prints without going to a new line.\n- Statements end with a semicolon `;`.\n- Capital letters matter: `System` is not `system`.\n\nA line after `//` is a comment.',code:je(`// My first Java program
System.out.println("Namaste, world!");
System.out.println("7 + 5 = " + (7 + 5));
System.out.print("Same ");
System.out.println("line");`),task:'Print your name and your city on two lines, using one `println` and `"\\n"`.',q:[q("Where does a Java program start?",[S("At the first line of the file"),S("In the method main"),S("In the last class")],1,"Java looks for public static void main."),q("Which line is correct?",['system.out.println("Hi");','System.out.println("Hi")','System.out.println("Hi");'],2,"System has a capital S, and the statement ends with a semicolon."),q('What does `System.out.println("2" + 3);` print?',["5","23","2 + 3"],1,"With text, + joins. The number becomes text too.")]},{id:"java02",t:"Variables and types",practise:["java01"],b:'Every variable has a type, which you write before its name.\n\n- `int` holds whole numbers up to about 2 billion, `long` holds bigger ones: `8000000000L`.\n- `double` holds decimals.\n- `char` holds one character in single quotes.\n- `boolean` holds `true` or `false`.\n- `String` holds text in double quotes. It begins with a capital letter because it is a class.\n\n`final` makes a value that cannot change. Names begin with a small letter, and each further word with a capital: `totalMarks`.\n\nInside a method you can write `var` and let Java find the type: `var city = "Pune";`.',code:je(`String name = "Asha";
int age = 19;
double marks = 87.5;
char grade = 'A';
boolean passed = true;
long people = 1450000000L;
final double PI = 3.14159;

System.out.println(name + " is " + age);
System.out.println("Marks: " + marks + ", grade " + grade);
System.out.println("Passed: " + passed);
System.out.println("People in India: " + people);
System.out.println("Circle: " + PI * 2 * 2);`),task:"Add a `String` for your college and an `int` for the year you finish, and print both.",q:[q("Which type holds `true` or `false`?",["bool","boolean","Bit"],1,"In Java the word is written in full."),q("Why does `long x = 8000000000;` not compile?",[S("long is too small"),S("The number needs an L at the end"),S("Numbers cannot have ten digits")],1,"Without L, Java reads it as an int, and it does not fit."),q("What happens when you change a `final` variable?",[S("The compiler reports an error"),S("It becomes 0"),S("Nothing")],0,"final is a promise that the compiler checks.")]},{id:"java03",t:"Input with Scanner",practise:["java02"],b:"A `Scanner` reads what the person types. It is in the package `java.util`, so the file begins with `import java.util.Scanner;`.\n\n- `Scanner in = new Scanner(System.in);` makes one.\n- `in.nextInt()` reads a whole number, `in.nextDouble()` a decimal.\n- `in.next()` reads one word, `in.nextLine()` a whole line.\n\nAfter `nextInt()` the rest of that line is still waiting. Write an extra `in.nextLine();` before you read a full line, or you get an empty text.\n\n`System.out.printf` prints with a pattern, as in C: `%d` for whole numbers, `%s` for text, `%.2f` for two decimals and `%n` for a new line.",code:je(`Scanner in = new Scanner(System.in);

System.out.print("Your age: ");
int age = in.nextInt();
in.nextLine();

System.out.print("Your full name: ");
String name = in.nextLine();

System.out.printf("%s, you turn %d next year.%n", name, age + 1);`,{inc:Uo}),stdin:`19
Meena Kumari`,task:"Also ask for the height in metres with `nextDouble` and print it with two decimals.",q:[q("Which import does `Scanner` need?",["java.util.Scanner","java.io.Scanner","java.lang.Input"],0,"Scanner lives in the package java.util."),q("The person types `Asha Rao`. What does `in.next()` give?",["Asha","Asha Rao","Rao"],0,"next() stops at the first space."),q("What does `%.1f` print for 3.14159?",["3","3.1","3.14159"],1,"The number after the point says how many decimals.")]},{id:"java04",t:"Operators and Math",practise:["java03"],b:"The signs are `+ - * / %`. Two rules surprise beginners:\n\n- A whole number divided by a whole number gives a whole number: `7 / 2` is `3`.\n- `%` gives the rest: `7 % 2` is `1`.\n\nTo get a decimal, change one side first: `(double) 7 / 2` is `3.5`. The type in brackets is called a **cast**. `(int) 3.9` cuts to `3`.\n\n`x++` adds 1, and `x += 5` adds 5. The class `Math` has `Math.sqrt`, `Math.pow`, `Math.max`, `Math.abs` and `Math.round`. It needs no import.\n\nAn `int` that grows too large starts again at the negative end. Use `long` when numbers can be big.",code:je(`int a = 7, b = 2;
System.out.println(a / b);
System.out.println(a % b);
System.out.println((double) a / b);

int x = 10;
x += 5;
x++;
System.out.println(x);

System.out.println(Math.sqrt(144) + " " + Math.pow(2, 10));
System.out.println(Math.round(3.6) + " " + (int) 3.6);
System.out.println(Integer.MAX_VALUE + 1);`),task:"Turn 200 minutes into hours and minutes with `/` and `%`.",q:[q("What is `9 / 4` in Java?",["2","2.25","3"],0,"Both are whole numbers, so the decimals are cut off."),q("Which one gives 2.5?",["5 / 2","(double) 5 / 2","(double) (5 / 2)"],1,"The cast must come before the division. In the last one 5 / 2 is already 2."),q("What is `17 % 5`?",["3","2","3.4"],1,"5 fits three times, and 2 is left.")]},{id:"java05",t:"Decisions",practise:["java04"],b:'`if (condition) { ... } else if (...) { ... } else { ... }` chooses one block.\n\nConditions use `==`, `!=`, `<`, `>`, `<=`, `>=`. Join them with `&&` (and), `||` (or), and turn one around with `!`.\n\n**Compare text with `equals`, never with `==`.** `city.equals("Pune")` compares the letters. `==` asks whether both are the same object, which is often false for equal texts.\n\n`switch` compares one value with several cases. The form with an arrow needs no `break`, and it can give back a value.',code:je(`int marks = 82;
if (marks >= 75) {
    System.out.println("Distinction");
} else if (marks >= 40) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}

String city = "Pune";
if (city.equals("Pune") && marks > 50) {
    System.out.println("Welcome to Pune");
}

int day = 6;
String kind = switch (day) {
    case 6, 7 -> "weekend";
    default -> "working day";
};
System.out.println(kind);`),task:"Write a `switch` that prints the name of the month for a number from 1 to 3.",q:[q("How do you compare two texts?",["a == b","a.equals(b)","a = b"],1,"equals looks at the letters."),q("What does `&&` mean?",[S("One of both is true"),S("Both must be true"),S("Neither is true")],1,'It is the word "and".'),q("What is wrong with `if (x = 5)`?",[S("Nothing"),S("It stores 5 instead of comparing, and Java does not compile it"),S("x must be a String")],1,"Comparing needs ==. In Java a condition must be true or false.")]},{id:"java06",t:"Loops",practise:["java05","java06"],b:"A loop repeats a block.\n\n- `for (int i = 1; i <= 5; i++)` when you know how often.\n- `while (condition)` as long as the condition is true.\n- `do { ... } while (condition);` runs at least once.\n\n`break` leaves the loop, and `continue` goes to the next round.\n\nTwo mistakes happen to everyone: a `;` directly after `for (...)`, which makes the loop do nothing, and a condition that never becomes false. If a program does not end, tap **Stop**.",code:je(`for (int i = 1; i <= 5; i++) {
    System.out.print(i * i + " ");
}
System.out.println();

int n = 20;
while (n > 0) {
    System.out.print(n + " ");
    n /= 2;
}
System.out.println();

for (int row = 1; row <= 3; row++) {
    for (int star = 1; star <= row; star++) {
        System.out.print("* ");
    }
    System.out.println();
}`),task:"Print the numbers from 1 to 20, but leave out the multiples of 3 with `continue`.",q:[q("How often does `for (int i = 0; i < 4; i++)` run?",["3","4","5"],1,"For 0, 1, 2 and 3."),q("Which loop always runs at least once?",["for","while","do while"],2,"Its condition is checked at the end."),q("What does `break` do in a loop?",[S("Ends the program"),S("Leaves the loop"),S("Starts the next round")],1,"The program goes on after the loop.")]},{id:"java07",t:"Methods",practise:["java07","java08"],b:"A method is a piece of code with a name. You write it once and call it as often as you like.\n\n`static int add(int a, int b)` says that it takes two numbers and gives back an `int`. `return` gives the answer and ends the method. `void` means that nothing comes back.\n\nMethods that `main` calls directly are `static` for now. Lesson 11 explains why.\n\n**Overloading:** two methods can have the same name if their parameters differ. Java chooses by the values you give.\n\n**Recursion:** a method can call itself. It needs a case where it stops.",code:je(`System.out.println(add(3, 4));
System.out.println(add(1.5, 2.5));
greet("Asha");
System.out.println("5! = " + factorial(5));`,{more:`static int add(int a, int b) {
    return a + b;
}

static double add(double a, double b) {
    return a + b;
}

static void greet(String name) {
    System.out.println("Namaste, " + name + "!");
}

static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`}),task:"Write a method `max3` that returns the largest of three numbers.",q:[q("What does `void` mean before a method name?",[S("The method is empty"),S("The method gives nothing back"),S("The method is private")],1,"It does its work without an answer."),q("What is overloading?",[S("A method that calls itself"),S("Too much code in one method"),S("Same name, different parameters")],2,"Java chooses by the values in the call."),q("What happens when recursion never stops?",["StackOverflowError","NullPointerException","0"],0,"Every call needs some memory, until it runs out.")]},{id:"java08",t:"Arrays",practise:["java09","java10"],b:"An array holds many values of one type. Its size is fixed when you make it.\n\n- `int[] marks = {72, 85, 90};` makes and fills one.\n- `int[] empty = new int[5];` makes five zeros.\n- `marks[0]` is the first item, and `marks[marks.length - 1]` the last.\n\n`length` has no brackets for arrays. An index outside the array ends the program with `ArrayIndexOutOfBoundsException`.\n\n`for (int m : marks)` goes through all items. The class `Arrays` can sort and print: `Arrays.sort(marks)`, `Arrays.toString(marks)`.\n\nA table is an array of arrays: `int[][] grid = new int[3][4];`.",code:je(`int[] marks = {72, 85, 64, 90};
int sum = 0;
for (int m : marks) {
    sum += m;
}
System.out.println("Average: " + (double) sum / marks.length);

Arrays.sort(marks);
System.out.println(Arrays.toString(marks));

int[][] table = new int[3][4];
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        table[i][j] = (i + 1) * (j + 1);
    }
}
System.out.println(Arrays.toString(table[2]));`,{inc:"import java.util.Arrays;"}),task:"Count how many marks are above the average.",q:[q("An array has 4 items. What is the last index?",["4","3","5"],1,"Counting starts at 0."),q("How do you get the size of the array `a`?",["a.length","a.length()","a.size()"],0,"Only texts use length() with brackets."),q("What is in `new int[3]` at the start?",[S("Nothing"),S("Three zeros"),S("Random numbers")],1,"Java fills new arrays with 0, false or null.")]},{id:"java09",t:"Strings",practise:["java11","java12"],b:'A `String` has many useful methods.\n\n- `s.length()`, `s.charAt(0)`, `s.indexOf("a")`\n- `s.substring(0, 3)` gives the characters 0, 1 and 2.\n- `s.toUpperCase()`, `s.trim()`, `s.replace("a", "b")`\n- `s.split(" ")` cuts a text into an array of words.\n\nA `String` never changes. Each method gives a **new** text, so write `s = s.trim();`.\n\nTo build a long text piece by piece, use a `StringBuilder`. It has `append`, `insert`, `reverse` and `toString`.\n\n`Integer.parseInt("42")` turns text into a number. `String.valueOf(42)` does the opposite.',code:je(`String word = "Programming";
System.out.println(word.length() + " letters, first " + word.charAt(0));
System.out.println(word.substring(0, 7).toUpperCase());
System.out.println(word.indexOf("gram"));

String line = "  one two three  ";
String[] parts = line.trim().split(" ");
System.out.println(parts.length + " words, last: " + parts[2]);

StringBuilder b = new StringBuilder();
for (String p : parts) b.append(p.charAt(0)).append('.');
System.out.println(b);
System.out.println(new StringBuilder("madam").reverse());
System.out.println(Integer.parseInt("42") + 1);`),task:"Read a full name and print its initials, such as `A. R.` for Asha Rao.",q:[q('What is `"Mumbai".substring(0, 3)`?',["Mumb","Mum","umb"],1,"The end position is not included."),q("What does `s.trim();` alone on a line do to `s`?",[S("Removes the spaces"),S("Nothing, the new text is lost"),S("Empties it")],1,"Write s = s.trim(); to keep the result."),q("What is a `StringBuilder` good for?",[S("Comparing texts"),S("Building a text in many steps"),S("Reading input")],1,"It changes itself, so no new text is made each time.")]},{id:"java10",t:"Classes and objects",practise:["java13"],b:"A **class** describes a kind of thing. An **object** is one such thing, made with `new`.\n\n- Fields hold the data of each object.\n- Methods say what it can do. They are not `static`, because they belong to an object.\n\nMark fields `private` so that other classes cannot change them directly. Give out what is needed through `public` methods. This is called **encapsulation**: the account below can never go below zero, because every change goes through `withdraw`.\n\nA variable of a class type holds a reference to the object. `null` means that it refers to nothing.",code:je(`Account a = new Account();
a.deposit(500);
a.withdraw(120);
a.withdraw(900);
System.out.println("Balance: " + a.getBalance());`,{after:`class Account {
    private double balance = 0;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public void withdraw(double amount) {
        if (amount > balance) {
            System.out.println("Not enough money");
            return;
        }
        balance -= amount;
    }

    public double getBalance() {
        return balance;
    }
}`}),task:"Add a method `addInterest(double percent)` and call it.",q:[q("What is an object?",[S("A description of a type"),S("One thing made from a class"),S("A method")],1,"Account is the class; a is an object."),q("Who can use a `private` field?",[S("Every class"),S("Only the class itself"),S("Only main")],1,"That protects it from wrong changes."),q("What does `new` do?",[S("Makes an object"),S("Copies a class"),S("Opens a file")],0,"It reserves memory and runs the constructor.")]},{id:"java11",t:"Constructors, this and static",b:"A **constructor** has the name of the class and no return type. It runs when `new` makes an object, so every object starts with sensible values.\n\n`this.title` means the field of this object. It is needed when a parameter has the same name.\n\nOne constructor can call another with `this(...)`.\n\n`static` belongs to the **class**, not to one object. All books share one `count`. A `static` method is called with the class name and cannot use the fields of an object. That is why `main` is `static`: it runs before any object exists.\n\nJava calls `toString()` when you print an object. Write it to decide what appears.",code:je(`Book a = new Book("Java Basics", 350);
Book b = new Book("Notebook");
System.out.println(a);
System.out.println(b);
System.out.println("Books made: " + Book.getCount());`,{after:`class Book {
    private static int count = 0;
    private final String title;
    private final int price;

    Book(String title, int price) {
        this.title = title;
        this.price = price;
        count++;
    }

    Book(String title) {
        this(title, 50);
    }

    static int getCount() {
        return count;
    }

    @Override
    public String toString() {
        return title + ": " + price + " rupees";
    }
}`}),task:"Add a method `isCheaperThan(Book other)` and compare the two books.",q:[q("What is the name of the constructor of `class Car`?",["Car","new","init"],0,"It is always the name of the class."),q("What does `this.price = price;` do?",[S("Copies the parameter into the field"),S("Compares both"),S("Makes a new variable")],0,"this.price is the field, price is the parameter."),q("How many copies of a `static` field exist?",[S("One for each object"),S("One for the whole class"),S("None")],1,"All objects share it.")]},{id:"java12",t:"Inheritance",practise:["java14"],b:"`class Student extends Person` makes a new class that has everything of `Person` and adds more.\n\n- `super(name)` calls the constructor of the parent. It must be the first line.\n- `super.show()` calls the method of the parent.\n- A method with the same name and parameters **overrides** the old one. Write `@Override` above it, and the compiler checks that it really does.\n- `protected` members can be used by child classes.\n\nJava allows only one parent class. A class without `extends` has the parent `Object`, which is where `toString` and `equals` come from.\n\nA `Person` variable can hold a `Student`. The method that runs is always the one of the real object.",code:je(`Person[] people = { new Person("Asha"), new Student("Ravi", "CSE"), new Teacher("Mr. Rao", "Physics") };
for (Person p : people) {
    p.show();
}`,{after:`class Person {
    protected String name;

    Person(String name) {
        this.name = name;
    }

    void show() {
        System.out.println("I am " + name);
    }
}

class Student extends Person {
    private final String branch;

    Student(String name, String branch) {
        super(name);
        this.branch = branch;
    }

    @Override
    void show() {
        super.show();
        System.out.println("  and I study " + branch);
    }
}

class Teacher extends Person {
    private final String subject;

    Teacher(String name, String subject) {
        super(name);
        this.subject = subject;
    }

    @Override
    void show() {
        System.out.println(name + " teaches " + subject);
    }
}`}),task:"Add a class `Principal` that extends `Teacher` and overrides `show`.",q:[q("Which line makes `Dog` a kind of `Animal`?",["class Dog extends Animal","class Animal extends Dog","class Dog = Animal"],0,"The new class stands first, the parent after extends."),q("What is `@Override` for?",[S("It makes the program faster"),S("The compiler checks that a method of the parent is replaced"),S("It hides the method")],1,"A spelling mistake in the name is then reported."),q("How many classes can a class extend?",[S("One"),S("Two"),S("As many as you like")],0,"Interfaces have no such limit.")]},{id:"java13",t:"Abstract classes and interfaces",practise:["java15"],b:"An **abstract** class cannot make objects. It can have abstract methods without a body, which every child must write.\n\nAn **interface** is a list of what a class can do. A class **implements** it, and it can implement several. Methods in an interface are `public` by themselves, so write `public` in the class as well.\n\nThe gain is this: `total` below works with every `Shape`, also with shapes that somebody writes next year. This is called **polymorphism**.\n\nUse an abstract class for things that share code, and an interface for an ability that very different classes can have.\n\nA `record` is a short way to write a class that only holds values.",code:je(`Shape[] shapes = { new Circle(1), new Box(3, 4) };
for (Shape s : shapes) {
    System.out.printf("%s: %.2f%n", s.name(), s.area());
}
System.out.printf("Total: %.2f%n", total(shapes));`,{more:`static double total(Shape[] shapes) {
    double sum = 0;
    for (Shape s : shapes) sum += s.area();
    return sum;
}`,after:`interface Shape {
    double area();

    default String name() {
        return getClass().getSimpleName();
    }
}

class Circle implements Shape {
    private final double r;

    Circle(double r) {
        this.r = r;
    }

    @Override
    public double area() {
        return Math.PI * r * r;
    }
}

record Box(double width, double height) implements Shape {
    @Override
    public double area() {
        return width * height;
    }
}`}),task:"Add a class `Triangle` with a base and a height, and put one into the array.",q:[q("Can you write `new Shape()` for an interface?",[S("Yes"),S("No, it has no finished methods"),S("Only in main")],1,"Only a class that implements it can make objects."),q("Which word connects a class with an interface?",["extends","implements","uses"],1,"extends is for a parent class."),q("Which `area()` runs for a `Shape` variable?",[S("The one of the real object"),S("Always the one of Shape"),S("Both")],0,"Java looks at the object, not at the type of the variable.")]},{id:"java14",t:"Packages and several files",b:"Big programs have many files, with one public class in each.\n\nA **package** is a folder for classes. The first line says where the class belongs: `package shop.model;` stands in the folder `shop/model`.\n\n- Classes of the same package see each other.\n- For another package, write `import shop.model.Item;`.\n- `java.lang`, with `String` and `Math`, is always there.\n\nWho can use a member?\n\n- `private`: only the same class\n- nothing written: the same package\n- `protected`: also child classes\n- `public`: everyone\n\nTap **Open as project** to see the files of this example.",code:{"Main.java":`import shop.Cart;
import shop.model.Item;

public class Main {
    public static void main(String[] args) {
        Cart cart = new Cart();
        cart.add(new Item("Pen", 10));
        cart.add(new Item("Book", 120));
        System.out.println(cart.total() + " rupees");
    }
}
`,"shop/Cart.java":`package shop;

import shop.model.Item;

public class Cart {
    private int sum = 0;

    public void add(Item item) {
        System.out.println("+ " + item.getName());
        sum += item.getPrice();
    }

    public int total() {
        return sum;
    }
}
`,"shop/model/Item.java":`package shop.model;

public class Item {
    private final String name;
    private final int price;

    public Item(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public String getName() {
        return name;
    }

    public int getPrice() {
        return price;
    }
}
`},task:"Add a method `count()` to `Cart` that says how many items are in it.",q:[q("Where does the file of `package bank.model;` belong?",["bank/model","model/bank","src"],0,"Every point is one folder deeper."),q("Which classes need no import?",[S("Those of java.util"),S("Those of java.lang"),S("All of them")],1,"String, Math and System are in java.lang."),q("Who can use a member with no access word?",[S("Everyone"),S("Classes of the same package"),S("Only the class itself")],1,"It is called package access.")]},{id:"java15",t:"Exceptions",practise:["java16"],b:'When something goes wrong, Java **throws** an exception. Without a `catch`, the program ends and names the line.\n\n- `try { ... }` holds the code that may fail.\n- `catch (ArithmeticException e) { ... }` runs only for that kind. Put the special ones first and `Exception` last.\n- `finally { ... }` runs in every case.\n- `throw new IllegalArgumentException("reason");` reports a problem of your own.\n\n**Checked** exceptions, such as `IOException`, must be caught or named with `throws` in the first line of the method. Those that extend `RuntimeException` need no such line.\n\nWrite your own kind with `class MyException extends Exception`.',code:je(`System.out.println(divide(20, 4));

try {
    System.out.println(divide(20, 0));
} catch (IllegalArgumentException e) {
    System.out.println("Problem: " + e.getMessage());
} finally {
    System.out.println("finally always runs");
}

try {
    int n = Integer.parseInt("12a");
    System.out.println(n);
} catch (NumberFormatException e) {
    System.out.println("That is not a number");
}
System.out.println("The program goes on");`,{more:`static int divide(int a, int b) {
    if (b == 0) {
        throw new IllegalArgumentException("cannot divide by zero");
    }
    return a / b;
}`}),task:"Remove one `try` and see what the app says about the line.",q:[q("When does `finally` run?",[S("Only after an exception"),S("Only without an exception"),S("In both cases")],2,"It is the place for cleaning up."),q("Which `catch` must come last?",["catch (Exception e)","catch (ArithmeticException e)","catch (NullPointerException e)"],0,"It fits every exception, so the others would never be reached."),q("Which word reports a problem yourself?",["catch","throw","throws"],1,"throws only announces it in the first line of the method.")]},{id:"java16",t:"Collections",practise:["java17","java18"],b:"Arrays have a fixed size. The collections of `java.util` grow by themselves.\n\n- `ArrayList<String>` is a list: `add`, `get(i)`, `set(i, x)`, `remove(i)`, `size()`, `contains(x)`.\n- `HashMap<String, Integer>` finds a value by its key: `put`, `get`, `getOrDefault`, `containsKey`.\n- `HashSet<String>` keeps every value only once.\n\n`TreeMap` and `TreeSet` are sorted. `LinkedHashMap` keeps the order in which you added things.\n\nIn `< >` stands the type. For numbers write `Integer`, `Double` or `Character`, because only classes are allowed. Java changes `int` to `Integer` and back by itself.\n\n`Collections.sort(list)` sorts a list.",code:je(`List<String> names = new ArrayList<>();
names.add("Ravi");
names.add("Asha");
names.add("Meena");
Collections.sort(names);
names.remove("Ravi");
System.out.println(names + " " + names.size());

Map<String, Integer> count = new TreeMap<>();
for (String w : "the cat and the dog and the bird".split(" ")) {
    count.put(w, count.getOrDefault(w, 0) + 1);
}
for (Map.Entry<String, Integer> e : count.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}

Set<Integer> unique = new HashSet<>(List.of(3, 1, 2));
unique.add(3);
System.out.println(unique.size());`,{inc:"import java.util.*;"}),task:"Make a `Map` of names and phone numbers and look one up.",q:[q("How do you read the first item of the list `l`?",["l[0]","l.get(0)","l.first"],1,"Square brackets are only for arrays."),q("What does a `Set` do with a value that is already in it?",[S("Keeps it twice"),S("Gives an error"),S("Keeps it once")],2,"add simply answers false."),q("Which type is correct for a list of whole numbers?",["List<int>","List<Integer>","List[int]"],1,"Only classes can stand in the angle brackets.")]},{id:"java17",t:"Generics",practise:["java19"],b:"A generic class works with a type that is chosen later. `class Box<T>` uses `T` like a type. `Box<String>` then holds texts, and the compiler reports it if you put a number in.\n\nMethods can be generic too. The type stands before the return type: `static <T> void show(T[] items)`.\n\nIf you need to compare the values, say so: `<T extends Comparable<T>>` accepts only types that can be compared, such as `Integer` and `String`.\n\n`List<? extends Number>` means a list of any kind of number.\n\nWithout generics, everything would be an `Object`, and mistakes would appear only while the program runs.",code:je(`Box<Integer> n = new Box<>(7);
Box<String> s = new Box<>("mango");
int sum = n.get() + 1;
System.out.println(sum + " " + s.get().length());

System.out.println(largest(new Integer[]{4, 9, 2}));
System.out.println(largest(new String[]{"pear", "zebra", "apple"}));`,{more:`static <T extends Comparable<T>> T largest(T[] items) {
    T best = items[0];
    for (T x : items) {
        if (x.compareTo(best) > 0) best = x;
    }
    return best;
}`,after:`class Box<T> {
    private T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }

    void set(T value) {
        this.value = value;
    }
}`}),task:"Write a generic method `static <T> void swap(T[] a, int i, int j)`.",q:[q("What is `T` in `class Box<T>`?",[S("A variable"),S("A type that is chosen later"),S("The name of the class")],1,"Box<String> puts String in its place."),q("What does `<T extends Comparable<T>>` allow?",[S("Only numbers"),S("Only types that can be compared"),S("Every type")],1,"So compareTo can be called safely."),q("What is the main gain of generics?",[S("Faster programs"),S("Type mistakes are found while compiling"),S("Shorter names")],1,"Without them the mistake appears only at run time.")]},{id:"java18",t:"Lambdas and streams",practise:["java20"],b:"A **lambda** is a small method without a name: `x -> x * x` takes x and gives its square.\n\nYou give it to other methods. `list.forEach(x -> System.out.println(x))` runs it for each item, and `list.sort((a, b) -> b - a)` sorts from large to small. `System.out::println` is a short form called a method reference.\n\nA **stream** sends the items of a list through several steps:\n\n- `filter` keeps some of them\n- `map` changes each one\n- `sorted` puts them in order\n- `toList`, `sum`, `count` or `collect` give the result\n\nThe list itself stays as it was.",code:je(`List<Integer> marks = new ArrayList<>(List.of(72, 38, 91, 55, 29, 84));

marks.sort((a, b) -> b - a);
System.out.println(marks);

List<Integer> passed = marks.stream().filter(m -> m >= 40).toList();
System.out.println("Passed: " + passed.size());

double average = marks.stream().mapToInt(m -> m).average().orElse(0);
System.out.printf("Average: %.1f%n", average);

List<String> names = List.of("ravi", "asha", "meena");
String line = names.stream().map(String::toUpperCase).sorted().collect(Collectors.joining(", "));
System.out.println(line);

names.forEach(System.out::println);`,{inc:`import java.util.*;
import java.util.stream.Collectors;`}),task:"Use a stream to print the squares of the even numbers in a list.",q:[q("What is `x -> x + 1`?",[S("A condition"),S("A method without a name"),S("An array")],1,"It takes x and gives x + 1."),q("What does `filter` do in a stream?",[S("Keeps the items that fit the condition"),S("Changes every item"),S("Sorts them")],0,"Changing each item is the work of map."),q("Does `list.stream().map(...)` change the list?",[S("Yes"),S("No, it makes new values"),S("Only for numbers")],1,"Streams never change where they come from.")]},{id:"java19",t:"Threads",b:"A **thread** does work beside the main program. An app can show a page while it loads a picture.\n\n- `Thread t = new Thread(() -> { ... });` gets the work as a lambda.\n- `t.start()` begins. Do not call `run()`, which would not start a new thread.\n- `t.join()` waits until it is finished.\n- `Thread.sleep(100)` waits for 100 milliseconds.\n\n`sleep` and `join` can throw `InterruptedException`, so `main` says `throws InterruptedException`.\n\nIf two threads change the same variable, an update can get lost. A `synchronized` method lets only one thread in at a time.\n\nFor many small jobs, use an `ExecutorService`, which keeps a few threads ready.",code:je(`Counter c = new Counter();
Runnable work = () -> {
    for (int i = 0; i < 1000; i++) c.add();
};
Thread a = new Thread(work);
Thread b = new Thread(work);
a.start();
b.start();
a.join();
b.join();
System.out.println("Count: " + c.get());

Thread timer = new Thread(() -> {
    for (int i = 3; i > 0; i--) {
        System.out.println(i + "...");
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            return;
        }
    }
});
timer.start();
timer.join();
System.out.println("Go!");`,{throws:"InterruptedException",after:`class Counter {
    private int n = 0;

    synchronized void add() {
        n++;
    }

    synchronized int get() {
        return n;
    }
}`}),task:"Start two threads that each print their name five times with a short `sleep`.",q:[q("Which method starts a new thread?",["run()","start()","go()"],1,"run() would work like any normal call."),q("What does `t.join()` do?",[S("Joins two texts"),S("Waits until t has finished"),S("Stops t")],1,"After it, the results of t are ready."),q("What does `synchronized` prevent?",[S("Two threads in the method at the same time"),S("Exceptions"),S("Slow programs")],0,"So no update gets lost.")]},{id:"java20",t:"Files and a small project",b:'Programs can save what they know in a file. The classes are in `java.io` and `java.nio.file`.\n\n- `new PrintWriter("marks.txt")` writes with `println`, and it replaces an old file.\n- `new FileWriter("marks.txt", true)` adds to the end.\n- `new BufferedReader(new FileReader("marks.txt"))` reads. `readLine()` gives `null` at the end.\n\nWrite it as `try (...) { }`. The file is then closed by itself, also after an exception. A file that does not exist gives `FileNotFoundException`.\n\nThe example puts together a record, a list, a file and a stream. After the run, the file appears in your project. Next, open **Student records in Java** under New project and make it your own.',code:je(`List<Student> list = List.of(new Student("Asha", 82), new Student("Ravi", 67), new Student("Meena", 91));

try (PrintWriter out = new PrintWriter("marks.txt")) {
    for (Student s : list) out.println(s.name() + "," + s.marks());
}

List<Student> read = new ArrayList<>();
try (BufferedReader in = new BufferedReader(new FileReader("marks.txt"))) {
    String line;
    while ((line = in.readLine()) != null) {
        String[] p = line.split(",");
        read.add(new Student(p[0], Integer.parseInt(p[1])));
    }
}

read.sort((a, b) -> b.marks() - a.marks());
int place = 1;
for (Student s : read) {
    System.out.printf("%d. %-8s%d%n", place++, s.name(), s.marks());
}`,{inc:`import java.io.*;
import java.util.*;`,throws:"IOException",after:"record Student(String name, int marks) { }"}),task:"Add the average of all marks as the last line of the file.",q:[q("What does `readLine()` give at the end of the file?",["null",'""',"-1"],0,"So the loop runs while the line is not null."),q("Why write `try (...)` around a file?",[S("It is faster"),S("The file is closed in every case"),S("It makes the file")],1,"It is called try-with-resources."),q("How do you add to the end of a file?",['new FileWriter("a.txt", true)','new PrintWriter("a.txt")','new FileReader("a.txt")'],0,"true means that the old text stays.")]}];var _=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},A=n=>[n],ii=[{id:"ts01",t:"Your first TypeScript program",b:`TypeScript is JavaScript with **types**. A type says what kind of value belongs in a place: a number, a text, a list of students. The computer checks the types **before** the program runs, so many mistakes are found while you write.

- \`console.log("text");\` prints a line.
- Text stands in quotes: \`"Pune"\`.
- With a comma you can print several values: \`console.log("Sum:", 7 + 5);\`.
- A line after \`//\` is a comment.

Two things happen when you tap Run. First the types are checked. If they are right, the types are removed and the JavaScript that is left runs. Browsers and servers do the same.

Look at the line below the code while you write. It tells you what the word at the cursor is, or what is wrong with it.`,code:`// My first TypeScript program
console.log("Namaste, world!");
console.log("7 + 5 =", 7 + 5);

const city: string = "Pune";
console.log("I live in", city);`,task:'Change `"Pune"` to `411001` without quotes and read the red message. Then put your own city there.',q:[_("What does TypeScript add to JavaScript?",[A("Types that are checked before the program runs"),A("A faster processor"),A("A new way to draw pages")],0,"Everything else is JavaScript."),_("What is left of the types while the program runs?",[A("They make the program slower"),A("Nothing, they are removed"),A("They are printed")],1,"Types are only for checking."),_("Which line prints a text?",['print("Hi")','console.log("Hi");','log.console("Hi");'],1,"console.log prints a line.")]},{id:"ts02",t:"Variables and types",practise:["ts01"],b:'A variable is made with `const` or `let`. After the name you write a colon and the type.\n\n- `const name: string = "Asha";` can never get another value.\n- `let marks: number = 87.5;` can change later.\n- `string` is text, `number` is any number, with or without decimals, and `boolean` is `true` or `false`.\n\nUse `const` unless the value really has to change.\n\nMost of the time you can leave the type out. From `let age = 19;` TypeScript understands by itself that `age` is a `number`. This is called **inference**. From then on `age = "twenty";` is a mistake.\n\nThere is also a type `any`, which switches the checking off. Avoid it, because it takes away the help you came for.',code:`const name: string = "Asha";
let age: number = 19;
const passed: boolean = true;

let marks = 87.5; // TypeScript knows: number
marks = marks + 5;
age = age + 1;

console.log(name, "is", age);
console.log("Marks:", marks);
console.log("Passed:", passed);
console.log(typeof name, typeof age, typeof passed);`,task:'Write `marks = "good";` at the end and read the message. Then remove it and add a `const` for your college.',q:[_("Which type holds 3.14?",["float","number","decimal"],1,"There is one type for all usual numbers."),_("`let year = 2026;` has no type written. What is it?",[A("any"),A("It has no type"),A("number, because of the value")],2,"TypeScript takes the type from the first value."),_("What happens with `const x = 1; x = 2;`?",[A("x becomes 2"),A("The check reports a mistake"),A("Both values are kept")],1,"const cannot change.")]},{id:"ts03",t:"Text and numbers",practise:["ts02"],b:'Put values into a text with backticks and `${ }`:\n\n`` `${name} has ${marks} marks` ``\n\nThis is easier to read than joining with `+`. The text between backticks can also have several lines.\n\n**Texts** know a lot about themselves: `name.length`, `name.toUpperCase()`, `name.includes("sh")`, `name.slice(0, 3)`, `name.split(" ")` and `name.trim()`. Write a dot after a text, and the app shows all of them.\n\n**Numbers** use `+ - * / %` and `**` for powers. `7 / 2` is `3.5`. For a whole number use `Math.floor(7 / 2)`. `price.toFixed(2)` gives a **text** with two decimals.\n\n`0.1 + 0.2` is not exactly `0.3`. All languages have this problem with decimals, so round when you print.',code:'const first = "asha";\nconst full = `${first[0].toUpperCase()}${first.slice(1)} Rao`;\nconsole.log(`Hello ${full}, your name has ${full.length} letters.`);\nconsole.log(full.split(" "));\nconsole.log(full.includes("Rao"));\n\nconst price = 249.5;\nconst total = price * 3;\nconsole.log(`3 books cost \u20B9${total.toFixed(2)}`);\nconsole.log(7 / 2, Math.floor(7 / 2), 7 % 2, 2 ** 10);\nconsole.log(0.1 + 0.2, (0.1 + 0.2).toFixed(2));',task:"Take 18 percent off `total` and print the new price with two decimals.",q:[_("How do you put `n` into a text?",["`n is {n}`","`n is ${n}`",'"n is ${n}"'],1,"It needs backticks and ${ }."),_("What type does `x.toFixed(2)` give?",["number","string","boolean"],1,"The two decimals only exist in a text."),_("What is `17 % 5`?",["2","3","3.4"],0,"The rest after dividing.")]},{id:"ts04",t:"Input with prompt",practise:["ts03"],b:'`prompt("Your name:")` asks a question and waits for the answer.\n\nThe answer is always a text, or `null` if there was none. So its type is `string | null`, which you read as "a string or null". TypeScript does not let you forget the second case.\n\n- `prompt("City:") ?? "Pune"` uses `"Pune"` when the answer is `null`.\n- `Number("42")` turns a text into a number.\n- `Number("abc")` gives `NaN`, which means "not a number". Test it with `Number.isNaN(x)`.\n\n`Number(prompt("Age:"))` does both steps in one line.',code:`const name = prompt("Your name:") ?? "friend";
const year = Number(prompt("Year of birth:"));

if (Number.isNaN(year)) {
  console.log("That is not a year.");
} else {
  console.log(\`\${name}, you turn \${2026 - year} in 2026.\`);
}`,stdin:`Meena
2007`,task:"Ask for the height in centimetres too, and print it in metres with two decimals.",q:[_("What type does `prompt()` give?",["string | null","number","any"],0,"A text, or null when there is no answer."),_('What does `Number("12a")` give?',["12","NaN","0"],1,"The whole text must be a number."),_("What does `a ?? b` mean?",[A("a, unless a is null or undefined, then b"),A("Ask a question twice"),A("a or b, whichever is larger")],0,"?? fills in a value where nothing is.")]},{id:"ts05",t:"Decisions",practise:["ts04"],b:'`if (condition) { ... } else if (...) { ... } else { ... }` chooses one block.\n\nCompare with `===` (equal), `!==` (not equal), `<`, `>`, `<=` and `>=`. Always write three signs, because `==` changes the types before it compares.\n\nJoin conditions with `&&` (and) and `||` (or). `!` turns one around.\n\nA short choice fits in one line: `const result = marks >= 40 ? "Pass" : "Fail";`\n\n`switch` compares one value with several cases. Every case needs a `break` or a `return`.\n\nTypeScript notices comparisons that can never be true. With `const n = 5;`, the condition `n === "5"` is reported.',code:`const marks: number = 82;

if (marks >= 75) {
  console.log("Distinction");
} else if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}

const hour: number = 15;
const greeting = hour < 12 ? "Good morning" : "Good afternoon";
console.log(greeting);

const day: number = 6;
switch (day) {
  case 6:
  case 7:
    console.log("Weekend");
    break;
  default:
    console.log("Working day");
}`,task:'Add the case that marks below 0 or above 100 print "Not possible".',q:[_("Which sign compares two values?",["=","===","=>"],1,"One = stores a value."),_("What does `!` do in `!passed`?",[A("It makes the value important"),A("It turns true into false and false into true"),A("It ends the program")],1,'It means "not".'),_("What happens in `switch` without `break`?",[A("The next case runs too"),A("Nothing"),A("The program stops")],0,"That is why 6 and 7 can share one block.")]},{id:"ts06",t:"Loops",practise:["ts05"],b:"A loop repeats a block.\n\n- `for (let i = 1; i <= 5; i++)` when you know how often.\n- `while (condition)` as long as the condition is true.\n- `for (const city of cities)` once for every item of a list.\n\nThe counter of a `for` loop needs `let`, because it changes. In `for ... of` use `const`, because every round gets a new variable.\n\n`break` leaves the loop, and `continue` goes to the next round.\n\n`console.log` always starts a new line. To print several things on one line, collect them in a text first.\n\nIf a program does not end, tap **Stop**.",code:`for (let i = 1; i <= 3; i++) {
  console.log(\`\${i} x 7 = \${i * 7}\`);
}

let n = 20;
let row = "";
while (n > 0) {
  row += n + " ";
  n = Math.floor(n / 2);
}
console.log(row);

for (const letter of "Goa") {
  console.log(letter);
}

for (let stars = 1; stars <= 3; stars++) {
  console.log("*".repeat(stars));
}`,task:"Print the numbers from 1 to 20 on one line, but leave out the multiples of 3 with `continue`.",q:[_("How often does `for (let i = 0; i < 4; i++)` run?",["3","4","5"],1,"For 0, 1, 2 and 3."),_("Why does the counter need `let`?",[A("It changes in every round"),A("const works only with texts"),A("It is a rule of the phone")],0,"const cannot change."),_("What does `continue` do?",[A("Leaves the loop"),A("Goes to the next round"),A("Starts the loop again from 1")],1,"break leaves the loop.")]},{id:"ts07",t:"Functions",practise:["ts06"],b:'A function is a piece of code with a name. Give every parameter a type, and write the type of the answer after the brackets:\n\n`function add(a: number, b: number): number { return a + b; }`\n\nNow `add(1)` and `add("1", 2)` are mistakes that you see at once.\n\n- `void` means that the function gives nothing back.\n- `unit = "cm"` is a **default**: it is used when the caller gives nothing.\n- `title?: string` is **optional**. Inside, its type is `string | undefined`.\n\n**Arrow functions** are shorter: `const double = (n: number): number => n * 2;`\n\nThe type of a function itself is written `(n: number) => number`. You need it when one function takes another as a parameter.',code:`function add(a: number, b: number): number {
  return a + b;
}

function show(value: number, unit = "cm"): void {
  console.log(\`\${value} \${unit}\`);
}

function greet(name: string, title?: string): string {
  return title ? \`Namaste, \${title} \${name}\` : \`Hi \${name}\`;
}

const twice = (run: (n: number) => number, n: number): number => run(run(n));

console.log(add(3, 4));
show(12);
show(5, "kg");
console.log(greet("Asha"));
console.log(greet("Rao", "Dr."));
console.log(twice((n) => n * 3, 2));`,task:"Write `isEven(n: number): boolean` and print the answer for 7 and 10.",q:[_("What does the last type mean in `(a: string): number`?",[A("The type of a"),A("The type of the answer"),A("How many parameters there are")],1,"It stands after the brackets."),_("What is the type of an optional `title?: string` inside the function?",["string","string | undefined","any"],1,"The caller may have left it out."),_("What does `void` say?",[A("The function gives nothing back"),A("The function is empty"),A("The function never ends")],0,"It does its work without an answer.")]},{id:"ts08",t:"Arrays and tuples",practise:["ts07"],b:'An array is a list. Its type is the type of one item with `[]`: `number[]` or `string[]`.\n\n- `marks[0]` is the first item, and `marks.length` is the number of items.\n- `marks.push(91)` adds at the end, `marks.pop()` takes the last one away.\n- `marks.includes(91)`, `marks.indexOf(91)`, `marks.slice(0, 2)`, `marks.join(", ")`.\n- `[...a, ...b]` makes a new array from two others.\n\n`marks.push("good")` is a mistake, because the list is for numbers.\n\nReading past the end gives `undefined`. TypeScript does not warn you about that by itself, so check the length first.\n\nA **tuple** has a fixed length, and each place has its own type: `const point: [number, number] = [3, 5];`',code:`const marks: number[] = [88, 71, 94];
marks.push(65);
console.log(marks, marks.length);
console.log("First:", marks[0], "Last:", marks[marks.length - 1]);

let sum = 0;
for (const m of marks) sum += m;
console.log("Average:", sum / marks.length);

const cities: string[] = ["Pune", "Goa"];
const more = [...cities, "Patna"];
console.log(more.join(", "));
console.log(cities.includes("Delhi"));

const student: [string, number] = ["Asha", 91];
const [name, points] = student;
console.log(\`\${name}: \${points}\`);`,task:"Find the largest number in `marks` with a loop and print it.",q:[_("Which type is a list of texts?",["string[]","[string]","list<string>"],0,"[string] is a tuple with exactly one text."),_("`a` has 3 items. What is `a[3]`?",["undefined",["The third item"],"0"],0,"Counting starts at 0, so the last one is a[2]."),_('Which type fits `["Asha", 91]` best?',["string[]","[string, number]","number[]"],1,"Two places with two types.")]},{id:"ts09",t:"map, filter and reduce",practise:["ts08","ts19"],b:"These methods work on a whole list without a loop. You give them a small function.\n\n- `list.map((x) => x * 2)` changes every item and gives a new list.\n- `list.filter((x) => x > 10)` keeps the items for which the answer is true.\n- `list.reduce((sum, x) => sum + x, 0)` joins all items to one value. It starts with `0`.\n- `list.find(...)` gives the first match or `undefined`.\n- `list.some(...)` and `list.every(...)` answer with true or false.\n- `list.sort((a, b) => a - b)` sorts numbers from small to large. It changes the list itself, so sort a copy: `[...list].sort(...)`.\n\nYou need no types in the small functions. TypeScript already knows what `x` is, because it knows the list.\n\nWithout a function, `sort()` compares numbers as texts, and `10` comes before `9`.",code:`const prices = [120, 45, 300, 80];

const withTax = prices.map((p) => p * 1.18);
console.log(withTax.map((p) => p.toFixed(1)));

const cheap = prices.filter((p) => p < 100);
console.log(cheap);

const total = prices.reduce((sum, p) => sum + p, 0);
console.log("Total:", total);

const firstBig = prices.find((p) => p > 100);
console.log("First above 100:", firstBig);

console.log([...prices].sort((a, b) => a - b));
console.log(prices.every((p) => p > 0), prices.some((p) => p > 500));`,task:"Print the sum of all prices above 100 in one line with `filter` and `reduce`.",q:[_("Which one gives a list of the same length?",["filter","map","reduce"],1,"map changes every item and drops none."),_("What type does `[1, 2].find((n) => n > 5)` have?",["number","number | undefined","boolean"],1,"Maybe nothing is found."),_("Why write `[...a].sort()`?",[A("It is faster"),A("So that a itself stays as it is"),A("sort needs three dots")],1,"sort changes the list it is called on.")]},{id:"ts10",t:"Objects and interfaces",practise:["ts08"],b:"An object keeps values that belong together. An **interface** describes its shape:\n\n`interface Student { name: string; marks: number; }`\n\nNow a `Student` without marks is a mistake, and so is a property that is not in the list. After `s.` the app suggests exactly the properties that exist.\n\n- `email?: string` is optional.\n- `readonly id: number` cannot be changed later.\n- A method is written `greet(): string`.\n\nThe type of a list of students is `Student[]`.\n\nTake values out with `const { name, marks } = s;` and make a changed copy with `{ ...s, marks: 95 }`.\n\nTypeScript looks at the shape, not at the name. Every object that has the right properties fits.",code:`interface Student {
  readonly id: number;
  name: string;
  marks: number;
  email?: string;
}

const asha: Student = { id: 1, name: "Asha", marks: 91 };
const list: Student[] = [asha, { id: 2, name: "Ravi", marks: 67, email: "ravi@example.com" }];

function line(s: Student): string {
  return \`\${s.id}. \${s.name}: \${s.marks}, \${s.email ?? "no email"}\`;
}

for (const s of list) console.log(line(s));

const better = { ...asha, marks: 95 };
const { name, marks } = better;
console.log(name, marks, "before:", asha.marks);`,task:"Add an optional `city` to the interface, give it to one student and print it.",q:[_("How do you mark a property that may be missing?",["email?: string","?email: string","email: string?"],0,"The question mark follows the name."),_("What does `readonly` do?",[A("Hides the property"),A("Prevents changing it later"),A("Makes it a text")],1,"It can be set only when the object is made."),_("What does `{ ...s, marks: 95 }` make?",[A("A copy of s with other marks"),A("It changes s"),A("A list")],0,"s stays as it was.")]},{id:"ts11",t:"One of several types",practise:["ts09"],b:'Sometimes a value can be of more than one type. Write a **union** with `|`:\n\n`let id: string | number;`\n\nBefore you use what only one of them can do, find out which one you have. This is called **narrowing**:\n\n`if (typeof id === "string") { id.toUpperCase(); } else { id.toFixed(); }`\n\nTypeScript follows your `if`. Inside the first block `id` is a `string`, and in `else` only `number` is left. Move the cursor onto `id` in both places and look at the line below the code.\n\nFor lists, ask `Array.isArray(x)`.\n\nWith `type` you give any type a name: `type Id = string | number;`. An interface describes an object. `type` can name everything, also unions.',code:`type Id = string | number;

function show(id: Id): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return "#" + id.toFixed(0);
}

console.log(show("a70405"));
console.log(show(42));

function count(value: string | string[]): number {
  return Array.isArray(value) ? value.length : value.split(" ").length;
}

console.log(count("one two three"));
console.log(count(["one", "two"]));`,task:'Let `show` accept `boolean` too, and return "yes" or "no" for it.',q:[_("What does `string | number` mean?",[A("A text and a number together"),A("Either a text or a number"),A("A number as text")],1,"The value is one of the two."),_("Which test finds out that `x` is a text?",['typeof x === "string"',"x === string",'x.type === "string"'],0,"typeof gives the name of the type as a text."),_('After `if (typeof x === "string") return;`, what is left of `string | number`?',["string","number","never"],1,"All texts have already left the function.")]},{id:"ts12",t:"Only certain values",practise:["ts10"],b:'A type can be one exact value. Join a few of them, and you have a list of allowed words:\n\n`type Size = "small" | "medium" | "large";`\n\nA wrong spelling like `"meduim"` is now a mistake, and when you type a quote the app suggests the three words. This works with numbers too: `type Dice = 1 | 2 | 3 | 4 | 5 | 6;`\n\n**const and let differ here.** `const a = "small"` has the type `"small"`, because it cannot change. `let b = "small"` has the type `string`, so you cannot give it to a `Size`. Write `let b: Size = "small"`.\n\n`as const` freezes a whole list or object, so that its exact values become the type.\n\nTypeScript also has `enum`. Unions of texts do the same job with less code, and most new projects use them.',code:`type Size = "small" | "medium" | "large";

function price(size: Size): number {
  switch (size) {
    case "small": return 40;
    case "medium": return 60;
    case "large": return 90;
  }
}

const order: Size[] = ["small", "large"];
for (const s of order) console.log(s, price(s));

const days = ["Mon", "Tue", "Wed"] as const;
type Day = (typeof days)[number]; // "Mon" | "Tue" | "Wed"
const today: Day = "Tue";
console.log("Today is number", days.indexOf(today) + 1);`,task:'Add the size `"extra"`. See how the function `price` reports that a case is missing, and repair it.',q:[_('What can `let s: "on" | "off"` hold?',[A("Any text"),A("Exactly one of these two texts"),A("true or false")],1,"All other texts are mistakes."),_('What is the type of `x` in `let x = "red";`?',['"red"',"string","any"],1,"With let the value may change to any other text."),_("What does `as const` do?",[A("Turns let into const"),A("Keeps the exact values as the type"),A("Makes a copy")],1,'Otherwise ["Mon"] would only be string[].')]},{id:"ts13",t:"When nothing is there",practise:["ts11"],b:'`undefined` means that no value was given, and `null` means "empty on purpose". In JavaScript they cause the most common crash of all: "Cannot read properties of undefined". TypeScript finds it before you run.\n\nIf a value may be missing, its type says so, for example `Student | undefined`. You have these ways to deal with it:\n\n- `if (s) { ... }` or `if (s !== undefined)`: inside, the value is there.\n- `if (!s) return;` leaves early. After it, the value is there.\n- `s?.name` reads the name only if `s` exists, otherwise the result is `undefined`.\n- `s?.name ?? "nobody"` adds a value for the empty case.\n\n`s!.name` says "trust me, it is there". Nothing is checked then, and if you are wrong the program crashes. Use it rarely.',code:`interface Student {
  name: string;
  address?: { city: string; pin?: string };
}

const list: Student[] = [
  { name: "Asha", address: { city: "Pune", pin: "411001" } },
  { name: "Ravi", address: { city: "Goa" } },
  { name: "Zoya" },
];

for (const s of list) {
  const city = s.address?.city ?? "unknown";
  console.log(\`\${s.name}: \${city}, PIN \${s.address?.pin ?? "-"}\`);
}

function letters(name: string): number {
  const found = list.find((s) => s.name === name);
  if (!found) return 0;
  return found.name.length; // here found is surely a Student
}

console.log(letters("Zoya"), letters("Nobody"));`,task:"Remove the line `if (!found) return 0;` and read the message. Repair it in one line with `?.` and `??`.",q:[_("What is `a?.b` when `a` is `undefined`?",["undefined",["An error"],'""'],0,"?. stops there without an error."),_("What does `!` after a value do?",[A("Checks that it is there"),A("Only silences the check"),A("Turns it around")],1,"Nothing is tested while the program runs."),_("What is `0 ?? 5`?",["0","5","undefined"],0,"?? only replaces null and undefined, and 0 is a real value.")]},{id:"ts14",t:"Shapes with a label",practise:["ts12","ts20"],b:'Many things come in a few kinds, and each kind has other data: a payment by card or by UPI, a circle or a rectangle. Give every kind a label with an exact text:\n\n`type Shape = { kind: "circle"; radius: number } | { kind: "rect"; width: number; height: number };`\n\nIn `switch (shape.kind)` TypeScript knows in every case which data exists. In the case `"circle"` there is a `radius` and no `width`.\n\n**Forgetting nothing:** the type `never` means "this cannot happen". If you store the value in a `never` in the `default` case, a new kind that you forgot becomes a mistake at once.\n\nThis pattern is the heart of good TypeScript. A result that is either a success or an error is written in the same way.',code:`type Payment =
  | { kind: "cash"; amount: number }
  | { kind: "upi"; amount: number; id: string }
  | { kind: "card"; amount: number; last4: string };

function receipt(p: Payment): string {
  switch (p.kind) {
    case "cash": return \`\u20B9\${p.amount} in cash\`;
    case "upi": return \`\u20B9\${p.amount} by UPI from \${p.id}\`;
    case "card": return \`\u20B9\${p.amount} by card ending in \${p.last4}\`;
    default: {
      const forgotten: never = p;
      return forgotten;
    }
  }
}

const today: Payment[] = [
  { kind: "cash", amount: 50 },
  { kind: "upi", amount: 220, id: "asha@bank" },
  { kind: "card", amount: 999, last4: "4417" },
];

for (const p of today) console.log(receipt(p));`,task:'Add a kind `"cheque"` with a number. See where TypeScript asks for the missing case, and write it.',q:[_("What does the label do in the union?",[A("It is printed"),A("It tells TypeScript which kind it is"),A("It sorts the list")],1,"After the check of the label, the other data is known."),_("What does `never` mean?",[A("A value that can be anything"),A("A case that cannot happen"),A("An empty text")],1,"If something can still arrive there, it is reported."),_('In `case "cash"`, what is `p.id`?',[A("A mistake, cash has no id"),A("undefined"),A("An empty text")],0,"Only the kind upi has an id.")]},{id:"ts15",t:"Classes",practise:["ts17"],b:'A class joins data and the functions that work with it. `new Account("Asha")` makes an object from it.\n\n- The properties stand at the top with their types.\n- `constructor` runs when the object is made. In it, `this` is the new object.\n- `private` hides a property. Only the methods of the class may use it.\n- `readonly` allows setting it only in the constructor.\n- `get balance()` looks like a property from outside but runs code.\n\nThere is a short form: with `constructor(readonly owner: string)` the property is made and filled in one step.\n\nEvery property needs a value at the start or in the constructor. If one is forgotten, TypeScript tells you.\n\n`private` exists only for the check. `#balance` is the way of JavaScript, and it stays hidden while the program runs too.',code:`class Account {
  private money = 0;

  constructor(readonly owner: string) {}

  get balance(): number {
    return this.money;
  }

  deposit(amount: number): void {
    if (amount > 0) this.money += amount;
  }

  withdraw(amount: number): boolean {
    if (amount > this.money) return false;
    this.money -= amount;
    return true;
  }
}

const a = new Account("Asha");
a.deposit(500);
console.log(a.withdraw(200), a.balance);
console.log(a.withdraw(900), a.balance);
console.log(a.owner);`,task:"Write `a.money = 1000000;` at the end and read the message. Then add a method `history` that tells how many deposits there were.",q:[_("What does `private` mean?",[A("Only the class itself may use it"),A("It is a secret password"),A("It cannot change")],0,"From outside it is a mistake."),_("When does the constructor run?",[A("At the start of the program"),A("For every new object"),A("Never by itself")],1,"new calls it."),_("What is `this`?",[A("The object the method was called on"),A("The class"),A("The last value")],0,"In a.deposit(5) it is a.")]},{id:"ts16",t:"Inheritance and implements",practise:["ts17"],b:"`class Dog extends Animal` takes over everything from `Animal` and adds more. If the new class has its own constructor, it calls `super(...)` first.\n\n- `override` marks a method that replaces one of the parent. A wrong spelling is noticed then.\n- An `abstract` class is only a plan. You cannot make objects of it, and its abstract methods must be written by the children.\n- `protected` is like `private`, but children may use it too.\n\n`class Report implements Printable` is something else. It takes over nothing. It only promises that the class has everything the interface asks for, and TypeScript checks the promise.\n\nOne list can hold all kinds: in a `Shape[]` every object answers `area()` in its own way.",code:`interface Printable {
  print(): void;
}

abstract class Shape implements Printable {
  constructor(protected name: string) {}
  abstract area(): number;
  print(): void {
    console.log(\`\${this.name}: \${this.area().toFixed(1)}\`);
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super("circle");
  }
  override area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(private side: number) {
    super("square");
  }
  override area(): number {
    return this.side * this.side;
  }
}

const shapes: Shape[] = [new Circle(2), new Square(3)];
for (const s of shapes) s.print();
console.log(shapes[0] instanceof Circle);`,task:"Add a class `Triangle` with a base and a height, and put one into the list.",q:[_("What does `implements` do?",[A("Copies the methods"),A("Checks that the class has everything the interface asks for"),A("Starts the class")],1,"The class writes the methods itself."),_("What must a constructor in a child class do first?",["super(...)","return this","new Shape()"],0,"The parent sets up its part."),_('What is `new Shape("x")` if Shape is abstract?',[A("An empty shape"),A("A mistake"),A("A circle")],1,"An abstract class is only a plan for others.")]},{id:"ts17",t:"Generics",practise:["ts13","ts15"],b:'How do you write the type of a function that gives back the first item of **any** list? With `any` you lose the type. A **generic** keeps it:\n\n`function first<T>(list: T[]): T | undefined { return list[0]; }`\n\n`T` is a placeholder. For `first([1, 2])` it becomes `number`, for `first(["a"])` it becomes `string`. You do not have to write it, TypeScript finds it.\n\nSometimes `T` needs a property. `<T extends { name: string }>` accepts everything that has a name.\n\nInterfaces and classes can have placeholders too: `interface Box<T> { value: T }`, `class Stack<T>`.\n\nYou already know some generics: `number[]` is short for `Array<number>`, and there are `Map<string, number>` and `Promise<string>`.',code:`function first<T>(list: T[]): T | undefined {
  return list[0];
}

console.log(first([5, 6])?.toFixed(1));
console.log(first(["Asha", "Ravi"])?.toUpperCase());

function names<T extends { name: string }>(list: T[]): string {
  return list.map((x) => x.name).join(", ");
}
console.log(names([{ name: "Pune", pin: 411001 }, { name: "Goa", pin: 403001 }]));

class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  get size(): number { return this.items.length; }
}

const books = new Stack<string>();
books.push("Maths");
books.push("Physics");
console.log(books.pop(), books.size);`,task:"Write a generic function `swap` that takes a tuple `[A, B]` and gives back `[B, A]`.",q:[_("What is `T` in `function f<T>(x: T): T`?",[A("A type with the name T"),A("A placeholder for the type of x"),A("Short for text")],1,"It gets its meaning from the call."),_("Why not simply use `any`?",[A("any is slower"),A("With any the type of the answer is lost"),A("any works only with numbers")],1,"Then mistakes with the answer are not noticed."),_("What does `<T extends { id: number }>` allow?",[A("Everything that has a number id"),A("Only numbers"),A("Only classes")],0,"extends sets the least that T must have.")]},{id:"ts18",t:"Record, Map and types from types",practise:["ts14","ts16"],b:'To count or look things up by name, use an object with free keys or a `Map`:\n\n- `Record<string, number>` is an object whose keys are texts and whose values are numbers.\n- `new Map<string, number>()` has `set`, `get`, `has`, `delete` and `size`. `get` gives `number | undefined`.\n- `new Set<string>()` holds every value only once.\n\nTypeScript can also make new types from old ones, so you never write the same list of properties twice:\n\n- `Partial<User>`: every property becomes optional.\n- `Pick<User, "name" | "city">`: only these properties.\n- `Omit<User, "password">`: all but this one.\n- `keyof User`: the names of the properties as a union.\n- `Readonly<User>`: nothing can be changed.',code:`const text = "to be or not to be";
const count: Record<string, number> = {};
for (const w of text.split(" ")) count[w] = (count[w] ?? 0) + 1;
console.log(count);

const phone = new Map<string, string>([["Asha", "98200"], ["Ravi", "99300"]]);
console.log(phone.get("Asha") ?? "no number", phone.size);
console.log([...new Set([3, 1, 3, 2, 1])]);

interface User { name: string; city: string; password: string }

function update(user: User, change: Partial<User>): User {
  return { ...user, ...change };
}

function visible(user: User): Omit<User, "password"> {
  return { name: user.name, city: user.city };
}

const u = update({ name: "Zoya", city: "Pune", password: "x" }, { city: "Goa" });
console.log(visible(u));`,task:'Write `get<K extends keyof User>(user: User, key: K)` that returns `user[key]`, and look at the type of `get(u, "city")`.',q:[_('What does `map.get("x")` give if the key is missing?',["undefined","null","0"],0,"So its type has | undefined."),_("What is `Partial<User>` good for?",[A("A user with only some of the properties"),A("Half of the users"),A("A user that cannot change")],0,"For example the changes in an update."),_("What is `keyof { a: number; b: string }`?",['"a" | "b"',"number | string","2"],0,"The names of the properties.")]},{id:"ts19",t:"Errors and waiting",practise:["ts18","ts20"],b:'`throw new Error("reason")` stops the work and jumps to the next `catch`. `finally` runs in both cases.\n\nIn `catch (e)` the type of `e` is `unknown`, because any value can be thrown. **unknown** is the safe brother of `any`: you may store it, but you must find out what it is before you use it. `if (e instanceof Error)` opens the way to `e.message`.\n\nThe result of `JSON.parse` and `fetch` comes from outside too. Check it before you trust it.\n\n**Waiting:** loading something takes time. Such functions give back a `Promise<T>`, a value that comes later. `await` waits for it, and a function that uses `await` is marked `async`. An error while waiting also lands in `catch`.\n\n`await` can stand at the top of the file too, as below.',code:`function half(n: number): number {
  if (n % 2 !== 0) throw new Error(\`\${n} is odd\`);
  return n / 2;
}

for (const n of [8, 5]) {
  try {
    console.log(half(n));
  } catch (e) {
    console.log("Problem:", e instanceof Error ? e.message : String(e));
  }
}

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

async function load(name: string): Promise<{ name: string; marks: number }> {
  await wait(300); // as if it came from the internet
  if (name === "") throw new Error("No name");
  return { name, marks: name.length * 20 };
}

console.log("Loading...");
const s = await load("Asha");
console.log(s.name, s.marks);

try {
  await load("");
} catch (e) {
  if (e instanceof Error) console.log("Failed:", e.message);
}`,task:'Load two names at the same time with `await Promise.all([load("Ravi"), load("Zoya")])` and print both.',q:[_("What type does `e` have in `catch (e)`?",["Error","unknown","string"],1,"Anything can be thrown, so check first."),_("What is a `Promise<number>`?",[A("A number that comes later"),A("A number that never changes"),A("A list of numbers")],0,"await waits for it."),_("What is the difference between `unknown` and `any`?",[A("There is none"),A("unknown must be checked before use"),A("unknown is always null")],1,"any switches the check off.")]},{id:"ts20",t:"Several files and a web page",practise:["ts16"],b:'Bigger programs are split into files. What another file may use gets the word `export`:\n\n`export function level(points: number): string`\n\nThe other file brings it in: `import { level } from "./score";`. The `./` means "in the same folder". Types can be exported too.\n\n**TypeScript in a web page:** browsers understand only JavaScript. So the page loads `script.js`, and the app makes it from your `script.ts` each time you tap Run. On a computer the program `tsc` does this step.\n\nIn a page TypeScript also knows all parts of the page:\n\n- `document.querySelector("#go")` may find nothing, so its type is `Element | null`.\n- `document.querySelector<HTMLButtonElement>("#go")` says which element it is.\n\nYou have finished the course. With these twenty lessons you can read and write the TypeScript of real projects.',code:{"script.ts":`import { level, type Score } from "./score";

const score: Score = { points: 0, best: 0 };
const button = document.querySelector<HTMLButtonElement>("#go");
const out = document.querySelector("#out");

button?.addEventListener("click", () => {
  score.points += 1;
  score.best = Math.max(score.best, score.points);
  if (out) out.textContent = \`\${score.points} points: \${level(score.points)}\`;
});

console.log("The page is ready.");
`,"score.ts":`export interface Score {
  points: number;
  best: number;
}

export function level(points: number): string {
  if (points >= 10) return "expert";
  if (points >= 5) return "good";
  return "beginner";
}
`,"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Points</title>
</head>
<body>
  <h1>Collect points</h1>
  <button id="go">Tap me</button>
  <p id="out">0 points</p>
  <script type="module" src="script.js"><\/script>
</body>
</html>
`},task:"Add a second button that sets the points back to 0.",q:[_("What makes a function usable in another file?",["export","public","share"],0,"The other file then writes import."),_("Which file does the page load?",["script.ts","script.js","script.html"],1,"Browsers read JavaScript. It is made from the .ts file."),_("Why can `querySelector` give `null`?",[A("The page may have no such element"),A("It works only once"),A("It is slow")],0,"So use ?. or an if.")]}];var D=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},k=n=>[n],pe=String.raw,oi=[{id:"go01",t:"Your first Go program",practise:["go01"],b:'Go was made at Google for programs that serve millions of people. Docker, Kubernetes and many payment systems are written in it. It is a small language: you can learn all of it in a few weeks.\n\nEvery program has the same frame:\n\n- `package main` says that this is a program that can be started.\n- `import "fmt"` takes in the package for printing.\n- `func main()` is where the program begins.\n\n`fmt.Println(...)` prints its values with spaces between them and a new line at the end.\n\nThere are no semicolons at the ends of lines. The bracket `{` must stand on the same line as `func main()`, otherwise the program does not compile.\n\nThis app uses the real Go compiler. **Format code** in the menu puts everything into the usual form and also adds missing imports.',code:pe`package main

import "fmt"

// My first Go program
func main() {
	fmt.Println("Namaste, world!")
	fmt.Println("7 + 5 =", 7+5)

	city := "Pune"
	fmt.Println("I live in", city)
}`,task:"Print two more lines: your name and your college.",q:[D("Where does a Go program begin?",["func main()","package fmt",'import "fmt"'],0,"The function main in the package main is started first."),D("What does `fmt.Println` add by itself?",[k("Spaces between the values and a new line"),k("A semicolon"),k("Quotes around text")],0,"So you do not have to write \\n."),D("Where does the `{` of a function belong?",[k("On a line of its own"),k("On the same line as func"),k("It does not matter")],1,"On a new line the program does not compile.")]},{id:"go02",t:"Variables and types",practise:["go02"],b:'The short way to make a variable is `:=`. Go sees the type by itself:\n\n- `name := "Asha"` is a `string`\n- `age := 19` is an `int`\n- `marks := 87.5` is a `float64`\n- `passed := true` is a `bool`\n\nThe long way names the type: `var total int`. Without a value it gets its **zero value**: `0`, `""` or `false`. In Go there are no empty variables with rubbish inside.\n\nAfter that, change it with `=`: `age = 20`. A second `:=` for the same name is a mistake. The type never changes, so `age = "twenty"` does not compile.\n\n**Go does not allow unused variables or imports.** The program does not even start. It feels strict at first, but it finds many slips.\n\nA fixed value is a constant: `const tax = 18`.',code:pe`package main

import "fmt"

const tax = 18

func main() {
	name := "Asha"
	age := 19
	marks := 87.5
	var passed bool
	var visits int

	age = age + 1
	marks += 2
	passed = marks >= 40
	visits++

	fmt.Println(name, "is", age, "years old.")
	fmt.Println("Marks:", marks, "Passed:", passed, "Visits:", visits)
	fmt.Printf("%T %T %T %T\n", name, age, marks, passed)
	fmt.Println("Tax:", tax, "percent")
}`,task:"Add a variable that you never use and read what the compiler says. Then print it.",q:[D("What does `count := 5` do?",[k("It compares count with 5"),k("It makes a new variable with the value 5"),k("It changes an old variable")],1,"For an old variable you write = only."),D("What is the value of `n` after `var n int`?",["0","nil",k("Something random")],0,"Every type has a zero value."),D("What happens with an unused variable?",[k("Nothing"),k("A warning"),k("The program does not compile")],2,"The same is true for unused imports.")]},{id:"go03",t:"Numbers and text",practise:["go02"],b:'Go never mixes types by itself. `int` and `float64` cannot be added before you change one of them:\n\n`average := float64(sum) / 3`\n\n- `7 / 2` is `3`, because both are whole numbers. `7.0 / 2` is `3.5`.\n- `7 % 2` is the rest, `1`.\n- For powers and roots there is the package `math`: `math.Pow(2, 10)`, `math.Sqrt(2)`, `math.Round(x)`.\n\nTexts are joined with `+`: `"Hello " + name`. A number has to become a text first.\n\n`fmt.Printf` prints with a pattern:\n\n- `%d` whole number, `%.2f` two decimals\n- `%s` text, `%q` text in quotes\n- `%v` any value, `%T` its type\n\nIt does not add a new line, so write `\\n` at the end. `fmt.Sprintf` works the same way, but gives the text back instead of printing it.\n\nThe package `strconv` changes between text and number: `strconv.Itoa(42)` gives `"42"`.',code:pe`package main

import (
	"fmt"
	"math"
	"strconv"
	"strings"
)

func main() {
	a, b := 7, 2
	fmt.Println(a/b, a%b, float64(a)/float64(b))
	fmt.Println(math.Pow(2, 10), math.Sqrt(2))

	price := 249.5
	total := price * 3
	fmt.Printf("%d books cost Rs %.2f\n", 3, total)

	name := "asha"
	full := strings.ToUpper(name[:1]) + name[1:] + " Rao"
	fmt.Println("Hello " + full + "!")

	line := fmt.Sprintf("%s has %d letters", full, len(full))
	fmt.Println(line, "and room "+strconv.Itoa(12))
}`,task:"Take 18 percent off `total` and print the new price with two decimals.",q:[D("What is `9 / 2` in Go?",["4","4.5","5"],0,"Two whole numbers give a whole number."),D("How do you divide the int `sum` by the int `n` with decimals?",["float64(sum) / float64(n)","sum / n","float(sum / n)"],0,"Change both before the division."),D("Which sign in `Printf` stands for any value?",["%v","%a","%d"],0,"v is for value. %d is only for whole numbers.")]},{id:"go04",t:"Input",practise:["go03"],b:"`fmt.Scan(&n)` waits for a value and stores it in `n`. The sign `&` gives Scan the place of the variable, so that it can write there. You meet it again in the lesson on pointers.\n\n- `fmt.Scan(&a, &b)` reads several values, separated by spaces or new lines.\n- It reads **words**. For a whole line with spaces use a scanner:\n\n```\nin := bufio.NewScanner(os.Stdin)\nin.Scan()\nname := in.Text()\n```\n\n`Scan` gives back two things: how many values it read, and an **error**. When somebody types `abc` for a number, the error says so. `nil` means that there was no error.\n\n`_` stands for a value that you do not need.\n\nTip: use either `fmt.Scan` or a scanner in one program, not both, since each may read ahead.",code:pe`package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	in := bufio.NewScanner(os.Stdin)

	fmt.Print("Your full name: ")
	in.Scan()
	name := strings.TrimSpace(in.Text())

	fmt.Print("Year of birth: ")
	in.Scan()
	year, err := strconv.Atoi(in.Text())

	if err != nil {
		fmt.Println("That is not a year.")
		return
	}
	fmt.Printf("%s, you turn %d in 2026.\n", name, 2026-year)
}`,stdin:`Meena Shah
2007`,task:"Also ask for the height in metres and print it with one decimal. `strconv.ParseFloat(text, 64)` reads a decimal number.",q:[D("Why `&` in `fmt.Scan(&n)`?",[k("Scan needs the place of the variable to write into it"),k('It means "and"'),k("It makes reading faster")],0,"Without it Scan would only get a copy of the value."),D("Which one reads a whole line with spaces?",["fmt.Scan(&s)","scanner.Text()","len(s)"],1,"fmt.Scan stops at the first space."),D("What does `err == nil` mean?",[k("There was no error"),k("The error is unknown"),k("The input was empty")],0,"nil stands for nothing.")]},{id:"go05",t:"Decisions",practise:["go04"],b:"`if` needs no round brackets around the condition, but always curly ones around the block. `else` stands on the same line as the `}` before it.\n\nJoin conditions with `&&` (and), `||` (or) and `!` (not).\n\nVery common in Go is an `if` with a short statement first:\n\n`if n, err := strconv.Atoi(s); err == nil { ... }`\n\nThe variables `n` and `err` exist only inside this `if`.\n\n`switch` compares one value with several cases. It stops after the case that fits, so no `break` is needed. One case can hold several values: `case 6, 7:`.\n\nA `switch` without a value is a tidy way to write many `else if`.",code:pe`package main

import (
	"fmt"
	"strconv"
)

func main() {
	marks := 82

	switch {
	case marks >= 90:
		fmt.Println("Grade A")
	case marks >= 75:
		fmt.Println("Grade B")
	default:
		fmt.Println("Grade C")
	}

	day := 6
	switch day {
	case 6, 7:
		fmt.Println("Weekend")
	default:
		fmt.Println("College")
	}

	for _, text := range []string{"42", "abc"} {
		if n, err := strconv.Atoi(text); err == nil {
			fmt.Println(n, "doubled is", n*2)
		} else {
			fmt.Println(text, "is not a number")
		}
	}

	if marks >= 40 && marks <= 100 {
		fmt.Println("Passed")
	}
}`,task:"Add a grade D below 50 and test it with a few marks.",q:[D("Which line is right?",["if (x > 3) x++","if x > 3 { x++ }","if x > 3 then x++"],1,"The curly brackets are always needed."),D("What happens after a case of `switch` that fits?",[k("The next case runs too"),k("The switch is finished"),k("The program ends")],1,"Go needs no break there."),D("Where does `n` exist after `if n := f(); n > 0 { }`?",[k("Everywhere in the function"),k("Only in this if and its else"),k("Nowhere")],1,"This keeps names short-lived and tidy.")]},{id:"go06",t:"Loops",practise:["go05","go06"],b:"Go has only one word for loops: `for`. It has several forms.\n\n- `for i := range 5` runs for 0, 1, 2, 3 and 4.\n- `for i := 1; i <= 5; i++` counts the way you like.\n- `for sum < 100` repeats as long as the condition is true.\n- `for { ... }` runs without end, until `break`.\n- `for i, v := range list` goes through a list with place and value.\n\n`break` leaves the loop. `continue` jumps to the next round.\n\n`i++` is a statement of its own. You cannot write `x = i++`.\n\nA loop that never ends can be stopped with the Stop button.",code:pe`package main

import (
	"fmt"
	"strings"
)

func main() {
	for i := 1; i <= 5; i++ {
		fmt.Printf("%d x 7 = %d\n", i, i*7)
	}

	sum, n := 0, 1
	for sum < 20 {
		sum += n
		n++
	}
	fmt.Println("Sum:", sum)

	for row := range 5 {
		if row == 2 {
			continue
		}
		fmt.Println(strings.Repeat("* ", row+1))
	}

	for i, fruit := range []string{"mango", "guava"} {
		fmt.Println(i, fruit)
	}
}`,task:"Print the numbers from 10 down to 1 in one line, and then `Go!`.",q:[D("Which numbers does `for i := range 3` give?",["0 1 2","1 2 3","0 1 2 3"],0,"It counts from 0 and stops before 3."),D('How do you write "while x > 0" in Go?',["while x > 0 { }","for x > 0 { }","loop x > 0 { }"],1,"for is the only word for loops."),D("What does `continue` do?",[k("It leaves the loop"),k("It goes to the next round"),k("It waits")],1,"The rest of this round is skipped.")]},{id:"go07",t:"Functions",practise:["go07","go12"],b:"The type stands after the name, and the type of the result at the end:\n\n```\nfunc area(w, h float64) float64 {\n	return w * h\n}\n```\n\n**A function can give back several values.** This is how Go reports trouble: the last value is an error.\n\n`q, err := divide(7, 0)`\n\nThe caller looks at `err` first and uses the other value only when `err` is `nil`. You will write `if err != nil` very often.\n\n- `func sum(nums ...int) int` takes any number of values.\n- `defer` runs a line when the function ends, no matter how. It is used to close files.\n- Variables inside a function are not seen outside.\n\nA name with a **capital first letter** can be used by other packages, a small one cannot. That is why it is `fmt.Println` and not `fmt.println`.",code:pe`package main

import (
	"errors"
	"fmt"
)

func area(w, h float64) float64 {
	return w * h
}

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

func sum(nums ...int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	defer fmt.Println("Goodbye")

	fmt.Println(area(4, 2.5), sum(80, 90, 70))

	for _, b := range []int{2, 0} {
		if q, err := divide(7, b); err != nil {
			fmt.Println("Problem:", err)
		} else {
			fmt.Println("Result:", q)
		}
	}
}`,task:"Write `func minMax(nums ...int) (int, int)` that gives back the smallest and the largest number.",q:[D("What does `func f(a, b int) (int, error)` give back?",[k("One value"),k("Two values: a number and an error"),k("Nothing")],1,"The caller writes n, err := f(1, 2)."),D("When does a line with `defer` run?",[k("At once"),k("When the function ends"),k("Never, if there is an error")],1,"Even when the function returns early."),D("Which function can other packages call?",["func total()","func Total()","func _total()"],1,"The capital letter makes it visible.")]},{id:"go08",t:"Slices",practise:["go06","go08"],b:"A **slice** is a list that can grow: `marks := []int{82, 91, 67}`.\n\n- `marks[0]` is the first one, `len(marks)` how many there are.\n- `marks = append(marks, 75)` adds one. Do not forget the `marks =` in front.\n- `marks[1:3]` is a part: from place 1 up to, but not including, 3.\n- `make([]int, 5)` makes a slice with five zeros.\n\nReading behind the end stops the program with `index out of range`.\n\nThe package `slices` has the usual helpers: `slices.Sort`, `slices.Contains`, `slices.Max`, `slices.Reverse`, `slices.Index`.\n\n**A part shares its memory with the whole.** When you change `part[0]`, the first list changes too. `slices.Clone(list)` makes a real copy.",code:pe`package main

import (
	"fmt"
	"slices"
)

func main() {
	marks := []int{82, 91, 67}
	marks = append(marks, 75, 88)

	total := 0
	for i, m := range marks {
		fmt.Printf("%d. %d\n", i+1, m)
		total += m
	}
	fmt.Println("Average:", float64(total)/float64(len(marks)))

	sorted := slices.Clone(marks)
	slices.Sort(sorted)
	fmt.Println("Sorted:", sorted, "Best:", slices.Max(marks))
	fmt.Println("Before:", marks, slices.Contains(marks, 100))

	part := marks[1:3]
	part[0] = 0
	fmt.Println("Part:", part, "Whole:", marks)

	table := make([][]int, 3)
	for i := range table {
		table[i] = []int{i, i * i}
	}
	fmt.Println(table)
}`,task:"Print the three best marks. Sort a copy, then turn it around with `slices.Reverse`.",q:[D("How do you add 5 to the slice `a`?",["a.append(5)","a = append(a, 5)","append(a, 5)"],1,"append gives back the longer slice."),D("What is `a[1:3]` for `a := []int{10, 20, 30, 40}`?",["[20 30]","[10 20 30]","[20 30 40]"],0,"The second number is not included."),D("What does `b := a[:2]` share with `a`?",[k("Nothing"),k("The same memory"),k("Only the length")],1,"Use slices.Clone for an own copy.")]},{id:"go09",t:"Maps",practise:["go09","go10"],b:'A **map** finds a value by its key: `age := map[string]int{"Asha": 19}`.\n\n- `age["Ravi"] = 21` adds or changes.\n- `delete(age, "Ravi")` removes.\n- `len(age)` counts.\n\nA key that does not exist gives the zero value, here `0`. To know whether it is really there, ask for two values:\n\n`years, ok := age["Meena"]`\n\n`ok` is `false` when the key is missing. The zero value makes counting short: `count[word]++` works from the first time on.\n\n**The order of a map is random**, and it changes from run to run. For a fixed order sort the keys: `slices.Sorted(maps.Keys(age))`.\n\nA map made with `var m map[string]int` is `nil`: you can read it, but writing stops the program. Use `make(map[string]int)` or `{}`.',code:pe`package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

func main() {
	age := map[string]int{"Asha": 19, "Ravi": 21}
	age["Zoya"] = 20

	for _, name := range slices.Sorted(maps.Keys(age)) {
		fmt.Printf("%-6s %d\n", name, age[name])
	}

	if years, ok := age["Meena"]; ok {
		fmt.Println("Meena is", years)
	} else {
		fmt.Println("Meena is not in the list.")
	}

	count := map[string]int{}
	for _, word := range strings.Fields("the cat and the dog and the bird") {
		count[word]++
	}
	fmt.Println(count["the"], count["and"], count["fish"], len(count))

	delete(age, "Ravi")
	fmt.Println(age)
}`,task:"Count the letters of `banana` in a map and print them in the order of the alphabet.",q:[D('What gives `m["x"]` when the key is missing in a `map[string]int`?',["0","nil",k("The program stops")],0,'Use v, ok := m["x"] to know for sure.'),D("In which order does `range` go through a map?",[k("In the order of adding"),k("In the order of the alphabet"),k("In a random order")],2,"Sort the keys when the order matters."),D("Which map can you write to?",["var m map[string]int","m := map[string]int{}","var m *map[string]int"],1,"The first one is nil until you make it.")]},{id:"go10",t:"Text, bytes and runes",practise:["go11"],b:'A string in Go is a row of **bytes** in the form UTF-8. A letter of English is one byte, a letter of Hindi three. So `len("\u0928\u092E\u0938\u094D\u0924\u0947")` is 18.\n\nA whole sign is called a **rune**. `range` over a string gives runes, and `[]rune(s)` makes a list of them that you can cut and count.\n\nThe package `strings` has what you need every day:\n\n- `strings.Fields(s)` cuts at spaces, `strings.Split(s, ",")` at a sign\n- `strings.Join(list, ", ")` joins\n- `Contains`, `HasPrefix`, `Index`, `ReplaceAll`, `ToUpper`, `TrimSpace`\n\nStrings cannot be changed. For a long text that grows piece by piece use a `strings.Builder`, which is much faster than `+` in a loop.\n\nText between back quotes is taken as it is, with new lines and backslashes.',code:pe`package main

import (
	"fmt"
	"strings"
)

func main() {
	word := "नमस्ते"
	runes := []rune(word)
	fmt.Println(len(word), "bytes,", len(runes), "runes")

	for i, r := range "aé한" {
		fmt.Printf("byte %d: %c\n", i, r)
	}

	line := " Pune, Mumbai ,Nashik "
	var cities []string
	for _, c := range strings.Split(line, ",") {
		cities = append(cities, strings.TrimSpace(c))
	}
	fmt.Println(strings.Join(cities, " | "), strings.HasPrefix(cities[0], "Pu"))

	var b strings.Builder
	for i := range 5 {
		fmt.Fprintf(&b, "%d,", i*i)
	}
	fmt.Println(strings.TrimSuffix(b.String(), ","))

	fmt.Println(strings.Map(func(r rune) rune {
		if r >= '0' && r <= '9' {
			return '*'
		}
		return r
	}, "Call 98200 now"))
}`,task:'Write a loop that counts the vowels in a sentence. `strings.ContainsRune("aeiou", r)` helps.',q:[D('What does `len("\u0915")` give?',["3","1","2"],0,"len counts bytes. Use []rune(s) to count signs."),D("What is a rune?",[k("A whole sign, such as \u0928"),k("A byte"),k("A kind of string")],0,"It is a number from the Unicode table, an int32."),D("Which one builds a long text quickly?",["strings.Builder",'s = s + "x"',"fmt.Println"],0,"Joining with + copies the whole text each time.")]},{id:"go11",t:"Structs and methods",practise:["go14","go15"],b:'A **struct** joins values that belong together:\n\n```\ntype Student struct {\n	Name  string\n	Marks int\n}\n```\n\n`s := Student{Name: "Asha", Marks: 82}` makes one, and `s.Marks` reads a field.\n\nA **method** is a function that belongs to a type. The part in front of the name is the receiver:\n\n`func (s Student) Passed() bool { return s.Marks >= 40 }`\n\nIt is called as `s.Passed()`.\n\n**With a star the method can change the value:** `func (a *Account) Deposit(x int)`. Without the star it works on a copy, and all changes are lost. If one method of a type needs the star, give it to all of them.\n\nGo has no classes. A struct with methods does the same work. A function called `NewAccount` usually takes the place of a constructor.\n\n`%+v` in `Printf` prints a struct with the names of its fields.',code:pe`package main

import "fmt"

type Account struct {
	Owner   string
	balance int
}

func NewAccount(owner string) *Account {
	return &Account{Owner: owner}
}

func (a *Account) Deposit(amount int) {
	a.balance += amount
}

func (a *Account) Withdraw(amount int) bool {
	if amount > a.balance {
		return false
	}
	a.balance -= amount
	return true
}

func (a *Account) Balance() int { return a.balance }

type Point struct{ X, Y int }

func (p Point) Moved(dx, dy int) Point {
	p.X += dx
	p.Y += dy
	return p
}

func main() {
	acc := NewAccount("Asha")
	acc.Deposit(500)
	fmt.Println(acc.Withdraw(900), acc.Withdraw(120))
	fmt.Println(acc.Owner, "has", acc.Balance(), "rupees")

	p := Point{X: 1, Y: 2}
	fmt.Println(p.Moved(5, 5), p)
	fmt.Printf("%+v\n", p)
}`,task:"Add a method `Transfer(to *Account, amount int) bool` and move money between two accounts.",q:[D("What does the star in `func (a *Account) Deposit` allow?",[k("The method can change the account"),k("It multiplies"),k("It makes the method private")],0,"Without it the method gets a copy."),D("How do you make a value of `type P struct{ X int }`?",["P{X: 1}","new P(1)","P(X=1)"],0,"The names of the fields may stand in front of the values."),D("Who can use the field `balance` with a small b?",[k("Every package"),k("Only code in the same package"),k("Nobody")],1,"Capital letters open a name for others.")]},{id:"go12",t:"Pointers",practise:["go15"],b:'A **pointer** holds the place of a value and not the value itself.\n\n- `&x` gives the place of `x`.\n- `*p` is the value at that place.\n- `*int` is the type "pointer to an int".\n\nWhy? When you call a function, Go **copies** all values. To let a function change your variable, give it the place.\n\nFor structs you can leave the star out: `p.Name` works for a struct and for a pointer to one.\n\n`nil` is a pointer to nothing. Using it stops the program: *invalid memory address or nil pointer dereference*. Check with `if p != nil`.\n\nGo has no arithmetic with pointers, and it frees memory by itself. You may safely return `&x` from a function.\n\nSlices and maps already hold a pointer inside. A function can change their elements without a star.',code:pe`package main

import "fmt"

type Book struct {
	Title string
	Next  *Book
}

func double(n int)        { n *= 2 }
func doubleReal(n *int)   { *n *= 2 }
func firstToZero(a []int) { a[0] = 0 }

func main() {
	x := 21
	double(x)
	fmt.Println("After double:", x)
	doubleReal(&x)
	fmt.Println("After doubleReal:", x)

	p := &x
	*p = 5
	fmt.Println(x, *p, p == &x)

	list := []int{1, 2}
	firstToZero(list)
	fmt.Println(list)

	shelf := &Book{Title: "Godan", Next: &Book{Title: "Malgudi Days"}}
	for b := shelf; b != nil; b = b.Next {
		fmt.Println(b.Title)
	}
}`,task:"Write `func swap(a, b *int)` that exchanges two numbers, and test it.",q:[D("What is `&x`?",[k("The value of x"),k("The place of x in memory"),k("A copy of x")],1,"With *p you get back to the value."),D("What happens when you use a `nil` pointer?",[k("It gives 0"),k("The program stops"),k("Nothing")],1,"Check for nil first."),D("Does a function need a pointer to change `list[0]` of a slice?",[k("Yes, always"),k("No, the elements are shared"),k("Only for texts")],1,"A slice already points to its elements.")]},{id:"go13",t:"Errors",practise:["go07","go15"],b:'In Go an error is an ordinary value. Functions give it back, and you decide what to do.\n\n```\ndata, err := os.ReadFile("a.txt")\nif err != nil {\n	return fmt.Errorf("reading the list: %w", err)\n}\n```\n\n- `errors.New("text")` makes an error, `fmt.Errorf` one with values in it.\n- `%w` wraps the first error, so the reason is not lost.\n- `errors.Is(err, ErrEmpty)` asks whether a known error is inside.\n\nNever throw an error away with `_`, unless you are sure that it does not matter.\n\n**panic** is for real mistakes in the program, such as an index out of range. It ends the program and shows where it happened. `recover` in a `defer` can catch it, which servers use so that one bad request does not stop everything. For ordinary trouble return an error.',code:pe`package main

import (
	"errors"
	"fmt"
	"strconv"
)

var ErrNotEnough = errors.New("not enough money")

func pay(money int, price string) (int, error) {
	p, err := strconv.Atoi(price)
	if err != nil {
		return 0, fmt.Errorf("the price is wrong: %w", err)
	}
	if p > money {
		return 0, fmt.Errorf("%d for %d: %w", money, p, ErrNotEnough)
	}
	return money - p, nil
}

func safe(f func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Println("Caught:", r)
		}
	}()
	f()
}

func main() {
	for _, price := range []string{"80", "150", "ten"} {
		left, err := pay(100, price)
		switch {
		case errors.Is(err, ErrNotEnough):
			fmt.Println("Save some more:", err)
		case err != nil:
			fmt.Println("Error:", err)
		default:
			fmt.Println("Left:", left)
		}
	}

	safe(func() {
		var list []int
		fmt.Println(list[3])
	})
	fmt.Println("The program goes on.")
}`,task:"Add a second error `ErrNegative` for prices below 0 and handle it in `main`.",q:[D("What do you check after `x, err := f()`?",["if err != nil","if x == nil","try { }"],0,"Only without an error x can be used."),D("What does `%w` in `fmt.Errorf` do?",[k("It prints a warning"),k("It keeps the first error inside the new one"),k("It writes the width")],1,"errors.Is can find it later."),D("When is `panic` right?",[k("For wrong input of a person"),k("For a mistake in the program itself"),k("Always instead of an error")],1,"Everything that can happen in normal use is an error value.")]},{id:"go14",t:"Interfaces",practise:["go16"],b:'An **interface** lists methods. Every type that has them fits, without saying so:\n\n`type Shape interface { Area() float64 }`\n\nThere is no word like "implements". A `Circle` with a method `Area() float64` simply **is** a Shape. A function that takes a `Shape` works with all of them, also with types that somebody writes later.\n\nInterfaces from the library that you meet everywhere:\n\n- `error` has one method, `Error() string`.\n- `fmt.Stringer` has `String() string`. Give it to your type, and `fmt.Println` uses it.\n- `io.Writer` and `io.Reader` stand for files, network and memory alike.\n\n`any` fits every value. To find out what is inside, use a type switch: `switch v := x.(type) { case int: ... }`.\n\nInstead of inheritance Go **embeds**: a struct inside a struct, without a field name, lends its fields and methods.',code:pe`package main

import (
	"fmt"
	"math"
)

type Shape interface {
	Area() float64
}

type Rect struct{ W, H float64 }
type Circle struct{ R float64 }

func (r Rect) Area() float64    { return r.W * r.H }
func (c Circle) Area() float64  { return math.Pi * c.R * c.R }
func (c Circle) String() string { return fmt.Sprintf("circle of %.1f", c.R) }

type Named struct {
	Shape
	Name string
}

func total(shapes ...Shape) float64 {
	sum := 0.0
	for _, s := range shapes {
		sum += s.Area()
	}
	return sum
}

func describe(x any) string {
	switch v := x.(type) {
	case int:
		return "a number, doubled " + fmt.Sprint(v*2)
	case string:
		return "a text with " + fmt.Sprint(len(v)) + " bytes"
	case Shape:
		return fmt.Sprintf("a shape of %.2f", v.Area())
	default:
		return "something else"
	}
}

func main() {
	fmt.Printf("%.2f\n", total(Rect{4, 2}, Circle{1}))
	fmt.Println(Circle{1.5}, Rect{1, 2})

	garden := Named{Rect{5, 3}, "Garden"}
	fmt.Println(garden.Name, garden.Area())

	for _, x := range []any{21, "hello", Circle{1}, nil} {
		fmt.Println(describe(x))
	}
}`,task:"Add a type `Triangle` with a method `Area` and give it to `total`.",q:[D("How does a type say that it fits an interface?",[k("With the word implements"),k("It only needs the methods"),k("With a comment")],1,"The compiler checks the methods."),D("Which method makes `fmt.Println` print your own text?",["String() string","Print()","ToText() string"],0,"The interface is called fmt.Stringer."),D("What can a variable of type `any` hold?",[k("Only texts"),k("Every value"),k("Only pointers")],1,"A type switch finds out what is inside.")]},{id:"go15",t:"Functions as values and generics",practise:["go13","go18"],b:"Functions are values. You can store them, pass them on and give them back:\n\n`double := func(n int) int { return n * 2 }`\n\nA function that uses variables from around it keeps them alive. It is called a **closure**. This is how `counter()` below remembers its number.\n\n`slices.SortFunc(list, compare)` sorts by your own rule. `cmp.Compare(a, b)` gives -1, 0 or 1. Exchange `a` and `b` to sort from high to low.\n\n**Generics** write one function for many types:\n\n`func Map[T, U any](list []T, f func(T) U) []U`\n\n- The square brackets name the types. Go finds them out by itself when you call.\n- `any` allows every type, `comparable` those with `==`, `cmp.Ordered` those with `<`.\n\nUse generics for lists and other containers. For different behaviour an interface is usually the better tool.",code:pe`package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

type Book struct {
	Title string
	Price int
}

func counter() func() int {
	n := 0
	return func() int {
		n++
		return n
	}
}

func Map[T, U any](list []T, f func(T) U) []U {
	var out []U
	for _, x := range list {
		out = append(out, f(x))
	}
	return out
}

func Largest[T cmp.Ordered](a, b T) T {
	if a > b {
		return a
	}
	return b
}

func main() {
	next := counter()
	fmt.Println(next(), next(), next())

	books := []Book{{"Maths", 250}, {"Hindi", 180}, {"Physics", 320}}
	slices.SortFunc(books, func(a, b Book) int { return cmp.Compare(b.Price, a.Price) })
	fmt.Println(books)

	titles := Map(books, func(b Book) string { return strings.ToUpper(b.Title) })
	lengths := Map(titles, func(s string) int { return len(s) })
	fmt.Println(titles, lengths)
	fmt.Println(Largest(3, 8), Largest("pen", "book"))
}`,task:"Write `Filter[T any](list []T, keep func(T) bool) []T` and use it for books under 300 rupees.",q:[D("What does a closure remember?",[k("The variables around it"),k("Only its parameters"),k("Nothing")],0,"Each call of counter() makes a new n."),D("What does `[T any]` mean?",[k("A list of T"),k("T can be every type"),k("T is a constant")],1,"The type is chosen when the function is called."),D("What does `cmp.Compare(2, 9)` give?",["-1","1","0"],0,"The first value is smaller.")]},{id:"go16",t:"Files and JSON",practise:["go17"],b:'Small files are read and written in one line:\n\n- `os.WriteFile("a.txt", []byte(text), 0o644)`\n- `data, err := os.ReadFile("a.txt")`, and `string(data)` is the text\n\nTo add to a file, open it with `os.OpenFile` and `os.O_APPEND`, and close it with `defer f.Close()`. The files appear in your project.\n\n**JSON** is the form in which programs exchange data:\n\n- `json.Marshal(value)` makes JSON from a struct, map or slice.\n- `json.Unmarshal(data, &value)` fills your value from JSON. Mind the `&`.\n\nOnly fields with a **capital letter** are used. A tag in back quotes gives the name in the JSON: `json:"name"`. With `omitempty` empty fields are left out.\n\nWhen you do not know the form of the data, use `map[string]any`. Numbers arrive there as `float64`.',code:pe`package main

import (
	"encoding/json"
	"fmt"
	"os"
	"strings"
)

type Student struct {
	Name  string ${"`"}json:"name"${"`"}
	Marks int    ${"`"}json:"marks"${"`"}
	City  string ${"`"}json:"city,omitempty"${"`"}
}

func main() {
	list := []Student{{"Asha", 88, "Pune"}, {"Ravi", 74, ""}}

	data, err := json.MarshalIndent(list, "", "  ")
	if err != nil {
		fmt.Println(err)
		return
	}
	os.WriteFile("students.json", data, 0o644)

	read, err := os.ReadFile("students.json")
	if err != nil {
		fmt.Println(err)
		return
	}
	fmt.Println(string(read))

	var back []Student
	if err := json.Unmarshal(read, &back); err != nil {
		fmt.Println("Broken file:", err)
		return
	}
	fmt.Println(len(back), back[1].Name, back[1].Marks)

	var free map[string]any
	json.Unmarshal([]byte(${"`"}{"pin": 411001, "ok": true}${"`"}), &free)
	fmt.Println(free["pin"], free["ok"])

	_, err = os.ReadFile("missing.txt")
	fmt.Println(strings.Contains(err.Error(), "missing.txt"), os.IsNotExist(err))
}`,task:"Ask for a name and marks, add the student to `students.json` and save the file again.",q:[D("Why must fields for JSON start with a capital letter?",[k("It looks better"),k("The package json cannot see small ones"),k("JSON demands it")],1,"Names with a small letter stay inside their package."),D("Which call fills `v` from JSON?",["json.Unmarshal(data, &v)","json.Marshal(v)","v = json(data)"],0,"It needs the place of v."),D("How do you turn the bytes from `os.ReadFile` into text?",["string(data)","data.text","text(data)"],0,"A file is read as []byte.")]},{id:"go17",t:"Packages and tests",practise:["go19"],b:'Larger programs are split into **packages**. Each folder is one package.\n\n- `go.mod` in the main folder names the project: `module shop`.\n- The folder `price` with `package price` is then imported as `"shop/price"`.\n- Only names with a capital letter can be used from outside: `price.WithTax`.\n- All files in one folder belong together and see each other\'s names.\n\n**Tests are part of Go.** A file that ends with `_test.go` holds functions such as `func TestWithTax(t *testing.T)`. `t.Errorf` reports a mistake and goes on.\n\nThe usual form is a table: a list of cases and one loop. A new case is just one more line.\n\nOpen the tab `price/price_test.go` below and tap Run: the app runs the tests and shows PASS or FAIL for each. On a computer the command is `go test ./...`.',code:{"main.go":pe`package main

import (
	"fmt"

	"shop/price"
)

func main() {
	fmt.Println("With tax:", price.WithTax(200, 18))
	fmt.Println("For 3:", price.Total([]float64{10, 20.5, 30}))
}
`,"price/price.go":pe`// Package price calculates what a customer pays.
package price

import "math"

// WithTax adds the tax and rounds to two decimals.
func WithTax(price, percent float64) float64 {
	return round(price + price*percent/100)
}

// Total adds up a list of prices.
func Total(prices []float64) float64 {
	sum := 0.0
	for _, p := range prices {
		sum += p
	}
	return round(sum)
}

func round(x float64) float64 {
	return math.Round(x*100) / 100
}
`,"price/price_test.go":pe`package price

import "testing"

func TestWithTax(t *testing.T) {
	cases := []struct {
		name           string
		price, percent float64
		want           float64
	}{
		{"normal", 200, 18, 236},
		{"no tax", 80, 0, 80},
		{"rounded", 33.33, 18, 39.33},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if got := WithTax(c.price, c.percent); got != c.want {
				t.Errorf("WithTax(%v, %v) = %v, want %v", c.price, c.percent, got, c.want)
			}
		})
	}
}

func TestTotalOfNothing(t *testing.T) {
	if got := Total(nil); got != 0 {
		t.Errorf("got %v, want 0", got)
	}
}
`,"go.mod":`module shop

go 1.27
`},task:"Add a case to the table that fails on purpose, run the tests and read the message.",q:[D("What belongs into one folder?",[k("Files of one package"),k("One function"),k("Files of any package")],0,"The folder is the package."),D("How does a file with tests end?",["_test.go",".test","Test.go"],0,"Such files are left out of the finished program."),D("Which name is a test?",["func TestSum(t *testing.T)","func sumTest()","func check(t int)"],0,"It begins with Test and gets t.")]},{id:"go18",t:"Goroutines and channels",practise:["go19"],b:"This is what Go is famous for. The word `go` in front of a call starts it **at the same time**:\n\n`go download(url)`\n\nSuch a goroutine is very light, and a server can have a hundred thousand of them.\n\nThe program ends when `main` ends, even if goroutines still work. A `sync.WaitGroup` waits: `wg.Go(func() { ... })` starts one, `wg.Wait()` waits for all.\n\n**Channels** send values between goroutines:\n\n- `ch := make(chan int)` makes one.\n- `ch <- 5` sends, `x := <-ch` receives. Both wait for each other.\n- `close(ch)` says that nothing more comes, and `for x := range ch` ends then.\n\n`select` waits for several channels and takes the first that is ready. With `time.After` it gives up after a while.\n\nWhen several goroutines change the same variable, protect it with a `sync.Mutex`. When everybody waits and nobody sends, Go stops with *all goroutines are asleep - deadlock!*",code:pe`package main

import (
	"fmt"
	"sync"
	"time"
)

func worker(id int, jobs <-chan int, results chan<- string) {
	for n := range jobs {
		time.Sleep(20 * time.Millisecond)
		results <- fmt.Sprintf("worker %d: %d squared is %d", id, n, n*n)
	}
}

func main() {
	jobs := make(chan int)
	results := make(chan string)

	var wg sync.WaitGroup
	for id := range 3 {
		wg.Go(func() { worker(id+1, jobs, results) })
	}
	go func() {
		for n := range 6 {
			jobs <- n + 1
		}
		close(jobs)
		wg.Wait()
		close(results)
	}()

	count := 0
	for range results {
		count++
	}
	fmt.Println(count, "results")

	var mu sync.Mutex
	total := 0
	var all sync.WaitGroup
	for i := range 100 {
		all.Go(func() {
			mu.Lock()
			total += i
			mu.Unlock()
		})
	}
	all.Wait()
	fmt.Println("Total:", total)

	slow := make(chan string)
	go func() { time.Sleep(200 * time.Millisecond); slow <- "late" }()
	select {
	case s := <-slow:
		fmt.Println(s)
	case <-time.After(50 * time.Millisecond):
		fmt.Println("Too slow, going on.")
	}
}`,task:"Print each result instead of only counting. Run it several times: is the order always the same?",q:[D("What does `go f()` do?",[k("It calls f and waits"),k("It starts f and goes on at once"),k("It repeats f")],1,"Use a WaitGroup or a channel to wait for the end."),D("What does `x := <-ch` do?",[k("It sends x"),k("It waits for a value from the channel"),k("It compares")],1,"The arrow shows the direction."),D("Why use a `Mutex`?",[k("So that only one goroutine changes the value at a time"),k("To make the program faster"),k("To stop goroutines")],0,"Without it changes can get lost.")]},{id:"go19",t:"A web server",practise:["go20"],b:'Many people learn Go for this: a web server needs no extra software, only the package `net/http`.\n\n- `http.HandleFunc("GET /hello", hello)` says which function answers an address.\n- A handler gets `w`, where the answer is written, and `r`, the request.\n- `http.ListenAndServe(":8080", nil)` starts the server and runs until you stop it.\n\nFrom the request:\n\n- `r.URL.Query().Get("name")` reads `?name=Asha` from the address.\n- `{id}` in the pattern matches a part of the address, and `r.PathValue("id")` reads it.\n\nFor the answer:\n\n- `w.Header().Set("Content-Type", ...)` before the first output\n- `http.Error(w, "text", 404)` for mistakes\n\n`html.EscapeString` makes text from people safe for a page.\n\nTap Run: the server starts on your phone, and its page opens in the preview. The line above the page shows the address, and you can type another one, such as `/square/9`. Everything that the program prints appears below. Tap Stop to end it.',code:pe`package main

import (
	"encoding/json"
	"fmt"
	"html"
	"log"
	"net/http"
	"strconv"
	"time"
)

func home(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	name := r.URL.Query().Get("name")
	if name == "" {
		name = "friend"
	}
	fmt.Fprintf(w, "<h1>Hello, %s!</h1>", html.EscapeString(name))
	fmt.Fprintf(w, "<p>It is %s.</p>", time.Now().Format("15:04:05"))
	fmt.Fprint(w, ${"`"}<form><input name="name" placeholder="Your name"> <button>Send</button></form>
<p><a href="/square/12">12 squared</a> | <a href="/api/time">Time as JSON</a> | <a href="/nothing">Missing page</a></p>${"`"})
}

func square(w http.ResponseWriter, r *http.Request) {
	n, err := strconv.Atoi(r.PathValue("n"))
	if err != nil {
		http.Error(w, "That is not a number.", http.StatusBadRequest)
		return
	}
	fmt.Fprintf(w, "%d x %d = %d\n", n, n, n*n)
}

func apiTime(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"time": time.Now().Format(time.RFC3339)})
}

func main() {
	http.HandleFunc("GET /{$}", home)
	http.HandleFunc("GET /square/{n}", square)
	http.HandleFunc("GET /api/time", apiTime)

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}`,task:"Add an address `/add/{a}/{b}` that shows the sum of two numbers.",q:[D("What does a handler write its answer to?",["w","r","fmt"],0,"w is the http.ResponseWriter, r the request."),D("How do you read `?page=2`?",['r.URL.Query().Get("page")',"r.page",'w.Get("page")'],0,"The value arrives as text."),D("What does `/user/{id}` match?",[k("Only the address /user/{id}"),k("/user/5 and /user/asha"),k("Every address")],1,'r.PathValue("id") gives the part.')]},{id:"go20",t:"A small web app",practise:["go20"],b:'All parts together: a list of tasks with a page, a form, an API and a file that keeps everything.\n\n- **Templates** keep HTML apart from Go. `{{.Title}}` puts in a value, and `{{range .Tasks}} ... {{end}}` repeats. The package `html/template` makes all texts safe by itself.\n- `//go:embed page.html` packs the file into the program. A finished Go program is **one single file** that runs without anything else.\n- `r.FormValue("text")` reads a field of a form.\n- After a change send the browser to another page: `http.Redirect(w, r, "/", http.StatusSeeOther)`. Otherwise reloading sends the form again.\n- Every request runs in its own goroutine, so the list is protected by a `Mutex`.\n\nOn a computer `go build` makes the program, and you copy it to a server. Real projects often add a router such as **chi** or a framework such as **Gin**, and a database. The ideas stay the same.',code:{"main.go":pe`package main

import (
	_ "embed"
	"encoding/json"
	"html/template"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
)

//go:embed page.html
var pageText string
var page = template.Must(template.New("page").Parse(pageText))

type Task struct {
	Text string ${"`"}json:"text"${"`"}
	Done bool   ${"`"}json:"done"${"`"}
}

type Store struct {
	mu    sync.Mutex
	tasks []Task
}

const file = "tasks.json"

func (s *Store) load() {
	if data, err := os.ReadFile(file); err == nil {
		json.Unmarshal(data, &s.tasks)
	}
}

// change runs f while nobody else uses the list, and saves the result.
func (s *Store) change(f func()) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	f()
	data, err := json.Marshal(s.tasks)
	if err != nil {
		return err
	}
	return os.WriteFile(file, data, 0o644)
}

func main() {
	store := &Store{}
	store.load()

	http.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		store.mu.Lock()
		defer store.mu.Unlock()
		page.Execute(w, map[string]any{"Title": "Tasks", "Tasks": store.tasks})
	})
	http.HandleFunc("POST /add", func(w http.ResponseWriter, r *http.Request) {
		if text := strings.TrimSpace(r.FormValue("text")); text != "" {
			if err := store.change(func() { store.tasks = append(store.tasks, Task{Text: text}) }); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}
			log.Println("New task:", text)
		}
		http.Redirect(w, r, "/", http.StatusSeeOther)
	})
	http.HandleFunc("POST /done", func(w http.ResponseWriter, r *http.Request) {
		i, err := strconv.Atoi(r.FormValue("i"))
		found := false
		store.change(func() {
			if err == nil && i >= 0 && i < len(store.tasks) {
				store.tasks[i].Done = !store.tasks[i].Done
				found = true
			}
		})
		if !found {
			http.Error(w, "No such task.", http.StatusBadRequest)
			return
		}
		http.Redirect(w, r, "/", http.StatusSeeOther)
	})
	http.HandleFunc("GET /api/tasks", func(w http.ResponseWriter, r *http.Request) {
		store.mu.Lock()
		defer store.mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(store.tasks)
	})

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`,"page.html":pe`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{.Title}}</title>
  <style>
    body { font-family: sans-serif; padding: 16px; color: #14213d; }
    input { font-size: 16px; padding: 9px; }
    button { font-size: 15px; padding: 8px 12px; }
    .done { color: #6b7280; text-decoration: line-through; }
  </style>
</head>
<body>
  <h1>{{.Title}}</h1>
  <form method="post" action="/add">
    <input name="text" placeholder="What is next?" aria-label="New task">
    <button>Add</button>
  </form>
  <form method="post" action="/done">
    {{range $i, $t := .Tasks}}
      <p class="{{if $t.Done}}done{{end}}">
        <button name="i" value="{{$i}}">{{if $t.Done}}Undo{{else}}Done{{end}}</button>
        {{$t.Text}}
      </p>
    {{else}}
      <p>Nothing to do. Add your first task.</p>
    {{end}}
  </form>
  <p><a href="/api/tasks">The same list as JSON</a></p>
</body>
</html>
`},task:"Add a button that removes all finished tasks. `slices.DeleteFunc` does the work.",q:[D("What does `{{range .Tasks}}` do in a template?",[k("It repeats the part for every task"),k("It sorts the tasks"),k("It counts them")],0,"It ends with {{end}}."),D("Why `html/template` and not `text/template` for pages?",[k("It is shorter"),k("It makes texts safe for HTML"),k("It is the only one")],1,"So nobody can put a script into your page."),D("Why does the store need a `Mutex`?",[k("Requests can run at the same time"),k("Files are slow"),k("Templates need it")],0,"Each request has its own goroutine.")]}];var B=(n,e,t,a)=>{let s=[...e],r=[...n].reduce((l,c)=>l+c.charCodeAt(0),0)%s.length;return[s[t],s[r]]=[s[r],s[t]],[n,"",s,r,a,""]},y=n=>[n],ve=String.raw,ri=[{id:"php01",t:"Your first PHP program",practise:["php01"],b:'PHP is the language behind a very large part of the web: WordPress, Wikipedia and many shops and college sites. It runs on the server and makes the page that you see. Here the server is your phone.\n\nA PHP file starts with `<?php`. Everything after it is code.\n\n- `echo` prints text or numbers.\n- Every statement ends with `;`.\n- `"\\n"` starts a new line in the output.\n- A line after `//` or `#` is a comment.\n\nWith commas, `echo` prints several things one after another. The first fifteen lessons print into the console. From lesson 16 on you make real web pages.',code:ve`<?php
// My first PHP program
echo "Namaste, world!\n";
echo "7 + 5 = ", 7 + 5, "\n";

$city = "Pune";
echo "I live in $city.\n";`,task:"Print two more lines: your name and your college.",q:[B("How does a PHP file begin?",["<?php","<php>","#php"],0,"Everything before this sign is sent out as it is."),B('What is missing in `echo "Hi"`?',[y("A semicolon at the end"),y("Brackets around the text"),y("The word print")],0,"Every statement ends with a semicolon."),B('What does `"\\n"` do?',[y("It prints the letter n"),y("It starts a new line"),y("It ends the program")],1,"In double quotes, \\n is the sign for a new line.")]},{id:"php02",t:"Variables and types",practise:["php02"],b:'Every variable begins with `$`. You do not announce it first: `$age = 19;` makes it.\n\nPHP looks at the value and knows the type:\n\n- `string` is text: `"Asha"`\n- `int` is a whole number: `19`\n- `float` is a decimal number: `87.5`\n- `bool` is `true` or `false`\n- `null` means that there is no value\n\n`var_dump($x);` prints the type together with the value. It is the best friend of every PHP programmer, because it shows what is really in a variable.\n\nCapital letters matter in names: `$name` and `$Name` are two variables. A value that never changes can be a constant: `const TAX = 18;`. A constant has no `$`.',code:ve`<?php
$name = "Asha";
$age = 19;
$marks = 87.5;
$passed = true;

$age = $age + 1;
$marks += 2;

echo "$name is $age years old.\n";
var_dump($name, $age, $marks, $passed);

const TAX = 18;
echo "Tax: ", TAX, " percent\n";`,task:"Add a variable for your college and one for the year you finish, and print both in one sentence.",q:[B("Which name is right for a variable?",["$total","total","#total"],0,"Every variable begins with a dollar sign."),B("What type is `87.5`?",["float","int","string"],0,"Numbers with a decimal point are floats."),B("What does `var_dump` show?",[y("Only the value"),y("The type and the value"),y("The name of the variable")],1,"That is why it helps to find mistakes.")]},{id:"php03",t:"Text and numbers",practise:["php02"],b:'Two texts are joined with a **dot**, not with plus: `$first . " " . $last`.\n\n**Double quotes** put variables into the text and understand `\\n`. **Single quotes** print everything exactly as written, so `\'$name\'` prints a dollar sign and the word name. Curly brackets show where a name ends: `"{$n}th"`.\n\nUseful functions for text: `strlen`, `strtoupper`, `ucfirst`, `str_replace`, `substr`, `str_repeat`, `trim`.\n\nFor numbers there are `+ - * / %` and `**` for powers. `7 / 2` is `3.5`. For a whole number use `intdiv(7, 2)`. `round($x, 2)` rounds, and `number_format($x, 2)` makes a text with two decimals and commas.\n\n`printf` prints with a pattern: `%d` is a whole number, `%s` a text and `%.2f` a number with two decimals.',code:ve`<?php
$first = "asha";
$last = "Rao";
$full = ucfirst($first) . " " . $last;
echo "Hello $full, your name has ", strlen($full), " letters.\n";
echo 'In single quotes $full stays as it is.', "\n";
echo str_replace("Rao", "Patil", $full), "\n";

$price = 249.5;
$total = $price * 3;
printf("3 books cost Rs %.2f\n", $total);
echo number_format(1250000), "\n";
echo 7 / 2, " ", intdiv(7, 2), " ", 7 % 2, " ", 2 ** 10, "\n";`,task:"Take 18 percent off `$total` and print the new price with two decimals.",q:[B("How do you join `$a` and `$b` as text?",["$a + $b","$a . $b","$a & $b"],1,"Plus adds numbers. The dot joins texts."),B("What does `echo '$n';` print when `$n` is 5?",["5","$n","'5'"],1,"Single quotes do not look inside."),B("What is `intdiv(17, 5)`?",["3","3.4","2"],0,"It divides and drops the rest.")]},{id:"php04",t:"Input with readline",practise:["php03"],b:'`readline("Your name: ")` prints the question and waits for the answer. The answer is always **text**.\n\n- `(int) "42"` turns text into a whole number, `(float) "2.5"` into a decimal.\n- `(int) "abc"` is `0`, without any warning. So check first.\n- `is_numeric($s)` tells you whether the text is a number.\n- `trim($s)` removes spaces at both ends.\n\n`readline` is for programs in the console. Web pages get their input from forms, which you meet in lesson 17.',code:ve`<?php
$name = trim(readline("Your name: "));
$year = readline("Year of birth: ");

if (is_numeric($year)) {
    $age = 2026 - (int) $year;
    echo "$name, you turn $age in 2026.\n";
} else {
    echo "That is not a year.\n";
}`,stdin:`Meena
2007`,task:"Also ask for the height in metres and print it with one decimal.",q:[B("What type does `readline` give?",["string","int","float"],0,"Whatever you type arrives as text."),B('What is `(int) "12 rupees"`?',["12","0",y("An error")],0,"PHP reads the number at the beginning and drops the rest."),B("Which test finds out whether `$s` is a number?",["is_numeric($s)","number($s)","$s == int"],0,"It gives true or false.")]},{id:"php05",t:"Decisions",practise:["php04"],b:'`if (condition) { ... } elseif (...) { ... } else { ... }` runs one of the blocks.\n\n**Use three equal signs.** `===` asks whether value and type are the same. `==` first changes the types, so `"1" == "01"` is true, which surprises everybody. `!==` is the opposite.\n\nJoin conditions with `&&` (and), `||` (or) and `!` (not).\n\n`match` compares one value with several cases and gives back a result. It uses `===`, and `default` covers everything else.\n\nTwo short forms you will see everywhere:\n\n- `$x ? "yes" : "no"` chooses between two values.\n- `$a ?? "nothing"` takes `$a`, or the second value when `$a` does not exist or is `null`.',code:ve`<?php
$marks = 82;

if ($marks >= 90) {
    $grade = "A";
} elseif ($marks >= 75) {
    $grade = "B";
} else {
    $grade = "C";
}
echo "Grade $grade\n";

$day = 6;
$plan = match ($day) {
    1, 2, 3, 4, 5 => "college",
    6 => "sports",
    default => "rest",
};
echo "Day $day: $plan\n";

echo $marks >= 40 ? "Passed\n" : "Try again\n";
echo $nickname ?? "No nickname", "\n";
var_dump("1" == "01", "1" === "01");`,task:"Add a grade D below 50 and test it with a few marks.",q:[B("What does `===` compare?",[y("Only the value"),y("The value and the type"),y("Only the type")],1,'So 5 === "5" is false.'),B('What is `$city ?? "Pune"` when `$city` does not exist?',['"Pune"',"null",y("An error")],0,"The two question marks give a value for the empty case."),B("What does `match` do when nothing fits and there is no `default`?",[y("It gives null"),y("It stops with an error"),y("It takes the first case")],1,"It throws an UnhandledMatchError, so no case is forgotten silently.")]},{id:"php06",t:"Loops",practise:["php05"],b:'A loop repeats a block.\n\n- `for ($i = 1; $i <= 5; $i++)` counts.\n- `while (condition)` repeats as long as the condition is true.\n- `do { ... } while (condition);` runs at least once.\n\n`break` leaves the loop. `continue` jumps to the next round.\n\n`$sum += $i` adds to a total, and `$text .= "a"` adds to the end of a text.\n\nA loop that never ends can be stopped with the Stop button. Usually the reason is that nothing inside changes the condition.',code:ve`<?php
for ($i = 1; $i <= 5; $i++) {
    echo $i, " x 7 = ", $i * 7, "\n";
}

$sum = 0;
$n = 1;
while ($sum < 20) {
    $sum += $n;
    $n++;
}
echo "Sum: $sum\n";

for ($row = 1; $row <= 4; $row++) {
    if ($row === 2) {
        continue;
    }
    echo str_repeat("* ", $row), "\n";
}`,task:"Print the numbers from 10 down to 1 in one line, and then `Go!`.",q:[B("How often does `for ($i = 0; $i < 4; $i++)` run?",["4","3","5"],0,"For 0, 1, 2 and 3."),B("What does `continue` do?",[y("It leaves the loop"),y("It goes to the next round"),y("It starts the loop again")],1,"The rest of this round is skipped."),B("Which loop always runs at least once?",["do ... while","while","for"],0,"Its condition is checked at the end.")]},{id:"php07",t:"Arrays",practise:["php06","php07"],b:'An array keeps many values under one name: `$marks = [82, 91, 67];`.\n\n- `$marks[0]` is the first one, because counting starts at 0.\n- `$marks[] = 75;` adds one at the end.\n- `count($marks)` is how many there are.\n- `foreach ($marks as $m)` goes through all of them.\n\nPHP brings many functions for arrays: `sort`, `rsort`, `array_sum`, `max`, `min`, `in_array`, `array_reverse`, `array_slice`.\n\n`implode(", ", $list)` joins an array to a text, and `explode(" ", $text)` cuts a text into an array.\n\n`print_r($list)` shows a whole array. An array given to another variable is **copied**, so changing the copy leaves the first one alone.',code:ve`<?php
$marks = [82, 91, 67];
$marks[] = 75;

foreach ($marks as $i => $m) {
    echo $i + 1, ". $m\n";
}
echo "Average: ", array_sum($marks) / count($marks), "\n";

rsort($marks);
echo "Best first: ", implode(", ", $marks), "\n";
echo in_array(100, $marks) ? "Full marks!\n" : "Nobody has 100.\n";

$words = explode(" ", "learn a little every day");
print_r(array_slice($words, 0, 3));`,task:"Make an array with five cities, sort it and print it with commas.",q:[B("What is the last element of an array with 5 values?",["$a[5]","$a[4]","$a[-1]"],1,"Counting starts at 0."),B("How do you add a value at the end?",["$a[] = 5;","$a + 5;","$a = 5;"],0,"Empty brackets mean the next free place."),B('What does `explode(",", "a,b,c")` give?',[y("A text without commas"),y("An array with three texts"),y("The number 3")],1,"implode is the way back.")]},{id:"php08",t:"Arrays with keys",practise:["php08","php09"],b:'The keys of an array can also be texts. Then it works like a table with two columns:\n\n`$age = ["Asha" => 19, "Ravi" => 21];`\n\n- `$age["Asha"]` is `19`, and `$age["Zoya"] = 20;` adds or changes.\n- `isset($age["Meena"])` asks whether the key exists.\n- `unset($age["Ravi"])` removes it.\n- `foreach ($age as $name => $years)` gives key and value.\n\nReading a key that does not exist gives a **warning** and `null`. Write `$age["Meena"] ?? 0` when you are not sure.\n\n`asort` sorts by value and keeps the keys, `arsort` the same from high to low, `ksort` sorts by key.\n\nArrays inside arrays are the usual form for records, such as rows of a database.',code:ve`<?php
$age = ["Asha" => 19, "Ravi" => 21];
$age["Zoya"] = 20;

arsort($age);
foreach ($age as $name => $years) {
    echo str_pad($name, 8), $years, "\n";
}
echo "Meena: ", $age["Meena"] ?? "not known", "\n";

$students = [
    ["name" => "Asha", "marks" => 88],
    ["name" => "Ravi", "marks" => 74],
];
foreach ($students as $s) {
    echo "{$s['name']} has {$s['marks']} marks.\n";
}

$count = [];
foreach (str_split("banana") as $letter) {
    $count[$letter] = ($count[$letter] ?? 0) + 1;
}
print_r($count);`,task:"Add a third student and print only those with more than 80 marks.",q:[B("How do you read the age of Asha?",["$age->Asha",'$age["Asha"]',"$age(Asha)"],1,"The key stands in square brackets."),B("Which function asks whether a key exists?",["isset","exists","find"],0,"It is false for missing keys and for null."),B("What does `arsort` do?",[y("It sorts by key"),y("It sorts by value, highest first, and keeps the keys"),y("It turns the array around")],1,"The r stands for reverse, the a for associative.")]},{id:"php09",t:"Functions",practise:["php10"],b:'A function gives a name to a piece of work:\n\n```\nfunction area(float $w, float $h): float\n{\n    return $w * $h;\n}\n```\n\nThe types before the names say what may come in, and the type after `:` says what comes out. A wrong value stops the program with a clear message.\n\n- A parameter can have a normal value: `int $times = 1`.\n- `?string` means a text or `null`. `int|float` means either of them.\n- With names you can skip parameters: `greet("Asha", loud: true)`.\n- `void` means that nothing comes back.\n\n**Variables inside a function are separate.** A function does not see the variables outside. Give it what it needs as parameters.\n\n`declare(strict_types=1);` in the first line makes PHP stricter: then `"5"` is not accepted as an `int`.',code:ve`<?php
declare(strict_types=1);

function area(float $w, float $h): float
{
    return $w * $h;
}

function greet(string $name, string $word = "Hello", bool $loud = false): string
{
    $text = "$word, $name!";
    return $loud ? strtoupper($text) : $text;
}

function average(int ...$numbers): float
{
    return array_sum($numbers) / count($numbers);
}

echo area(4, 2.5), "\n";
echo greet("Asha"), "\n";
echo greet("Ravi", loud: true), "\n";
echo average(80, 90, 70), "\n";`,task:"Write `isEven(int $n): bool` and print the result for 7 and 10.",q:[B("What does `: float` after the brackets mean?",[y("The function takes a float"),y("The function gives back a float"),y("The function is fast")],1,"It is the type of the result."),B("Can a function read `$total` from outside?",[y("Yes, always"),y("No, it has to get it as a parameter"),y("Only in the evening")],1,"Its own variables are separate."),B("What is `?string`?",[y("A text that may also be null"),y("A question"),y("An empty text")],0,"It is short for string|null.")]},{id:"php10",t:"Functions as values",practise:["php12"],b:'A function can be given to another function. The short form is the arrow function: `fn($x) => $x * 2`.\n\n- `array_map(fn($x) => $x * 2, $list)` changes every value.\n- `array_filter($list, fn($x) => $x > 50)` keeps some. The old keys stay, so use `array_values` when you need 0, 1, 2 again.\n- `usort($list, fn($a, $b) => $a["price"] <=> $b["price"])` sorts by your own rule.\n\nThe sign `<=>` gives -1, 0 or 1: smaller, equal or larger. Exchange `$a` and `$b` to sort from high to low.\n\nArrow functions see the variables around them. The long form `function ($x) use ($limit) { ... }` can have several lines, and it has to name what it needs after `use`.',code:ve`<?php
$prices = [120, 45, 300, 80];

$withTax = array_map(fn($p) => $p * 1.18, $prices);
echo implode(", ", $withTax), "\n";

$limit = 100;
$cheap = array_values(array_filter($prices, fn($p) => $p < $limit));
echo implode(", ", $cheap), "\n";

$books = [
    ["name" => "Maths", "price" => 250],
    ["name" => "Hindi", "price" => 180],
    ["name" => "Physics", "price" => 320],
];
usort($books, fn($a, $b) => $a["price"] <=> $b["price"]);
echo implode(", ", array_column($books, "name")), "\n";

$add = function (int $x) use ($limit): int {
    $sum = $x + $limit;
    return $sum;
};
echo $add(5), "\n";`,task:"Sort the books by name instead. `strcmp($a, $b)` or `<=>` both work with texts.",q:[B("What does `array_map` do?",[y("It draws a map"),y("It makes a new array with every value changed"),y("It removes values")],1,"The function is called once for each value."),B("What is `3 <=> 8`?",["-1","0","1"],0,"The left side is smaller."),B("Which keys does `array_filter` keep?",[y("New ones from 0"),y("The old ones"),y("None")],1,"array_values counts them again from 0.")]},{id:"php11",t:"Hindi text and patterns",practise:["php11","php13"],b:'`strlen` counts **bytes**, not letters. A letter of Hindi needs three bytes, so `strlen("\u0928\u092E\u0938\u094D\u0924\u0947")` is 18. For all languages use the functions that begin with `mb_`: `mb_strlen`, `mb_substr`, `mb_strtoupper`, `mb_str_split`.\n\n**Patterns** look for a form instead of a fixed text:\n\n- `\\d` is a digit, `\\w` a letter or digit, `\\s` a space, `.` anything.\n- `+` means one or more, `*` none or more, `{6}` exactly six.\n- `^` is the beginning and `$` the end.\n\nA pattern stands between two slashes: `"/^\\d{6}$/"` fits a PIN code.\n\n- `preg_match($pattern, $text)` tells whether it fits.\n- `preg_match_all($pattern, $text, $found)` collects all places.\n- `preg_replace($pattern, $new, $text)` exchanges them.\n\nThe letter `u` after the last slash makes patterns work with Hindi.',code:ve`<?php
$word = "नमस्ते";
echo strlen($word), " bytes, ", mb_strlen($word), " signs\n";
echo mb_substr("भारत देश", 0, 4), "\n";

$pin = "411001";
echo preg_match("/^\d{6}$/", $pin) ? "PIN is fine\n" : "Not a PIN\n";

$text = "Call 98200 12345 or 98765 43210 today.";
preg_match_all("/\d{5} \d{5}/", $text, $found);
print_r($found[0]);

echo preg_replace("/\d/", "*", $text), "\n";
echo preg_replace("/\s+/u", " ", "बहुत    सारे   खाली"), "\n";`,task:"Write a pattern for a vehicle number such as `MH 46 AB 1234` and test it.",q:[B('Why is `strlen("\u0915")` 3?',[y("It counts bytes"),y("The letter has three parts"),y("It is a mistake in PHP")],0,"mb_strlen counts signs."),B("Which pattern fits exactly four digits?",['"/\\d{4}/"','"/^\\d{4}$/"','"/4\\d/"'],1,"Without ^ and $ it also fits inside longer numbers."),B("What does `preg_replace` do?",[y("It finds text that fits and puts other text there"),y("It only counts"),y("It prints the text")],0,"It gives back the new text.")]},{id:"php12",t:"Files, CSV and JSON",practise:["php14","php15"],b:'Two functions do most of the work with files:\n\n- `file_put_contents("a.txt", $text)` writes a file. With `FILE_APPEND` it adds to the end.\n- `file_get_contents("a.txt")` reads all of it, and `file("a.txt", FILE_IGNORE_NEW_LINES)` gives an array of lines.\n\nCheck with `file_exists` before you read. The files appear in your project.\n\n**CSV** is a table as text, and every spreadsheet program can open it. `str_getcsv($line, escape: "")` cuts a line correctly, even when a value in quotes holds a comma.\n\n**JSON** is the form in which programs exchange data. `json_encode($data)` makes the text. `json_decode($text, true)` makes an array again. The `true` is important, otherwise you get objects.',code:ve`<?php
file_put_contents("marks.csv", "Asha,88\nRavi,74\n");
file_put_contents("marks.csv", "Zoya,91\n", FILE_APPEND);

$total = 0;
$lines = file("marks.csv", FILE_IGNORE_NEW_LINES);
foreach ($lines as $line) {
    [$name, $marks] = str_getcsv($line, escape: "");
    echo "$name: $marks\n";
    $total += (int) $marks;
}
echo "Average: ", round($total / count($lines), 1), "\n";

$data = ["city" => "पुणे", "pins" => [411001, 411002]];
$json = json_encode($data, JSON_UNESCAPED_UNICODE);
echo $json, "\n";

$back = json_decode($json, true);
echo $back["pins"][1], "\n";
echo file_exists("missing.txt") ? "yes" : "no", "\n";`,task:"Add a student to the file each time the program runs: ask for name and marks with `readline`.",q:[B("What does `FILE_APPEND` do?",[y("It adds to the end of the file"),y("It opens the file faster"),y("It deletes the file")],0,"Without it the old content is replaced."),B("What does `json_decode($s, true)` give?",[y("A text"),y("An array"),y("A file")],1,"Without true it gives an object."),B('Why use `str_getcsv` and not `explode(",", $line)`?',[y("It is shorter"),y("Values in quotes may hold commas"),y("explode is forbidden")],1,'For example "Rao, Asha",88.')]},{id:"php13",t:"Classes and objects",practise:["php16"],b:'A **class** is a plan for objects. It joins data and the functions that work with it.\n\n```\nclass Account\n{\n    public function __construct(private string $owner) { }\n}\n```\n\n- `new Account("Asha")` makes an object and calls `__construct`.\n- `$this->owner` is the property of this object. Note: no second dollar sign.\n- Outside you write `$account->deposit(500)`.\n- `private` hides a property, so that only the class can change it. `public` is open to everybody.\n\n`private` or `public` in front of a parameter of the constructor makes the property at the same time. A `readonly` property gets its value once and never changes.\n\nObjects are not copied when you give them away. Two variables can stand for the **same** object.',code:ve`<?php
class Account
{
    private float $balance = 0;

    public function __construct(public readonly string $owner)
    {
    }

    public function deposit(float $amount): void
    {
        $this->balance += $amount;
    }

    public function withdraw(float $amount): bool
    {
        if ($amount > $this->balance) {
            return false;
        }
        $this->balance -= $amount;
        return true;
    }

    public function balance(): float
    {
        return $this->balance;
    }
}

$a = new Account("Asha");
$a->deposit(500);
echo $a->withdraw(900) ? "Paid\n" : "Not enough money\n";
$a->withdraw(120);
echo "$a->owner has {$a->balance()} rupees.\n";

$same = $a;
$same->deposit(100);
echo $a->balance(), "\n";`,task:"Add a method `transfer(Account $to, float $amount): bool` and move money between two accounts.",q:[B("How do you reach a property inside the class?",["$this->$balance","$this->balance","this.balance"],1,"The dollar sign stands only before this."),B("Who can change a `private` property?",[y("Everybody"),y("Only code inside the class"),y("Nobody")],1,"So the class can check every change."),B("What does `$b = $a;` do when `$a` is an object?",[y("It copies the object"),y("Both names stand for the same object"),y("It deletes $a")],1,"Write clone $a for a copy.")]},{id:"php14",t:"Interfaces, inheritance and enums",practise:["php16"],b:'An **interface** is a promise: every class that `implements` it has these methods. Code that needs an area does not have to know which shape it gets.\n\n`class Square extends Rectangle` takes everything over from `Rectangle` and can change parts. `parent::__construct(...)` calls the method of the class above. An `abstract` class is only a base and cannot be made with `new`.\n\nAn **enum** is a type with a fixed list of values:\n\n`enum Status: string { case Open = "open"; case Done = "done"; }`\n\n- `Status::Open` is one of them, and `->value` is its text.\n- `Status::from("done")` finds the case for a text.\n- `Status::cases()` lists all.\n\nAn enum is safer than plain texts, because a spelling mistake is found at once.\n\n`static` methods belong to the class itself. You call them with `::`, without an object.',code:ve`<?php
interface Shape
{
    public function area(): float;
}

class Rectangle implements Shape
{
    public function __construct(protected float $w, protected float $h)
    {
    }

    public function area(): float
    {
        return $this->w * $this->h;
    }
}

class Square extends Rectangle
{
    public function __construct(float $side)
    {
        parent::__construct($side, $side);
    }
}

class Circle implements Shape
{
    public function __construct(private float $r)
    {
    }

    public function area(): float
    {
        return M_PI * $this->r ** 2;
    }
}

foreach ([new Rectangle(4, 2), new Square(3), new Circle(1)] as $s) {
    printf("%s: %.2f\n", $s::class, $s->area());
}

enum Status: string
{
    case Open = "open";
    case Done = "done";

    public function label(): string
    {
        return match ($this) {
            Status::Open => "Still to do",
            Status::Done => "Finished",
        };
    }
}

echo Status::from("done")->label(), "\n";
echo count(Status::cases()), " cases\n";`,task:"Add a class `Triangle` and a third case `Later` to the enum.",q:[B("What does an interface contain?",[y("Methods without their code"),y("Only variables"),y("A web page")],0,"The classes write the code."),B("How do you call the constructor of the class above?",["parent::__construct()","super()","base->new()"],0,"parent stands for the class after extends."),B("What is `Status::Open->value` here?",['"open"','"Open"',"0"],0,"It is the text written after the equals sign.")]},{id:"php15",t:"Errors and exceptions",practise:["php16"],b:'PHP knows two kinds of trouble.\n\nA **warning** is printed, and the program goes on. Example: a key that does not exist. Do not ignore it, since the next line works with a wrong value.\n\nAn **exception** stops the program, unless you catch it:\n\n```\ntry {\n    risky();\n} catch (InvalidArgumentException $e) {\n    echo $e->getMessage();\n} finally {\n    echo "Always runs";\n}\n```\n\n- `throw new InvalidArgumentException("Text")` raises one yourself.\n- `$e->getMessage()`, `$e->getLine()` tell more.\n- `intdiv(5, 0)` throws a `DivisionByZeroError`, a wrong type throws a `TypeError`.\n- `Throwable` catches everything. Use it only at the outer edge of a program.\n\nMake your own kind with `class NotFound extends Exception { }`. Catch only what you can deal with, and never leave a `catch` empty.',code:ve`<?php
class TooMuch extends Exception
{
}

function pay(float $money, float $price): float
{
    if ($price <= 0) {
        throw new InvalidArgumentException("The price must be more than 0");
    }
    if ($price > $money) {
        throw new TooMuch("You need " . ($price - $money) . " more");
    }
    return $money - $price;
}

foreach ([80, 0, 150] as $price) {
    try {
        $left = pay(100, $price);
        echo "Left: $left\n";
    } catch (TooMuch $e) {
        echo "Too much: ", $e->getMessage(), "\n";
    } catch (InvalidArgumentException $e) {
        echo "Wrong input: ", $e->getMessage(), "\n";
    } finally {
        echo "Checked $price\n";
    }
}

try {
    echo intdiv(5, 0);
} catch (DivisionByZeroError $e) {
    echo $e->getMessage(), " in line ", $e->getLine(), "\n";
}`,task:"Remove one of the `catch` blocks and read how PHP reports an exception that nobody catches.",q:[B("When does the `finally` block run?",[y("Only after an exception"),y("Always"),y("Only without an exception")],1,"It is the place to tidy up."),B("What happens after a warning?",[y("The program goes on"),y("The program stops"),y("The phone restarts")],0,"Often with a wrong value, so repair the reason."),B("How do you raise an exception?",['throw new Exception("Text");',"raise Exception;","return Exception;"],0,"throw needs an object.")]},{id:"php16",t:"PHP in a web page",practise:["php17"],b:"Now PHP does what it was made for. A file can mix HTML and PHP: everything outside `<?php ... ?>` is sent to the browser as it is.\n\n- `<?= $name ?>` prints a value. It is short for `<?php echo $name ?>`.\n- Around HTML, `foreach (...):` with `<?php endforeach ?>` is easier to read than brackets. The same works for `if (...):`, `else:` and `endif`.\n\nThe browser never sees your PHP. It only gets the finished HTML.\n\n**One rule for life:** everything that comes from people or from a database goes through `htmlspecialchars()` before it is printed. It turns `<` into a harmless sign. Without it, somebody could put a script into your page.\n\nTap Run. The app starts a small web server on your phone and opens the page in the preview.",code:{"index.php":ve`<?php
$title = "Science fair";
$teams = [
    ["name" => "Solar oven", "points" => 42],
    ["name" => "Water filter", "points" => 57],
    ["name" => "<b>Tricky</b> team", "points" => 31],
];
usort($teams, fn($a, $b) => $b["points"] <=> $a["points"]);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= $title ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1><?= $title ?></h1>
  <table>
    <tr><th>Team</th><th>Points</th></tr>
    <?php foreach ($teams as $t): ?>
      <tr>
        <td><?= htmlspecialchars($t["name"]) ?></td>
        <td><?= $t["points"] ?></td>
      </tr>
    <?php endforeach ?>
  </table>
  <?php if (count($teams) > 2): ?>
    <p><?= count($teams) ?> teams take part.</p>
  <?php endif ?>
  <p>Made on <?= date("j F Y") ?></p>
</body>
</html>
`,"style.css":`body { font-family: sans-serif; padding: 16px; color: #14213d; }
table { border-collapse: collapse; }
th, td { border: 1px solid #b8c0d0; padding: 8px 14px; text-align: left; }
th { background: #e8edf6; }
`},task:"Remove `htmlspecialchars` from the name and look at the third team. Then put it back and mark the winner in bold.",q:[B("What does the browser get?",[y("The PHP code"),y("Only the HTML that PHP made"),y("Both")],1,"PHP runs on the server."),B("What is `<?= $x ?>`?",[y("A comparison"),y("Short for echo $x"),y("A comment")],1,"It prints one value into the page."),B("Why `htmlspecialchars`?",[y("It makes text larger"),y("It keeps foreign text from becoming HTML or a script"),y("It translates text")],1,"This attack is called cross-site scripting, XSS.")]},{id:"php17",t:"Forms",practise:["php18"],b:'A form sends what people type to a PHP file.\n\n- `method="get"` puts the values into the address: `search.php?word=php`. PHP finds them in `$_GET["word"]`. Good for searching.\n- `method="post"` sends them out of sight. PHP finds them in `$_POST`. Use it whenever something is saved or changed.\n\nThe `name` of a field becomes the key.\n\nOften one file shows the form and also receives it. `$_SERVER["REQUEST_METHOD"] === "POST"` tells which of the two is happening.\n\n**Never trust the input.** `required` and `type="number"` only help honest visitors. Check everything again in PHP: is it there, is it a number, is it in the right range? `filter_var($mail, FILTER_VALIDATE_EMAIL)` checks an email address.\n\nKeep what the person typed when there is a mistake. Nobody likes to fill in a form twice.',code:{"index.php":ve`<?php
$errors = [];
$name = trim($_POST["name"] ?? "");
$age = $_POST["age"] ?? "";
$done = false;

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if ($name === "") {
        $errors[] = "Please write your name.";
    }
    if (!is_numeric($age) || $age < 5 || $age > 100) {
        $errors[] = "The age must be between 5 and 100.";
    }
    $done = !$errors;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Join the club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Join the coding club</h1>
  <?php if ($done): ?>
    <p>Welcome, <?= htmlspecialchars($name) ?>! In ten years you will be <?= $age + 10 ?>.</p>
    <p><a href="index.php">Add another person</a></p>
  <?php else: ?>
    <?php foreach ($errors as $e): ?>
      <p class="bad"><?= $e ?></p>
    <?php endforeach ?>
    <form method="post">
      <label>Name <input name="name" value="<?= htmlspecialchars($name) ?>"></label>
      <label>Age <input name="age" inputmode="numeric" value="<?= htmlspecialchars($age) ?>"></label>
      <button>Join</button>
    </form>
  <?php endif ?>
</body>
</html>
`,"style.css":`body { font-family: sans-serif; padding: 16px; color: #14213d; }
label { display: block; margin: 12px 0; }
input { display: block; font-size: 16px; padding: 8px; }
button { font-size: 16px; padding: 10px 18px; }
.bad { color: #a4161a; }
`},task:"Add a field for the email address and check it with `filter_var`.",q:[B('Where does PHP put values sent with `method="post"`?',["$_POST","$_GET","$_FORM"],0,"Values from the address are in $_GET."),B('A field is `<input name="city">`. How do you read it?',['$_POST["city"]',"$city","$_POST->input"],0,"The name is the key."),B("Is `required` in the HTML enough?",[y("Yes"),y("No, PHP has to check again"),y("Only on phones")],1,"Anybody can send a request without your form.")]},{id:"php18",t:"Cookies, sessions and redirects",practise:["php18"],b:'Every request starts from nothing. PHP forgets all variables when the page is finished. To remember a visitor you need help.\n\nA **cookie** is a small text that the browser keeps and sends along each time: `setcookie("theme", "dark", time() + 86400);`. The next request finds it in `$_COOKIE`. People can change cookies, so nothing secret belongs there.\n\nA **session** keeps the data on the server and gives the browser only a number. Write `session_start();` at the top of every page that needs it. Then `$_SESSION` is an array that stays.\n\n**Redirect after saving.** `header("Location: index.php"); exit;` sends the browser to another page. After a form is saved you should always do it, otherwise reloading sends the form again.\n\n`header`, `setcookie` and `session_start` must come **before** any output, even before an empty line.',code:{"index.php":ve`<?php
session_start();
$_SESSION["cart"] ??= [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (isset($_POST["add"])) {
        $item = $_POST["add"];
        $_SESSION["cart"][$item] = ($_SESSION["cart"][$item] ?? 0) + 1;
    } else {
        $_SESSION["cart"] = [];
    }
    header("Location: index.php");
    exit;
}
$shop = ["Notebook" => 40, "Pen" => 10, "Eraser" => 5];
$total = 0;
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Small shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Small shop</h1>
  <form method="post">
    <?php foreach ($shop as $item => $price): ?>
      <button name="add" value="<?= $item ?>"><?= $item ?>, Rs <?= $price ?></button>
    <?php endforeach ?>
  </form>
  <h2>Your cart</h2>
  <?php foreach ($_SESSION["cart"] as $item => $n): ?>
    <?php $total += $n * ($shop[$item] ?? 0) ?>
    <p><?= $n ?> x <?= htmlspecialchars($item) ?></p>
  <?php endforeach ?>
  <p><b>Total: Rs <?= $total ?></b></p>
  <form method="post"><button name="clear">Empty the cart</button></form>
</body>
</html>
`,"style.css":`body { font-family: sans-serif; padding: 16px; color: #14213d; }
button { font-size: 16px; padding: 10px 14px; margin: 4px 4px 4px 0; }
`},task:"Count in the session how often the page was opened and show the number.",q:[B("Where are the data of a session kept?",[y("In the browser"),y("On the server"),y("In the address")],1,"The browser only has the number of the session."),B("Why redirect after a form was saved?",[y("It looks better"),y("So that reloading does not save it again"),y("PHP demands it")],1,"This is called post, redirect, get."),B('What does "headers already sent" mean?',[y("Something was printed before header() was called"),y("The page is too long"),y("The session is full")],0,"Even one empty line before <?php counts as output.")]},{id:"php19",t:"A database with PDO",practise:["php19"],b:'PDO is the usual way from PHP to a database. In this app it works with **SQLite**, a real SQL database in one file. With MySQL on a server only the first line is different.\n\n- `new PDO("sqlite:shop.db")` opens the file, or makes it.\n- `$db->exec($sql)` runs a command without input.\n- `$db->query($sql)` gives rows that you can use with `foreach`.\n\n**With values from outside, always `prepare`:**\n\n```\n$st = $db->prepare("SELECT * FROM books WHERE title = ?");\n$st->execute([$title]);\n$rows = $st->fetchAll();\n```\n\nThe question mark keeps the value apart from the command. If you glue the value into the SQL text yourself, somebody can type SQL into your form and read or delete everything. This is called **SQL injection**, and it is one of the most common holes in websites.\n\n`PDO::FETCH_ASSOC` gives rows as arrays with the column names as keys.',code:ve`<?php
$db = new PDO("sqlite::memory:"); // a database that lives only during this run
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

$db->exec("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, price INTEGER)");

$add = $db->prepare("INSERT INTO books (title, price) VALUES (?, ?)");
foreach ([["Godan", 180], ["Malgudi Days", 250], ["Wings of Fire", 300]] as $book) {
    $add->execute($book);
}
echo "Last id: ", $db->lastInsertId(), "\n";

$st = $db->prepare("SELECT title, price FROM books WHERE price <= :max ORDER BY price");
$st->execute(["max" => 250]);
foreach ($st->fetchAll() as $row) {
    echo "{$row['title']}: Rs {$row['price']}\n";
}

$evil = "x' OR '1'='1";
$st = $db->prepare("SELECT count(*) FROM books WHERE title = ?");
$st->execute([$evil]);
echo "Found with the evil text: ", $st->fetchColumn(), "\n";`,task:"Change `sqlite::memory:` to `sqlite:books.db`, open it as a project and run it twice. What happens to the ids?",q:[B("How do you give a value from a form to SQL?",[y("Join it into the text with a dot"),y("With prepare and execute"),y("With echo")],1,"Then it can never become a command."),B("What does `fetchAll()` give?",[y("An array with all rows"),y("The first row"),y("The number of rows")],0,"fetch() gives one row at a time."),B("What is SQL injection?",[y("A faster kind of query"),y("Somebody puts SQL into an input field"),y("A backup")],1,"Prepared statements stop it.")]},{id:"php20",t:"A small web app",practise:["php19","php20"],b:'All parts together: a list of tasks that stays, with a form, a database and more than one file.\n\n- `db.php` opens the database and makes the table if it is missing. `require "db.php";` takes it into another file. `require` stops when the file is missing, `include` only warns.\n- `index.php` handles the form at the top and shows the page below. This order matters: first work, then output.\n- `htmlspecialchars` for every text, `prepare` for every value, a redirect after every change.\n\nLarger sites use a **framework** such as Laravel or Symfony. They bring ready parts for exactly these jobs: routes, database, forms, login. What you know now is what happens inside them.\n\nFor logins PHP has `password_hash($pw, PASSWORD_DEFAULT)` and `password_verify($pw, $hash)`. Never keep a password as plain text. The ready example **Notes with login in PHP** shows how it works.\n\nTo put a site online you need a host with PHP. Export the project as ZIP and upload it there.',code:{"index.php":ve`<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $text = trim($_POST["text"] ?? "");
    if ($text !== "") {
        $db->prepare("INSERT INTO tasks (text) VALUES (?)")->execute([$text]);
    } elseif (isset($_POST["done"])) {
        $db->prepare("UPDATE tasks SET done = 1 - done WHERE id = ?")->execute([$_POST["done"]]);
    }
    header("Location: index.php");
    exit;
}
$tasks = $db->query("SELECT * FROM tasks ORDER BY done, id DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tasks</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Tasks</h1>
  <form method="post">
    <input name="text" placeholder="What is next?" aria-label="New task">
    <button>Add</button>
  </form>
  <form method="post">
    <?php foreach ($tasks as $t): ?>
      <p class="<?= $t["done"] ? "done" : "" ?>">
        <button name="done" value="<?= $t["id"] ?>"><?= $t["done"] ? "Undo" : "Done" ?></button>
        <?= htmlspecialchars($t["text"]) ?>
      </p>
    <?php endforeach ?>
  </form>
  <?php if (!$tasks): ?>
    <p>Nothing to do. Add your first task.</p>
  <?php endif ?>
</body>
</html>
`,"db.php":ve`<?php
$db = new PDO("sqlite:" . __DIR__ . "/tasks.db");
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$db->exec("CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
)");
`,"style.css":`body { font-family: sans-serif; padding: 16px; color: #14213d; }
input { font-size: 16px; padding: 9px; }
button { font-size: 15px; padding: 8px 12px; }
.done { color: #6b7280; text-decoration: line-through; }
`},task:"Add a button that deletes a task: a `DELETE` with `prepare`, and then the redirect.",q:[B('What does `require "db.php";` do?',[y("It takes the code of that file into this one"),y("It downloads a file"),y("It opens a new page")],0,"If the file is missing, the program stops."),B("What belongs at the top of a page file?",[y("The work with form and database, before any output"),y("The closing tags"),y("Only comments")],0,"After output it is too late for redirects and cookies."),B("How do you keep passwords?",[y("As plain text"),y("With password_hash"),y("In a cookie")],1,"Then nobody can read them, not even you.")]}];var Te=(n,e,t,a,s,r,l,c)=>({id:n,lang:"c",lv:e,t,d:a,hint:s,start:r||`#include <stdio.h>

int main(void) {

    return 0;
}
`,sol:l,tests:c.map(([h,d])=>({stdin:h,want:d}))}),me=(n,e=`#include <stdio.h>
`,t="")=>`${e}
${t}int main(void) {
${n.split(`
`).map(a=>a&&"    "+a).join(`
`)}
    return 0;
}
`,li=[Te("c01",1,"Add two numbers","Read two whole numbers and print their sum.",'The answer goes into `printf("%d\\n", a + b);`.',me(`int a, b;
scanf("%d %d", &a, &b);
// print the sum here
`),me(`int a, b;
scanf("%d %d", &a, &b);
printf("%d\\n", a + b);`),[["2 3","5"],["10 -4","6"],["0 0","0"],["-7 -8","-15"],["1000000 1","1000001"]]),Te("c02",1,"Area of a circle","Read the radius as a decimal number and print the area with **two** digits after the point. Use 3.14159 for pi.","Read a `double` with `%lf`, and print it with `%.2f`.",me(`double r;
scanf("%lf", &r);
// print the area here
`),me(`double r;
scanf("%lf", &r);
printf("%.2f\\n", 3.14159 * r * r);`),[["1","3.14"],["5","78.54"],["2.5","19.63"],["0","0.00"],["10","314.16"]]),Te("c03",1,"Even or odd","Read a whole number and print `Even` or `Odd`.","An even number leaves no remainder: `n % 2 == 0`.",null,me(`int n;
scanf("%d", &n);
if (n % 2 == 0) printf("Even\\n");
else printf("Odd\\n");`),[["4","Even"],["7","Odd"],["0","Even"],["-3","Odd"],["1000001","Odd"]]),Te("c04",1,"Largest of three","Read three whole numbers and print the largest.","Keep the largest so far in a variable and compare it with the others.",null,me(`int a, b, c, big;
scanf("%d %d %d", &a, &b, &c);
big = a;
if (b > big) big = b;
if (c > big) big = c;
printf("%d\\n", big);`),[["1 5 3","5"],["9 2 4","9"],["-1 -5 -3","-1"],["7 7 2","7"],["0 1 2","2"]]),Te("c05",1,"Day of the week","Read a number from 1 to 7 and print the day: 1 is `Monday` and 7 is `Sunday`. For any other number print `Invalid`.","Use `switch` with a `break` after every case and a `default`.",null,me(`int d;
scanf("%d", &d);
switch (d) {
    case 1: printf("Monday\\n"); break;
    case 2: printf("Tuesday\\n"); break;
    case 3: printf("Wednesday\\n"); break;
    case 4: printf("Thursday\\n"); break;
    case 5: printf("Friday\\n"); break;
    case 6: printf("Saturday\\n"); break;
    case 7: printf("Sunday\\n"); break;
    default: printf("Invalid\\n");
}`),[["1","Monday"],["8","Invalid"],["7","Sunday"],["3","Wednesday"],["0","Invalid"],["5","Friday"]]),Te("c06",1,"Sum from 1 to n","Read `n` and print 1 + 2 + ... + n. For 0, print 0.","Start with `int sum = 0;` before the loop.",null,me(`int n, i, sum = 0;
scanf("%d", &n);
for (i = 1; i <= n; i++) sum += i;
printf("%d\\n", sum);`),[["5","15"],["1","1"],["0","0"],["100","5050"],["1000","500500"]]),Te("c07",1,"Multiplication table","Read `n` and print its table from 1 to 10, one line each, exactly like `5 x 1 = 5`.",'Three values go into one line: `"%d x %d = %d\\n"`.',null,me(`int n, i;
scanf("%d", &n);
for (i = 1; i <= 10; i++) printf("%d x %d = %d\\n", n, i, n * i);`),[5,12,0,9].map(n=>[String(n),Array.from({length:10},(e,t)=>`${n} x ${t+1} = ${n*(t+1)}`).join(`
`)])),Te("c08",1,"Triangle of stars","Read `n` and print a triangle: one star in the first row, two in the second, up to `n`.","The inner loop runs `i` times. Print the new line after it.",null,me(`int n, i, j;
scanf("%d", &n);
for (i = 1; i <= n; i++) {
    for (j = 1; j <= i; j++) printf("*");
    printf("\\n");
}`),[3,1,5,8].map(n=>[String(n),Array.from({length:n},(e,t)=>"*".repeat(t+1)).join(`
`)])),Te("c09",2,"Reverse a number","Read a positive whole number and print its digits in reverse, as a number. `120` becomes `21`.","`n % 10` is the last digit, and `rev = rev * 10 + digit` adds it to the answer.",null,me(`int n, rev = 0;
scanf("%d", &n);
while (n > 0) {
    rev = rev * 10 + n % 10;
    n = n / 10;
}
printf("%d\\n", rev);`),[["1234","4321"],["120","21"],["7","7"],["1000","1"],["90909","90909"]]),Te("c10",2,"Factorial","Read `n` (0 to 20) and print `n!`. 0! is 1.","`int` is too small for 13! and above. Use `long long` and `%lld`.",null,me(`int n, i;
long long f = 1;
scanf("%d", &n);
for (i = 2; i <= n; i++) f = f * i;
printf("%lld\\n", f);`),[["5","120"],["0","1"],["1","1"],["13","6227020800"],["20","2432902008176640000"]]),Te("c11",2,"Prime number","Read a whole number and print `Prime` or `Not prime`. Numbers below 2 are not prime.","Try to divide by 2, 3, 4 and so on while `d * d <= n`.",null,me(`int n, d, prime = 1;
scanf("%d", &n);
if (n < 2) prime = 0;
for (d = 2; d * d <= n; d++) if (n % d == 0) prime = 0;
printf(prime ? "Prime\\n" : "Not prime\\n");`),[["7","Prime"],["9","Not prime"],["1","Not prime"],["2","Prime"],["0","Not prime"],["97","Prime"],["7919","Prime"]]),Te("c12",2,"Fibonacci series","Read `n` and print the first `n` numbers of the series 0 1 1 2 3 5 ... on one line, with spaces between them.","Keep the last two numbers. After printing `a`: `next = a + b; a = b; b = next;`.",null,me(`int n, i, a = 0, b = 1, next;
scanf("%d", &n);
for (i = 0; i < n; i++) {
    printf("%d ", a);
    next = a + b;
    a = b;
    b = next;
}
printf("\\n");`),[["5","0 1 1 2 3"],["1","0"],["2","0 1"],["10","0 1 1 2 3 5 8 13 21 34"]]),Te("c13",2,"Greatest common divisor","Read two positive whole numbers and print their greatest common divisor. Write a function `int gcd(int a, int b)` that calls itself.","`gcd(a, b)` is `a` when `b` is 0, otherwise `gcd(b, a % b)`.",me(`int a, b;
scanf("%d %d", &a, &b);
printf("%d\\n", gcd(a, b));`,void 0,`int gcd(int a, int b) {
    return 0;
}

`),me(`int a, b;
scanf("%d %d", &a, &b);
printf("%d\\n", gcd(a, b));`,void 0,`int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

`),[["12 18","6"],["7 5","1"],["100 25","25"],["17 17","17"],["1071 462","21"]]),Te("c14",2,"Largest and smallest","First read `n`, then `n` whole numbers. Print the largest and the smallest on one line with a space between them.","Start both with the first number, not with 0.",null,me(`int n, i, x, big, small;
scanf("%d", &n);
scanf("%d", &x);
big = small = x;
for (i = 1; i < n; i++) {
    scanf("%d", &x);
    if (x > big) big = x;
    if (x < small) small = x;
}
printf("%d %d\\n", big, small);`),[[`5
3 9 1 7 4`,"9 1"],[`1
42`,"42 42"],[`3
-5 -2 -9`,"-2 -9"],[`4
6 6 6 6`,"6 6"]]),Te("c15",2,"Bubble sort","First read `n` (up to 100), then `n` whole numbers. Print them from small to large on one line, with spaces.","Compare neighbours and swap them when `a[j] > a[j + 1]`. Repeat `n - 1` times.",null,me(`int n, i, j, t, a[100];
scanf("%d", &n);
for (i = 0; i < n; i++) scanf("%d", &a[i]);
for (i = 0; i < n - 1; i++)
    for (j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) {
            t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
        }
for (i = 0; i < n; i++) printf("%d ", a[i]);
printf("\\n");`),[[`5
5 2 9 1 7`,"1 2 5 7 9"],[`1
3`,"3"],[`4
4 3 2 1`,"1 2 3 4"],[`6
0 -1 5 -1 0 2`,"-1 -1 0 0 2 5"]]),Te("c16",3,"Binary search","Read `n`, then `n` numbers that are already sorted, then the number to find. Print its position counting from 0, or `-1` if it is not there. All numbers are different.","Keep `low` and `high`. Look at the middle and drop the half that cannot contain the number.",null,me(`int n, i, x, a[100], low, high, mid, at = -1;
scanf("%d", &n);
for (i = 0; i < n; i++) scanf("%d", &a[i]);
scanf("%d", &x);
low = 0;
high = n - 1;
while (low <= high) {
    mid = (low + high) / 2;
    if (a[mid] == x) { at = mid; break; }
    if (a[mid] < x) low = mid + 1;
    else high = mid - 1;
}
printf("%d\\n", at);`),[[`5
1 3 5 7 9
7`,"3"],[`4
2 4 6 8
5`,"-1"],[`1
10
10`,"0"],[`6
-5 0 3 8 12 20
-5`,"0"],[`6
-5 0 3 8 12 20
20`,"5"]]),Te("c17",2,"Palindrome word","Read one word and print `Yes` if it reads the same backwards, otherwise `No`. Capital and small letters count as different.","Compare `s[i]` with `s[length - 1 - i]`.",null,me(`char s[101];
int i, n, ok = 1;
scanf("%100s", s);
n = strlen(s);
for (i = 0; i < n / 2; i++) if (s[i] != s[n - 1 - i]) ok = 0;
printf(ok ? "Yes\\n" : "No\\n");`,`#include <stdio.h>
#include <string.h>
`),[["madam","Yes"],["hello","No"],["a","Yes"],["noon","Yes"],["Noon","No"]]),Te("c18",3,"Matrix multiplication","Read `n` (up to 10), then two tables of `n` rows and `n` columns. Print their product, one row on each line with spaces.","Three loops: `c[i][j]` is the sum of `a[i][k] * b[k][j]` for every `k`.",null,me(`int n, i, j, k, a[10][10], b[10][10], sum;
scanf("%d", &n);
for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf("%d", &a[i][j]);
for (i = 0; i < n; i++) for (j = 0; j < n; j++) scanf("%d", &b[i][j]);
for (i = 0; i < n; i++) {
    for (j = 0; j < n; j++) {
        sum = 0;
        for (k = 0; k < n; k++) sum += a[i][k] * b[k][j];
        printf("%d ", sum);
    }
    printf("\\n");
}`),[[`2
1 2
3 4
5 6
7 8`,`19 22
43 50`],[`1
3
4`,"12"],[`2
1 0
0 1
9 8
7 6`,`9 8
7 6`],[`3
1 1 1
2 2 2
3 3 3
1 2 3
1 2 3
1 2 3`,`3 6 9
6 12 18
9 18 27`]]),Te("c19",2,"Swap with pointers","Complete the function `swap` so that it exchanges the two variables of `main`. Do not change `main`.","Inside the function use `*a` and `*b`, and a third variable to keep one value.",me(`int x, y;
scanf("%d %d", &x, &y);
swap(&x, &y);
printf("%d %d\\n", x, y);`,void 0,`void swap(int *a, int *b) {

}

`),me(`int x, y;
scanf("%d %d", &x, &y);
swap(&x, &y);
printf("%d %d\\n", x, y);`,void 0,`void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

`),[["1 2","2 1"],["-5 10","10 -5"],["0 99","99 0"]]),Te("c20",3,"Topper of the class","Read `n` (up to 50), then for every student a name without spaces and the marks. Print the name of the student with the highest marks. If two are equal, print the one who comes first.","Make a `struct` with a name and marks, and keep the position of the best so far. Use `>`, not `>=`.",`#include <stdio.h>

struct student {
    char name[30];
    int marks;
};

int main(void) {
    struct student s[50];

    return 0;
}
`,`#include <stdio.h>

struct student {
    char name[30];
    int marks;
};

int main(void) {
    struct student s[50];
    int n, i, best = 0;
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%29s %d", s[i].name, &s[i].marks);
    for (i = 1; i < n; i++) if (s[i].marks > s[best].marks) best = i;
    printf("%s\\n", s[best].name);
    return 0;
}
`,[[`3
Asha 82
Ravi 67
Meena 91`,"Meena"],[`2
John 50
Sara 50`,"John"],[`1
Zoya 0`,"Zoya"],[`4
A 10
B 40
C 40
D 39`,"B"]])];var Se=(n,e,t,a,s,r,l,c)=>({id:n,lang:"cpp",lv:e,t,d:a,hint:s,start:r||`#include <iostream>
using namespace std;

int main() {

    return 0;
}
`,sol:l,tests:c.map(([h,d])=>({stdin:h,want:d}))}),oe=(n,e=`#include <iostream>
`,t="")=>`${e}using namespace std;

${t}int main() {
${n.split(`
`).map(a=>a&&"    "+a).join(`
`)}
    return 0;
}
`;var Go=`#include <iostream>
#include <vector>
`,hi=[Se("cpp01",1,"Fence around a garden","Read the length and width of a garden as whole numbers and print how long the fence around it is.","The fence is `2 * (length + width)`.",oe(`int length, width;
cin >> length >> width;
// print the answer here
`),oe(`int length, width;
cin >> length >> width;
cout << 2 * (length + width) << endl;`),[["5 3","16"],["10 10","40"],["1 1","4"],["120 80","400"]]),Se("cpp02",1,"Shopping bill","Read the price of one item as a decimal number, then how many are bought. Print the total with exactly **two** digits after the point.","`cout << fixed << setprecision(2) << total;` needs `#include <iomanip>`.",oe(`double price;
int count;
cin >> price >> count;
// print the total here
`,`#include <iostream>
#include <iomanip>
`),oe(`double price;
int count;
cin >> price >> count;
cout << fixed << setprecision(2) << price * count << endl;`,`#include <iostream>
#include <iomanip>
`),[["49.5 2","99.00"],["10 3","30.00"],["0.25 5","1.25"],["99.99 10","999.90"]]),Se("cpp03",1,"Leap year","Read a year and print `Yes` if it is a leap year, otherwise `No`. A year is a leap year if it can be divided by 4, but not by 100, unless it can also be divided by 400.","Join the conditions: `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`.",null,oe(`int y;
cin >> y;
if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) cout << "Yes" << endl;
else cout << "No" << endl;`),[["2024","Yes"],["2026","No"],["1900","No"],["2000","Yes"],["2100","No"]]),Se("cpp04",1,"Sum of even numbers","Read `n` and print the sum of all even numbers from 1 to n.","Start at 2 and add 2 in each turn: `i += 2`.",null,oe(`int n, sum = 0;
cin >> n;
for (int i = 2; i <= n; i += 2) sum += i;
cout << sum << endl;`),[["10","30"],["7","12"],["1","0"],["100","2550"]]),Se("cpp05",1,"Number staircase","Read `n` and print rows of digits: `1`, then `12`, then `123`, up to row `n` (at most 9).","The inner loop prints the numbers from 1 to `i`.",null,oe(`int n;
cin >> n;
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) cout << j;
    cout << endl;
}`),[3,1,5,9].map(n=>[String(n),Array.from({length:n},(e,t)=>"123456789".slice(0,t+1)).join(`
`)])),Se("cpp06",2,"Perfect number","A number is perfect when it equals the sum of its smaller divisors: 6 = 1 + 2 + 3. Write `bool is_perfect(int n)`. The program prints `Yes` or `No`.","Add every `d` below `n` for which `n % d == 0`. 1 is not perfect.",oe(`int n;
cin >> n;
cout << (is_perfect(n) ? "Yes" : "No") << endl;`,void 0,`bool is_perfect(int n) {
    return false;
}

`),oe(`int n;
cin >> n;
cout << (is_perfect(n) ? "Yes" : "No") << endl;`,void 0,`bool is_perfect(int n) {
    int sum = 0;
    for (int d = 1; d < n; d++) if (n % d == 0) sum += d;
    return n > 1 && sum == n;
}

`),[["6","Yes"],["10","No"],["28","Yes"],["1","No"],["496","Yes"],["497","No"]]),Se("cpp07",1,"Swap with references","Complete `exchange` so that it swaps the two variables of `main`. You need to change its parameters too. Do not change `main`.","Put `&` after both types: `int &a, int &b`.",oe(`int x, y;
cin >> x >> y;
exchange(x, y);
cout << x << " " << y << endl;`,void 0,`void exchange(int a, int b) {

}

`),oe(`int x, y;
cin >> x >> y;
exchange(x, y);
cout << x << " " << y << endl;`,void 0,`void exchange(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

`),[["1 2","2 1"],["-5 10","10 -5"],["0 99","99 0"]]),Se("cpp08",2,"Second largest","Read `n`, then `n` whole numbers. Print the second largest **different** value, or `None` if there is none.","Sort the vector, then go back from the end until a value is smaller than the largest.",null,oe(`int n;
cin >> n;
vector<int> v(n);
for (int &x : v) cin >> x;
sort(v.begin(), v.end());
for (int i = n - 1; i >= 0; i--) {
    if (v[i] < v[n - 1]) {
        cout << v[i] << endl;
        return 0;
    }
}
cout << "None" << endl;`,`#include <iostream>
#include <algorithm>
#include <vector>
`),[[`5
3 9 1 7 4`,"7"],[`4
8 8 5 8`,"5"],[`3
2 2 2`,"None"],[`1
4`,"None"],[`3
-5 -2 -9`,"-5"]]),Se("cpp09",2,"Turn the list","Read `n`, then `n` whole numbers, then `k`. Move the first `k` numbers to the end, one after another, and print the list on one line with spaces. `k` can be larger than `n`.","The new item at place `i` is the old one at `(i + k) % n`.",null,oe(`int n, k;
cin >> n;
vector<int> v(n);
for (int &x : v) cin >> x;
cin >> k;
for (int i = 0; i < n; i++) cout << v[(i + k) % n] << " ";
cout << endl;`,Go),[[`5
1 2 3 4 5
2`,"3 4 5 1 2"],[`3
7 8 9
0`,"7 8 9"],[`4
1 2 3 4
5`,"2 3 4 1"],[`1
6
10`,"6"]]),Se("cpp10",2,"Palindrome sentence","Read a line of text and print `Yes` if it reads the same backwards, without counting spaces and capital letters. Otherwise print `No`.","Read it with `getline`. Build a second string with only the letters, in small form with `tolower`.",null,oe(`string line, s;
getline(cin, line);
for (char c : line) if (c != ' ') s += tolower(c);
string back(s.rbegin(), s.rend());
cout << (s == back ? "Yes" : "No") << endl;`,`#include <iostream>
#include <cctype>
#include <string>
`),[["Never odd or even","Yes"],["Hello world","No"],["Nitin","Yes"],["a","Yes"],["Was it a rat I saw","Yes"],["ab ab","No"]]),Se("cpp11",2,"Longest word","Read a line of words separated by spaces and print the longest word. If two are equal, print the first.","A `stringstream` splits a line into words: `while (in >> word)`.",null,oe(`string line, word, best;
getline(cin, line);
stringstream in(line);
while (in >> word) if (word.length() > best.length()) best = word;
cout << best << endl;`,`#include <iostream>
#include <sstream>
#include <string>
`),[["I love programming","programming"],["one two six","one"],["Ibtidaa","Ibtidaa"],["a bb ccc dd","ccc"]]),Se("cpp12",2,"A class for rectangles","Complete the class `Rectangle`: a constructor with width and height, and the functions `area()` and `perimeter()`. Do not change `main`.","The constructor can be `Rectangle(int w, int h) : width(w), height(h) {}`.",oe(`int w, h;
cin >> w >> h;
Rectangle r(w, h);
cout << r.area() << " " << r.perimeter() << endl;`,void 0,`class Rectangle {
private:
    int width, height;

public:
    // write the constructor, area() and perimeter() here
};

`),oe(`int w, h;
cin >> w >> h;
Rectangle r(w, h);
cout << r.area() << " " << r.perimeter() << endl;`,void 0,`class Rectangle {
private:
    int width, height;

public:
    Rectangle(int w, int h) : width(w), height(h) {}
    int area() const { return width * height; }
    int perimeter() const { return 2 * (width + height); }
};

`),[["3 4","12 14"],["1 1","1 4"],["10 25","250 70"]]),Se("cpp13",3,"Pay day","An `Employee` earns the salary. Write a class `Manager` that is derived from `Employee`, also has a bonus, and earns salary plus bonus. The input is `E salary` or `M salary bonus`. Do not change `main`.","Use `class Manager : public Employee`, and `int pay() const override`.",oe(`char kind;
int salary, bonus;
Employee *e;
cin >> kind >> salary;
if (kind == 'M') {
    cin >> bonus;
    e = new Manager(salary, bonus);
} else {
    e = new Employee(salary);
}
cout << e->pay() << endl;
delete e;`,void 0,`class Employee {
protected:
    int salary;
public:
    Employee(int s) : salary(s) {}
    virtual int pay() const { return salary; }
    virtual ~Employee() {}
};

// write the class Manager here

`),oe(`char kind;
int salary, bonus;
Employee *e;
cin >> kind >> salary;
if (kind == 'M') {
    cin >> bonus;
    e = new Manager(salary, bonus);
} else {
    e = new Employee(salary);
}
cout << e->pay() << endl;
delete e;`,void 0,`class Employee {
protected:
    int salary;
public:
    Employee(int s) : salary(s) {}
    virtual int pay() const { return salary; }
    virtual ~Employee() {}
};

class Manager : public Employee {
    int bonus;
public:
    Manager(int s, int b) : Employee(s), bonus(b) {}
    int pay() const override { return salary + bonus; }
};

`),[["M 50000 8000","58000"],["E 30000","30000"],["M 1000 0","1000"],["E 0","0"]]),Se("cpp14",3,"Adding points","Complete the class `Point` with `operator+`, which adds both parts, and `operator==`. Do not change `main`.","Inside the class: `Point operator+(const Point &o) const { return Point(x + o.x, y + o.y); }`.",oe(`int a, b, c, d;
cin >> a >> b >> c >> d;
Point p(a, b), q(c, d);
Point r = p + q;
cout << r.x << " " << r.y << " " << (p == q ? "same" : "different") << endl;`,void 0,`class Point {
public:
    int x, y;
    Point(int x, int y) : x(x), y(y) {}
    // write operator+ and operator== here
};

`),oe(`int a, b, c, d;
cin >> a >> b >> c >> d;
Point p(a, b), q(c, d);
Point r = p + q;
cout << r.x << " " << r.y << " " << (p == q ? "same" : "different") << endl;`,void 0,`class Point {
public:
    int x, y;
    Point(int x, int y) : x(x), y(y) {}
    Point operator+(const Point &o) const { return Point(x + o.x, y + o.y); }
    bool operator==(const Point &o) const { return x == o.x && y == o.y; }
};

`),[["1 2 3 4","4 6 different"],["5 5 5 5","10 10 same"],["-1 0 1 0","0 0 different"]]),Se("cpp15",3,"Reverse a linked list","Complete `reverse_list` so that it turns the linked list around and returns the new first node. Do not change the rest.","Go through the list with three pointers: the one before, the current one, and the next one.",oe(`int n;
cin >> n;
Node *head = nullptr, *last = nullptr;
for (int i = 0; i < n; i++) {
    Node *p = new Node;
    cin >> p->value;
    p->next = nullptr;
    if (last) last->next = p;
    else head = p;
    last = p;
}
for (Node *p = reverse_list(head); p; p = p->next) cout << p->value << " ";
cout << endl;`,void 0,`struct Node {
    int value;
    Node *next;
};

Node *reverse_list(Node *head) {
    return head;
}

`),oe(`int n;
cin >> n;
Node *head = nullptr, *last = nullptr;
for (int i = 0; i < n; i++) {
    Node *p = new Node;
    cin >> p->value;
    p->next = nullptr;
    if (last) last->next = p;
    else head = p;
    last = p;
}
for (Node *p = reverse_list(head); p; p = p->next) cout << p->value << " ";
cout << endl;`,void 0,`struct Node {
    int value;
    Node *next;
};

Node *reverse_list(Node *head) {
    Node *before = nullptr;
    while (head) {
        Node *next = head->next;
        head->next = before;
        before = head;
        head = next;
    }
    return before;
}

`),[[`4
1 2 3 4`,"4 3 2 1"],[`2
9 -9`,"-9 9"],[`5
5 5 1 5 5`,"5 5 1 5 5"],[`3
10 20 30`,"30 20 10"]]),Se("cpp16",2,"One function for every type","Write a template function `largest` that takes a `vector<T>` and returns its largest item. `main` uses it for whole numbers and for words.","It begins with `template <typename T>` and then `T largest(const vector<T> &v)`.",oe(`int n;
cin >> n;
vector<int> numbers(n);
for (int &x : numbers) cin >> x;
vector<string> words(n);
for (string &w : words) cin >> w;
cout << largest(numbers) << " " << largest(words) << endl;`,`#include <iostream>
#include <string>
#include <vector>
`,`// write the template function here

`),oe(`int n;
cin >> n;
vector<int> numbers(n);
for (int &x : numbers) cin >> x;
vector<string> words(n);
for (string &w : words) cin >> w;
cout << largest(numbers) << " " << largest(words) << endl;`,`#include <iostream>
#include <string>
#include <vector>
`,`template <typename T>
T largest(const vector<T> &v) {
    T best = v[0];
    for (const T &x : v) if (x > best) best = x;
    return best;
}

`),[[`3
4 9 2
pear mango apple`,"9 pear"],[`1
-3
zebra`,"-3 zebra"],[`2
0 0
b a`,"0 b"]]),Se("cpp17",2,"Count the words","Read words until the input ends. Print every different word with its count, one on each line, in alphabetical order, like `cat 2`.","A `map<string, int>` sorts the words by itself. Read with `while (cin >> word)`.",null,oe(`map<string, int> count;
string word;
while (cin >> word) count[word]++;
for (auto &[w, n] : count) cout << w << " " << n << endl;`,`#include <iostream>
#include <map>
#include <string>
`),[["dog cat dog",`cat 1
dog 2`],[`b a
a b
c`,`a 2
b 2
c 1`],["one","one 1"],["x x x x","x 4"]]),Se("cpp18",3,"Result list","Read `n`, then `n` lines with a name and marks. Print the names from the highest marks to the lowest, one on each line. For equal marks, the name that comes first in the alphabet is first.","Give `sort` a lambda that compares marks first, and names when the marks are equal.",null,oe(`int n;
cin >> n;
vector<pair<string, int>> v(n);
for (auto &p : v) cin >> p.first >> p.second;
sort(v.begin(), v.end(), [](const pair<string, int> &a, const pair<string, int> &b) {
    if (a.second != b.second) return a.second > b.second;
    return a.first < b.first;
});
for (auto &p : v) cout << p.first << endl;`,`#include <iostream>
#include <algorithm>
#include <string>
#include <vector>
`),[[`3
Asha 82
Ravi 67
Meena 91`,`Meena
Asha
Ravi`],[`3
Zoya 50
Ali 50
John 60`,`John
Ali
Zoya`],[`1
Sara 0`,"Sara"]]),Se("cpp19",3,"Balanced brackets","Read one word made of `( ) [ ] { }` and print `Yes` if every bracket is closed in the right order, otherwise `No`.","Push every opening bracket on a stack. A closing one must fit the top.",null,oe(`string s;
cin >> s;
stack<char> open;
bool ok = true;
for (char c : s) {
    if (c == '(' || c == '[' || c == '{') {
        open.push(c);
    } else {
        char need = c == ')' ? '(' : c == ']' ? '[' : '{';
        if (open.empty() || open.top() != need) { ok = false; break; }
        open.pop();
    }
}
cout << (ok && open.empty() ? "Yes" : "No") << endl;`,`#include <iostream>
#include <stack>
#include <string>
`),[["()[]{}","Yes"],["([)]","No"],["((","No"],[")","No"],["{[()()]}","Yes"]]),Se("cpp20",2,"Safe division",'Complete `divide`: it returns `a / b`, but **throws** `invalid_argument("cannot divide by zero")` when `b` is 0. Do not change `main`.','`throw invalid_argument("...");` belongs before the division. It needs `#include <stdexcept>`.',oe(`int a, b;
cin >> a >> b;
try {
    cout << divide(a, b) << endl;
} catch (const invalid_argument &e) {
    cout << "Error: " << e.what() << endl;
}`,`#include <iostream>
#include <stdexcept>
`,`int divide(int a, int b) {
    return 0;
}

`),oe(`int a, b;
cin >> a >> b;
try {
    cout << divide(a, b) << endl;
} catch (const invalid_argument &e) {
    cout << "Error: " << e.what() << endl;
}`,`#include <iostream>
#include <stdexcept>
`,`int divide(int a, int b) {
    if (b == 0) throw invalid_argument("cannot divide by zero");
    return a / b;
}

`),[["20 4","5"],["7 0","Error: cannot divide by zero"],["-9 3","-3"],["0 5","0"]])];var ci=(n,e)=>n.split(`
`).map(t=>t&&" ".repeat(e)+t).join(`
`),Yo="import java.util.Scanner;",pn="import java.util.*;",te=(n,{inc:e=Yo,more:t="",after:a=""}={})=>`${e}

public class Main {
${t?ci(t,4)+`

`:""}    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
${ci(n,8)}
    }
}
${a?`
`+a+`
`:""}`,Ae=(n,e,t,a,s,r,l,c)=>({id:n,lang:"java",lv:e,t,d:a,hint:s,start:r||te(`
`),sol:l,tests:c.map(([h,d])=>({stdin:h,want:d}))}),la=`int n = in.nextInt();
int[] a = new int[n];
for (int i = 0; i < n; i++) {
    a[i] = in.nextInt();
}
`,di=[Ae("java01",1,"Age in days","Read an age in years and print how many days that is. Count every year with 365 days.","`int years = in.nextInt();` and then print `years * 365`.",te(`int years = in.nextInt();
// print the answer here`),te(`int years = in.nextInt();
System.out.println(years * 365);`),[["1","365"],["19","6935"],["0","0"],["80","29200"]]),Ae("java02",1,"Average of three","Read three whole numbers and print their average with exactly **two** digits after the point.",'Divide by `3.0`, not by `3`, and print with `System.out.printf("%.2f%n", average);`.',null,te(`int a = in.nextInt();
int b = in.nextInt();
int c = in.nextInt();
System.out.printf("%.2f%n", (a + b + c) / 3.0);`),[["1 2 3","2.00"],["10 10 11","10.33"],["0 0 1","0.33"],["-4 -5 -9","-6.00"]]),Ae("java03",1,"Seconds on a clock","Read a number of seconds and print it as hours, minutes and seconds, like `1:02:05`. Minutes and seconds always have two digits.","Hours are `s / 3600`, minutes `s % 3600 / 60`. The pattern `%02d` fills up with a zero.",null,te(`int s = in.nextInt();
System.out.printf("%d:%02d:%02d%n", s / 3600, s % 3600 / 60, s % 60);`),[["3725","1:02:05"],["59","0:00:59"],["0","0:00:00"],["86399","23:59:59"],["36000","10:00:00"]]),Ae("java04",1,"Grade of an exam","Read the marks from 0 to 100 and print the grade: `A` from 90, `B` from 75, `C` from 50, and `F` below that.","Ask for the highest grade first and go down with `else if`.",null,te(`int marks = in.nextInt();
if (marks >= 90) System.out.println("A");
else if (marks >= 75) System.out.println("B");
else if (marks >= 50) System.out.println("C");
else System.out.println("F");`),[["95","A"],["90","A"],["89","B"],["75","B"],["50","C"],["49","F"],["0","F"]]),Ae("java05",1,"Multiplication table","Read a number and print its table from 1 to 10, one line each, like `7 x 1 = 7`.","Use a `for` loop from 1 to 10 and join the text with `+`.",null,te(`int n = in.nextInt();
for (int i = 1; i <= 10; i++) {
    System.out.println(n + " x " + i + " = " + n * i);
}`),[7,1,12].map(n=>[String(n),Array.from({length:10},(e,t)=>`${n} x ${t+1} = ${n*(t+1)}`).join(`
`)])),Ae("java06",2,"Sum of digits","Read a whole number from 0 up to a million million and print the sum of its digits.","Read it with `nextLong()`. `n % 10` is the last digit, and `n /= 10` removes it.",null,te(`long n = in.nextLong();
long sum = 0;
while (n > 0) {
    sum += n % 10;
    n /= 10;
}
System.out.println(sum);`),[["1234","10"],["0","0"],["999999999999","108"],["1000000000000","1"],["50607","18"]]),Ae("java07",2,"Prime number","Write the method `static boolean isPrime(int n)`. The program prints `Yes` or `No`.","Numbers below 2 are not prime. Try every `d` with `d * d <= n`.",te(`int n = in.nextInt();
System.out.println(isPrime(n) ? "Yes" : "No");`,{more:`static boolean isPrime(int n) {
    return false;
}`}),te(`int n = in.nextInt();
System.out.println(isPrime(n) ? "Yes" : "No");`,{more:`static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`}),[["7","Yes"],["1","No"],["2","Yes"],["9","No"],["7919","Yes"],["7917","No"]]),Ae("java08",2,"Factorial with recursion","Write the method `static long factorial(int n)` that calls itself. n is from 0 to 20, and the factorial of 0 is 1.","Return 1 for `n <= 1`. In all other cases return `n * factorial(n - 1)`.",te("System.out.println(factorial(in.nextInt()));",{more:`static long factorial(int n) {
    return 0;
}`}),te("System.out.println(factorial(in.nextInt()));",{more:`static long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`}),[["5","120"],["0","1"],["1","1"],["13","6227020800"],["20","2432902008176640000"]]),Ae("java09",1,"Largest and smallest","Read `n`, then `n` whole numbers. Print the largest and the smallest on one line, with a space between them.","Begin with `max = a[0]` and `min = a[0]`, then look at every item.",te(la+"// your code"),te(la+`int max = a[0], min = a[0];
for (int x : a) {
    if (x > max) max = x;
    if (x < min) min = x;
}
System.out.println(max + " " + min);`),[[`5
3 9 1 7 4`,"9 1"],[`1
6`,"6 6"],[`3
-5 -2 -9`,"-2 -9"],[`4
0 0 0 0`,"0 0"]]),Ae("java10",1,"Backwards","Read `n`, then `n` whole numbers. Print them from the last to the first on one line, with spaces.","Let the loop start at `n - 1` and count down with `i--`.",te(la+"// your code"),te(la+`for (int i = n - 1; i >= 0; i--) {
    System.out.print(a[i] + " ");
}`),[[`4
1 2 3 4`,"4 3 2 1"],[`1
9`,"9"],[`3
-1 0 1`,"1 0 -1"]]),Ae("java11",1,"Count the vowels","Read a line of text and print how many vowels (a, e, i, o, u) it has. Capital letters count too.",'Turn the line into small letters first. `"aeiou".indexOf(c) >= 0` is true for a vowel.',te(`String line = in.nextLine();
// your code`),te(`String line = in.nextLine().toLowerCase();
int count = 0;
for (char c : line.toCharArray()) {
    if ("aeiou".indexOf(c) >= 0) count++;
}
System.out.println(count);`),[["Programming","3"],["I love Java","5"],["rhythm","0"],["AEIOU","5"]]),Ae("java12",2,"Palindrome","Read a word and print `Yes` if it reads the same backwards, otherwise `No`. Capital and small letters count as equal.","Turn it around with `new StringBuilder(word).reverse().toString()` and compare with `equals`.",null,te(`String word = in.next().toLowerCase();
String back = new StringBuilder(word).reverse().toString();
System.out.println(word.equals(back) ? "Yes" : "No");`),[["madam","Yes"],["Nitin","Yes"],["java","No"],["x","Yes"],["abca","No"]]),Ae("java13",2,"A class for an account","Complete the class `Account`: `deposit` adds money, `withdraw` takes money away only if there is enough, and `getBalance` tells the balance. Do not change `main`.","Keep a `private int balance = 0;`. In `withdraw`, check `amount <= balance` first.",te(`Account a = new Account();
a.deposit(in.nextInt());
a.withdraw(in.nextInt());
System.out.println(a.getBalance());`,{after:`class Account {
    // your code
}`}),te(`Account a = new Account();
a.deposit(in.nextInt());
a.withdraw(in.nextInt());
System.out.println(a.getBalance());`,{after:`class Account {
    private int balance = 0;

    void deposit(int amount) {
        balance += amount;
    }

    void withdraw(int amount) {
        if (amount <= balance) balance -= amount;
    }

    int getBalance() {
        return balance;
    }
}`}),[["500 120","380"],["100 200","100"],["50 50","0"],["0 1","0"]]),Ae("java14",2,"A square is a rectangle","The class `Rectangle` is ready. Write a class `Square` that extends it and needs only one side. Do not change the rest.","The constructor is `Square(int side)`, and its first line is `super(side, side);`.",te(`Rectangle r = new Square(in.nextInt());
System.out.println(r.area() + " " + r.perimeter());`,{after:`class Rectangle {
    private final int width, height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    int area() {
        return width * height;
    }

    int perimeter() {
        return 2 * (width + height);
    }
}

// write the class Square here`}),te(`Rectangle r = new Square(in.nextInt());
System.out.println(r.area() + " " + r.perimeter());`,{after:`class Rectangle {
    private final int width, height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    int area() {
        return width * height;
    }

    int perimeter() {
        return 2 * (width + height);
    }
}

class Square extends Rectangle {
    Square(int side) {
        super(side, side);
    }
}`}),[["4","16 16"],["1","1 4"],["25","625 100"]]),Ae("java15",3,"Pay day","Write two classes that implement the interface `Payable`. `Employee` gets a monthly salary, and `Freelancer` gets hours times rate. The input is `E salary` or `F hours rate`. Do not change `main`.","Each class keeps its values in fields, and each has its own `public int pay()`.",te(`Payable p;
if (in.next().equals("E")) {
    p = new Employee(in.nextInt());
} else {
    p = new Freelancer(in.nextInt(), in.nextInt());
}
System.out.println(p.pay());`,{after:`interface Payable {
    int pay();
}

// write the classes Employee and Freelancer here`}),te(`Payable p;
if (in.next().equals("E")) {
    p = new Employee(in.nextInt());
} else {
    p = new Freelancer(in.nextInt(), in.nextInt());
}
System.out.println(p.pay());`,{after:`interface Payable {
    int pay();
}

class Employee implements Payable {
    private final int salary;

    Employee(int salary) {
        this.salary = salary;
    }

    public int pay() {
        return salary;
    }
}

class Freelancer implements Payable {
    private final int hours, rate;

    Freelancer(int hours, int rate) {
        this.hours = hours;
        this.rate = rate;
    }

    public int pay() {
        return hours * rate;
    }
}`}),[["E 30000","30000"],["F 40 250","10000"],["E 0","0"],["F 0 500","0"]]),Ae("java16",2,"Not every text is a number","Read one word. If it is a whole number, print its double. If not, print `Not a number`. The program must not stop with an exception.","Put `Integer.parseInt(word)` into a `try` and catch `NumberFormatException`.",te(`String word = in.next();
// your code`),te(`String word = in.next();
try {
    System.out.println(Integer.parseInt(word) * 2);
} catch (NumberFormatException e) {
    System.out.println("Not a number");
}`),[["21","42"],["abc","Not a number"],["-5","-10"],["12x","Not a number"],["3.5","Not a number"]]),Ae("java17",2,"Without repeats","Read `n`, then `n` words. Print every word only once, in the order in which it came first, one on each line.","Add a word to an `ArrayList` only if `!list.contains(word)`. A `LinkedHashSet` does this by itself.",te(`
`,{inc:pn}),te(`int n = in.nextInt();
List<String> list = new ArrayList<>();
for (int i = 0; i < n; i++) {
    String w = in.next();
    if (!list.contains(w)) list.add(w);
}
for (String w : list) System.out.println(w);`,{inc:pn}),[[`5
red blue red green blue`,`red
blue
green`],[`1
one`,"one"],[`3
x x x`,"x"],[`4
d c b a`,`d
c
b
a`]]),Ae("java18",2,"Count the words","Read words until the input ends. Print every different word with its count, one on each line, in alphabetical order, like `cat 2`.","A `TreeMap<String, Integer>` is sorted by itself. Read with `while (in.hasNext())`.",te(`
`,{inc:pn}),te(`Map<String, Integer> count = new TreeMap<>();
while (in.hasNext()) {
    String w = in.next();
    count.put(w, count.getOrDefault(w, 0) + 1);
}
for (var e : count.entrySet()) System.out.println(e.getKey() + " " + e.getValue());`,{inc:pn}),[["dog cat dog",`cat 1
dog 2`],[`b a
a b
c`,`a 2
b 2
c 1`],["one","one 1"],["x x x x","x 4"]]),Ae("java19",3,"A pair of anything","Write a generic class `Pair<A, B>` with a constructor, `getFirst()`, `getSecond()` and `swap()`, which gives a new `Pair<B, A>`. Do not change `main`.","`Pair<B, A> swap() { return new Pair<>(second, first); }`",te(`Pair<String, Integer> p = new Pair<>(in.next(), in.nextInt());
Pair<Integer, String> q = p.swap();
int number = q.getFirst();
System.out.println(number + 1 + " " + q.getSecond() + " " + p.getFirst().length());`,{after:"// write the class Pair here"}),te(`Pair<String, Integer> p = new Pair<>(in.next(), in.nextInt());
Pair<Integer, String> q = p.swap();
int number = q.getFirst();
System.out.println(number + 1 + " " + q.getSecond() + " " + p.getFirst().length());`,{after:`class Pair<A, B> {
    private final A first;
    private final B second;

    Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    A getFirst() {
        return first;
    }

    B getSecond() {
        return second;
    }

    Pair<B, A> swap() {
        return new Pair<>(second, first);
    }
}`}),[["Asha 19","20 Asha 4"],["x 0","1 x 1"],["Meena -5","-4 Meena 5"]]),Ae("java20",3,"Merit list","Read `n`, then `n` lines with a name and marks. Print the names of all who have at least 40 marks, from the highest marks to the lowest, one on each line. For equal marks, the name that comes first in the alphabet is first. If nobody passed, print `Nobody`.","Sort with `Comparator.comparing(Student::marks).reversed().thenComparing(Student::name)`, or with a lambda.",te(`int n = in.nextInt();
List<Student> list = new ArrayList<>();
for (int i = 0; i < n; i++) {
    list.add(new Student(in.next(), in.nextInt()));
}
// your code`,{inc:pn,after:"record Student(String name, int marks) { }"}),te(`int n = in.nextInt();
List<Student> list = new ArrayList<>();
for (int i = 0; i < n; i++) {
    list.add(new Student(in.next(), in.nextInt()));
}
List<String> names = list.stream()
        .filter(s -> s.marks() >= 40)
        .sorted(Comparator.comparing(Student::marks).reversed().thenComparing(Student::name))
        .map(Student::name)
        .toList();
if (names.isEmpty()) System.out.println("Nobody");
else names.forEach(System.out::println);`,{inc:pn,after:"record Student(String name, int marks) { }"}),[[`4
Asha 82
Ravi 35
Meena 91
John 40`,`Meena
Asha
John`],[`3
Zoya 50
Ali 50
Bina 50`,`Ali
Bina
Zoya`],[`2
A 10
B 39`,"Nobody"],[`1
Sara 100`,"Sara"]])];var $e=(n,e,t,a,s,r,l,c)=>({id:n,lang:"ts",lv:e,t,d:a,hint:s,start:r,sol:l,tests:c}),Ne=(n,e)=>e.map(([t,a])=>({fn:n,args:t,want:a})),He=(n,e,t)=>({use:[n],say:e,types:t}),wt=n=>`// @ts-expect-error
${n}`,ui=[$e("ts01",1,"Say hello",'Write the types of the parameter and of the answer, and return `"Namaste, NAME!"`.',"Use backticks: `` `Namaste, ${name}!` ``. The type of a text is `string`.",`function greet(name) {
  // your code
}
`,"function greet(name: string): string {\n  return `Namaste, ${name}!`;\n}\n",[...Ne("greet",[[["Asha"],"Namaste, Asha!"],[["Zoya"],"Namaste, Zoya!"],[[""],"Namaste, !"]]),He("greet","It gives back a string",`const a: string = greet("x");
const b: Parameters<typeof greet> = ["x"];
`+wt("greet(5);"))]),$e("ts02",1,"Price with tax","Return the price with the tax added. For 200 and 18 percent the answer is 236.","The tax is `price * percent / 100`.",`function withTax(price: number, percent: number): number {
  return price;
}
`,`function withTax(price: number, percent: number): number {
  return price + (price * percent) / 100;
}
`,Ne("withTax",[[[200,18],236],[[100,5],105],[[0,18],0],[[49.5,12],55.44],[[80,0],80]])),$e("ts03",1,"Sum of two inputs","Read two numbers, one per line, and print their sum. This is a whole program, so use `prompt` and `console.log`.","`Number(prompt())` reads one number.",`const a = Number(prompt());
// read the second number and print the sum
`,`const a = Number(prompt());
const b = Number(prompt());
console.log(a + b);
`,[[`4
5`,"9"],[`-3
3`,"0"],[`2.5
1`,"3.5"],[`100
250`,"350"]].map(([n,e])=>({stdin:n,want:e}))),$e("ts04",1,"Grade of an exam",'Return the grade for marks from 0 to 100: `"A"` from 90, `"B"` from 75, `"C"` from 50, and `"F"` below that.',"Ask for the highest grade first.",`function grade(marks: number): string {
  return "";
}
`,`function grade(marks: number): string {
  if (marks >= 90) return "A";
  if (marks >= 75) return "B";
  if (marks >= 50) return "C";
  return "F";
}
`,Ne("grade",[[[95],"A"],[[90],"A"],[[89],"B"],[[75],"B"],[[50],"C"],[[49],"F"],[[0],"F"]])),$e("ts05",1,"Countdown",'Return the numbers from `n` down to 1 and then `Go!`, with spaces between them. For 3 it is `"3 2 1 Go!"`.','Start with an empty text and add `i + " "` in a loop that counts down.',`function countdown(n: number): string {
  return "";
}
`,`function countdown(n: number): string {
  let out = "";
  for (let i = n; i >= 1; i--) out += i + " ";
  return out + "Go!";
}
`,Ne("countdown",[[[3],"3 2 1 Go!"],[[1],"1 Go!"],[[0],"Go!"],[[6],"6 5 4 3 2 1 Go!"]])),$e("ts06",1,"Area with one or two sides","Return the area of a rectangle. The second side is **optional**. If it is missing, the shape is a square.","Write `height?: number` or give it a default: `height = width`.",`function area(width: number, height: number): number {
  return width * height;
}
`,`function area(width: number, height = width): number {
  return width * height;
}
`,[...Ne("area",[[[3,4],12],[[5],25],[[2.5,2],5],[[7,0],0],[[1],1]]),He("area","It can be called with one number","const a: number = area(3);")]),$e("ts07",1,"Average, or nothing","Return the average of the list. An empty list has no average, so return `null` for it, and say so in the type of the answer.","The type is `number | null`. Check `nums.length === 0` first.",`function average(nums: number[]): number {
  return 0;
}
`,`function average(nums: number[]): number | null {
  if (nums.length === 0) return null;
  let sum = 0;
  for (const n of nums) sum += n;
  return sum / nums.length;
}
`,[...Ne("average",[[[[1,2,3]],2],[[[]],null],[[[5]],5],[[[1,2]],1.5],[[[-2,2]],0]]),He("average","The type says that it can be null",`const a: number | null = average([1]);
`+wt("const b: number = average([1]);"))]),$e("ts08",2,"Who passed","Every student is `{ name, marks }`. Write an interface `Student`, and return the **names** of all who have 40 marks or more.","First `filter`, then `map` to the names. The parameter has the type `Student[]`.",`function passed(list) {
  return [];
}
`,`interface Student {
  name: string;
  marks: number;
}

function passed(list: Student[]): string[] {
  return list.filter((s) => s.marks >= 40).map((s) => s.name);
}
`,[...Ne("passed",[[[[{name:"Asha",marks:91},{name:"Ravi",marks:39},{name:"Zoya",marks:40}]],["Asha","Zoya"]],[[[]],[]],[[[{name:"Om",marks:5}]],[]]]),He("passed","It wants students and gives texts",`const a: string[] = passed([{ name: "x", marks: 1 }]);
`+wt('passed([{ name: "x" }]);'))]),$e("ts09",2,"Show an id",'An id is a number or a text. Write numbers with at least four digits, so 42 becomes `"0042"`. Write texts in capital letters.','Ask `typeof id === "number"`. `String(id).padStart(4, "0")` fills up with zeros.',`function showId(id: string | number): string {
  return id;
}
`,`function showId(id: string | number): string {
  if (typeof id === "number") return String(id).padStart(4, "0");
  return id.toUpperCase();
}
`,Ne("showId",[[[42],"0042"],[["a70b"],"A70B"],[[12345],"12345"],[[0],"0000"],[["7"],"7"]])),$e("ts10",2,"Traffic light",'Write a type `Light` that allows only `"red"`, `"green"` and `"yellow"`, and use it for the parameter and the answer. Return the next light: red, green, yellow, and red again.','`type Light = "red" | "green" | "yellow";` and then a `switch`.',`function next(light: string): string {
  return light;
}
`,`type Light = "red" | "green" | "yellow";

function next(light: Light): Light {
  switch (light) {
    case "red": return "green";
    case "green": return "yellow";
    case "yellow": return "red";
  }
}
`,[...Ne("next",[[["red"],"green"],[["green"],"yellow"],[["yellow"],"red"]]),He("next","Only the three lights are allowed",wt('next("blue");')),He("next","The answer is one of the three",'const a: "red" | "green" | "yellow" = next("red");')]),$e("ts11",2,"City of a person",'The address and the city in it may both be missing. Return the city, or `"unknown"`.','`p.address?.city ?? "unknown"`',`interface Person {
  name: string;
  address?: { city?: string; pin?: string };
}

function cityOf(p: Person): string {
  return p.address.city;
}
`,`interface Person {
  name: string;
  address?: { city?: string; pin?: string };
}

function cityOf(p: Person): string {
  return p.address?.city ?? "unknown";
}
`,Ne("cityOf",[[[{name:"Asha",address:{city:"Pune"}}],"Pune"],[[{name:"Ravi"}],"unknown"],[[{name:"Om",address:{pin:"411001"}}],"unknown"],[[{name:"Zoya",address:{}}],"unknown"]])),$e("ts12",2,"Area of any shape",'A shape has a `kind`: a `"circle"` has a `radius`, a `"rect"` has `width` and `height`, and a `"triangle"` has `base` and `height`. Complete the type `Shape` and return the area.',"Use `switch (s.kind)`. The area of a triangle is `base * height / 2`, and of a circle `Math.PI * radius ** 2`.",`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function area(s: Shape): number {
  return 0;
}
`,`type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.PI * s.radius ** 2;
    case "rect": return s.width * s.height;
    case "triangle": return (s.base * s.height) / 2;
  }
}
`,[...Ne("area",[[[{kind:"circle",radius:1}],Math.PI],[[{kind:"rect",width:3,height:4}],12],[[{kind:"triangle",base:3,height:5}],7.5],[[{kind:"circle",radius:0}],0]]),He("area","A triangle is allowed",'area({ kind: "triangle", base: 1, height: 2 });'),He("area","A circle without a radius is not",wt('area({ kind: "circle" });'))]),$e("ts13",2,"Last item of any list","Return the last item, or `undefined` for an empty list. The function must work for **every** list and keep the type, so do not use `any`.","Write `function last<T>(list: T[]): T | undefined`. The last place is `list.length - 1`.",`function last(list: any[]): any {
  return null;
}
`,`function last<T>(list: T[]): T | undefined {
  return list[list.length - 1];
}
`,[...Ne("last",[[[[1,2,3]],3],[[["a"]],"a"],[[[0,0,7]],7],[[[!0,!1]],!1]]),He("last","A list of numbers gives a number",`const a: number | undefined = last([1, 2]);
`+wt("const b: string | undefined = last([1, 2]);")),He("last","It may be undefined",wt('last(["a"]).length;'))]),$e("ts14",2,"Count the words","Return an object that says how often every word appears. Words are separated by one space, and capital letters do not matter. An empty text gives an empty object.","The type is `Record<string, number>`. `count[w] = (count[w] ?? 0) + 1`",`function countWords(text: string): Record<string, number> {
  return {};
}
`,`function countWords(text: string): Record<string, number> {
  const count: Record<string, number> = {};
  if (text === "") return count;
  for (const w of text.toLowerCase().split(" ")) count[w] = (count[w] ?? 0) + 1;
  return count;
}
`,Ne("countWords",[[["to be or not to be"],{to:2,be:2,or:1,not:1}],[["Goa goa GOA"],{goa:3}],[[""],{}],[["one"],{one:1}]])),$e("ts15",3,"Pluck one property",'Return the values of one property for all objects of a list: `pluck([{ name: "Asha" }], "name")` gives `["Asha"]`. Only names of real properties may be allowed, and the type of the answer must fit the property.',"`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][]`",`function pluck(list: any[], key: string): any[] {
  return [];
}
`,`function pluck<T, K extends keyof T>(list: T[], key: K): T[K][] {
  return list.map((x) => x[key]);
}
`,[...Ne("pluck",[[[[{name:"Asha",marks:91},{name:"Ravi",marks:67}],"name"],["Asha","Ravi"]],[[[{name:"Asha",marks:91}],"marks"],[91]],[[[],"x"],[]]]),He("pluck","The answer has the type of the property",`const a: number[] = pluck([{ name: "x", marks: 1 }], "marks");
`+wt('const b: string[] = pluck([{ name: "x", marks: 1 }], "marks");')),He("pluck","A wrong name is noticed",wt('pluck([{ name: "x" }], "nmae");'))]),$e("ts16",2,"Change the settings","`change` holds only the settings that are new. Return new settings with the changes, and leave the old object as it is.","The type of `change` is `Partial<Settings>`. Join both with `{ ...old, ...change }`.",`interface Settings {
  sound: boolean;
  volume: number;
  name: string;
}

function update(old: Settings, change: Settings): Settings {
  return old;
}
`,`interface Settings {
  sound: boolean;
  volume: number;
  name: string;
}

function update(old: Settings, change: Partial<Settings>): Settings {
  return { ...old, ...change };
}
`,[...Ne("update",[[[{sound:!0,volume:5,name:"a"},{volume:9}],{sound:!0,volume:9,name:"a"}],[[{sound:!0,volume:5,name:"a"},{}],{sound:!0,volume:5,name:"a"}],[[{sound:!0,volume:5,name:"a"},{sound:!1,name:"b"}],{sound:!1,volume:5,name:"b"}]]),He("update","A part of the settings is enough",'update({ sound: true, volume: 1, name: "a" }, { volume: 2 });'),He("update","A wrong type is noticed",wt('update({ sound: true, volume: 1, name: "a" }, { volume: "2" });'))].map(n=>n.fn?{...n,keep:!0}:n)),$e("ts17",2,"Bank account","Complete the class `Account`. `deposit` adds money. `withdraw` takes it only if there is enough, and returns whether it worked. The program below reads lines like `in 500` or `out 200` until `end`, and it is already finished.","Keep the money in `private money = 0;`. In `withdraw`, first compare and return `false` if there is too little.",`class Account {
  // your code
  get balance(): number {
    return 0;
  }

  deposit(amount: number): void {}

  withdraw(amount: number): boolean {
    return true;
  }
}

const account = new Account();
for (let line = prompt() ?? "end"; line !== "end"; line = prompt() ?? "end") {
  const [what, amount] = line.split(" ");
  if (what === "in") account.deposit(Number(amount));
  else if (!account.withdraw(Number(amount))) console.log("not enough");
}
console.log(account.balance);
`,`class Account {
  private money = 0;

  get balance(): number {
    return this.money;
  }

  deposit(amount: number): void {
    this.money += amount;
  }

  withdraw(amount: number): boolean {
    if (amount > this.money) return false;
    this.money -= amount;
    return true;
  }
}

const account = new Account();
for (let line = prompt() ?? "end"; line !== "end"; line = prompt() ?? "end") {
  const [what, amount] = line.split(" ");
  if (what === "in") account.deposit(Number(amount));
  else if (!account.withdraw(Number(amount))) console.log("not enough");
}
console.log(account.balance);
`,[[`in 500
out 200
end`,"300"],[`in 100
out 150
out 100
end`,`not enough
0`],["end","0"],[`out 1
in 1
out 1
out 1
end`,`not enough
not enough
0`]].map(([n,e])=>({stdin:n,want:e}))),$e("ts18",2,"What is this?",'The value can be anything, so its type is `unknown`. Return `"number 5"` for a number, `"text of 3 letters"` for a text, `"list of 2"` for an array, `"nothing"` for `null`, and `"something else"` for the rest.','Use `typeof value === "number"`, `Array.isArray(value)` and `value === null`.',`function describe(value: unknown): string {
  return "something else";
}
`,'function describe(value: unknown): string {\n  if (typeof value === "number") return `number ${value}`;\n  if (typeof value === "string") return `text of ${value.length} letters`;\n  if (Array.isArray(value)) return `list of ${value.length}`;\n  if (value === null) return "nothing";\n  return "something else";\n}\n',Ne("describe",[[[5],"number 5"],[["abc"],"text of 3 letters"],[[[1,2]],"list of 2"],[[null],"nothing"],[[!0],"something else"],[[{a:1}],"something else"],[[""],"text of 0 letters"]])),$e("ts19",3,"Rank list","Return the names, the highest marks first. Students with the same marks stand in the order of the alphabet. Do not change the list you get.","Sort a copy: `[...list].sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name))`.",`interface Student {
  name: string;
  marks: number;
}

function rank(list: readonly Student[]): string[] {
  return list.map((s) => s.name);
}
`,`interface Student {
  name: string;
  marks: number;
}

function rank(list: readonly Student[]): string[] {
  return [...list].sort((a, b) => b.marks - a.marks || a.name.localeCompare(b.name)).map((s) => s.name);
}
`,Ne("rank",[[[[{name:"Ravi",marks:67},{name:"Asha",marks:91}]],["Asha","Ravi"]],[[[{name:"Zoya",marks:80},{name:"Om",marks:80},{name:"Asha",marks:95}]],["Asha","Om","Zoya"]],[[[]],[]],[[[{name:"B",marks:1},{name:"A",marks:10},{name:"C",marks:9}]],["A","C","B"]]]).map(n=>({...n,keep:!0}))),$e("ts20",3,"A result instead of a crash",'Write `divide(a, b)`. It returns `{ ok: true, value }`, or `{ ok: false, error: "cannot divide by zero" }`. The type `Result` must make sure that `value` can be used only after `ok` was checked.',"A union with a label: `type Result = { ok: true; value: number } | { ok: false; error: string };`",`type Result = { ok: boolean; value?: number; error?: string };

function divide(a: number, b: number): Result {
  return { ok: true, value: a / b };
}
`,`type Result = { ok: true; value: number } | { ok: false; error: string };

function divide(a: number, b: number): Result {
  if (b === 0) return { ok: false, error: "cannot divide by zero" };
  return { ok: true, value: a / b };
}
`,[...Ne("divide",[[[6,3],{ok:!0,value:2}],[[1,0],{ok:!1,error:"cannot divide by zero"}],[[0,5],{ok:!0,value:0}],[[-7,2],{ok:!0,value:-3.5}]]),He("divide","After the check, value is a number and error a text",`const r = divide(1, 2);
if (r.ok) { const n: number = r.value; } else { const e: string = r.error; }`),He("divide","Without the check, value cannot be used",wt("const n: number | undefined = divide(1, 2).value;"))])];function pi(n,e){let t=new RegExp(`^func\\s+${e}\\s*\\(`,"m").exec(n||"");if(!t)return{params:[],results:[]};let a=t.index+t[0].length,s=h=>{let d=[],u=0,m=a;for(;a<n.length;a++){let p=n[a];if("([{".includes(p))u++;else if(u&&")]}".includes(p))u--;else if(!u&&(p===","||p===h)&&(d.push(n.slice(m,a).trim()),m=a+1,p===h)){a++;break}}return d.filter(Boolean)},r=h=>{if(!h.some(m=>/^\w+\s+\S/.test(m)&&!/^(chan|func|map|struct)\b/.test(m)))return h;let u="";return h.slice().reverse().map(m=>{let p=/^(\w+)\s+(.+)$/s.exec(m);return p&&(u=p[2]),u}).reverse()},l=r(s(")")).map(h=>h.replace(/^\.\.\./,"[]"));for(;n[a]===" ";)a++;let c;if(n[a]==="(")a++,c=r(s(")"));else{let h=n.slice(a).split(`
`)[0].replace(/\s*\{\s*$/,"").trim();c=h?[h]:[]}return{params:l,results:c}}function It(n,e="",t=!1){let a=t?"":e;if(e==="error")return n===null?"nil":`error ${JSON.stringify(n)}`;if(n==null)return/^\[\]|^map/.test(e)?`${a}{}`:"nil";if(e.startsWith("*"))return"&"+It(n,e.slice(1));if(typeof n=="string")return e==="rune"?`'${n}'`:JSON.stringify(n);if(typeof n!="object")return String(n);if(Array.isArray(n)){let r=e.replace(/^\[\w*\]/,"");return`${a}{${n.map(l=>It(l,r,!0)).join(", ")}}`}let s=/^map\[(\w+)\](.+)$/s.exec(e);return s?`${a}{${Object.entries(n).map(([r,l])=>`${/int|float/.test(s[1])?r:JSON.stringify(r)}: ${It(l,s[2],!0)}`).join(", ")}}`:`${a}{${Object.entries(n).map(([r,l])=>`${r}: ${It(l)}`).join(", ")}}`}var mi=(n,e,t)=>{let{params:a}=pi(n,e);return`${e}(${t.map((s,r)=>It(s,a[r])).join(", ")})`},fi=(n,e,t)=>{let{results:a}=pi(n,e);return a.length>1&&Array.isArray(t)?t.map((s,r)=>It(s,a[r])).join(", "):It(t,a[0])};var Pe=(n,e,t,a,s,r,l,c)=>({id:n,lang:"go",lv:e,t,d:a,hint:s,start:r,sol:l,tests:c.map(h=>h.fn?{...h,call:mi(r,h.fn,h.args),gives:fi(r,h.fn,h.want)}:h)}),Fe=(n,e)=>e.map(([t,a])=>({fn:n,args:t,want:a})),gi=n=>n.map(([e,t])=>({stdin:e,want:t})),Q=String.raw,bi=[Pe("go01",1,"Say hello",'Return `"Namaste, NAME!"` with the name that was given.','Texts are joined with `+`, or use `fmt.Sprintf("Namaste, %s!", name)`.',Q`package main

func Greet(name string) string {
	// your code
	return ""
}
`,Q`package main

func Greet(name string) string {
	return "Namaste, " + name + "!"
}
`,Fe("Greet",[[["Asha"],"Namaste, Asha!"],[["Zoya"],"Namaste, Zoya!"],[["\u0906\u0936\u093E"],"Namaste, \u0906\u0936\u093E!"],[[""],"Namaste, !"]])),Pe("go02",1,"Price with GST","Return the price with the tax added, rounded to two decimals. For 200 and 18 percent the answer is 236.","The tax is `price * percent / 100`. Round with `math.Round(x*100) / 100`.",Q`package main

func WithGst(price, percent float64) float64 {
	return price
}
`,Q`package main

import "math"

func WithGst(price, percent float64) float64 {
	return math.Round((price+price*percent/100)*100) / 100
}
`,Fe("WithGst",[[[200,18],236],[[100,5],105],[[0,18],0],[[49.5,12],55.44],[[33.33,18],39.33],[[80,0],80]])),Pe("go03",1,"Sum of two inputs","Read two numbers and print their sum. This is a whole program, so use `fmt.Scan` and `fmt.Println`. The numbers may have decimals.","`fmt.Scan(&a, &b)` reads both, also from two lines.",Q`package main

import "fmt"

func main() {
	var a float64
	fmt.Scan(&a)
	// read the second number and print the sum
	fmt.Println(a)
}
`,Q`package main

import "fmt"

func main() {
	var a, b float64
	fmt.Scan(&a, &b)
	fmt.Println(a + b)
}
`,gi([[`4
5`,"9"],[`-3
3`,"0"],[`2.5
1`,"3.5"],[`100
250`,"350"]])),Pe("go04",1,"Grade of an exam",'Return the grade for marks from 0 to 100: `"A"` from 90, `"B"` from 75, `"C"` from 50, and `"F"` below that.',"A `switch` without a value: `case marks >= 90:` first.",Q`package main

func Grade(marks int) string {
	return ""
}
`,Q`package main

func Grade(marks int) string {
	switch {
	case marks >= 90:
		return "A"
	case marks >= 75:
		return "B"
	case marks >= 50:
		return "C"
	}
	return "F"
}
`,Fe("Grade",[[[95],"A"],[[90],"A"],[[89],"B"],[[75],"B"],[[50],"C"],[[49],"F"],[[0],"F"]])),Pe("go05",1,"Multiplication table","Read a number and print its table from 1 to 10. For 7 the first line is `7 x 1 = 7`.",'`fmt.Printf("%d x %d = %d\\n", n, i, n*i)` in a loop from 1 to 10.',Q`package main

import "fmt"

func main() {
	var n int
	fmt.Scan(&n)
	// print ten lines
}
`,Q`package main

import "fmt"

func main() {
	var n int
	fmt.Scan(&n)
	for i := 1; i <= 10; i++ {
		fmt.Printf("%d x %d = %d\n", n, i, n*i)
	}
}
`,gi([7,1,12,0].map(n=>[String(n),Array.from({length:10},(e,t)=>`${n} x ${t+1} = ${n*(t+1)}`).join(`
`)]))),Pe("go06",1,"Sum of the even numbers","Return the sum of all even numbers in the slice.","`for _, n := range numbers` and `n%2 == 0`.",Q`package main

func EvenSum(numbers []int) int {
	sum := 0
	// your code
	return sum
}
`,Q`package main

func EvenSum(numbers []int) int {
	sum := 0
	for _, n := range numbers {
		if n%2 == 0 {
			sum += n
		}
	}
	return sum
}
`,Fe("EvenSum",[[[[1,2,3,4]],6],[[[10,20]],30],[[[1,3,5]],0],[[[]],0],[[[-2,-3,4]],2]])),Pe("go07",1,"Divide without a crash","Return the whole-number result of `a / b` and `nil`. When `b` is 0, return 0 and an error with the text `division by zero`.",'`return 0, errors.New("division by zero")`',Q`package main

func Divide(a, b int) (int, error) {
	return a / b, nil
}
`,Q`package main

import "errors"

func Divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}
`,Fe("Divide",[[[9,2],[4,null]],[[5,0],[0,"division by zero"]],[[0,5],[0,null]],[[-8,4],[-2,null]],[[0,0],[0,"division by zero"]]])),Pe("go08",1,"The other way round","Return a new slice with the values in the opposite order. The slice that came in must stay as it was.","Go from `len(list)-1` down to 0 and `append` to a new slice.",Q`package main

func Reversed(list []int) []int {
	return list
}

// Check also looks at the first slice afterwards. Leave it as it is.
func Check(list []int) ([]int, []int) {
	r := Reversed(list)
	return r, list
}
`,Q`package main

func Reversed(list []int) []int {
	out := make([]int, 0, len(list))
	for i := len(list) - 1; i >= 0; i-- {
		out = append(out, list[i])
	}
	return out
}

// Check also looks at the first slice afterwards. Leave it as it is.
func Check(list []int) ([]int, []int) {
	r := Reversed(list)
	return r, list
}
`,Fe("Check",[[[[1,2,3]],[[3,2,1],[1,2,3]]],[[[5]],[[5],[5]]],[[[]],[[],[]]],[[[1,2,2,9]],[[9,2,2,1],[1,2,2,9]]]])),Pe("go09",2,"Count the words","Return a map with every word and how often it occurs. Capital letters do not matter, and the text has only words and spaces.","`strings.Fields(strings.ToLower(text))` gives the words, and `count[w]++` counts.",Q`package main

func CountWords(text string) map[string]int {
	count := map[string]int{}
	// your code
	return count
}
`,Q`package main

import "strings"

func CountWords(text string) map[string]int {
	count := map[string]int{}
	for _, w := range strings.Fields(strings.ToLower(text)) {
		count[w]++
	}
	return count
}
`,Fe("CountWords",[[["the cat and the dog"],{the:2,cat:1,and:1,dog:1}],[["Yes yes YES"],{yes:3}],[["one"],{one:1}],[["  two  spaces two "],{two:2,spaces:1}],[[""],{}]])),Pe("go10",2,"Who is the best?",'The map has names and marks. Return the name with the most marks. If two are equal, take the one that comes first in the alphabet. For an empty map return `""`.',"The order of a map is random, so compare the names too: `m > best || m == best && name < winner`.",Q`package main

func Topper(marks map[string]int) string {
	winner := ""
	// your code
	return winner
}
`,Q`package main

func Topper(marks map[string]int) string {
	winner := ""
	best := 0
	for name, m := range marks {
		if winner == "" || m > best || m == best && name < winner {
			winner, best = name, m
		}
	}
	return winner
}
`,Fe("Topper",[[[{Asha:82,Ravi:91,Zoya:88}],"Ravi"],[[{B:50,A:50,C:50}],"A"],[[{Meena:7}],"Meena"],[[{X:-5,Y:-2}],"Y"],[[{}],""]])),Pe("go11",2,"Is it a palindrome?","Return `true` when the text reads the same from both ends. Spaces, commas, dots and capital letters do not matter. It must also work with Hindi.","Keep only letters and digits as runes: `unicode.IsLetter(r)`. Marks such as `\u093E` belong to a letter, so also keep `unicode.IsMark(r)`. Then compare from both ends.",Q`package main

func Palindrome(text string) bool {
	return false
}
`,Q`package main

import "unicode"

func Palindrome(text string) bool {
	var r []rune
	for _, c := range text {
		if unicode.IsLetter(c) || unicode.IsDigit(c) || unicode.IsMark(c) {
			r = append(r, unicode.ToLower(c))
		}
	}
	for i := range len(r) / 2 {
		if r[i] != r[len(r)-1-i] {
			return false
		}
	}
	return true
}
`,Fe("Palindrome",[[["Madam"],!0],[["A man, a plan, a canal. Panama"],!0],[["Go"],!1],[["\u0928\u092E\u0928"],!0],[["\u0938\u093E\u0917\u0930"],!1],[[""],!0],[["12321"],!0]])),Pe("go12",2,"Is it prime?","Return `true` when the number can only be divided by 1 and itself. 0 and 1 are not prime.","It is enough to try numbers up to the square root: `i*i <= n`.",Q`package main

func IsPrime(n int) bool {
	return false
}
`,Q`package main

func IsPrime(n int) bool {
	if n < 2 {
		return false
	}
	for i := 2; i*i <= n; i++ {
		if n%i == 0 {
			return false
		}
	}
	return true
}
`,Fe("IsPrime",[[[7],!0],[[9],!1],[[2],!0],[[1],!1],[[0],!1],[[97],!0],[[1000003],!0],[[1000001],!1]])),Pe("go13",2,"Only once","Return the values without repeats. Each one stays where it came first.","A `map[string]bool` remembers what you have already seen.",Q`package main

func Unique(list []string) []string {
	return list
}
`,Q`package main

func Unique(list []string) []string {
	seen := map[string]bool{}
	var out []string
	for _, x := range list {
		if !seen[x] {
			seen[x] = true
			out = append(out, x)
		}
	}
	return out
}
`,Fe("Unique",[[[["b","a","b","c","a"]],["b","a","c"]],[[["x"]],["x"]],[[[]],[]],[[["A","a"]],["A","a"]],[[["","","q"]],["","q"]]])),Pe("go14",2,"The best students","Return the names of all students with at least `min` marks, the best first. Students with the same marks stay in the order of the list.","Collect the students that fit, then `slices.SortStableFunc(good, func(a, b Student) int { return b.Marks - a.Marks })`.",Q`package main

type Student struct {
	Name  string
	Marks int
}

func Best(list []Student, min int) []string {
	return nil
}
`,Q`package main

import "slices"

type Student struct {
	Name  string
	Marks int
}

func Best(list []Student, min int) []string {
	var good []Student
	for _, s := range list {
		if s.Marks >= min {
			good = append(good, s)
		}
	}
	slices.SortStableFunc(good, func(a, b Student) int { return b.Marks - a.Marks })
	var names []string
	for _, s := range good {
		names = append(names, s.Name)
	}
	return names
}
`,(()=>{let n=[{Name:"Asha",Marks:82},{Name:"Ravi",Marks:47},{Name:"Zoya",Marks:91},{Name:"Meena",Marks:82}];return Fe("Best",[[[n,60],["Zoya","Asha","Meena"]],[[n,90],["Zoya"]],[[n,95],[]],[[n,0],["Zoya","Asha","Meena","Ravi"]],[[[],10],[]]])})()),Pe("go15",2,"A bank account","Write the two methods. `Deposit` returns an error with the text `bad amount` when the amount is not more than 0. `Withdraw` does the same, and returns `not enough money` when the balance is too small. The function `Run` uses your methods; leave it as it is.","The receiver needs a star, otherwise the balance does not change: `func (a *Account) Deposit(amount int) error`.",Q`package main

type Account struct {
	Balance int
}

func (a *Account) Deposit(amount int) error {
	// your code
	return nil
}

func (a *Account) Withdraw(amount int) error {
	// your code
	return nil
}

// Run pays in for numbers above 0 and takes out for the others. It stops at the first error.
func Run(first int, steps []int) (int, error) {
	a := &Account{}
	if err := a.Deposit(first); err != nil {
		return a.Balance, err
	}
	for _, s := range steps {
		var err error
		if s > 0 {
			err = a.Deposit(s)
		} else {
			err = a.Withdraw(-s)
		}
		if err != nil {
			return a.Balance, err
		}
	}
	return a.Balance, nil
}
`,Q`package main

import "errors"

type Account struct {
	Balance int
}

func (a *Account) Deposit(amount int) error {
	if amount <= 0 {
		return errors.New("bad amount")
	}
	a.Balance += amount
	return nil
}

func (a *Account) Withdraw(amount int) error {
	if amount <= 0 {
		return errors.New("bad amount")
	}
	if amount > a.Balance {
		return errors.New("not enough money")
	}
	a.Balance -= amount
	return nil
}

// Run pays in for numbers above 0 and takes out for the others. It stops at the first error.
func Run(first int, steps []int) (int, error) {
	a := &Account{}
	if err := a.Deposit(first); err != nil {
		return a.Balance, err
	}
	for _, s := range steps {
		var err error
		if s > 0 {
			err = a.Deposit(s)
		} else {
			err = a.Withdraw(-s)
		}
		if err != nil {
			return a.Balance, err
		}
	}
	return a.Balance, nil
}
`,Fe("Run",[[[500,[-120,50]],[430,null]],[[100,[-101,5]],[100,"not enough money"]],[[0,[5]],[0,"bad amount"]],[[50,[0]],[50,"bad amount"]],[[50,[-50]],[0,null]]])),Pe("go16",3,"Shapes with an area","Give `Square` and `Rect` a method `Area() float64`, so that both fit the interface. Then finish `Total`, which adds all areas. The function `Sum` makes the shapes; leave it as it is.","`func (s Square) Area() float64 { return s.Side * s.Side }`. In `Total` it does not matter which shape it is.",Q`package main

type Shape interface {
	Area() float64
}

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

// write the two methods here

func Total(shapes []Shape) float64 {
	return 0
}

// Sum makes a square from one number and a rectangle from two.
func Sum(sizes [][]float64) float64 {
	var shapes []Shape
	for _, s := range sizes {
		var x any = Square{s[0]}
		if len(s) == 2 {
			x = Rect{s[0], s[1]}
		}
		shapes = append(shapes, x.(Shape))
	}
	return Total(shapes)
}
`,Q`package main

type Shape interface {
	Area() float64
}

type Square struct{ Side float64 }
type Rect struct{ W, H float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (r Rect) Area() float64   { return r.W * r.H }

func Total(shapes []Shape) float64 {
	sum := 0.0
	for _, s := range shapes {
		sum += s.Area()
	}
	return sum
}

// Sum makes a square from one number and a rectangle from two.
func Sum(sizes [][]float64) float64 {
	var shapes []Shape
	for _, s := range sizes {
		var x any = Square{s[0]}
		if len(s) == 2 {
			x = Rect{s[0], s[1]}
		}
		shapes = append(shapes, x.(Shape))
	}
	return Total(shapes)
}
`,Fe("Sum",[[[[[3]]],9],[[[[2,5]]],10],[[[[3],[2,5],[1]]],20],[[[]],0],[[[[.5],[1.5,2]]],3.25]])),Pe("go17",3,"Total of a cart",'The JSON text holds a list such as `[{"price": 40, "qty": 2}]`. Return the sum of price times quantity. When the text is not valid, return 0 and an error with the text `bad cart`.',"Make a struct with tags, then `json.Unmarshal([]byte(text), &items)`.",Q`package main

func CartTotal(text string) (float64, error) {
	return 0, nil
}
`,Q`package main

import (
	"encoding/json"
	"errors"
)

type item struct {
	Price float64 ${"`"}json:"price"${"`"}
	Qty   float64 ${"`"}json:"qty"${"`"}
}

func CartTotal(text string) (float64, error) {
	var items []item
	if err := json.Unmarshal([]byte(text), &items); err != nil {
		return 0, errors.New("bad cart")
	}
	sum := 0.0
	for _, i := range items {
		sum += i.Price * i.Qty
	}
	return sum, nil
}
`,Fe("CartTotal",[[['[{"price": 40, "qty": 2}, {"price": 12.5, "qty": 4}]'],[130,null]],[["[]"],[0,null]],[['[{"price": 5, "qty": 1}]'],[5,null]],[['[{"price": 5,'],[0,"bad cart"]],[['{"price": "x"}'],[0,"bad cart"]]])),Pe("go18",3,"One filter for all types","Write the generic function `Filter`. It returns the values for which `keep` gives `true`. The function `Use` tries it with numbers and with texts; leave it as it is.","`func Filter[T any](list []T, keep func(T) bool) []T`",Q`package main

// write Filter here

// Use keeps the even numbers and the words with more than 3 letters.
func Use(numbers []int, words []string) ([]int, []string) {
	return Filter(numbers, func(n int) bool { return n%2 == 0 }),
		Filter(words, func(w string) bool { return len(w) > 3 })
}
`,Q`package main

func Filter[T any](list []T, keep func(T) bool) []T {
	var out []T
	for _, x := range list {
		if keep(x) {
			out = append(out, x)
		}
	}
	return out
}

// Use keeps the even numbers and the words with more than 3 letters.
func Use(numbers []int, words []string) ([]int, []string) {
	return Filter(numbers, func(n int) bool { return n%2 == 0 }),
		Filter(words, func(w string) bool { return len(w) > 3 })
}
`,Fe("Use",[[[[1,2,3,4],["go","rust","python"]],[[2,4],["rust","python"]]],[[[],[]],[[],[]]],[[[1,3],["abcd"]],[[],["abcd"]]],[[[0,-2],["a"]],[[0,-2],[]]]])),Pe("go19",3,"Add up at the same time","Each inner slice is one part of the work. Start one goroutine for each part that adds its numbers, and return the sum of everything. Wait until all are finished.","A channel for the results: `ch <- sum` in each goroutine, then receive as many times as there are parts. Or a `sync.WaitGroup` with a `sync.Mutex`.",Q`package main

func ParallelSum(parts [][]int) int {
	total := 0
	// your code
	return total
}
`,Q`package main

func ParallelSum(parts [][]int) int {
	ch := make(chan int)
	for _, p := range parts {
		go func() {
			sum := 0
			for _, n := range p {
				sum += n
			}
			ch <- sum
		}()
	}
	total := 0
	for range parts {
		total += <-ch
	}
	return total
}
`,Fe("ParallelSum",[[[[[1,2],[3,4],[5]]],15],[[[[10]]],10],[[[]],0],[[[[],[7],[]]],7],[[[[1,-1],[100,200,300],[-50]]],550]])),Pe("go20",3,"Read an address","Split the path of an address by a pattern, as a web server does. A part such as `{id}` in the pattern stands for any single part of the path. Return the values by name and `true` when the path fits, otherwise an empty map and `false`.",'Cut both with `strings.Split(x, "/")`. The number of parts must be equal, and `strings.HasPrefix(p, "{")` finds the names.',Q`package main

func Match(pattern, path string) (map[string]string, bool) {
	return nil, false
}
`,Q`package main

import "strings"

func Match(pattern, path string) (map[string]string, bool) {
	a, b := strings.Split(pattern, "/"), strings.Split(path, "/")
	if len(a) != len(b) {
		return nil, false
	}
	values := map[string]string{}
	for i, p := range a {
		switch {
		case strings.HasPrefix(p, "{") && b[i] != "":
			values[strings.Trim(p, "{}")] = b[i]
		case p != b[i]:
			return nil, false
		}
	}
	return values, true
}
`,Fe("Match",[[["/user/{id}","/user/7"],[{id:"7"},!0]],[["/user/{id}","/shop/7"],[{},!1]],[["/a/{x}/b/{y}","/a/1/b/two"],[{x:"1",y:"two"},!0]],[["/home","/home"],[{},!0]],[["/user/{id}","/user/7/edit"],[{},!1]],[["/user/{id}","/user/"],[{},!1]]]))];var Ee=(n,e,t,a,s,r,l,c)=>({id:n,lang:"php",lv:e,t,d:a,hint:s,start:r,sol:l,tests:c}),Le=(n,e)=>e.map(([t,a])=>({fn:n,args:t,want:a})),wi=n=>n.map(([e,t])=>({stdin:e,want:t})),X=String.raw,yi=[Ee("php01",1,"Say hello",'Return `"Namaste, NAME!"` with the name that was given.','Double quotes put a variable into the text: `"Namaste, $name!"`.',X`<?php
function greet(string $name): string
{
    // your code
    return "";
}
`,X`<?php
function greet(string $name): string
{
    return "Namaste, $name!";
}
`,Le("greet",[[["Asha"],"Namaste, Asha!"],[["Zoya"],"Namaste, Zoya!"],[["\u0906\u0936\u093E"],"Namaste, \u0906\u0936\u093E!"],[[""],"Namaste, !"]])),Ee("php02",1,"Price with GST","Return the price with the tax added, rounded to two decimals. For 200 and 18 percent the answer is 236.","The tax is `$price * $percent / 100`. Then `round($x, 2)`.",X`<?php
function withGst(float $price, float $percent): float
{
    return $price;
}
`,X`<?php
function withGst(float $price, float $percent): float
{
    return round($price + $price * $percent / 100, 2);
}
`,Le("withGst",[[[200,18],236],[[100,5],105],[[0,18],0],[[49.5,12],55.44],[[33.33,18],39.33],[[80,0],80]])),Ee("php03",1,"Sum of two inputs","Read two numbers, one per line, and print their sum. This is a whole program, so use `readline` and `echo`.","`(float) readline()` reads one number.",X`<?php
$a = (float) readline();
// read the second number and print the sum
`,X`<?php
$a = (float) readline();
$b = (float) readline();
echo $a + $b;
`,wi([[`4
5`,"9"],[`-3
3`,"0"],[`2.5
1`,"3.5"],[`100
250`,"350"]])),Ee("php04",1,"Grade of an exam",'Return the grade for marks from 0 to 100: `"A"` from 90, `"B"` from 75, `"C"` from 50, and `"F"` below that.',"Ask for the highest grade first. `match (true)` works too.",X`<?php
function grade(int $marks): string
{
    return "";
}
`,X`<?php
function grade(int $marks): string
{
    return match (true) {
        $marks >= 90 => "A",
        $marks >= 75 => "B",
        $marks >= 50 => "C",
        default => "F",
    };
}
`,Le("grade",[[[95],"A"],[[90],"A"],[[89],"B"],[[75],"B"],[[50],"C"],[[49],"F"],[[0],"F"]])),Ee("php05",1,"Multiplication table","Read a number and print its table from 1 to 10. For 7 the first line is `7 x 1 = 7`.",'A `for` loop from 1 to 10, and `"\\n"` at the end of every line.',X`<?php
$n = (int) readline();
// print ten lines
`,X`<?php
$n = (int) readline();
for ($i = 1; $i <= 10; $i++) {
    echo "$n x $i = ", $n * $i, "\n";
}
`,wi([7,1,12,0].map(n=>[String(n),Array.from({length:10},(e,t)=>`${n} x ${t+1} = ${n*(t+1)}`).join(`
`)]))),Ee("php06",1,"Sum of the even numbers","Return the sum of all even numbers in the array.","A number is even when `$n % 2 === 0`.",X`<?php
function evenSum(array $numbers): int
{
    $sum = 0;
    // your code
    return $sum;
}
`,X`<?php
function evenSum(array $numbers): int
{
    $sum = 0;
    foreach ($numbers as $n) {
        if ($n % 2 === 0) {
            $sum += $n;
        }
    }
    return $sum;
}
`,Le("evenSum",[[[[1,2,3,4]],6],[[[10,20]],30],[[[1,3,5]],0],[[[]],0],[[[-2,-3,4]],2]])),Ee("php07",1,"Turn the words around",'Return the sentence with its words in the opposite order. `"I like PHP"` becomes `"PHP like I"`.',"`explode`, `array_reverse` and `implode`.",X`<?php
function turnAround(string $text): string
{
    return $text;
}
`,X`<?php
function turnAround(string $text): string
{
    return implode(" ", array_reverse(explode(" ", $text)));
}
`,Le("turnAround",[[["I like PHP"],"PHP like I"],[["one"],"one"],[["\u092E\u0941\u091D\u0947 \u091A\u093E\u092F \u092A\u0938\u0902\u0926 \u0939\u0948"],"\u0939\u0948 \u092A\u0938\u0902\u0926 \u091A\u093E\u092F \u092E\u0941\u091D\u0947"],[[""],""],[["a b c d"],"d c b a"]])),Ee("php08",2,"Count the words","Return an array with every word as key and how often it occurs as value. Capital letters do not matter, and the text has only words and spaces.","Use `strtolower`, `explode`, and `$count[$w] = ($count[$w] ?? 0) + 1`.",X`<?php
function countWords(string $text): array
{
    $count = [];
    // your code
    return $count;
}
`,X`<?php
function countWords(string $text): array
{
    $count = [];
    foreach (preg_split("/\s+/", strtolower($text), -1, PREG_SPLIT_NO_EMPTY) as $w) {
        $count[$w] = ($count[$w] ?? 0) + 1;
    }
    return $count;
}
`,Le("countWords",[[["the cat and the dog"],{the:2,cat:1,and:1,dog:1}],[["Yes yes YES"],{yes:3}],[["one"],{one:1}],[["  two  spaces two "],{two:2,spaces:1}],[[""],[]]])),Ee("php09",2,"Who is the best?","The array has names as keys and marks as values. Return the name with the most marks. If two are equal, take the one that comes first. For an empty array return `null`.","Remember the best name while you go through the array. `foreach ($marks as $name => $m)`.",X`<?php
function topper(array $marks): ?string
{
    $best = null;
    // your code
    return $best;
}
`,X`<?php
function topper(array $marks): ?string
{
    $best = null;
    foreach ($marks as $name => $m) {
        if ($best === null || $m > $marks[$best]) {
            $best = $name;
        }
    }
    return $best;
}
`,Le("topper",[[[{Asha:82,Ravi:91,Zoya:88}],"Ravi"],[[{A:50,B:50}],"A"],[[{Meena:7}],"Meena"],[[{X:-5,Y:-2}],"Y"],[[[]],null]])),Ee("php10",2,"Is it prime?","Return `true` when the number can only be divided by 1 and itself. 0 and 1 are not prime.","It is enough to try numbers up to the square root: `$i * $i <= $n`.",X`<?php
function isPrime(int $n): bool
{
    return false;
}
`,X`<?php
function isPrime(int $n): bool
{
    if ($n < 2) {
        return false;
    }
    for ($i = 2; $i * $i <= $n; $i++) {
        if ($n % $i === 0) {
            return false;
        }
    }
    return true;
}
`,Le("isPrime",[[[7],!0],[[9],!1],[[2],!0],[[1],!1],[[0],!1],[[97],!0],[[1000003],!0],[[1000001],!1]])),Ee("php11",2,"A title for the address bar",'Turn a title into the form used in web addresses: small letters, a single `-` between the words, nothing else. `"Hello World, PHP 8!"` becomes `"hello-world-php-8"`.','`preg_replace("/[^a-z0-9]+/", "-", ...)` and then `trim($s, "-")`.',X`<?php
function slug(string $title): string
{
    return $title;
}
`,X`<?php
function slug(string $title): string
{
    return trim(preg_replace("/[^a-z0-9]+/", "-", strtolower($title)), "-");
}
`,Le("slug",[[["Hello World, PHP 8!"],"hello-world-php-8"],[["  My   Page  "],"my-page"],[["A--B"],"a-b"],[["100% cotton"],"100-cotton"],[["???"],""]])),Ee("php12",2,"Cheap products",'Each product is an array such as `["name" => "Pen", "price" => 10]`. Return the names of all products that cost at most `$max`, the cheapest first.','`array_filter`, `usort` with `<=>`, and `array_column($list, "name")`.',X`<?php
function cheap(array $products, int $max): array
{
    return [];
}
`,X`<?php
function cheap(array $products, int $max): array
{
    $list = array_filter($products, fn($p) => $p["price"] <= $max);
    usort($list, fn($a, $b) => $a["price"] <=> $b["price"]);
    return array_column($list, "name");
}
`,(()=>{let n=[{name:"Bag",price:700},{name:"Pen",price:10},{name:"Book",price:250},{name:"Ruler",price:25}];return Le("cheap",[[[n,250],["Pen","Ruler","Book"]],[[n,20],["Pen"]],[[n,5],[]],[[n,1e3],["Pen","Ruler","Book","Bag"]],[[[],100],[]]])})()),Ee("php13",2,"Shorten a text","Return the text as it is when it has at most `$max` signs. Otherwise return its first `$max` signs and then `...`. It must also work with Hindi.","Use `mb_strlen` and `mb_substr`, since `strlen` counts bytes.",X`<?php
function shorten(string $text, int $max): string
{
    return $text;
}
`,X`<?php
function shorten(string $text, int $max): string
{
    if (mb_strlen($text) <= $max) {
        return $text;
    }
    return mb_substr($text, 0, $max) . "...";
}
`,Le("shorten",[[["Programming",7],"Program..."],[["PHP",7],"PHP"],[["\u092D\u093E\u0930\u0924 \u0926\u0947\u0936",4],"\u092D\u093E\u0930\u0924..."],[["\u0938\u093E\u0917\u0930",4],"\u0938\u093E\u0917\u0930"],[["abc",0],"..."],[["",3],""]])),Ee("php14",2,"Read a CSV table","The first line has the names of the columns. Return one array per line below it, with those names as keys. All values stay texts.",'`explode("\\n", trim($csv))` gives the lines, `str_getcsv($line, escape: "")` the values, and `array_combine($head, $values)` joins them.',X`<?php
function readTable(string $csv): array
{
    $rows = [];
    // your code
    return $rows;
}
`,X`<?php
function readTable(string $csv): array
{
    $lines = explode("\n", trim($csv));
    $head = str_getcsv(array_shift($lines), escape: "");
    $rows = [];
    foreach ($lines as $line) {
        $rows[] = array_combine($head, str_getcsv($line, escape: ""));
    }
    return $rows;
}
`,Le("readTable",[[[`name,marks
Asha,82
Ravi,74`],[{name:"Asha",marks:"82"},{name:"Ravi",marks:"74"}]],[[`city
Pune
`],[{city:"Pune"}]],[[`name,marks
"Rao, Asha",91`],[{name:"Rao, Asha",marks:"91"}]],[["a,b,c"],[]],[[`x,y
1,
,2`],[{x:"1",y:""},{x:"",y:"2"}]]])),Ee("php15",2,"Total of a cart",'The JSON text holds a list such as `[{"price": 40, "qty": 2}]`. Return the sum of price times quantity. When the text is not valid JSON or not a list, return 0.',"`json_decode($json, true)` gives `null` for a broken text. Check with `is_array`.",X`<?php
function cartTotal(string $json): float
{
    $items = json_decode($json, true);
    // your code
    return 0;
}
`,X`<?php
function cartTotal(string $json): float
{
    $items = json_decode($json, true);
    if (!is_array($items)) {
        return 0;
    }
    $sum = 0;
    foreach ($items as $item) {
        $sum += $item["price"] * $item["qty"];
    }
    return $sum;
}
`,Le("cartTotal",[[['[{"price": 40, "qty": 2}, {"price": 12.5, "qty": 4}]'],130],[["[]"],0],[['[{"price": 5, "qty": 1}]'],5],[['[{"price": 5,'],0],[["7"],0],[[""],0]])),Ee("php16",3,"A bank account","Finish the class. `deposit` and `withdraw` throw an `InvalidArgumentException` with the text `Bad amount` when the amount is not more than 0. `withdraw` throws a `RuntimeException` with the text `Not enough money` when the balance is too small. The function `run` below uses your class; leave it as it is.",'Check first, then change the balance: `if ($amount <= 0) throw new InvalidArgumentException("Bad amount");`.',X`<?php
class Account
{
    private int $balance = 0;

    public function deposit(int $amount): void
    {
        // your code
    }

    public function withdraw(int $amount): void
    {
        // your code
    }

    public function balance(): int
    {
        return $this->balance;
    }
}

function run(array $steps): string
{
    $a = new Account();
    try {
        foreach ($steps as [$what, $amount]) {
            $a->$what($amount);
        }
    } catch (InvalidArgumentException | RuntimeException $e) {
        return get_class($e) . ": " . $e->getMessage() . ", balance " . $a->balance();
    }
    return "balance " . $a->balance();
}
`,X`<?php
class Account
{
    private int $balance = 0;

    public function deposit(int $amount): void
    {
        $this->check($amount);
        $this->balance += $amount;
    }

    public function withdraw(int $amount): void
    {
        $this->check($amount);
        if ($amount > $this->balance) {
            throw new RuntimeException("Not enough money");
        }
        $this->balance -= $amount;
    }

    public function balance(): int
    {
        return $this->balance;
    }

    private function check(int $amount): void
    {
        if ($amount <= 0) {
            throw new InvalidArgumentException("Bad amount");
        }
    }
}

function run(array $steps): string
{
    $a = new Account();
    try {
        foreach ($steps as [$what, $amount]) {
            $a->$what($amount);
        }
    } catch (InvalidArgumentException | RuntimeException $e) {
        return get_class($e) . ": " . $e->getMessage() . ", balance " . $a->balance();
    }
    return "balance " . $a->balance();
}
`,Le("run",[[[[["deposit",500],["withdraw",120]]],"balance 380"],[[[["deposit",100],["withdraw",101]]],"RuntimeException: Not enough money, balance 100"],[[[["deposit",0]]],"InvalidArgumentException: Bad amount, balance 0"],[[[["deposit",50],["withdraw",-5]]],"InvalidArgumentException: Bad amount, balance 50"],[[[["deposit",50],["withdraw",50]]],"balance 0"],[[[]],"balance 0"]])),Ee("php17",3,"A safe table","Return an HTML table without spaces or line breaks between the tags: `<table><tr><td>Asha</td><td>82</td></tr></table>`. Every inner array is one row. The values come from people, so make them safe.","`htmlspecialchars((string) $value)` for each value.",X`<?php
function table(array $rows): string
{
    $html = "<table>";
    // your code
    return $html . "</table>";
}
`,X`<?php
function table(array $rows): string
{
    $html = "<table>";
    foreach ($rows as $row) {
        $html .= "<tr>";
        foreach ($row as $value) {
            $html .= "<td>" . htmlspecialchars((string) $value) . "</td>";
        }
        $html .= "</tr>";
    }
    return $html . "</table>";
}
`,Le("table",[[[[["Asha",82]]],"<table><tr><td>Asha</td><td>82</td></tr></table>"],[[[["<b>x</b>"],["Tom & Co"]]],"<table><tr><td>&lt;b&gt;x&lt;/b&gt;</td></tr><tr><td>Tom &amp; Co</td></tr></table>"],[[[]],"<table></table>"],[[[["a","b","c"]]],"<table><tr><td>a</td><td>b</td><td>c</td></tr></table>"],[[[['say "hi"']]],"<table><tr><td>say &quot;hi&quot;</td></tr></table>"]])),Ee("php18",3,"Check a form",'You get the values of a form as an array, like `$_POST`. Return an array of mistakes with the fields as keys. `name` gets `"Name is missing"` when it is not there or only spaces. `age` gets `"Age must be 1 to 120"` when it is not a whole number in that range. `email` gets `"Email is not valid"` when it is not an address. When everything is right, return an empty array.','`trim($post["name"] ?? "")`, `filter_var($x, FILTER_VALIDATE_INT)` and `filter_var($x, FILTER_VALIDATE_EMAIL)`. Compare with `=== false`.',X`<?php
function check(array $post): array
{
    $errors = [];
    // your code
    return $errors;
}
`,X`<?php
function check(array $post): array
{
    $errors = [];
    if (trim($post["name"] ?? "") === "") {
        $errors["name"] = "Name is missing";
    }
    $age = filter_var($post["age"] ?? "", FILTER_VALIDATE_INT);
    if ($age === false || $age < 1 || $age > 120) {
        $errors["age"] = "Age must be 1 to 120";
    }
    if (filter_var($post["email"] ?? "", FILTER_VALIDATE_EMAIL) === false) {
        $errors["email"] = "Email is not valid";
    }
    return $errors;
}
`,(()=>{let n="Name is missing",e="Age must be 1 to 120",t="Email is not valid";return Le("check",[[[{name:"Asha",age:"19",email:"asha@example.com"}],[]],[[{name:"  ",age:"19",email:"asha@example"}],{name:n,email:t}],[[[]],{name:n,age:e,email:t}],[[{name:"R",age:"0",email:"r@x.in"}],{age:e}],[[{name:"R",age:"12.5",email:"r@x.in"}],{age:e}],[[{name:"R",age:"120",email:"r x@x.in"}],{email:t}],[[{name:"0",age:"1",email:"a.b@c.org"}],[]]])})()),Ee("php19",3,"Search in a database","The function gets a database with the table `books (title, price)`. Return the titles that contain `$word`, sorted by title. The word comes from a visitor, so it must not become part of the SQL text. The function `search` fills the database; leave it as it is.",'`$st = $db->prepare("SELECT title FROM books WHERE title LIKE ? ORDER BY title")`, then `execute(["%$word%"])` and `fetchAll(PDO::FETCH_COLUMN)`.',X`<?php
function find(PDO $db, string $word): array
{
    // your code
    return [];
}

function search(array $books, string $word): array
{
    $db = new PDO("sqlite::memory:");
    $db->exec("CREATE TABLE books (title TEXT, price INTEGER)");
    $add = $db->prepare("INSERT INTO books VALUES (?, ?)");
    foreach ($books as $title => $price) {
        $add->execute([$title, $price]);
    }
    return find($db, $word);
}
`,X`<?php
function find(PDO $db, string $word): array
{
    $st = $db->prepare("SELECT title FROM books WHERE title LIKE ? ORDER BY title");
    $st->execute(["%$word%"]);
    return $st->fetchAll(PDO::FETCH_COLUMN);
}

function search(array $books, string $word): array
{
    $db = new PDO("sqlite::memory:");
    $db->exec("CREATE TABLE books (title TEXT, price INTEGER)");
    $add = $db->prepare("INSERT INTO books VALUES (?, ?)");
    foreach ($books as $title => $price) {
        $add->execute([$title, $price]);
    }
    return find($db, $word);
}
`,(()=>{let n={Godan:180,"Malgudi Days":250,"God's Plan":90,"Wings of Fire":300};return Le("search",[[[n,"god"],["God's Plan","Godan"]],[[n,"d's"],["God's Plan"]],[[n,"zzz"],[]],[[n,"' OR 1=1 --"],[]],[[n,""],["God's Plan","Godan","Malgudi Days","Wings of Fire"]],[[n,"Fire"],["Wings of Fire"]]])})()),Ee("php20",3,"Page by page","Long lists are shown in pages. Return an array with two keys: `items` has the values of page `$page` (the first page is 1) with `$size` values on each, and `pages` is the number of pages. An empty list has 1 page. A page that is too high or too low becomes the nearest one that exists.","`ceil(count($list) / $size)` gives the pages, `max` and `min` keep `$page` in range, and `array_slice($list, $start, $size)` cuts the part.",X`<?php
function page(array $list, int $size, int $page): array
{
    return ["items" => $list, "pages" => 1];
}
`,X`<?php
function page(array $list, int $size, int $page): array
{
    $pages = max(1, (int) ceil(count($list) / $size));
    $page = max(1, min($page, $pages));
    return [
        "items" => array_slice($list, ($page - 1) * $size, $size),
        "pages" => $pages,
    ];
}
`,Le("page",[[[["a","b","c","d","e"],2,1],{items:["a","b"],pages:3}],[[["a","b","c","d","e"],2,3],{items:["e"],pages:3}],[[["a","b","c","d","e"],2,9],{items:["e"],pages:3}],[[["a","b"],2,0],{items:["a","b"],pages:1}],[[[],5,1],{items:[],pages:1}],[[[1,2,3,4],2,2],{items:[3,4],pages:2}]]))];var ee=(n,e,t,a,s,r,l,c,h,d)=>({id:n,lang:e,lv:t,t:a,d:s,hint:r,start:l,sol:c,tests:d.map(u=>h?{fn:h,args:u[0],want:u[1]}:{stdin:u[0],want:u[1]})}),pt=[ee("p01","py",1,["Add two numbers","\u0926\u094B \u0928\u0902\u092C\u0930 \u091C\u094B\u0921\u093C\u0947\u0902"],["Complete `add(a, b)` so that it returns the sum of the two numbers.","`add(a, b)` \u092A\u0942\u0930\u093E \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u0935\u0939 \u0926\u094B\u0928\u094B\u0902 \u0928\u0902\u092C\u0930 \u0915\u093E \u091C\u094B\u0921\u093C return \u0915\u0930\u0947\u0964"],["Use `return`, not `print`.","`print` \u0928\u0939\u0940\u0902, `return` \u0932\u093F\u0916\u0947\u0902\u0964"],`def add(a, b):
    pass
`,`def add(a, b):
    return a + b
`,"add",[[[2,3],5],[[10,-4],6],[[0,0],0],[[1.5,2.5],4],[[-7,-8],-15]]),ee("p02","py",1,["Even or odd","\u0938\u092E \u092F\u093E \u0935\u093F\u0937\u092E"],['Return the text `"Even"` or `"Odd"` for a whole number `n`.','\u092A\u0942\u0930\u0947 \u0928\u0902\u092C\u0930 `n` \u0915\u0947 \u0932\u093F\u090F `"Even"` \u092F\u093E `"Odd"` return \u0915\u0930\u0947\u0902\u0964'],["`n % 2` is 0 for even numbers.","\u0938\u092E \u0928\u0902\u092C\u0930 \u0915\u0947 \u0932\u093F\u090F `n % 2` 0 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"],`def even_or_odd(n):
    pass
`,`def even_or_odd(n):
    return "Even" if n % 2 == 0 else "Odd"
`,"even_or_odd",[[[4],"Even"],[[7],"Odd"],[[0],"Even"],[[-3],"Odd"],[[1000001],"Odd"]]),ee("p03","py",1,["Simple interest","\u0938\u093E\u0927\u093E\u0930\u0923 \u092C\u094D\u092F\u093E\u091C"],["Read three numbers on three lines: principal, rate and years. Print the simple interest: P \xD7 R \xD7 T / 100.","\u0924\u0940\u0928 \u0932\u093E\u0907\u0928\u094B\u0902 \u092E\u0947\u0902 \u0924\u0940\u0928 \u0928\u0902\u092C\u0930 \u092A\u0922\u093C\u0947\u0902: \u092E\u0942\u0932\u0927\u0928, \u0926\u0930 \u0914\u0930 \u0938\u093E\u0932\u0964 \u0938\u093E\u0927\u093E\u0930\u0923 \u092C\u094D\u092F\u093E\u091C \u0926\u093F\u0916\u093E\u090F\u0901: P \xD7 R \xD7 T / 100\u0964"],["Use `float(input())` three times. Do not add extra words to the output.","`float(input())` \u0924\u0940\u0928 \u092C\u093E\u0930 \u0932\u093F\u0916\u0947\u0902\u0964 \u0906\u0909\u091F\u092A\u0941\u091F \u092E\u0947\u0902 \u0914\u0930 \u0936\u092C\u094D\u0926 \u0928 \u091C\u094B\u0921\u093C\u0947\u0902\u0964"],`# Read principal, rate and years, one on each line
`,`p = float(input())
r = float(input())
t = float(input())
print(p * r * t / 100)
`,null,[[`1000
5
2`,"100.0"],[`2500
8
3`,"600.0"],[`0
7
4`,"0.0"],[`1200.5
10
1`,"120.05"],[`5000
4.5
2`,"450.0"]]),ee("p04","py",1,["Biggest of three","\u0924\u0940\u0928 \u092E\u0947\u0902 \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E"],["Return the largest of `a`, `b` and `c`. Try it with `if` first, without `max()`.","`a`, `b` \u0914\u0930 `c` \u092E\u0947\u0902 \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E return \u0915\u0930\u0947\u0902\u0964 \u092A\u0939\u0932\u0947 `max()` \u0915\u0947 \u092C\u093F\u0928\u093E `if` \u0938\u0947 \u0915\u094B\u0936\u093F\u0936 \u0915\u0930\u0947\u0902\u0964"],["Keep the biggest so far in a variable.","\u0905\u092C \u0924\u0915 \u0915\u093E \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E \u090F\u0915 \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u092E\u0947\u0902 \u0930\u0916\u0947\u0902\u0964"],`def biggest(a, b, c):
    pass
`,`def biggest(a, b, c):
    big = a
    if b > big:
        big = b
    if c > big:
        big = c
    return big
`,"biggest",[[[1,5,3],5],[[9,2,4],9],[[-1,-5,-3],-1],[[7,7,2],7],[[0,1,2],2]]),ee("p05","py",1,["Pass or fail","\u092A\u093E\u0938 \u092F\u093E \u092B\u093C\u0947\u0932"],['Return a grade for `marks`: 75 and above `"A"`, 60 and above `"B"`, 33 and above `"C"`, otherwise `"F"`.','`marks` \u0915\u093E \u0917\u094D\u0930\u0947\u0921 return \u0915\u0930\u0947\u0902: 75 \u0914\u0930 \u090A\u092A\u0930 `"A"`, 60 \u0914\u0930 \u090A\u092A\u0930 `"B"`, 33 \u0914\u0930 \u090A\u092A\u0930 `"C"`, \u0928\u0939\u0940\u0902 \u0924\u094B `"F"`\u0964'],["Check the highest limit first.","\u0938\u092C\u0938\u0947 \u090A\u0901\u091A\u0940 \u0938\u0940\u092E\u093E \u092A\u0939\u0932\u0947 \u0926\u0947\u0916\u0947\u0902\u0964"],`def grade(marks):
    pass
`,`def grade(marks):
    if marks >= 75:
        return "A"
    if marks >= 60:
        return "B"
    if marks >= 33:
        return "C"
    return "F"
`,"grade",[[[80],"A"],[[33],"C"],[[75],"A"],[[60],"B"],[[74.5],"B"],[[32],"F"]]),ee("p06","py",1,["Reverse a word","\u0936\u092C\u094D\u0926 \u0915\u094B \u0909\u0932\u094D\u091F\u093E \u0915\u0930\u0947\u0902"],["Return the text `s` backwards.","\u091F\u0947\u0915\u094D\u0938\u094D\u091F `s` \u0915\u094B \u0909\u0932\u094D\u091F\u093E \u0915\u0930\u0915\u0947 return \u0915\u0930\u0947\u0902\u0964"],["A slice with step -1: `s[::-1]`.","-1 \u0935\u093E\u0932\u093E \u0938\u094D\u0932\u093E\u0907\u0938: `s[::-1]`\u0964"],`def reverse(s):
    pass
`,`def reverse(s):
    return s[::-1]
`,"reverse",[[["Python"],"nohtyP"],[["abc"],"cba"],[[""],""],[["a"],"a"],[["12 34"],"43 21"]]),ee("p07","py",1,["Sum up to n","n \u0924\u0915 \u0915\u093E \u091C\u094B\u0921\u093C"],["Return 1 + 2 + 3 + ... + n. For 0, return 0.","1 + 2 + 3 + ... + n return \u0915\u0930\u0947\u0902\u0964 0 \u0915\u0947 \u0932\u093F\u090F 0 \u0926\u0947\u0902\u0964"],["Start with `total = 0` before the loop.","\u0932\u0942\u092A \u0938\u0947 \u092A\u0939\u0932\u0947 `total = 0` \u0932\u093F\u0916\u0947\u0902\u0964"],`def sum_to(n):
    total = 0
    # your loop here
    return total
`,`def sum_to(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total
`,"sum_to",[[[5],15],[[10],55],[[1],1],[[0],0],[[1e3],500500]]),ee("p08","py",1,["Count the vowels","\u0938\u094D\u0935\u0930 \u0917\u093F\u0928\u0947\u0902"],["Return how many vowels (a, e, i, o, u) are in `text`. Capital letters count too.","`text` \u092E\u0947\u0902 \u0915\u093F\u0924\u0928\u0947 \u0938\u094D\u0935\u0930 (a, e, i, o, u) \u0939\u0948\u0902, return \u0915\u0930\u0947\u0902\u0964 \u092C\u0921\u093C\u0947 \u0905\u0915\u094D\u0937\u0930 \u092D\u0940 \u0917\u093F\u0928\u0947\u0902\u0964"],["Turn the text into small letters first with `.lower()`.","\u092A\u0939\u0932\u0947 `.lower()` \u0938\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u094B \u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930\u094B\u0902 \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902\u0964"],`def count_vowels(text):
    pass
`,`def count_vowels(text):
    return sum(1 for c in text.lower() if c in "aeiou")
`,"count_vowels",[[["banana"],3],[["India"],3],[["rhythm"],0],[["AEIOU"],5],[[""],0]]),ee("p09","py",1,["Multiplication table","\u092A\u0939\u093E\u0921\u093C\u093E"],["Read a number `n` and print its table from 1 to 10, one line each, exactly like `7 x 1 = 7`.","\u0928\u0902\u092C\u0930 `n` \u092A\u0922\u093C\u0947\u0902 \u0914\u0930 1 \u0938\u0947 10 \u0924\u0915 \u092A\u0939\u093E\u0921\u093C\u093E \u0926\u093F\u0916\u093E\u090F\u0901, \u0939\u0930 \u0932\u093E\u0907\u0928 \u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0910\u0938\u0947: `7 x 1 = 7`\u0964"],['Use an f-string: `f"{n} x {i} = {n * i}"`.','f-string \u0932\u093F\u0916\u0947\u0902: `f"{n} x {i} = {n * i}"`\u0964'],`n = int(input())
`,`n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
`,null,[["7",[1,2,3,4,5,6,7,8,9,10].map(n=>`7 x ${n} = ${7*n}`).join(`
`)],["12",[1,2,3,4,5,6,7,8,9,10].map(n=>`12 x ${n} = ${12*n}`).join(`
`)],["0",[1,2,3,4,5,6,7,8,9,10].map(n=>`0 x ${n} = 0`).join(`
`)]]),ee("p10","py",1,["Average of a list","\u0932\u093F\u0938\u094D\u091F \u0915\u093E \u0914\u0938\u0924"],["Return the average of the numbers in `nums`. For an empty list, return 0.","`nums` \u0915\u0947 \u0928\u0902\u092C\u0930\u094B\u0902 \u0915\u093E \u0914\u0938\u0924 return \u0915\u0930\u0947\u0902\u0964 \u0916\u093C\u093E\u0932\u0940 \u0932\u093F\u0938\u094D\u091F \u0915\u0947 \u0932\u093F\u090F 0 \u0926\u0947\u0902\u0964"],["`sum(nums) / len(nums)`, but check the empty list first.","`sum(nums) / len(nums)`, \u092A\u0930 \u092A\u0939\u0932\u0947 \u0916\u093C\u093E\u0932\u0940 \u0932\u093F\u0938\u094D\u091F \u091C\u093E\u0901\u091A\u0947\u0902\u0964"],`def average(nums):
    pass
`,`def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)
`,"average",[[[[2,4,6]],4],[[[5]],5],[[[]],0],[[[1,2]],1.5],[[[-3,3]],0]]),ee("p11","py",2,["Palindrome","\u092A\u0948\u0932\u093F\u0902\u0921\u094D\u0930\u094B\u092E"],["Return `True` if `text` reads the same forwards and backwards. Ignore spaces and capital letters.","\u0905\u0917\u0930 `text` \u0906\u0917\u0947-\u092A\u0940\u091B\u0947 \u0938\u0947 \u090F\u0915 \u091C\u0948\u0938\u093E \u092A\u0922\u093C\u093E \u091C\u093E\u090F \u0924\u094B `True` return \u0915\u0930\u0947\u0902\u0964 \u0938\u094D\u092A\u0947\u0938 \u0914\u0930 \u092C\u0921\u093C\u0947-\u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930 \u0915\u093E \u092B\u093C\u0930\u094D\u0915\u093C \u0928 \u092E\u093E\u0928\u0947\u0902\u0964"],['Clean the text first: `text.replace(" ", "").lower()`.','\u092A\u0939\u0932\u0947 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0938\u093E\u092B\u093C \u0915\u0930\u0947\u0902: `text.replace(" ", "").lower()`\u0964'],`def is_palindrome(text):
    pass
`,`def is_palindrome(text):
    t = text.replace(" ", "").lower()
    return t == t[::-1]
`,"is_palindrome",[[["level"],!0],[["Python"],!1],[["Never odd or even"],!0],[[""],!0],[["ab"],!1],[["Naman"],!0]]),ee("p12","py",2,["Prime number","\u0905\u092D\u093E\u091C\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E"],["Return `True` if `n` is a prime number. A prime is bigger than 1 and divides only by 1 and itself.","\u0905\u0917\u0930 `n` \u0905\u092D\u093E\u091C\u094D\u092F \u0939\u0948 \u0924\u094B `True` return \u0915\u0930\u0947\u0902\u0964 \u0905\u092D\u093E\u091C\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E 1 \u0938\u0947 \u092C\u0921\u093C\u0940 \u0939\u094B\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0938\u093F\u0930\u094D\u092B\u093C 1 \u0914\u0930 \u0916\u093C\u0941\u0926 \u0938\u0947 \u0915\u091F\u0924\u0940 \u0939\u0948\u0964"],["Checking divisors up to the square root is enough.","\u0935\u0930\u094D\u0917\u092E\u0942\u0932 \u0924\u0915 \u0915\u0947 \u092D\u093E\u091C\u0915 \u091C\u093E\u0901\u091A\u0928\u093E \u0915\u093E\u092B\u093C\u0940 \u0939\u0948\u0964"],`def is_prime(n):
    pass
`,`def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
`,"is_prime",[[[7],!0],[[12],!1],[[1],!1],[[2],!0],[[49],!1],[[999983],!0]]),ee("p13","py",2,["Fibonacci","\u092B\u093C\u093F\u092C\u094B\u0928\u093E\u091A\u0940"],["Return a list of the first `n` Fibonacci numbers: 0, 1, 1, 2, 3, 5, ... Each is the sum of the two before it.","\u092A\u0939\u0932\u0947 `n` \u092B\u093C\u093F\u092C\u094B\u0928\u093E\u091A\u0940 \u0928\u0902\u092C\u0930\u094B\u0902 \u0915\u0940 \u0932\u093F\u0938\u094D\u091F return \u0915\u0930\u0947\u0902: 0, 1, 1, 2, 3, 5, ... \u0939\u0930 \u0928\u0902\u092C\u0930 \u092A\u093F\u091B\u0932\u0947 \u0926\u094B \u0915\u093E \u091C\u094B\u0921\u093C \u0939\u0948\u0964"],["Keep two variables and move both forward: `a, b = b, a + b`.","\u0926\u094B \u0935\u0947\u0930\u093F\u090F\u092C\u0932 \u0930\u0916\u0947\u0902 \u0914\u0930 \u0926\u094B\u0928\u094B\u0902 \u0915\u094B \u0906\u0917\u0947 \u092C\u0922\u093C\u093E\u090F\u0901: `a, b = b, a + b`\u0964"],`def fibonacci(n):
    result = []
    return result
`,`def fibonacci(n):
    result = []
    a, b = 0, 1
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result
`,"fibonacci",[[[5],[0,1,1,2,3]],[[1],[0]],[[0],[]],[[2],[0,1]],[[10],[0,1,1,2,3,5,8,13,21,34]]]),ee("p14","py",2,["Factorial","\u092B\u093C\u0948\u0915\u094D\u091F\u094B\u0930\u093F\u092F\u0932"],["Return n! = 1 \xD7 2 \xD7 ... \xD7 n. Remember that 0! is 1.","n! = 1 \xD7 2 \xD7 ... \xD7 n return \u0915\u0930\u0947\u0902\u0964 \u092F\u093E\u0926 \u0930\u0916\u0947\u0902, 0! \u0915\u093E \u092E\u093E\u0928 1 \u0939\u0948\u0964"],["Begin with `result = 1`, not 0.","`result = 1` \u0938\u0947 \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902, 0 \u0938\u0947 \u0928\u0939\u0940\u0902\u0964"],`def factorial(n):
    pass
`,`def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
`,"factorial",[[[5],120],[[3],6],[[0],1],[[1],1],[[12],479001600]]),ee("p15","py",2,["Sum of digits","\u0905\u0902\u0915\u094B\u0902 \u0915\u093E \u091C\u094B\u0921\u093C"],["Return the sum of the digits of `n`. For 472 that is 4 + 7 + 2 = 13. `n` can be negative.","`n` \u0915\u0947 \u0905\u0902\u0915\u094B\u0902 \u0915\u093E \u091C\u094B\u0921\u093C return \u0915\u0930\u0947\u0902\u0964 472 \u0915\u0947 \u0932\u093F\u090F 4 + 7 + 2 = 13\u0964 `n` \u090B\u0923\u093E\u0924\u094D\u092E\u0915 \u0939\u094B \u0938\u0915\u0924\u093E \u0939\u0948\u0964"],["`abs(n)` removes the minus sign; `str()` lets you loop over digits.","`abs(n)` \u090B\u0923 \u091A\u093F\u0939\u094D\u0928 \u0939\u091F\u093E\u0924\u093E \u0939\u0948; `str()` \u0938\u0947 \u0905\u0902\u0915\u094B\u0902 \u092A\u0930 \u0932\u0942\u092A \u091A\u0932\u093E \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964"],`def digit_sum(n):
    pass
`,`def digit_sum(n):
    return sum(int(d) for d in str(abs(n)))
`,"digit_sum",[[[472],13],[[9],9],[[0],0],[[-56],11],[[1e6],1]]),ee("p16","py",2,["Second largest","\u0926\u0942\u0938\u0930\u093E \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E"],["Return the second largest **different** number in `nums`. If there is none, return `None`.","`nums` \u092E\u0947\u0902 \u0926\u0942\u0938\u0930\u093E \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E **\u0905\u0932\u0917** \u0928\u0902\u092C\u0930 return \u0915\u0930\u0947\u0902\u0964 \u0928 \u0939\u094B \u0924\u094B `None` \u0926\u0947\u0902\u0964"],["A set removes repeats.","\u0938\u0947\u091F \u0926\u094B\u0939\u0930\u093E\u0935 \u0939\u091F\u093E \u0926\u0947\u0924\u093E \u0939\u0948\u0964"],`def second_largest(nums):
    pass
`,`def second_largest(nums):
    s = sorted(set(nums))
    return s[-2] if len(s) >= 2 else None
`,"second_largest",[[[[4,9,7]],7],[[[5,5,3]],3],[[[8]],null],[[[2,2]],null],[[[-1,-5,-3]],-3]]),ee("p17","py",2,["Word counter","\u0936\u092C\u094D\u0926\u094B\u0902 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940"],["Return a dictionary that says how many times each word appears in `text`. Use small letters for the words.","\u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 return \u0915\u0930\u0947\u0902 \u091C\u094B \u092C\u0924\u093E\u090F \u0915\u093F `text` \u092E\u0947\u0902 \u0939\u0930 \u0936\u092C\u094D\u0926 \u0915\u093F\u0924\u0928\u0940 \u092C\u093E\u0930 \u0906\u092F\u093E\u0964 \u0936\u092C\u094D\u0926 \u091B\u094B\u091F\u0947 \u0905\u0915\u094D\u0937\u0930\u094B\u0902 \u092E\u0947\u0902 \u0930\u0916\u0947\u0902\u0964"],["`text.lower().split()` gives the words; `count.get(w, 0) + 1` counts.","`text.lower().split()` \u0936\u092C\u094D\u0926 \u0926\u0947\u0924\u093E \u0939\u0948; `count.get(w, 0) + 1` \u0917\u093F\u0928\u0924\u093E \u0939\u0948\u0964"],`def word_count(text):
    count = {}
    return count
`,`def word_count(text):
    count = {}
    for w in text.lower().split():
        count[w] = count.get(w, 0) + 1
    return count
`,"word_count",[[["red blue red"],{red:2,blue:1}],[["Hi hi HI"],{hi:3}],[[""],{}],[["one"],{one:1}],[["  a  b a "],{a:2,b:1}]]),ee("p18","py",2,["Remove repeats","\u0926\u094B\u0939\u0930\u093E\u0935 \u0939\u091F\u093E\u090F\u0901"],["Return a new list without repeated values, keeping the order in which they first appear.","\u0926\u094B\u0939\u0930\u093E\u0908 \u0917\u0908 \u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u0947 \u092C\u093F\u0928\u093E \u0928\u0908 \u0932\u093F\u0938\u094D\u091F return \u0915\u0930\u0947\u0902, \u0915\u094D\u0930\u092E \u0935\u0939\u0940 \u0930\u0939\u0947 \u091C\u093F\u0938\u092E\u0947\u0902 \u0935\u0947 \u092A\u0939\u0932\u0940 \u092C\u093E\u0930 \u0906\u0908\u0902\u0964"],["Add an item only if it is not already in the result.","\u091A\u0940\u091C\u093C \u0924\u092D\u0940 \u091C\u094B\u0921\u093C\u0947\u0902 \u091C\u092C \u0935\u0939 \u0928\u0924\u0940\u091C\u0947 \u092E\u0947\u0902 \u092A\u0939\u0932\u0947 \u0938\u0947 \u0928 \u0939\u094B\u0964"],`def unique(items):
    pass
`,`def unique(items):
    out = []
    for x in items:
        if x not in out:
            out.append(x)
    return out
`,"unique",[[[[3,1,3,2,1]],[3,1,2]],[[["a","a"]],["a"]],[[[]],[]],[[[1,2,3]],[1,2,3]],[[[0,0,0,5]],[0,5]]]),ee("p19","py",2,["FizzBuzz","FizzBuzz"],['Return a list for 1 to `n`: `"Fizz"` for multiples of 3, `"Buzz"` for 5, `"FizzBuzz"` for both, otherwise the number as text.','1 \u0938\u0947 `n` \u0924\u0915 \u0915\u0940 \u0932\u093F\u0938\u094D\u091F return \u0915\u0930\u0947\u0902: 3 \u0915\u0947 \u0917\u0941\u0923\u091C \u092A\u0930 `"Fizz"`, 5 \u092A\u0930 `"Buzz"`, \u0926\u094B\u0928\u094B\u0902 \u092A\u0930 `"FizzBuzz"`, \u0928\u0939\u0940\u0902 \u0924\u094B \u0928\u0902\u092C\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902\u0964'],["Check for both (15) first.","\u092A\u0939\u0932\u0947 \u0926\u094B\u0928\u094B\u0902 (15) \u0915\u0940 \u091C\u093E\u0901\u091A \u0915\u0930\u0947\u0902\u0964"],`def fizzbuzz(n):
    pass
`,`def fizzbuzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out
`,"fizzbuzz",[[[5],["1","2","Fizz","4","Buzz"]],[[3],["1","2","Fizz"]],[[15],["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]],[[0],[]],[[1],["1"]]]),ee("p20","py",2,["Leap year","\u0932\u0940\u092A \u0935\u0930\u094D\u0937"],["Return `True` for a leap year: divisible by 4, but century years only when divisible by 400.","\u0932\u0940\u092A \u0935\u0930\u094D\u0937 \u0915\u0947 \u0932\u093F\u090F `True` return \u0915\u0930\u0947\u0902: 4 \u0938\u0947 \u0915\u091F\u0947, \u092A\u0930 \u0936\u0924\u093E\u092C\u094D\u0926\u0940 \u0935\u0930\u094D\u0937 \u0924\u092D\u0940 \u091C\u092C 400 \u0938\u0947 \u0915\u091F\u0947\u0964"],["1900 is not a leap year, but 2000 is.","1900 \u0932\u0940\u092A \u0935\u0930\u094D\u0937 \u0928\u0939\u0940\u0902 \u0939\u0948, \u092A\u0930 2000 \u0939\u0948\u0964"],`def is_leap(year):
    pass
`,`def is_leap(year):
    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)
`,"is_leap",[[[2024],!0],[[2026],!1],[[1900],!1],[[2e3],!0],[[2100],!1]]),ee("p21","py",3,["Anagrams","\u0910\u0928\u093E\u0917\u094D\u0930\u093E\u092E"],['Return `True` if the two texts use exactly the same letters. Ignore spaces and capitals: "Listen" and "Silent".','\u0905\u0917\u0930 \u0926\u094B\u0928\u094B\u0902 \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u092E\u0947\u0902 \u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0935\u0939\u0940 \u0905\u0915\u094D\u0937\u0930 \u0939\u094B\u0902 \u0924\u094B `True` return \u0915\u0930\u0947\u0902\u0964 \u0938\u094D\u092A\u0947\u0938 \u0914\u0930 \u092C\u0921\u093C\u0947 \u0905\u0915\u094D\u0937\u0930 \u0915\u093E \u092B\u093C\u0930\u094D\u0915\u093C \u0928 \u092E\u093E\u0928\u0947\u0902: "Listen" \u0914\u0930 "Silent"\u0964'],["Sort the letters of both and compare.","\u0926\u094B\u0928\u094B\u0902 \u0915\u0947 \u0905\u0915\u094D\u0937\u0930 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0932\u0917\u093E\u0915\u0930 \u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0947\u0902\u0964"],`def anagram(a, b):
    pass
`,`def anagram(a, b):
    f = lambda s: sorted(s.replace(" ", "").lower())
    return f(a) == f(b)
`,"anagram",[[["Listen","Silent"],!0],[["cat","car"],!1],[["aab","abb"],!1],[["Dormitory","Dirty room"],!0],[["",""],!0]]),ee("p22","py",3,["Binary search","\u092C\u093E\u0907\u0928\u0930\u0940 \u0938\u0930\u094D\u091A"],["`nums` is sorted. Return the position of `x`, or -1 if it is not there. Halve the search area each time.","`nums` \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0939\u0948\u0964 `x` \u0915\u0940 \u091C\u0917\u0939 return \u0915\u0930\u0947\u0902, \u0928 \u0939\u094B \u0924\u094B -1\u0964 \u0939\u0930 \u092C\u093E\u0930 \u0916\u094B\u091C \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u0906\u0927\u093E \u0915\u0930\u0947\u0902\u0964"],["Keep `lo` and `hi`; look at the middle and drop one half.","`lo` \u0914\u0930 `hi` \u0930\u0916\u0947\u0902; \u092C\u0940\u091A \u0935\u093E\u0932\u093E \u0926\u0947\u0916\u0947\u0902 \u0914\u0930 \u090F\u0915 \u0906\u0927\u093E \u091B\u094B\u0921\u093C \u0926\u0947\u0902\u0964"],`def search(nums, x):
    lo = 0
    hi = len(nums) - 1
    return -1
`,`def search(nums, x):
    lo = 0
    hi = len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return mid
        if nums[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,"search",[[[[1,3,5,7],5],2],[[[1,3,5,7],4],-1],[[[],1],-1],[[[2],2],0],[[[1,2,3,4,5,6],6],5]]),ee("p23","py",3,["Bubble sort","\u092C\u092C\u0932 \u0938\u0949\u0930\u094D\u091F"],["Return a sorted copy of `nums`, smallest first, without using `sort()` or `sorted()`.","`nums` \u0915\u0940 \u0915\u094D\u0930\u092E\u092C\u0926\u094D\u0927 \u0915\u0949\u092A\u0940 return \u0915\u0930\u0947\u0902, \u091B\u094B\u091F\u093E \u092A\u0939\u0932\u0947, `sort()` \u092F\u093E `sorted()` \u0915\u0947 \u092C\u093F\u0928\u093E\u0964"],["Compare neighbours and swap: `a[j], a[j + 1] = a[j + 1], a[j]`.","\u092A\u0921\u093C\u094B\u0938\u093F\u092F\u094B\u0902 \u0915\u0940 \u0924\u0941\u0932\u0928\u093E \u0915\u0930\u0915\u0947 \u092C\u0926\u0932\u0947\u0902: `a[j], a[j + 1] = a[j + 1], a[j]`\u0964"],`def bubble_sort(nums):
    a = nums[:]
    return a
`,`def bubble_sort(nums):
    a = nums[:]
    for i in range(len(a)):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a
`,"bubble_sort",[[[[3,1,2]],[1,2,3]],[[[5,5,1]],[1,5,5]],[[[]],[]],[[[9,7,5,3,1]],[1,3,5,7,9]],[[[-2,4,-9]],[-9,-2,4]]]),ee("p24","py",3,["Balanced brackets","\u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0915\u0940 \u091C\u094B\u0921\u093C\u0940"],["Return `True` if every bracket in `s` is closed in the right order. Brackets: `()`, `[]`, `{}`.","\u0905\u0917\u0930 `s` \u0915\u093E \u0939\u0930 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0938\u0939\u0940 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u092C\u0902\u0926 \u0939\u094B \u0924\u094B `True` return \u0915\u0930\u0947\u0902\u0964 \u092C\u094D\u0930\u0948\u0915\u0947\u091F: `()`, `[]`, `{}`\u0964"],["Push opening brackets on a list and pop when one closes.","\u0916\u0941\u0932\u0928\u0947 \u0935\u093E\u0932\u0947 \u092C\u094D\u0930\u0948\u0915\u0947\u091F \u0932\u093F\u0938\u094D\u091F \u092E\u0947\u0902 \u0921\u093E\u0932\u0947\u0902 \u0914\u0930 \u092C\u0902\u0926 \u0939\u094B\u0928\u0947 \u092A\u0930 pop \u0915\u0930\u0947\u0902\u0964"],`def balanced(s):
    pass
`,`def balanced(s):
    pair = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in "([{":
            stack.append(c)
        elif c in pair:
            if not stack or stack.pop() != pair[c]:
                return False
    return not stack
`,"balanced",[[["(a[b]{c})"],!0],[["(]"],!1],[["(("],!1],[[""],!0],[["([)]"],!1],[[")("],!1]]),ee("p25","py",3,["Flip rows and columns","\u092A\u0902\u0915\u094D\u0924\u093F \u0914\u0930 \u0915\u0949\u0932\u092E \u092C\u0926\u0932\u0947\u0902"],["Return the transpose of a matrix: rows become columns. `[[1, 2], [3, 4]]` gives `[[1, 3], [2, 4]]`.","\u092E\u0948\u091F\u094D\u0930\u093F\u0915\u094D\u0938 \u0915\u093E transpose return \u0915\u0930\u0947\u0902: \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0901 \u0915\u0949\u0932\u092E \u092C\u0928 \u091C\u093E\u090F\u0901\u0964 `[[1, 2], [3, 4]]` \u0938\u0947 `[[1, 3], [2, 4]]`\u0964"],["The new row `j` holds item `j` of every old row.","\u0928\u0908 \u092A\u0902\u0915\u094D\u0924\u093F `j` \u092E\u0947\u0902 \u0939\u0930 \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0902\u0915\u094D\u0924\u093F \u0915\u0940 \u091A\u0940\u091C\u093C `j` \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],`def transpose(m):
    pass
`,`def transpose(m):
    return [[row[j] for row in m] for j in range(len(m[0]))]
`,"transpose",[[[[[1,2],[3,4]]],[[1,3],[2,4]]],[[[[1,2,3]]],[[1],[2],[3]]],[[[[5]]],[[5]]],[[[[1,2],[3,4],[5,6]]],[[1,3,5],[2,4,6]]]]),ee("p26","py",3,["Two numbers with a total","\u0915\u0941\u0932 \u091C\u094B\u0921\u093C \u0935\u093E\u0932\u0947 \u0926\u094B \u0928\u0902\u092C\u0930"],["Return the positions `[i, j]` (i < j) of two numbers in `nums` that add up to `target`. There is exactly one answer.","`nums` \u0915\u0947 \u0909\u0928 \u0926\u094B \u0928\u0902\u092C\u0930\u094B\u0902 \u0915\u0940 \u091C\u0917\u0939 `[i, j]` (i < j) return \u0915\u0930\u0947\u0902 \u091C\u093F\u0928\u0915\u093E \u091C\u094B\u0921\u093C `target` \u0939\u0948\u0964 \u0909\u0924\u094D\u0924\u0930 \u090F\u0915 \u0939\u0940 \u0939\u0948\u0964"],["Remember each number you have seen, with its position, in a dictionary.","\u0926\u0947\u0916\u0947 \u0917\u090F \u0939\u0930 \u0928\u0902\u092C\u0930 \u0915\u094B \u0909\u0938\u0915\u0940 \u091C\u0917\u0939 \u0915\u0947 \u0938\u093E\u0925 \u0921\u093F\u0915\u094D\u0936\u0928\u0930\u0940 \u092E\u0947\u0902 \u0930\u0916\u0947\u0902\u0964"],`def two_sum(nums, target):
    pass
`,`def two_sum(nums, target):
    seen = {}
    for j, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], j]
        seen[x] = j
`,"two_sum",[[[[2,7,11,15],9],[0,1]],[[[3,2,4],6],[1,2]],[[[3,3],6],[0,1]],[[[-1,5,8],7],[0,2]],[[[1,2,3,4,50],54],[3,4]]]),ee("j01","js",1,["Greeting","\u0905\u092D\u093F\u0935\u093E\u0926\u0928"],['Return `"Hello, NAME!"` for the given name.','\u0926\u093F\u090F \u0917\u090F \u0928\u093E\u092E \u0915\u0947 \u0932\u093F\u090F `"Hello, NAME!"` return \u0915\u0930\u0947\u0902\u0964'],["Use backticks: `` `Hello, ${name}!` ``","\u092C\u0948\u0915\u091F\u093F\u0915 \u0932\u093F\u0916\u0947\u0902: `` `Hello, ${name}!` ``"],`function greet(name) {

}
`,"function greet(name) {\n  return `Hello, ${name}!`;\n}\n","greet",[[["Asha"],"Hello, Asha!"],[["Ravi"],"Hello, Ravi!"],[[""],"Hello, !"],[["Meena Rao"],"Hello, Meena Rao!"]]),ee("j02","js",1,["Celsius to Fahrenheit","\u0938\u0947\u0932\u094D\u0938\u093F\u092F\u0938 \u0938\u0947 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F"],["Return the temperature in Fahrenheit: C \xD7 9 / 5 + 32.","\u0924\u093E\u092A\u092E\u093E\u0928 \u092B\u093C\u093E\u0930\u0947\u0928\u0939\u093E\u0907\u091F \u092E\u0947\u0902 return \u0915\u0930\u0947\u0902: C \xD7 9 / 5 + 32\u0964"],["Multiply first, then add 32.","\u092A\u0939\u0932\u0947 \u0917\u0941\u0923\u093E, \u092B\u093F\u0930 32 \u091C\u094B\u0921\u093C\u0947\u0902\u0964"],`function toFahrenheit(c) {

}
`,`function toFahrenheit(c) {
  return (c * 9) / 5 + 32;
}
`,"toFahrenheit",[[[0],32],[[100],212],[[37],98.6],[[-40],-40]]),ee("j03","js",1,["Largest in an array","array \u092E\u0947\u0902 \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E"],["Return the largest number in `nums`. For an empty array, return `null`.","`nums` \u092E\u0947\u0902 \u0938\u092C\u0938\u0947 \u092C\u0921\u093C\u093E \u0928\u0902\u092C\u0930 return \u0915\u0930\u0947\u0902\u0964 \u0916\u093C\u093E\u0932\u0940 array \u0915\u0947 \u0932\u093F\u090F `null` \u0926\u0947\u0902\u0964"],["`Math.max(...nums)` works, but check the length first.","`Math.max(...nums)` \u091A\u0932\u0947\u0917\u093E, \u092A\u0930 \u092A\u0939\u0932\u0947 length \u0926\u0947\u0916\u0947\u0902\u0964"],`function largest(nums) {

}
`,`function largest(nums) {
  return nums.length ? Math.max(...nums) : null;
}
`,"largest",[[[[3,9,2]],9],[[[5]],5],[[[]],null],[[[-4,-2,-8]],-2]]),ee("j04","js",1,["Double every number","\u0939\u0930 \u0928\u0902\u092C\u0930 \u0926\u094B\u0917\u0941\u0928\u093E"],["Return a new array where every number is doubled.","\u0928\u092F\u093E array return \u0915\u0930\u0947\u0902 \u091C\u093F\u0938\u092E\u0947\u0902 \u0939\u0930 \u0928\u0902\u092C\u0930 \u0926\u094B\u0917\u0941\u0928\u093E \u0939\u094B\u0964"],["`map` makes a new array.","`map` \u0928\u092F\u093E array \u092C\u0928\u093E\u0924\u093E \u0939\u0948\u0964"],`function doubleAll(nums) {

}
`,`function doubleAll(nums) {
  return nums.map((n) => n * 2);
}
`,"doubleAll",[[[[1,2,3]],[2,4,6]],[[[0,-5]],[0,-10]],[[[]],[]],[[[1.5]],[3]]]),ee("j05","js",1,["Keep the even numbers","\u0938\u092E \u0928\u0902\u092C\u0930 \u0930\u0916\u0947\u0902"],["Return only the even numbers, in the same order.","\u0938\u093F\u0930\u094D\u092B\u093C \u0938\u092E \u0928\u0902\u092C\u0930 \u0909\u0938\u0940 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 return \u0915\u0930\u0947\u0902\u0964"],["`filter` keeps items for which the test is true.","`filter` \u0935\u0939\u0940 \u0930\u0916\u0924\u093E \u0939\u0948 \u091C\u093F\u0928\u0915\u0947 \u0932\u093F\u090F \u0936\u0930\u094D\u0924 \u0938\u0939\u0940 \u0939\u094B\u0964"],`function evens(nums) {

}
`,`function evens(nums) {
  return nums.filter((n) => n % 2 === 0);
}
`,"evens",[[[[1,2,3,4]],[2,4]],[[[7,9]],[]],[[[0,-2,5]],[0,-2]],[[[]],[]]]),ee("j06","js",2,["Capital letters","\u092C\u0921\u093C\u0947 \u0905\u0915\u094D\u0937\u0930"],['Make the first letter of every word a capital: `"good morning"` becomes `"Good Morning"`.','\u0939\u0930 \u0936\u092C\u094D\u0926 \u0915\u093E \u092A\u0939\u0932\u093E \u0905\u0915\u094D\u0937\u0930 \u092C\u0921\u093C\u093E \u0915\u0930\u0947\u0902: `"good morning"` \u0938\u0947 `"Good Morning"`\u0964'],["Split at spaces, change each word, then join.","\u0938\u094D\u092A\u0947\u0938 \u092A\u0930 split \u0915\u0930\u0947\u0902, \u0939\u0930 \u0936\u092C\u094D\u0926 \u092C\u0926\u0932\u0947\u0902, \u092B\u093F\u0930 join \u0915\u0930\u0947\u0902\u0964"],`function titleCase(text) {

}
`,`function titleCase(text) {
  return text
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
`,"titleCase",[[["good morning"],"Good Morning"],[["india"],"India"],[[""],""],[["a b c"],"A B C"],[["Already Done"],"Already Done"]]),ee("j07","js",2,["Cart total","\u0915\u093E\u0930\u094D\u091F \u0915\u093E \u0915\u0941\u0932"],["Each item in `cart` looks like `{ price: 20, qty: 3 }`. Return the total cost.","`cart` \u0915\u0940 \u0939\u0930 \u091A\u0940\u091C\u093C `{ price: 20, qty: 3 }` \u091C\u0948\u0938\u0940 \u0939\u0948\u0964 \u0915\u0941\u0932 \u0915\u093C\u0940\u092E\u0924 return \u0915\u0930\u0947\u0902\u0964"],["`reduce` with a starting value of 0.","`reduce` \u091C\u093F\u0938\u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924 0 \u0938\u0947 \u0939\u094B\u0964"],`function cartTotal(cart) {

}
`,`function cartTotal(cart) {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}
`,"cartTotal",[[[[{price:20,qty:3}]],60],[[[{price:10,qty:1},{price:5,qty:4}]],30],[[[]],0],[[[{price:99.5,qty:2}]],199]]),ee("j08","js",2,["Count each letter","\u0939\u0930 \u0905\u0915\u094D\u0937\u0930 \u0917\u093F\u0928\u0947\u0902"],['Return an object with the count of every letter in `word`: `"aab"` gives `{ a: 2, b: 1 }`.','`word` \u0915\u0947 \u0939\u0930 \u0905\u0915\u094D\u0937\u0930 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 \u0935\u093E\u0932\u093E object return \u0915\u0930\u0947\u0902: `"aab"` \u0938\u0947 `{ a: 2, b: 1 }`\u0964'],["`count[c] = (count[c] || 0) + 1`","`count[c] = (count[c] || 0) + 1`"],`function letterCount(word) {
  const count = {};
  return count;
}
`,`function letterCount(word) {
  const count = {};
  for (const c of word) count[c] = (count[c] || 0) + 1;
  return count;
}
`,"letterCount",[[["aab"],{a:2,b:1}],[["xyz"],{x:1,y:1,z:1}],[[""],{}],[["mississippi"],{m:1,i:4,s:4,p:2}]]),ee("j09","js",2,["Longest word","\u0938\u092C\u0938\u0947 \u0932\u0902\u092C\u093E \u0936\u092C\u094D\u0926"],["Return the longest word in the sentence. If two are equal, return the first.","\u0935\u093E\u0915\u094D\u092F \u0915\u093E \u0938\u092C\u0938\u0947 \u0932\u0902\u092C\u093E \u0936\u092C\u094D\u0926 return \u0915\u0930\u0947\u0902\u0964 \u0926\u094B \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902 \u0924\u094B \u092A\u0939\u0932\u093E\u0964"],["Keep the best word so far and use `>`, not `>=`.","\u0905\u092C \u0924\u0915 \u0915\u093E \u0938\u092C\u0938\u0947 \u0932\u0902\u092C\u093E \u0930\u0916\u0947\u0902 \u0914\u0930 `>=` \u0928\u0939\u0940\u0902, `>` \u0932\u093F\u0916\u0947\u0902\u0964"],`function longestWord(sentence) {

}
`,`function longestWord(sentence) {
  let best = "";
  for (const w of sentence.split(" ")) if (w.length > best.length) best = w;
  return best;
}
`,"longestWord",[[["I love programming"],"programming"],[["one two six"],"one"],[[""],""],[["a bb ccc dd"],"ccc"]]),ee("j10","js",2,["Valid phone number","\u0938\u0939\u0940 \u092B\u093C\u094B\u0928 \u0928\u0902\u092C\u0930"],["Return `true` if the text is a 10-digit Indian mobile number: only digits, and the first one is 6, 7, 8 or 9.","\u0905\u0917\u0930 \u091F\u0947\u0915\u094D\u0938\u094D\u091F 10 \u0905\u0902\u0915\u094B\u0902 \u0915\u093E \u092D\u093E\u0930\u0924\u0940\u092F \u092E\u094B\u092C\u093E\u0907\u0932 \u0928\u0902\u092C\u0930 \u0939\u0948 \u0924\u094B `true` return \u0915\u0930\u0947\u0902: \u0938\u093F\u0930\u094D\u092B\u093C \u0905\u0902\u0915, \u0914\u0930 \u092A\u0939\u0932\u093E \u0905\u0902\u0915 6, 7, 8 \u092F\u093E 9\u0964"],["A regular expression: `/^[6-9]\\d{9}$/.test(text)`.","Regular expression: `/^[6-9]\\d{9}$/.test(text)`\u0964"],`function validPhone(text) {

}
`,`function validPhone(text) {
  return /^[6-9]\\d{9}$/.test(text);
}
`,"validPhone",[[["9876543210"],!0],[["12345"],!1],[["5876543210"],!1],[["98765 43210"],!1],[["98765432101"],!1],[["6000000000"],!0]]),ee("j11","js",2,["Sort by marks","\u0905\u0902\u0915\u094B\u0902 \u0938\u0947 \u0915\u094D\u0930\u092E"],["Each student looks like `{ name, marks }`. Return the **names**, highest marks first.","\u0939\u0930 \u091B\u093E\u0924\u094D\u0930 `{ name, marks }` \u091C\u0948\u0938\u093E \u0939\u0948\u0964 **\u0928\u093E\u092E** return \u0915\u0930\u0947\u0902, \u0938\u092C\u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0905\u0902\u0915 \u092A\u0939\u0932\u0947\u0964"],["Sort a copy with `[...list].sort((a, b) => b.marks - a.marks)`.","\u0915\u0949\u092A\u0940 \u0915\u094B \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0932\u0917\u093E\u090F\u0901: `[...list].sort((a, b) => b.marks - a.marks)`\u0964"],`function ranking(students) {

}
`,`function ranking(students) {
  return [...students].sort((a, b) => b.marks - a.marks).map((s) => s.name);
}
`,"ranking",[[[[{name:"A",marks:50},{name:"B",marks:90}]],["B","A"]],[[[{name:"X",marks:1}]],["X"]],[[[]],[]],[[[{name:"P",marks:9},{name:"Q",marks:100},{name:"R",marks:25}]],["Q","R","P"]]]),ee("j12","js",3,["Flatten a list","\u0905\u0902\u0926\u0930 \u0915\u0940 \u0938\u0942\u091A\u093F\u092F\u093E\u0901 \u0916\u094B\u0932\u0947\u0902"],["Return one flat array from arrays inside arrays, at any depth: `[1, [2, [3]]]` gives `[1, 2, 3]`.","array \u0915\u0947 \u0905\u0902\u0926\u0930 \u0915\u0947 array \u0915\u094B \u090F\u0915 \u0938\u0940\u0927\u0940 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u092C\u0926\u0932\u0947\u0902, \u0915\u093F\u0924\u0928\u0940 \u092D\u0940 \u0917\u0939\u0930\u093E\u0908 \u0939\u094B: `[1, [2, [3]]]` \u0938\u0947 `[1, 2, 3]`\u0964"],["If an item is an array, call your function on it again.","\u0905\u0917\u0930 \u091A\u0940\u091C\u093C array \u0939\u0948, \u0924\u094B \u0905\u092A\u0928\u0947 \u092B\u093C\u0902\u0915\u094D\u0936\u0928 \u0915\u094B \u0909\u0938 \u092A\u0930 \u092B\u093F\u0930 \u092C\u0941\u0932\u093E\u090F\u0901\u0964"],`function flatten(list) {

}
`,`function flatten(list) {
  const out = [];
  for (const x of list) {
    if (Array.isArray(x)) out.push(...flatten(x));
    else out.push(x);
  }
  return out;
}
`,"flatten",[[[[1,[2,[3]]]],[1,2,3]],[[[1,2]],[1,2]],[[[]],[]],[[[[[[5]]],6]],[5,6]]]),ee("j13","js",3,["Group by city","\u0936\u0939\u0930 \u0938\u0947 \u0938\u092E\u0942\u0939"],["Each person is `{ name, city }`. Return an object with the names of the people in each city.","\u0939\u0930 \u0935\u094D\u092F\u0915\u094D\u0924\u093F `{ name, city }` \u0939\u0948\u0964 \u0910\u0938\u093E object return \u0915\u0930\u0947\u0902 \u091C\u093F\u0938\u092E\u0947\u0902 \u0939\u0930 \u0936\u0939\u0930 \u0915\u0947 \u0932\u094B\u0917\u094B\u0902 \u0915\u0947 \u0928\u093E\u092E \u0939\u094B\u0902\u0964"],["If the city is not there yet, start it with an empty array.","\u0905\u0917\u0930 \u0936\u0939\u0930 \u0905\u092D\u0940 \u0928\u0939\u0940\u0902 \u0939\u0948, \u0924\u094B \u0909\u0938\u0947 \u0916\u093C\u093E\u0932\u0940 array \u0938\u0947 \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902\u0964"],`function groupByCity(people) {

}
`,`function groupByCity(people) {
  const out = {};
  for (const p of people) (out[p.city] = out[p.city] || []).push(p.name);
  return out;
}
`,"groupByCity",[[[[{name:"A",city:"Pune"},{name:"B",city:"Delhi"},{name:"C",city:"Pune"}]],{Pune:["A","C"],Delhi:["B"]}],[[[{name:"Z",city:"Goa"}]],{Goa:["Z"]}],[[[]],{}]]),ee("j14","js",3,["Roman numerals","\u0930\u094B\u092E\u0928 \u0905\u0902\u0915"],['Return the Roman numeral for `n` (1 to 3999): 9 is `"IX"`, 58 is `"LVIII"`.','`n` (1 \u0938\u0947 3999) \u0915\u093E \u0930\u094B\u092E\u0928 \u0905\u0902\u0915 return \u0915\u0930\u0947\u0902: 9 \u0939\u0948 `"IX"`, 58 \u0939\u0948 `"LVIII"`\u0964'],["List the values from big to small, including 900, 400, 90, 40, 9 and 4.","\u0935\u0948\u0932\u094D\u092F\u0942 \u0915\u094B \u092C\u0921\u093C\u0947 \u0938\u0947 \u091B\u094B\u091F\u0947 \u0915\u094D\u0930\u092E \u092E\u0947\u0902 \u0932\u093F\u0916\u0947\u0902, 900, 400, 90, 40, 9 \u0914\u0930 4 \u092D\u0940\u0964"],`function toRoman(n) {

}
`,`function toRoman(n) {
  const v = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const s = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
  let out = "";
  v.forEach((x, i) => {
    while (n >= x) {
      out += s[i];
      n -= x;
    }
  });
  return out;
}
`,"toRoman",[[[9],"IX"],[[58],"LVIII"],[[1],"I"],[[1994],"MCMXCIV"],[[3999],"MMMCMXCIX"],[[40],"XL"]]),...li,...hi,...di,...ui,...bi,...yi],ha={1:["Easy","\u0906\u0938\u093E\u0928"],2:["Medium","\u092E\u0927\u094D\u092F\u092E"],3:["Hard","\u0915\u0920\u093F\u0928"]};var vi={py05:["p03"],py06:["p04","p05"],py07:["p20"],py08:["p07","p09"],py09:["p15"],py10:["p10","p16"],py11:["p06","p18"],py12:["p17"],py14:["p01","p14"],web09:["j01","j02"],web12:["j03","j04","j07"]};var st=String.raw,ki=(n,e,t)=>`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${n}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
${e}
${t?`  <script src="script.js"><\/script>
`:""}</body>
</html>
`,Jo=`#include <stdio.h>
#include <string.h>

#define MAX 50
#define FILE_NAME "students.txt"

typedef struct {
    int roll;
    char name[30];
    float marks;
} Student;

Student list[MAX];
int count = 0;

void load(void) {
    FILE *f = fopen(FILE_NAME, "r");
    if (f == NULL) return;
    while (count < MAX && fscanf(f, "%d %29s %f", &list[count].roll, list[count].name, &list[count].marks) == 3) count++;
    fclose(f);
}

void save(void) {
    FILE *f = fopen(FILE_NAME, "w");
    int i;
    for (i = 0; i < count; i++) fprintf(f, "%d %s %.1f\\n", list[i].roll, list[i].name, list[i].marks);
    fclose(f);
}

void add(void) {
    if (count == MAX) { printf("The list is full\\n"); return; }
    printf("Roll number, first name and marks: ");
    if (scanf("%d %29s %f", &list[count].roll, list[count].name, &list[count].marks) == 3) {
        count++;
        printf("Added\\n");
    }
}

void show(void) {
    int i;
    printf("Roll  Name            Marks\\n");
    for (i = 0; i < count; i++) printf("%-5d %-15s %.1f\\n", list[i].roll, list[i].name, list[i].marks);
}

int main(void) {
    int choice = 0;
    load();
    while (choice != 3) {
        printf("\\n1 Add  2 Show  3 Save and exit\\nChoice: ");
        if (scanf("%d", &choice) != 1) break;
        switch (choice) {
            case 1: add(); break;
            case 2: show(); break;
            case 3: save(); break;
            default: printf("Choose 1, 2 or 3\\n");
        }
    }
    return 0;
}
`,Vo={"main.cpp":`#include <iostream>
#include <map>
#include <string>
#include "account.h"
using namespace std;

int main() {
    map<string, Account> bank;
    string command, name;
    double amount;

    cout << "Commands: add NAME, in NAME AMOUNT, out NAME AMOUNT, list, exit" << endl;
    while (cout << "> " && cin >> command && command != "exit") {
        try {
            if (command == "list") {
                for (auto &[owner, account] : bank) cout << owner << ": " << account.total() << endl;
            } else if (command == "add") {
                cin >> name;
                bank[name] = Account();
                cout << "Account for " << name << " opened" << endl;
            } else if (command == "in" || command == "out") {
                cin >> name >> amount;
                if (!bank.count(name)) throw runtime_error("there is no account for " + name);
                if (command == "in") bank[name].deposit(amount);
                else bank[name].withdraw(amount);
                cout << name << " now has " << bank[name].total() << endl;
            } else {
                cout << "I do not know that command" << endl;
            }
        } catch (const exception &e) {
            cout << "Problem: " << e.what() << endl;
        }
    }
    return 0;
}
`,"account.h":`#pragma once

class Account {
private:
    double balance = 0;

public:
    void deposit(double amount);
    void withdraw(double amount);
    double total() const { return balance; }
};
`,"account.cpp":`#include "account.h"
#include <stdexcept>

void Account::deposit(double amount) {
    if (amount <= 0) throw std::invalid_argument("the amount must be more than 0");
    balance += amount;
}

void Account::withdraw(double amount) {
    if (amount > balance) throw std::runtime_error("not enough money");
    balance -= amount;
}
`},Zo={"Main.java":`import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        School school = new School("students.csv");

        while (true) {
            System.out.println();
            System.out.println("1 Add   2 List   3 Search   4 Save and exit");
            System.out.print("Choice: ");
            switch (in.nextLine().trim()) {
                case "1" -> add(in, school);
                case "2" -> school.print();
                case "3" -> {
                    System.out.print("Name: ");
                    school.search(in.nextLine().trim());
                }
                case "4" -> {
                    try {
                        school.save();
                        System.out.println("Saved. Bye!");
                    } catch (IOException e) {
                        System.out.println("Could not save: " + e.getMessage());
                    }
                    return;
                }
                default -> System.out.println("Please type 1, 2, 3 or 4");
            }
        }
    }

    static void add(Scanner in, School school) {
        System.out.print("Name: ");
        String name = in.nextLine().trim();
        System.out.print("Marks: ");
        try {
            school.add(new Student(name, Integer.parseInt(in.nextLine().trim())));
            System.out.println("Added " + name);
        } catch (NumberFormatException e) {
            System.out.println("Marks must be a whole number");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
`,"Student.java":`public class Student implements Comparable<Student> {
    private final String name;
    private final int marks;

    public Student(String name, int marks) {
        if (name.isEmpty()) throw new IllegalArgumentException("The name is empty");
        if (marks < 0 || marks > 100) throw new IllegalArgumentException("Marks go from 0 to 100");
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }

    public int getMarks() {
        return marks;
    }

    public String getGrade() {
        return marks >= 75 ? "Distinction" : marks >= 40 ? "Pass" : "Fail";
    }

    @Override
    public int compareTo(Student other) {
        return Integer.compare(other.marks, marks);
    }

    @Override
    public String toString() {
        return String.format("%-12s %3d  %s", name, marks, getGrade());
    }
}
`,"School.java":`import java.io.*;
import java.util.*;

public class School {
    private final List<Student> students = new ArrayList<>();
    private final String file;

    public School(String file) {
        this.file = file;
        load();
    }

    public void add(Student s) {
        students.add(s);
    }

    public void print() {
        if (students.isEmpty()) {
            System.out.println("No students yet");
            return;
        }
        List<Student> sorted = new ArrayList<>(students);
        Collections.sort(sorted);
        for (Student s : sorted) System.out.println(s);
        double average = students.stream().mapToInt(Student::getMarks).average().orElse(0);
        System.out.printf("Average: %.1f%n", average);
    }

    public void search(String part) {
        boolean found = false;
        for (Student s : students) {
            if (s.getName().toLowerCase().contains(part.toLowerCase())) {
                System.out.println(s);
                found = true;
            }
        }
        if (!found) System.out.println("Nobody has that name");
    }

    public void save() throws IOException {
        try (PrintWriter out = new PrintWriter(file)) {
            for (Student s : students) out.println(s.getName() + "," + s.getMarks());
        }
    }

    private void load() {
        File f = new File(file);
        if (!f.exists()) return;
        try (BufferedReader in = new BufferedReader(new FileReader(f))) {
            String line;
            while ((line = in.readLine()) != null) {
                String[] p = line.split(",");
                students.add(new Student(p[0], Integer.parseInt(p[1])));
            }
            System.out.println(students.size() + " students loaded");
        } catch (IOException | RuntimeException e) {
            System.out.println("The file could not be read: " + e.getMessage());
        }
    }
}
`},Ko={"index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My tasks</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>My tasks</h1>
    <form id="form">
      <label for="title">New task</label>
      <div class="row">
        <input id="title" autocomplete="off" required>
        <button>Add</button>
      </div>
    </form>
    <div id="filters">
      <button data-show="all">All</button>
      <button data-show="open">Open</button>
      <button data-show="done">Done</button>
    </div>
    <ul id="list"></ul>
    <p id="count"></p>
  </main>
  <script type="module" src="script.js"><\/script>
</body>
</html>
`,"style.css":`body {
  font-family: system-ui, sans-serif;
  margin: 0;
  color: #10223f;
  background: #f6f8fb;
}

main {
  max-width: 34rem;
  margin: 0 auto;
  padding: 24px 16px;
}

.row, #filters {
  display: flex;
  gap: 8px;
  margin: 8px 0 16px;
}

input {
  flex: 1;
  min-width: 0;
  font: inherit;
  padding: 10px;
  border: 1px solid #b9c4d8;
  border-radius: 6px;
}

button {
  font: inherit;
  padding: 10px 14px;
  border: 1px solid #1f4e96;
  border-radius: 6px;
  background: #fff;
  color: #1f4e96;
}

button.on, form button {
  background: #1f4e96;
  color: #fff;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #d9dfea;
}

li span {
  flex: 1;
}

li.done span {
  text-decoration: line-through;
  color: #6a768c;
}
`,"script.ts":`import { add, load, remove, toggle, visible, type Show, type Task } from "./tasks";

let tasks: Task[] = load();
let show: Show = "all";

/** Finds a part of the page, and stops with a clear message if it is missing. */
function find<T extends Element>(selector: string): T {
  const part = document.querySelector<T>(selector);
  if (!part) throw new Error(\`The page has no \${selector}\`);
  return part;
}

const form = find<HTMLFormElement>("#form");
const title = find<HTMLInputElement>("#title");
const list = find<HTMLUListElement>("#list");
const count = find<HTMLParagraphElement>("#count");
const filters = document.querySelectorAll<HTMLButtonElement>("#filters button");

function row(task: Task): HTMLLIElement {
  const li = document.createElement("li");
  li.className = task.done ? "done" : "";

  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = task.done;
  box.style.flex = "none";
  box.setAttribute("aria-label", \`Done: \${task.title}\`);
  box.addEventListener("change", () => change(toggle(tasks, task.id)));

  const text = document.createElement("span");
  text.textContent = task.title;

  const drop = document.createElement("button");
  drop.textContent = "Delete";
  drop.addEventListener("click", () => change(remove(tasks, task.id)));

  li.append(box, text, drop);
  return li;
}

function draw(): void {
  list.replaceChildren(...visible(tasks, show).map(row));
  const open = visible(tasks, "open").length;
  count.textContent = \`\${open} of \${tasks.length} still open\`;
  for (const b of filters) b.classList.toggle("on", b.dataset.show === show);
}

function change(next: Task[]): void {
  tasks = next;
  draw();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  change(add(tasks, title.value));
  title.value = "";
});

for (const b of filters) {
  b.addEventListener("click", () => {
    show = b.dataset.show as Show;
    draw();
  });
}

draw();
`,"tasks.ts":`// The tasks themselves. This file knows nothing about the page, so it is easy to test.
export interface Task {
  readonly id: number;
  title: string;
  done: boolean;
}

export type Show = "all" | "open" | "done";

const KEY = "tasks";

export function load(): Task[] {
  const text = localStorage.getItem(KEY);
  return text === null ? [] : (JSON.parse(text) as Task[]);
}

function save(tasks: Task[]): Task[] {
  localStorage.setItem(KEY, JSON.stringify(tasks));
  return tasks;
}

export function add(tasks: Task[], title: string): Task[] {
  const clean = title.trim();
  if (clean === "") return tasks;
  const id = Math.max(0, ...tasks.map((t) => t.id)) + 1;
  return save([...tasks, { id, title: clean, done: false }]);
}

export function toggle(tasks: Task[], id: number): Task[] {
  return save(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}

export function remove(tasks: Task[], id: number): Task[] {
  return save(tasks.filter((t) => t.id !== id));
}

export function visible(tasks: Task[], show: Show): Task[] {
  switch (show) {
    case "all": return tasks;
    case "open": return tasks.filter((t) => !t.done);
    case "done": return tasks.filter((t) => t.done);
  }
}
`},Qo={"index.php":st`<?php
require "lib.php";
$me = user() ?? go("login.php");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    checkToken();
    $text = trim($_POST["text"] ?? "");
    if ($text !== "") {
        $db->prepare("INSERT INTO notes (user_id, text) VALUES (?, ?)")->execute([$me["id"], $text]);
    } elseif (isset($_POST["delete"])) {
        // The user id is part of the question, so nobody can delete notes of others.
        $db->prepare("DELETE FROM notes WHERE id = ? AND user_id = ?")->execute([$_POST["delete"], $me["id"]]);
    }
    go("index.php");
}

$word = trim($_GET["q"] ?? "");
$st = $db->prepare("SELECT * FROM notes WHERE user_id = ? AND text LIKE ? ORDER BY id DESC");
$st->execute([$me["id"], "%$word%"]);
$notes = $st->fetchAll();

$title = "Notes of " . $me["name"];
require "parts/head.php";
?>
<form method="post" class="card">
  <?= token() ?>
  <label>New note <textarea name="text" rows="3" required></textarea></label>
  <button>Save</button>
</form>

<form method="get" class="row">
  <input name="q" value="<?= e($word) ?>" placeholder="Search" aria-label="Search">
  <button>Search</button>
</form>

<?php foreach ($notes as $n): ?>
  <form method="post" class="note">
    <?= token() ?>
    <p><?= nl2br(e($n["text"])) ?></p>
    <small><?= date("j M Y, H:i", $n["made"]) ?></small>
    <button name="delete" value="<?= $n["id"] ?>">Delete</button>
  </form>
<?php endforeach ?>
<?php if (!$notes): ?>
  <p><?= $word === "" ? "No notes yet. Write the first one." : "Nothing found." ?></p>
<?php endif ?>
<p><a href="logout.php">Log out</a></p>
</body>
</html>
`,"login.php":st`<?php
require "lib.php";
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    checkToken();
    $name = trim($_POST["name"] ?? "");
    $password = $_POST["password"] ?? "";
    $st = $db->prepare("SELECT * FROM users WHERE name = ?");
    $st->execute([$name]);
    $user = $st->fetch();

    if ($name === "" || strlen($password) < 6) {
        $error = "Write a name and a password with at least 6 letters.";
    } elseif (isset($_POST["new"]) && $user) {
        $error = "This name is taken.";
    } elseif (isset($_POST["new"])) {
        // Only the hash is kept. Nobody can read the password from it.
        $hash = password_hash($password, PASSWORD_DEFAULT, ["cost" => 10]);
        $db->prepare("INSERT INTO users (name, hash) VALUES (?, ?)")->execute([$name, $hash]);
        login((int) $db->lastInsertId());
    } elseif ($user && password_verify($password, $user["hash"])) {
        login($user["id"]);
    } else {
        $error = "Name or password is wrong.";
    }
}

$title = "Welcome";
require "parts/head.php";
?>
<?php if ($error): ?>
  <p class="bad"><?= e($error) ?></p>
<?php endif ?>
<form method="post" class="card">
  <?= token() ?>
  <label>Name <input name="name" value="<?= e($_POST["name"] ?? "") ?>" autocomplete="username"></label>
  <label>Password <input name="password" type="password" autocomplete="current-password"></label>
  <button>Log in</button>
  <button name="new" value="1">Make an account</button>
</form>
</body>
</html>
`,"logout.php":st`<?php
require "lib.php";
$_SESSION = [];
session_destroy();
go("login.php");
`,"lib.php":st`<?php
session_start();
date_default_timezone_set("Asia/Kolkata");

$db = new PDO("sqlite:" . __DIR__ . "/notes.db");
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$db->exec("CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, name TEXT UNIQUE NOT NULL, hash TEXT NOT NULL
)");
$db->exec("CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users,
    text TEXT NOT NULL, made INTEGER NOT NULL DEFAULT (unixepoch())
)");

/** Makes text safe for HTML. */
function e(string $text): string
{
    return htmlspecialchars($text);
}

/** Sends the browser to another page. */
function go(string $page): never
{
    header("Location: $page");
    exit;
}

/** The person who is logged in, or null. */
function user(): ?array
{
    global $db;
    $st = $db->prepare("SELECT id, name FROM users WHERE id = ?");
    $st->execute([$_SESSION["user"] ?? 0]);
    return $st->fetch() ?: null;
}

function login(int $id): never
{
    session_regenerate_id(true);
    $_SESSION["user"] = $id;
    go("index.php");
}

/** A secret number in every form shows that it comes from our own page. */
function token(): string
{
    $_SESSION["token"] ??= bin2hex(random_bytes(16));
    return '<input type="hidden" name="token" value="' . $_SESSION["token"] . '">';
}

function checkToken(): void
{
    if (!hash_equals($_SESSION["token"] ?? "", $_POST["token"] ?? "")) {
        http_response_code(403);
        exit("This form is too old. Go back and load the page again.");
    }
}
`,"parts/head.php":st`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title) ?></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<h1><?= e($title) ?></h1>
`,"style.css":`body {
  font-family: sans-serif;
  max-width: 40rem;
  margin: 0 auto;
  padding: 16px;
  color: #14213d;
}
label {
  display: block;
  margin-bottom: 12px;
}
input,
textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 4px;
  padding: 9px;
  font: inherit;
}
button {
  padding: 9px 14px;
  font: inherit;
}
.row {
  display: flex;
  gap: 8px;
  margin: 16px 0;
}
.note {
  border-top: 1px solid #b8c0d0;
  padding: 8px 0;
}
.note p {
  overflow-wrap: anywhere;
}
.bad {
  color: #a4161a;
}
`},Xo={"index.php":st`<?php
$name = trim($_POST["name"] ?? "");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My PHP site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello<?= $name === "" ? "" : ", " . htmlspecialchars($name) ?>!</h1>
  <p>Today is <?= date("l, j F Y") ?>.</p>
  <form method="post">
    <label>Your name <input name="name" value="<?= htmlspecialchars($name) ?>"></label>
    <button>Send</button>
  </form>
</body>
</html>
`,"style.css":`body {
  font-family: sans-serif;
  padding: 24px;
  color: #14213d;
}
input,
button {
  font: inherit;
  padding: 8px 12px;
}
`},er={"main.go":st`package main

import (
	"fmt"
	"html"
	"log"
	"net/http"
)

func home(w http.ResponseWriter, r *http.Request) {
	name := r.FormValue("name")
	if name == "" {
		name = "friend"
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, ${"`"}<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Go website</title>
  <style>
    body { font-family: sans-serif; padding: 24px; color: #14213d; }
    input, button { font: inherit; padding: 8px 12px; }
  </style>
</head>
<body>
  <h1>Hello, %s!</h1>
  <form method="post">
    <input name="name" placeholder="Your name" aria-label="Your name">
    <button>Send</button>
  </form>
</body>
</html>${"`"}, html.EscapeString(name))
}

func main() {
	http.HandleFunc("/{$}", home)

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`},tr={"main.go":st`// A small website for a class poll. The votes are kept in votes.json.
package main

import (
	"embed"
	"encoding/json"
	"errors"
	"html/template"
	"log"
	"net/http"
	"os"

	"poll/votes"
)

//go:embed pages
var pages embed.FS

var show = template.Must(template.ParseFS(pages, "pages/*.html"))

const file = "votes.json"

func main() {
	poll := votes.New("Which language shall we learn next?", "Go", "Python", "Java", "PHP")
	if data, err := os.ReadFile(file); err == nil {
		if err := json.Unmarshal(data, poll); err != nil {
			log.Println("The file with the votes is broken:", err)
		}
	}

	http.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		if err := show.ExecuteTemplate(w, "vote.html", poll.Result()); err != nil {
			log.Println(err)
		}
	})
	http.HandleFunc("GET /result", func(w http.ResponseWriter, r *http.Request) {
		if err := show.ExecuteTemplate(w, "result.html", poll.Result()); err != nil {
			log.Println(err)
		}
	})
	http.HandleFunc("POST /vote", func(w http.ResponseWriter, r *http.Request) {
		choice := r.FormValue("choice")
		if err := poll.Vote(choice); errors.Is(err, votes.ErrUnknown) {
			http.Error(w, "Please choose one of the answers.", http.StatusBadRequest)
			return
		}
		data, err := json.MarshalIndent(poll, "", "  ")
		if err == nil {
			err = os.WriteFile(file, data, 0o644)
		}
		if err != nil {
			http.Error(w, "The vote could not be saved.", http.StatusInternalServerError)
			return
		}
		log.Println("One vote for", choice)
		http.Redirect(w, r, "/result", http.StatusSeeOther)
	})
	http.HandleFunc("GET /api/result", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(poll.Result())
	})

	log.Println("Server on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
`,"votes/votes.go":st`// Package votes counts the answers of a poll.
package votes

import (
	"encoding/json"
	"errors"
	"slices"
	"sync"
)

// ErrUnknown says that the answer is not part of the poll.
var ErrUnknown = errors.New("unknown answer")

// Poll is safe for many requests at the same time.
type Poll struct {
	mu       sync.Mutex
	question string
	answers  []string
	count    map[string]int
}

// Line is one answer with its share of all votes.
type Line struct {
	Answer  string ${"`"}json:"answer"${"`"}
	Votes   int    ${"`"}json:"votes"${"`"}
	Percent int    ${"`"}json:"percent"${"`"}
}

// Result is what the pages show.
type Result struct {
	Question string ${"`"}json:"question"${"`"}
	Total    int    ${"`"}json:"total"${"`"}
	Lines    []Line ${"`"}json:"lines"${"`"}
}

func New(question string, answers ...string) *Poll {
	return &Poll{question: question, answers: answers, count: map[string]int{}}
}

// Vote counts one vote.
func (p *Poll) Vote(answer string) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if !slices.Contains(p.answers, answer) {
		return ErrUnknown
	}
	p.count[answer]++
	return nil
}

func (p *Poll) Result() Result {
	p.mu.Lock()
	defer p.mu.Unlock()
	r := Result{Question: p.question}
	for _, a := range p.answers {
		r.Total += p.count[a]
	}
	for _, a := range p.answers {
		line := Line{Answer: a, Votes: p.count[a]}
		if r.Total > 0 {
			line.Percent = line.Votes * 100 / r.Total
		}
		r.Lines = append(r.Lines, line)
	}
	return r
}

// MarshalJSON and UnmarshalJSON write and read only the numbers.
func (p *Poll) MarshalJSON() ([]byte, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return json.Marshal(p.count)
}

func (p *Poll) UnmarshalJSON(data []byte) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	return json.Unmarshal(data, &p.count)
}
`,"votes/votes_test.go":st`package votes

import (
	"errors"
	"testing"
)

func TestResult(t *testing.T) {
	p := New("Tea or coffee?", "Tea", "Coffee")
	for _, a := range []string{"Tea", "Coffee", "Tea", "Tea"} {
		if err := p.Vote(a); err != nil {
			t.Fatal(err)
		}
	}
	r := p.Result()
	if r.Total != 4 || r.Lines[0].Votes != 3 || r.Lines[0].Percent != 75 {
		t.Errorf("wrong result: %+v", r)
	}
}

func TestUnknownAnswer(t *testing.T) {
	p := New("Tea or coffee?", "Tea", "Coffee")
	if err := p.Vote("Milk"); !errors.Is(err, ErrUnknown) {
		t.Errorf("got %v, want %v", err, ErrUnknown)
	}
	if n := p.Result().Total; n != 0 {
		t.Errorf("the vote was counted: %d", n)
	}
}
`,"pages/vote.html":st`{{template "top" .}}
<form method="post" action="/vote">
  {{range .Lines}}
    <label><input type="radio" name="choice" value="{{.Answer}}" required> {{.Answer}}</label>
  {{end}}
  <button>Vote</button>
</form>
<p><a href="/result">Show the result</a></p>
{{template "end"}}
`,"pages/result.html":st`{{template "top" .}}
{{range .Lines}}
  <p>{{.Answer}}: {{.Votes}}
    <span class="bar"><i style="width: {{.Percent}}%"></i></span></p>
{{end}}
<p>{{.Total}} votes. <a href="/">Vote again</a> or see it <a href="/api/result">as JSON</a>.</p>
{{template "end"}}
`,"pages/parts.html":st`{{define "top"}}<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Class poll</title>
  <style>
    body { font-family: sans-serif; margin: 0 auto; max-width: 32rem; padding: 24px; color: #14213d; }
    label { display: block; padding: 10px 0; }
    button { font: inherit; padding: 10px 18px; margin-top: 12px; }
    .bar { display: block; height: 12px; margin-top: 6px; background: #e6eaf0; }
    .bar i { display: block; height: 100%; background: #0f766e; }
  </style>
</head>
<body>
<h1>{{.Question}}</h1>
{{end}}
{{define "end"}}</body>
</html>{{end}}
`,"go.mod":`module poll

go 1.27
`},Xt=[{id:"py",plain:!0,kind:"python",icon:"code",t:["Python program","Python \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E"],d:["An empty main.py","\u0916\u093C\u093E\u0932\u0940 main.py"],files:{"main.py":`print("Hello from CodeTakhti")
`}},{id:"web",plain:!0,kind:"web",icon:"globe",t:["Website","\u0935\u0947\u092C\u0938\u093E\u0907\u091F"],d:["HTML, CSS and JavaScript","HTML, CSS \u0914\u0930 JavaScript"],files:{"index.html":ki("My website",`  <h1>Hello!</h1>
  <p>Edit this page and tap Run.</p>
  <button id="hello">Tap me</button>`,!0),"style.css":`body {
  font-family: sans-serif;
  margin: 0;
  padding: 24px;
  color: #10223f;
}

button {
  font: inherit;
  padding: 12px 20px;
}
`,"script.js":`document.querySelector("#hello").addEventListener("click", () => {
  document.querySelector("h1").textContent = "It works!";
  console.log("Button tapped");
});
`}},{id:"js",plain:!0,kind:"js",icon:"code",t:["JavaScript program","JavaScript \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E"],d:["Runs without a web page","\u092C\u093F\u0928\u093E \u0935\u0947\u092C \u092A\u0947\u091C \u0915\u0947 \u091A\u0932\u0924\u093E \u0939\u0948"],files:{"main.js":'const name = prompt("Your name:");\nconsole.log(`Hello, ${name}!`);\n'}},{id:"ts",plain:!0,kind:"ts",icon:"code",t:"TypeScript program",d:"JavaScript with types, checked before it runs",files:{"main.ts":'const name: string = prompt("Your name:") ?? "friend";\nconsole.log(`Hello, ${name}!`);\n'}},{id:"c",plain:!0,kind:"c",icon:"code",t:"C program",d:"Compiled and run on your phone",files:{"main.c":`#include <stdio.h>

int main(void) {
    char name[30];

    printf("Your name: ");
    scanf("%29s", name);
    printf("Hello, %s!\\n", name);
    return 0;
}
`}},{id:"cpp",plain:!0,kind:"cpp",icon:"code",t:"C++ program",d:"Compiled and run on your phone",files:{"main.cpp":`#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;

    cout << "Your name: ";
    getline(cin, name);
    cout << "Hello, " << name << "!" << endl;
    return 0;
}
`}},{id:"java",plain:!0,kind:"java",icon:"code",t:"Java program",d:"Compiled and run on your phone",files:{"Main.java":`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);

        System.out.print("Your name: ");
        String name = in.nextLine();
        System.out.println("Hello, " + name + "!");
    }
}
`}},{id:"go",plain:!0,kind:"go",icon:"code",t:"Go program",d:"Compiled and run on your phone",files:{"main.go":`package main

import "fmt"

func main() {
	var name string

	fmt.Print("Your name: ")
	fmt.Scan(&name)
	fmt.Printf("Hello, %s!\\n", name)
}
`}},{id:"goweb",plain:!0,kind:"go",icon:"globe",t:"Go website",d:"A web server on your phone",files:er},{id:"php",plain:!0,kind:"php",icon:"code",t:"PHP program",d:"Runs in the console",files:{"main.php":`<?php
$name = readline("Your name: ");
echo "Hello, $name!\\n";
`}},{id:"phpweb",plain:!0,kind:"php",icon:"globe",t:"PHP website",d:"Pages and forms on your phone",files:Xo,first:"index.php"},{id:"data",kind:"python",icon:"steps",t:["Data and charts","\u0921\u0947\u091F\u093E \u0914\u0930 \u091A\u093E\u0930\u094D\u091F"],d:["Pandas and Matplotlib with a CSV file","CSV \u092B\u093C\u093E\u0907\u0932 \u0915\u0947 \u0938\u093E\u0925 Pandas \u0914\u0930 Matplotlib"],files:{"main.py":`import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("marks.csv")
print(df.describe().round(1))

df.plot.bar(x="name", y=["maths", "science"], figsize=(6, 3.5))
plt.title("Marks")
plt.ylabel("Out of 100")
plt.show()
`,"marks.csv":`name,maths,science
Asha,88,92
Ravi,71,65
Meena,94,89
John,58,74
`}},{id:"sql",kind:"sql",icon:"db",t:["SQL practice","SQL \u0905\u092D\u094D\u092F\u093E\u0938"],d:["A small school database (SQLite)","\u0938\u094D\u0915\u0942\u0932 \u0915\u093E \u091B\u094B\u091F\u093E \u0921\u0947\u091F\u093E\u092C\u0947\u0938 (SQLite)"],files:{"practice.sql":`SELECT s.name, s.class, m.subject, m.score
FROM students s
JOIN marks m ON m.student_id = s.id
WHERE m.score >= 80
ORDER BY m.score DESC;
`,"setup.sql":`-- Run this file once to create the tables.
DROP TABLE IF EXISTS marks;
DROP TABLE IF EXISTS students;

CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  class INTEGER,
  city TEXT
);

CREATE TABLE marks (
  student_id INTEGER REFERENCES students(id),
  subject TEXT,
  score INTEGER
);

INSERT INTO students VALUES
  (1, 'Asha', 10, 'Pune'), (2, 'Ravi', 9, 'Delhi'), (3, 'Meena', 10, 'Pune'), (4, 'John', 9, 'Kochi');

INSERT INTO marks VALUES
  (1, 'Maths', 88), (1, 'Science', 92), (2, 'Maths', 71), (2, 'Science', 65),
  (3, 'Maths', 94), (3, 'Science', 89), (4, 'Maths', 58), (4, 'Science', 82);

SELECT * FROM students;
`},first:"setup.sql"},{id:"game",kind:"python",icon:"target",t:["Number guessing game","\u0928\u0902\u092C\u0930 \u092A\u0939\u091A\u093E\u0928\u094B \u0916\u0947\u0932"],d:["Python with input and loops","input \u0914\u0930 \u0932\u0942\u092A \u0915\u0947 \u0938\u093E\u0925 Python"],files:{"main.py":`import random

secret = random.randint(1, 50)
tries = 0

print("I am thinking of a number from 1 to 50.")
while True:
    guess = int(input("Your guess: "))
    tries += 1
    if guess < secret:
        print("Higher")
    elif guess > secret:
        print("Lower")
    else:
        print(f"Correct! You needed {tries} tries.")
        break
`}},{id:"tstodo",kind:"web",icon:"check",t:"Task list in TypeScript",d:"A web page with typed code in two files",files:Ko,first:"script.ts"},{id:"cmenu",kind:"c",icon:"db",t:"Student records in C",d:"Menu, structures and a file",files:{"main.c":Jo}},{id:"cppbank",kind:"cpp",icon:"db",t:"Bank accounts in C++",d:"Classes in several files, with exceptions",files:Vo,first:"main.cpp"},{id:"javarecords",kind:"java",icon:"db",t:"Student records in Java",d:"Classes, a list, a menu and a file",files:Zo,first:"Main.java"},{id:"gopoll",kind:"go",icon:"db",t:"Class poll in Go",d:"A web server, templates, a package and tests",files:tr,first:"main.go"},{id:"phpnotes",kind:"php",icon:"db",t:"Notes with login in PHP",d:"Accounts, sessions and a database",files:Qo,first:"index.php"},{id:"portfolio",kind:"web",icon:"people",t:["Portfolio page","\u092A\u094B\u0930\u094D\u091F\u092B\u093C\u094B\u0932\u093F\u092F\u094B \u092A\u0947\u091C"],d:["Show your projects to others","\u0905\u092A\u0928\u0947 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F \u0926\u0942\u0938\u0930\u094B\u0902 \u0915\u094B \u0926\u093F\u0916\u093E\u090F\u0901"],files:{"index.html":ki("Your name",`  <header>
    <h1>Your name</h1>
    <p>Student developer</p>
  </header>
  <main>
    <section>
      <h2>Projects</h2>
      <article>
        <h3>Project one</h3>
        <p>What it does and what you learned.</p>
      </article>
      <article>
        <h3>Project two</h3>
        <p>What it does and what you learned.</p>
      </article>
    </section>
    <section>
      <h2>Contact</h2>
      <p><a href="https://github.com/">GitHub</a></p>
    </section>
  </main>`,!1),"style.css":`:root { --ink: #10223f; --gold: #d9a12b; }

body { margin: 0; font-family: Georgia, serif; color: var(--ink); line-height: 1.6; }
header { background: var(--ink); color: white; padding: 56px 20px; }
header h1 { margin: 0; font-size: 2.4rem; }
main { max-width: 760px; margin: auto; padding: 20px; }
article { border-left: 4px solid var(--gold); padding-left: 16px; margin: 20px 0; }
a { color: inherit; }
`}},{id:"empty",plain:!0,kind:"code",icon:"file",t:["Empty project","\u0916\u093C\u093E\u0932\u0940 \u092A\u094D\u0930\u094B\u091C\u0947\u0915\u094D\u091F"],d:["Add your own files","\u0905\u092A\u0928\u0940 \u092B\u093C\u093E\u0907\u0932\u0947\u0902 \u091C\u094B\u0921\u093C\u0947\u0902"],files:{}}];var mn=class{constructor({files:e,onOpen:t,name:a,onEdit:s,stdin:r,task:l}){this.files={...e},this.names=Object.keys(e),this.at=this.names[0],this.name=a,this.onOpen=t,this.onEdit=s,this.stdin=r,this.task=l,this.php=this.names.some(Pt),this.go=this.names.some(h=>h.endsWith(".go")),this.web=!this.go&&this.names.some(h=>h.endsWith(".html"))||this.php&&t!==!1&&this.names.some(h=>Pt(h)&&Sn(e[h])),this.states={},this.made=new Map;let c=ye(this.at);this.con=new dn({onAnswer:h=>{let d=we();d&&d.answer(h)},onLine:h=>{h.file&&this.files[h.file]!==void 0&&this.show(h.file),dt(this.view,h.line,"ct-err-line"),Yn(this.view,h.line,!1)},onAI:h=>Qt({code:this.code(h.file),error:h.text,lang:Jt[c],task:l})}),this.runBtn=o("button",{class:"btn primary run",type:"button",onclick:()=>this.run()},R("play",18),i("Run")),this.tabs=o("div",{class:"try-tabs"}),this.host=o("div",{class:"try-host",dir:"ltr"}),this.out=o("div",{class:"try-out",hidden:!0}),this.el=o("div",{class:"trybox"},o("div",{class:"try-head"},this.tabs,this.onOpen===!1?null:o("button",{class:"btn small ghost",type:"button",onclick:()=>this.toProject()},i("Open as project")),this.runBtn),this.host,this.out),this.tip=new Bn,this.host.after(this.tip.el),this.view=Un(this.host,this.state(this.at)),this.drawTabs(),this.help(),this.onMessage=h=>{if(!this.frame||h.source!==this.frame.contentWindow||!h.data||h.data.takhti!==1)return;let d=h.data;if(d.type==="php"){this.phpAnswer(d);return}if(d.type==="log")this.con.write(String(d.text)+`
`,d.level==="err"?"err":"out");else if(d.type==="error"){let u={type:String(d.error.type),msg:String(d.error.msg),text:String(d.error.text),...(this.place||((m,p)=>({file:m,line:p})))(d.error.file&&String(d.error.file),+d.error.line||null)};this.con.error(u,u.file&&cn(u.file)?"ts":"js")}this.con.el.hidden=!1},window.addEventListener("message",this.onMessage)}typed(e){return{path:e,tip:this.tip,web:()=>this.web,files:async()=>this.all()}}help(){let e=ye(this.at)==="ts"&&!O.low;this.tip.show(e),e&&this.tip.later(this.view,this.typed(this.at))}state(e){return this.states[e]||(this.states[e]=Hn(this.files[e],e,{typed:ye(e)==="ts"?this.typed(e):null,onEdit:()=>this.onEdit&&this.onEdit(this.code()),keys:[{key:"Mod-Enter",run:()=>(this.run(),!0)}]})),this.states[e]}drawTabs(){z(this.tabs,this.names.length>1?this.names.map(e=>o("button",{type:"button",class:"try-tab"+(e===this.at?" on":""),"aria-pressed":String(e===this.at),onclick:()=>this.show(e)},e)):o("span",{class:"muted"},this.at))}show(e){this.states[this.at]=this.view.state,this.at=e,this.view.setState(this.state(e)),this.drawTabs(),this.help()}code(e=this.at){let t=e===this.at?this.view.state:this.states[e];return t?t.doc.toString():this.files[e]}set(e){Vt(this.view,e)}all(){return Object.fromEntries(this.names.map(e=>[e,this.code(e)]))}button(e){z(this.runBtn,R(e?"stop":"play",18),e?i("Stop"):i("Run")),this.runBtn.classList.toggle("stop",e)}async run(){if(we()){we().stop();return}if($t(1),this.out.hidden=!1,dt(this.view,null,"",!1),document.activeElement&&window.innerWidth<900&&document.activeElement.blur(),this.web)return this.runWeb();let e=this.names.filter(d=>d.endsWith(".go")),t=e.length?Zn(new Map(e.map(d=>[d,this.code(d)])),e.includes(this.at)?this.at:e.includes("main.go")?"main.go":e[0]):null,a=!!t&&t.server&&this.onOpen!==!1,s=t?t.file:this.at;this.con.clear(),z(this.out,this.con.el),this.con.el.hidden=!1;let r=this.con,l=ye(s),c=Re[l];r.cb.onEnd=ne[l].compiler?()=>{c.endInput()}:null,c.warm||r.note(i(ne[l].wait||"Starting..."),"dim start");let h=()=>{let d=r.log.querySelector(".start");d&&d.remove()};this.button(!0);try{let d=this.code(s),u;if(l==="js"){let m=hn(d,!1);m.error&&(u={error:{...m.error,file:this.at,text:`SyntaxError: ${m.error.msg}`}})}u=u||await c.run({job:"run",files:l==="js"?{}:ne[l].compiler||ne[l].typed?(a?this.disk():this.names.map(m=>({path:m,text:this.code(m)}))).filter(m=>m.path!==s):[],entry:s,code:d,server:a},{files:m=>this.wrote(m.files),out:m=>r.write(m.text),err:m=>r.write(m.text,"err"),warn:m=>r.write(m.text,"warn"),echo:m=>r.write(m.text+`
`,"in"),image:m=>r.image(m.b64),clear:()=>r.clear(),ask:()=>r.ask(),ready:h,status:m=>{m.text==="packages"?r.note(i("Loading NumPy, Pandas or Matplotlib..."),"dim start"):h(),m.text==="running"&&a&&this.openSite(c)}}),h(),r.stopAsking(),a&&this.frame&&(this.frame.remove(),this.addr&&this.addr.el.remove()),u.stopped?r.note(i("Stopped."),"dim"):u.error?(r.error(u.error,l),u.error.line&&dt(this.view,u.error.line,"ct-err-line",!1)):(!r.text&&!r.images.length&&!a&&r.note(i("Finished. The program printed nothing."),"dim"),r.warnings(u.warnings,l)),this.result={output:r.text,error:u.error}}catch(d){r.note(d.message,"bad")}this.button(!1),this.out.scrollIntoView({block:"nearest",behavior:"smooth"})}makeFrame(){this.frame||(this.frame=o("iframe",{class:"try-frame",title:i("Web preview"),sandbox:"allow-scripts allow-same-origin allow-forms allow-modals allow-popups"}))}async openSite(e){let t="preview/lesson";await F.exists(t)&&await F.remove(t),await F.write(`${t}/__server`,"1"),e.job&&(this.makeFrame(),this.addr=this.addr||Vn(a=>{this.frame.isConnected&&(this.frame.src=Ve("lesson")+a)}),this.addr.show(Ve("lesson")+"/"),this.site=new Ot({pid:"lesson",engine:e,moved:a=>this.addr.show(a)}),z(this.out,this.addr.el,this.frame,this.con.el),this.frame.src=Ve("lesson")+"/",this.out.scrollIntoView({block:"nearest",behavior:"smooth"}))}async runWeb(){if(!this.making){this.making=!0;try{await this.makeWeb()}finally{this.making=!1}}}async makeWeb(){let e="preview/lesson",t=[];await F.exists(e)&&await F.remove(e);let a;try{a=await zn(Object.entries(this.all()).map(([s,r])=>({path:s,text:r})))}catch(s){C(s.message,"bad");return}this.place=a.place,t.push(...a.problems);for(let{path:s,text:r}of a.files)await F.write(`${e}/${s}`,s.endsWith(".html")?ys(r,s,t,this.php):s.endsWith(".js")?(()=>{let l=hn(r,!1);return l.error&&t.push({...l.error,file:s}),l.code})():r);this.makeFrame(),this.con.clear(),this.con.el.hidden=!0,this.frame.isConnected||z(this.out,this.frame,this.con.el);for(let s of t)s.soft||(this.con.el.hidden=!1,this.con.error({...s,text:s.text||`${s.type}: ${s.msg}`},/^TS\d/.test(s.type)?"ts":"js"));this.php&&(this.site=this.site||new Jn({pid:"lesson",files:async()=>this.disk(),saved:async s=>this.wrote(s),note:s=>{this.con.el.hidden=!1,s.soft?(this.con.write(s.text+(s.file?` in ${s.file} on line ${s.line}`:"")+`
`,"warn"),this.con.warnings([s],"php")):this.con.error(s,"php")}}),this.site.loaded=null,this.site.held=null),this.frame.src=this.php?`${Ve("lesson")}/${this.names.find(s=>/^index\.(php|html)$/.test(s))||this.names[0]}`:`${Ve("lesson")}/index.html?v=${Date.now()}`,this.out.scrollIntoView({block:"nearest",behavior:"smooth"})}wrote(e){for(let t of e)t.gone?this.made.delete(t.path):this.made.set(t.path,t.bytes)}disk(){return[...[...this.made].filter(([e])=>!this.names.includes(e)).map(([e,t])=>({path:e,bytes:t})),...Object.entries(this.all()).map(([e,t])=>({path:e,text:t}))]}async phpAnswer(e){let t=Ve("lesson"),a=!1;try{a=new URL(e.url).origin===t}catch{}if(!this.site||!a)return;let s=await this.site.answer(e);this.frame.isConnected&&this.frame.contentWindow.postMessage({takhti:1,type:"php",id:e.id,...s},t)}async toProject(){let e=await gt(this.name||i("My project"),this.php?"php":this.go?"go":this.web?"web":ne[ye(this.at)].kind,this.all());C(i("Project created")),this.onOpen(e)}destroy(){window.removeEventListener("message",this.onMessage);let e=we();e&&e.stop(),this.view.destroy()}};async function jn(n,e,t){let a=Re[n];if(n==="js"){let r=hn(e,!1);if(r.error)return{error:{...r.error,text:`SyntaxError: ${r.error.msg}`},results:[]}}let s=await a.run({job:"tests",code:e,tests:t,lang:n},{},12e3);return s.stopped==="timeout"?{error:{type:"Timeout",msg:"",line:null,text:i("Time limit: the program did not finish in 12 seconds.")},results:[]}:s.stopped?{stopped:!0,results:[]}:s}var xi="https://api.github.com",Ti={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"},it=()=>O.clientId||un.githubClientId,Wn=()=>Be("secret.has",{name:"github"}),Me=class extends Error{constructor(e,t){super(e),this.status=t}};async function Ge(n,e={}){let t;try{t=await Bt(n.startsWith("http")?n:xi+n,{...e,headers:Ti})}catch(s){throw new Me(/allowed|large/.test(s.message)?s.message:i("No connection to GitHub. Check your internet."),0)}if(t.status<400)return t.data!==void 0?t.data:t;if(e.maybe&&e.maybe.includes(t.status))return null;if(t.status===401)throw await Be("secret.clear",{name:"github"}),new Me(i("Your GitHub sign-in has ended. Sign in again."),401);if((t.status===403||t.status===429)&&t.headers["x-ratelimit-remaining"]==="0")throw new Me(i("GitHub limit reached. Sign in, or wait an hour and try again."),t.status);if(t.status===404)throw new Me(i("Not found on GitHub. Check the name, or sign in if it is private."),404);let a=t.data||{};throw new Me(`GitHub: ${[a.message,...(a.errors||[]).map(s=>s.message||s.code)].filter(Boolean).join(". ")||t.status}`,t.status)}async function Si(n,e){let t=it(),a=await Be("github.start",{clientId:t});if(!a.device_code)throw a.error==="device_flow_disabled"?new Me(i("Device Flow is switched off for this GitHub app.")):new Me(a.error==="http_404"||a.error==="incorrect_client_credentials"?i("The GitHub Client ID is not correct."):`GitHub: ${a.error_description||a.error||"no answer"}`);n(a.user_code,a.verification_uri);let s=(a.interval||5)*1e3,r=Date.now()+(a.expires_in||900)*1e3;for(;Date.now()<r;){if(await new Promise(c=>{setTimeout(c,s)}),e())return null;let l;try{l=await Be("github.poll",{clientId:t,deviceCode:a.device_code})}catch{continue}if(l.status==="ok")return nr();if(l.status==="slow_down")s=Math.max(s+5e3,(l.interval||0)*1e3);else{if(l.status==="access_denied")throw new Me(i("You cancelled the sign-in on GitHub."));if(l.status==="expired_token")break;if(l.status!=="authorization_pending")throw new Me(`GitHub: ${l.status}`)}}throw new Me(i("The code has expired. Start again."))}var nr=()=>Ge("/user"),ca=()=>Be("secret.clear",{name:"github"}),Ai=()=>Ge("/user/repos?per_page=100&sort=pushed");function $i(n){let e=n.trim().replace(/\.git$/,"").match(/^(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([A-Za-z0-9-]+)\/([\w.-]+)(?:\/tree\/([^?#]+))?\/?(?:[?#].*)?$/);return e?{owner:e[1],repo:e[2],branch:e[3]}:null}var ar=5e6,sr=3e3,da=n=>n.split("/").map(encodeURIComponent).join("/");async function za(n,e,t){let a=await Ge(`/repos/${n}/${e}/git/trees/${t}?recursive=1`),s={};for(let r of a.tree)r.type==="blob"&&(s[r.path]={sha:r.sha,mode:r.mode,size:r.size});return s}async function Pi(n){let e=new TextEncoder().encode(`blob ${n.length}\0`),t=new Uint8Array(e.length+n.length);return t.set(e),t.set(n,e.length),[...new Uint8Array(await crypto.subtle.digest("SHA-1",t))].map(a=>a.toString(16).padStart(2,"0")).join("")}async function Ei(n,e,t){let a=await Bt(`${xi}/repos/${n}/${e}/zipball/${t}`,{headers:Ti,binary:!0});if(a.status!==200)throw new Me(`GitHub: ${a.status}`,a.status);let s=ia(ft(a.body),{filter:c=>!c.name.endsWith("/")&&c.originalSize<=ar}),r={},l=0;for(let[c,h]of Object.entries(s)){let d=c.slice(c.indexOf("/")+1);if(!(!d||rn(d))){if(++l>sr)throw new Me(i("This repository has too many files for a phone."));r[d]=h}}return r}async function Ci({owner:n,repo:e,branch:t},a=()=>{}){a(i("Reading repository..."));let s=await Ge(`/repos/${n}/${e}`);if(s.size>12e4)throw new Me(i("This repository is larger than 120 MB. Use a computer for it."));let r=t||s.default_branch,l=await Ge(`/repos/${n}/${e}/git/ref/heads/${da(r)}`,{maybe:[404,409]});if(!l)throw new Me(i("This repository or branch is empty."));let c=l.object.sha;a(i("Downloading files..."));let h=await Ei(s.owner.login,s.name,c),d=await za(s.owner.login,s.name,c);a(i("Saving files..."));let u={},m={},p={},b={};for(let[v,f]of Object.entries(h))if(m[v]={b64:rt(f)},!!d[v]&&(u[v]=d[v].sha,d[v].mode!=="100644"&&(p[v]=d[v].mode),h[".gitattributes"])){let w=await Pi(f);w!==d[v].sha&&(b[v]=w)}return gt(s.name,h["index.html"]?"web":"code",m,{git:{owner:s.owner.login,repo:s.name,branch:r,commit:c,base:u,modes:p,alt:b,canPush:!!(s.permissions&&s.permissions.push),url:s.html_url}})}async function Ii(n){let e={};for(let t of await F.list(ke(n.id)))t.dir||(e[t.path]=t);return e}async function ua(n){let e=await Ii(n),t=n.git.base,a=[];for(let s of Object.keys(e)){let r=await Pi(ft(await F.readB64(`${ke(n.id)}/${s}`)));t[s]?t[s]!==r&&(n.git.alt||{})[s]!==r&&a.push({path:s,kind:"changed",sha:r}):a.push({path:s,kind:"added",sha:r})}for(let s of Object.keys(t))e[s]||a.push({path:s,kind:"deleted"});return a.sort((s,r)=>s.path.localeCompare(r.path))}var ji=async n=>(await Ge(`/repos/${n.owner}/${n.repo}/git/ref/heads/${da(n.branch)}`)).object.sha;async function Ha(n,e,t,a=()=>{}){let s=n.git,r=`/repos/${s.owner}/${s.repo}`,l=await ji(s);if(l!==s.commit)throw new Me("behind",409);let c=[],h=0;for(let p of t)if(a(i("Uploading {i} of {n}...",{i:++h,n:t.length})),p.kind==="deleted")c.push({path:p.path,mode:"100644",type:"blob",sha:null});else{let b=await Ge(`${r}/git/blobs`,{method:"POST",json:{content:await F.readB64(`${ke(n.id)}/${p.path}`),encoding:"base64"}});p.sha=b.sha,c.push({path:p.path,mode:(s.modes||{})[p.path]||"100644",type:"blob",sha:b.sha})}let d=await Ge(`${r}/git/commits/${l}`),u=await Ge(`${r}/git/trees`,{method:"POST",json:{base_tree:d.tree.sha,tree:c}}),m=await Ge(`${r}/git/commits`,{method:"POST",json:{message:e,tree:u.sha,parents:[l]}});await Ge(`${r}/git/refs/heads/${da(s.branch)}`,{method:"PATCH",json:{sha:m.sha}});for(let p of t)p.kind==="deleted"?delete s.base[p.path]:s.base[p.path]=p.sha;return s.commit=m.sha,await nt(),m}async function Wi(n,e=()=>{}){let t=n.git,a=await ji(t);if(a===t.commit)return{updated:0,conflicts:[]};e(i("Checking for changes..."));let s=await za(t.owner,t.repo,a),r=new Map((await ua(n)).map(u=>[u.path,u])),l=await Ei(t.owner,t.repo,a),c=[],h=0,d=ke(n.id);for(let[u,m]of Object.entries(l)){let p=s[u];if(!p||t.base[u]===p.sha)continue;let b=r.get(u);if(b&&b.kind==="deleted"){t.base[u]=p.sha;continue}if(b&&b.sha!==p.sha){let v=u.lastIndexOf("."),f=v>u.lastIndexOf("/")+1?v:u.length,w=`${u.slice(0,f)}.github${u.slice(f)}`;await F.writeB64(`${d}/${w}`,rt(m)),c.push({path:u,copy:w})}else b||(await F.writeB64(`${d}/${u}`,rt(m)),h++);t.base[u]=p.sha}for(let u of Object.keys(t.base))s[u]||(r.has(u)||(await F.remove(`${d}/${u}`),h++),delete t.base[u]);return t.commit=a,await nt(),{updated:h,conflicts:c}}async function Ri(n,e,t,a=()=>{}){a(i("Creating repository..."));let s=await Ge("/user/repos",{method:"POST",json:{name:e,private:t,auto_init:!0,description:"Made with CodeTakhti"}}),r;for(let d=0;d<6&&!r;d++){let u=await Ge(`/repos/${s.owner.login}/${s.name}/git/ref/heads/${da(s.default_branch)}`,{maybe:[404,409]});u?r=u.object.sha:await new Promise(m=>{setTimeout(m,800)})}if(!r)throw new Me(i("GitHub is still creating the repository. Clone it in a minute."));n.git={owner:s.owner.login,repo:s.name,branch:s.default_branch,commit:r,base:{},canPush:!0,url:s.html_url},await nt();let l=await za(s.owner.login,s.name,r),c=await Ii(n);for(let d of Object.keys(l))c[d]&&(n.git.base[d]=l[d].sha);let h=await ua(n);return await Ha(n,"First version from CodeTakhti",h,a),n.git}async function Oi(n){let e=n.git,t=`/repos/${e.owner}/${e.repo}/pages`,a=await Ge(t,{maybe:[404]});return a||(a=await Ge(t,{method:"POST",json:{source:{branch:e.branch,path:"/"}}})),e.site=a.html_url||`https://${e.owner.toLowerCase()}.github.io/${e.repo}/`,await nt(),e.site}var Mt=[{id:"python",t:["Python from zero","Python \u0936\u0941\u0930\u0941\u0906\u0924 \u0938\u0947"],d:["From your first line to charts","\u092A\u0939\u0932\u0940 \u0932\u093E\u0907\u0928 \u0938\u0947 \u091A\u093E\u0930\u094D\u091F \u0924\u0915"],items:Xs,lang:"py",tpl:"py"},{id:"c",t:"C from zero",d:"From printf to pointers, structures and files",items:ti,lang:"c",tpl:"c"},{id:"cpp",t:"C++ from zero",d:"From cout to classes, templates and the STL",items:ni,lang:"cpp",tpl:"cpp"},{id:"java",t:"Java from zero",d:"From println to classes, collections and threads",items:si,lang:"java",tpl:"java"},{id:"ts",t:"TypeScript from zero",d:"From the first types to generics, classes and web pages",items:ii,lang:"ts",tpl:"ts"},{id:"go",t:"Go from zero",d:"From fmt.Println to goroutines and web servers",items:oi,lang:"go",tpl:"go"},{id:"php",t:"PHP from zero",d:"From echo to forms, sessions and a database",items:ri,lang:"php",tpl:"php"},{id:"web",t:["Make websites","\u0935\u0947\u092C\u0938\u093E\u0907\u091F \u092C\u0928\u093E\u090F\u0901"],d:["HTML, CSS and JavaScript, up to publishing","HTML, CSS \u0914\u0930 JavaScript, \u092A\u094D\u0930\u0915\u093E\u0936\u0928 \u0924\u0915"],items:ei,lang:"js",tpl:"web"}],pa=2,en=n=>(Ce.lessons[n.id]||{}).best>=pa,St=n=>n.items.filter(en).length;function Fi(){for(let n of[...Mt].sort((e,t)=>(t.lang===O.lastLang)-(e.lang===O.lastLang)||(St(t)>0&&St(t)<t.items.length)-(St(e)>0&&St(e)<e.items.length))){let e=n.items.find(t=>!en(t));if(e)return{tr:n,l:e}}return null}var ma=(n,e,t)=>o("div",{class:"launch",role:"img","aria-label":t||i("{n} of {m} done",{n,m:e})},o("i",{style:{width:`${e?n/e*100:0}%`}}));function Li(n){let e=Mt.find(a=>a.lang===O.lastLang),t=e?[e,...Mt.filter(a=>a!==e)]:Mt;return o("div",{class:"page"},o("p",{class:"lead"},i("Each course joins short lessons, a place to run the code, and practice problems.")),o("ul",{class:"courses"},t.map(a=>{let s=St(a);return o("li",null,o("button",{type:"button",class:"course",onclick:()=>n.nav("course",{track:a.id})},o("span",{class:"grow"},o("b",null,K(a.t)),o("small",null,K(a.d)),ma(s,a.items.length),o("small",null,i("{n} of {m} lessons done",{n:s,m:a.items.length}))),R("next",18)))})))}function Mi(n,{track:e}){let t=Mt.find(d=>d.id===e),a=St(t),s=t.items.find(d=>!en(d)),r=d=>n.nav("lesson",{track:t.id,id:d.id}),l=pt.filter(d=>d.lang===t.lang),c=l.filter(d=>(Ce.problems[d.id]||{}).solved).length,h=Xt.find(d=>d.id===t.tpl);return o("div",{class:"page track"},o("h1",null,K(t.t)),o("p",{class:"muted"},K(t.d)),ma(a,t.items.length),o("p",{class:"muted small"},i("{n} of {m} lessons done",{n:a,m:t.items.length})),s?o("button",{class:"btn primary",type:"button",onclick:()=>r(s)},a?i("Continue"):i("Start the course")):o("button",{class:"btn primary",type:"button",onclick:()=>n.nav("certs")},i("Get your certificate")),o("ul",{class:"rows hand"},o("li",null,o("button",{type:"button",class:"lesson-row",onclick:()=>n.startTemplate(h)},R(h.icon,20),o("span",{class:"grow"},t.tpl==="web"?i("Make your own website"):i("Write your own {lang} program",{lang:ze(t.lang)})),R("next",16))),o("li",null,o("button",{type:"button",class:"lesson-row",onclick:()=>n.nav("practice",{lang:t.lang})},R("target",20),o("span",{class:"grow"},i("{lang} practice problems",{lang:ze(t.lang)}),o("small",null,i("{n} of {m} solved",{n:c,m:l.length}))),R("next",16)))),o("h2",null,i("Lessons")),o("ol",{class:"lessons"},t.items.map((d,u)=>o("li",null,o("button",{type:"button",class:"lesson-row"+(en(d)?" done":d===s?" next":""),onclick:()=>r(d)},o("span",{class:"num"},en(d)?R("check",16):u+1),o("span",{class:"grow"},K(d.t)),d===s?o("span",{class:"tag"},i("Next")):null)))))}function ir(n,e){let t=(e.practise||vi[e.id]||[]).map(a=>pt.find(s=>s.id===a)).filter(Boolean);return t.length?o("section",{class:"linked"},o("h2",null,i("Practise this")),o("ul",{class:"rows"},t.map(a=>{let s=!!(Ce.problems[a.id]||{}).solved;return o("li",null,o("button",{type:"button",class:"lesson-row"+(s?" done":""),onclick:()=>n.nav("problem",{id:a.id})},o("span",{class:"num"},s?R("check",16):R("target",16)),o("span",{class:"grow"},K(a.t)),R("next",16)))}))):null}function qi(n,{track:e,id:t}){let a=Mt.find(v=>v.id===e),s=a.items.findIndex(v=>v.id===t),r=a.items[s],l=typeof r.code=="string"?{[ne[a.lang].main]:r.code+`
`}:r.code,c=new mn({files:l,name:K(r.t),onOpen:v=>n.openProject(v),task:Array.isArray(r.task)?r.task[0]:r.task});O.lastLang!==a.lang&&We("lastLang",a.lang),n.onLeave(()=>c.destroy());let h=o("div",{class:"quiz"}),d={},u=()=>{z(h,o("h2",null,i("Check yourself")),o("p",{class:"muted"},i("Answer {n} of {m} correctly to finish the lesson.",{n:pa,m:r.q.length})),r.q.map((v,f)=>{let[w,U,G,J,re,V]=v,ie=d[f];return o("fieldset",{class:"question"},o("legend",null,sn(K([w,U]))),G.map((le,Z)=>o("button",{type:"button",class:"option"+(ie===void 0?"":Z===J?" right":Z===ie?" wrong":""),disabled:ie!==void 0,dir:Array.isArray(le)?null:"ltr",onclick:()=>{d[f]=Z,u(),b(),h.querySelectorAll(".question")[f].querySelector(".why").focus({preventScroll:!0})}},Array.isArray(le)?K(le):o("code",null,le),ie!==void 0&&Z===J?R("check",18):null)),ie===void 0?null:o("p",{class:"why",tabindex:"-1",role:"status"},o("b",null,ie===J?i("Correct."):i("Not quite."))," ",K([re,V])))}),Object.keys(d).length===r.q.length?p():null)},m=()=>r.q.filter((v,f)=>d[f]===v[3]).length,p=()=>{let v=m()>=pa,f=a.items[s+1];return o("div",{class:"quiz-end"+(v?" ok":"")},o("p",null,o("b",null,i("{n} of {m} correct",{n:m(),m:r.q.length})),v?". "+i("Lesson finished."):". "+i("Read the lesson once more and try again.")),v?f?o("button",{class:"btn primary",type:"button",onclick:()=>n.nav("lesson",{track:e,id:f.id},!0)},i("Next lesson")):o("button",{class:"btn primary",type:"button",onclick:()=>n.nav("certs")},i("Get your certificate")):o("button",{class:"btn",type:"button",onclick:()=>{for(let w of Object.keys(d))delete d[w];u()}},i("Try again")))},b=()=>{if(Object.keys(d).length<r.q.length)return;let v=Ce.lessons[r.id]||{},f=en(r);Ce.lessons[r.id]={best:Math.max(v.best||0,m()),at:v.best>=pa?v.at:Date.now()},$t(3),Ut(),!f&&en(r)&&C(i("Lesson finished."))};return u(),o("article",{class:"page lesson",lang:O.lang},o("p",{class:"muted"},i("Lesson {n} of {m}",{n:s+1,m:a.items.length})),o("h1",null,K(r.t)),r.github&&!it()?o("p",{class:"hint-box"},i("GitHub sign-in is coming soon in an update. Until then you can share your site as a ZIP. The steps below show how publishing will work.")):null,_n(K(r.b)),o("h2",null,i("Try it")),c.el,o("div",{class:"task"},o("h3",null,i("Your turn")),o("p",null,sn(K(r.task)))),h,ir(n,r))}var fa=n=>!!(Ce.problems[n.id]||{}).solved,_i=Object.keys(ne).filter(n=>pt.some(e=>e.lang===n)),or=n=>pt.filter(e=>e.lang===n);function Di(n=Gt(),e=O.lastLang){let t=Math.floor(Date.parse(n+"T00:00:00Z")/864e5),a=or(_i.includes(e)?e:"py");return a[t*17%a.length]}var rr=(n=Gt())=>!!Ce.daily[n],yt={lang:"all",open:!1};function Bi(n,{lang:e}={}){e&&(yt={lang:e,open:!1});let t=o("div"),a=o("div",{class:"chips"}),s=()=>{z(a,[["all",i("All")],..._i.map(c=>[c,ze(c)])].map(([c,h])=>o("button",{type:"button",class:"chip"+(yt.lang===c?" on":""),"aria-pressed":String(yt.lang===c),onclick:()=>{yt.lang=c,s()}},h)),o("button",{type:"button",class:"chip"+(yt.open?" on":""),"aria-pressed":String(yt.open),onclick:()=>{yt.open=!yt.open,s()}},i("Not solved")));let l=pt.filter(c=>(yt.lang==="all"||c.lang===yt.lang)&&!(yt.open&&fa(c)));z(t,[1,2,3].map(c=>{let h=l.filter(d=>d.lv===c);return h.length?o("section",null,o("h2",null,K(ha[c])),o("ul",{class:"rows"},h.map(d=>o("li",null,o("button",{type:"button",class:"lesson-row"+(fa(d)?" done":""),onclick:()=>n.nav("problem",{id:d.id})},o("span",{class:"num"},fa(d)?R("check",16):""),o("span",{class:"grow"},K(d.t)),o("span",{class:"muted small"},ze(d.lang))))))):null}),l.length?null:o("p",{class:"pad"},i("You have solved everything here.")))};s();let r=pt.filter(fa).length;return o("div",{class:"page"},o("p",{class:"lead"},i("{n} of {m} solved",{n:r,m:pt.length})),Ga(n),a,t)}function Ga(n){let e=Di(),t=rr();return o("button",{type:"button",class:"daily"+(t?" done":""),onclick:()=>n.nav("problem",{id:e.id,daily:!0})},R(t?"check":"target",26),o("span",{class:"grow"},o("b",null,t?i("Today's challenge is done"):i("Today's challenge")),o("span",{class:"muted"},`${K(e.t)}, ${ze(e.lang)}, ${K(ha[e.lv])}`)),R("next",18))}var Ya=(n,e)=>e==="go"?It(n):e==="php"?Kn(n):e==="py"?JSON.stringify(n,null,1).replace(/\n\s*/g," ").replace(/\[ /g,"[").replace(/ \]/g,"]").replace(/\btrue\b/g,"True").replace(/\bfalse\b/g,"False").replace(/\bnull\b/g,"None"):JSON.stringify(n),Ua=(n,e)=>n.types?n.say:n.call?n.call:n.fn?`${n.fn}(${n.args.map(t=>Ya(t,e)).join(", ")})`:n.stdin;function Ja(n,e,t,a=2){return o("ul",{class:"results"},n.results.map((s,r)=>o("li",{class:s.ok?"ok":"no"},R(s.ok?"check":"close",18),o("div",{class:"grow"},o("b",null,e[r].types?`${i("Types")}: ${e[r].say}`:r<a?i("Test {n}",{n:r+1}):i("Hidden test {n}",{n:r+1-a})),r<a&&!s.ok?o("pre",{dir:"ltr"},`${e[r].fn?"":i("Input")+`:
`}${Ua(e[r],t)}
${i("Expected")}: ${e[r].fn?e[r].gives||Ya(e[r].want,t):`
`+e[r].want}
${s.error?`${s.error.type}: ${s.error.msg}`:`${i("Got")}: ${e[r].fn?s.got:`
`+(s.got||i("(nothing)"))}`}`):null,r>=a&&!s.ok?o("p",{class:"muted small"},e[r].types?s.error.msg:s.error?`${s.error.type}: ${s.error.msg}`:i("Think about unusual input: zero, empty, negative or repeated values.")):null))))}function zi(n,{id:e,daily:t}){let a=pt.find(f=>f.id===e),s=ws(a.lang);O.lastLang!==a.lang&&We("lastLang",a.lang);let r=`practice/${e}.txt`,l,c=o("article",{class:"page lesson"}),h,d=()=>{clearTimeout(l),l=setTimeout(()=>F.write(r,h.code()).catch(()=>{}),500)},u=o("div",{"aria-live":"polite"}),m=o("p",{class:"hint-box",hidden:!0},sn(K(a.hint))),p=o("button",{class:"btn primary",type:"button",onclick:()=>b()},i("Check my answer"));async function b(){p.disabled=!0,z(u,o("p",{class:"muted"},i(ne[a.lang].check||"Checking...")));try{let f=await jn(a.lang,h.code(),a.tests),w=Ce.problems[e]=Ce.problems[e]||{tries:0};if(w.tries++,f.stopped){z(u);return}if(f.error){z(u,o("pre",{class:"con-err",dir:"ltr"},f.error.text),Zt(f.error,Nt(f.error,a.lang),{onAI:V=>Qt({code:h.code(),error:V.text,lang:ze(a.lang),task:Yt(a.d)})})),Ut();return}let U=f.results.filter(V=>V.ok).length,G=U===a.tests.length,J=G&&!w.solved;G?(w.solved=w.solved||Date.now(),(t||Di().id===e)&&(Ce.daily[Gt()]=e),$t(5)):$t(1);let re=f.results.find(V=>V.error);z(u,o("div",{class:"quiz-end"+(G?" ok":"")},o("p",null,o("b",null,G?i("All tests passed."):i("{n} of {m} tests passed",{n:U,m:a.tests.length})),G&&J?" "+i("Well done!"):"")),Ja(f,a.tests,a.lang),re?Zt(re.error,Nt(re.error,a.lang),{}):null,G?null:o("button",{class:"btn small",type:"button",onclick:()=>Qt({code:h.code(),error:f.results.map((V,ie)=>V.ok?"":a.tests[ie].types?`Type test failed: ${a.tests[ie].say} (${V.error.msg})`:`${Ua(a.tests[ie],a.lang)} should give ${JSON.stringify(a.tests[ie].want)} but gave ${V.error?V.error.type+": "+V.error.msg:V.got}`).filter(Boolean).slice(0,2).join(`
`),lang:ze(a.lang),task:Yt(a.d)})},i("Ask AI for a hint"))),Ut()}catch(f){z(u,o("p",{class:"field-error"},f.message))}finally{p.disabled=!1}}(async()=>{let f=a.start;try{await F.exists(r)&&(f=await F.read(r))}catch{}!c.isConnected&&c.dataset.left||(h=new mn({files:{[s]:f},onOpen:!1,onEdit:d,task:Yt(a.d)}),v.replaceWith(h.el))})();let v=o("p",{class:"muted"},i("Opening..."));return n.onLeave(()=>{c.dataset.left="1",clearTimeout(l),h&&(F.write(r,h.code()).catch(()=>{}),h.destroy())}),c.append(o("p",{class:"muted"},`${t?i("Today's challenge")+", ":""}${ze(a.lang)}, ${K(ha[a.lv])}`),o("h1",null,K(a.t)),o("p",null,sn(K(a.d))),o("div",{class:"examples",dir:"ltr"},a.tests.slice(0,2).map(f=>o("pre",null,f.fn?`${Ua(f,a.lang)}  =  ${f.gives||Ya(f.want,a.lang)}`:`${i("Input")}:
${f.stdin}
${i("Output")}:
${f.want.split(`
`).slice(0,3).join(`
`)}${f.want.split(`
`).length>3?`
...`:""}`))),v,o("div",{class:"row"},p,o("button",{class:"btn",type:"button",onclick:()=>{m.hidden=!m.hidden}},i("Hint")),o("button",{class:"btn",type:"button",onclick:async()=>{await mt(i("Start over?"),i("Your code for this problem will be replaced with the starter code."),i("Start over"),i("Cancel"),!0)&&(h.set(a.start),C(i("Starter code restored")))}},i("Reset"))),m,u),c}var Ke=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ga=n=>Ke(n).replace(/\n/g,"<br>"),lr='@font-face{font-family:"Source Serif 4";font-weight:600;src:url(/fonts/source-serif-4-latin-600-normal.woff2)}@font-face{font-family:"Source Sans 3";font-weight:400;src:url(/fonts/source-sans-3-latin-400-normal.woff2)}@font-face{font-family:"Source Sans 3";font-weight:600;src:url(/fonts/source-sans-3-latin-600-normal.woff2)}@font-face{font-family:"JetBrains Mono";src:url(/fonts/jetbrains-mono-latin-400-normal.woff2)}',Hi=(n,e,t)=>`<!DOCTYPE html><html lang="${O.lang}"><head><meta charset="utf-8"><title>${Ke(n)}</title><style>${lr}*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;color:#10223F;font:11.5pt/1.5 "Source Sans 3","Noto Sans Devanagari",sans-serif}${e}</style></head><body>${t}</body></html>`;function Ui(n){let e=[["Name",n.name],["Roll number",n.roll],["Class",n.cls],["Subject",n.subject],["Date",n.date]].filter(s=>s[1]),t=s=>`<h3>${Ke(s.path)}</h3><ol class="code">${s.text.replace(/\n$/,"").split(`
`).map(r=>`<li><span>${Ke(r)||" "}</span></li>`).join("")}</ol>`,a=(s,r)=>r?`<section><h2>${s}</h2>${r}</section>`:"";return Hi(n.title||"Lab record",'@page{size:A4;margin:16mm}header{border-bottom:1.5pt solid #10223F;padding-bottom:8pt;margin-bottom:12pt}.col{font-weight:600;text-align:center;font-size:13pt}h1{font:600 18pt/1.25 "Source Serif 4","Noto Serif Devanagari",serif;margin:6pt 0;text-align:center}table.meta{width:100%;border-collapse:collapse;margin-top:6pt}table.meta td{padding:2pt 6pt 2pt 0;vertical-align:top}table.meta td:first-child{width:26mm;color:#4A5A75}h2{font:600 13pt "Source Serif 4","Noto Serif Devanagari",serif;margin:14pt 0 4pt;break-after:avoid}h3{font:600 10.5pt "Source Sans 3",sans-serif;margin:8pt 0 3pt;break-after:avoid}p{margin:0 0 6pt}ol.code{margin:0;padding:5pt 0 5pt 11mm;border:.75pt solid #C4CCDA;font:9pt/1.45 "JetBrains Mono","Noto Sans Devanagari",monospace;font-variant-ligatures:none;color:#6A778E}ol.code li{padding-left:2mm}ol.code span{white-space:pre-wrap;overflow-wrap:anywhere;color:#10223F}pre{margin:0;padding:6pt 8pt;border:.75pt solid #C4CCDA;background:#F6F8FB;font:9pt/1.45 "JetBrains Mono","Noto Sans Devanagari",monospace;font-variant-ligatures:none;white-space:pre-wrap;overflow-wrap:anywhere}img{max-width:100%;max-height:110mm;display:block;margin:6pt 0;break-inside:avoid}.sign{display:flex;justify-content:space-between;margin-top:22mm;break-inside:avoid}.sign span{border-top:.75pt solid #10223F;padding-top:3pt;min-width:50mm;text-align:center}',`<header>${n.college?`<div class="col">${Ke(n.college)}</div>`:""}<h1>${n.no?`Experiment ${Ke(n.no)}: `:""}${Ke(n.title)}</h1><table class="meta">${e.map(s=>`<tr><td>${s[0]}</td><td>${Ke(s[1])}</td></tr>`).join("")}</table></header>${a("Aim",n.aim&&`<p>${ga(n.aim)}</p>`)}${a("Theory",n.theory&&`<p>${ga(n.theory)}</p>`)}${a("Algorithm",n.steps&&`<p>${ga(n.steps)}</p>`)}${a("Program",n.files.map(t).join(""))}${a("Output",(n.output?`<pre>${Ke(n.output)}</pre>`:"")+(n.images||[]).map(s=>`<img src="data:image/png;base64,${s}" alt="">`).join(""))}${a("Conclusion",n.result&&`<p>${ga(n.result)}</p>`)}<div class="sign"><span>Student</span><span>Teacher</span></div>`)}function Gi(n){return Hi("Certificate",'@page{size:A4 portrait;margin:0}body{width:210mm;height:296mm;padding:16mm;overflow:hidden}.sheet{height:100%;border:2.5pt solid #10223F;padding:20mm 18mm;display:flex;flex-direction:column}.board{background:#10223F;color:#fff;margin:-20mm -18mm 0;padding:16mm 18mm 12mm}.board b{font:600 25pt "Source Serif 4",serif;display:block}.board span{color:#C9D5E8}h1{font:600 31pt/1.2 "Source Serif 4","Noto Serif Devanagari",serif;margin:18mm 0 8mm}p{font-size:14pt;margin:0 0 5mm}.name{font:600 27pt/1.3 "Source Serif 4","Noto Serif Devanagari",serif;border-bottom:1.5pt solid #D9A12B;padding-bottom:3mm;margin:3mm 0 8mm}.launch{height:2.5pt;background:linear-gradient(90deg,#1F8F82,#D9A12B);position:relative;margin:12mm 5mm}.launch:before,.launch:after{content:"";position:absolute;top:-4pt;width:10pt;height:10pt;border-radius:50%}.launch:before{left:-5pt;background:#1F8F82}.launch:after{right:-5pt;background:#fff;border:2.5pt solid #D9A12B}.foot{margin-top:auto;display:flex;justify-content:space-between;font-size:11pt;gap:10mm}.note{font-size:9.5pt;color:#4A5A75;margin:8mm 0 0}',`<div class="sheet"><div class="board"><b>CodeTakhti</b><span>Ibtidaa Tech</span></div><h1>Certificate of completion</h1><p>This certificate is given to</p><div class="name">${Ke(n.name)}</div><p>for finishing the course <b>${Ke(n.course)}</b>, with ${n.lessons} lessons and their quizzes.</p><div class="launch"></div><p style="font-size:12pt">Topics: ${Ke(n.topics)}</p><div class="foot"><span>Completed on ${Ke(n.date)}</span><span>Certificate ${Ke(n.id)}</span></div><p class="note">Self-paced learning. This certificate was created on the learner's own phone and is not checked by a third party. Supports UN Sustainable Development Goal 4, Quality Education.</p></div>`)}var de=(n,e,t,a={})=>o("label",{class:"field"},o("span",null,n),o(a.rows?"textarea":"input",{type:a.type||(a.rows?null:"text"),rows:a.rows,value:e||"",placeholder:a.hint,oninput:s=>t(s.target.value),dir:a.code?"ltr":null,class:a.code?"mono":"",autocapitalize:a.code?"off":null,spellcheck:a.code?"false":null})),Yi=(n=new Date)=>new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"long",year:"numeric"}).format(n);async function Ji(n,{pid:e}={}){let t=ht.find(p=>p.id===e);if(!t)return o("div",{class:"page"},o("p",{class:"lead"},i("A lab record puts your aim, program and output into one neat PDF for your file.")),o("h2",null,i("Choose a project")),ht.length?o("ul",{class:"rows"},ht.map(p=>o("li",null,o("button",{type:"button",class:"lesson-row",onclick:()=>n.nav("lab",{pid:p.id})},R("folder",20),o("span",{class:"grow"},p.name),R("next",16))))):o("p",{class:"muted"},i("You have no projects yet. Write a program first.")));let a=O.student,s=(await F.list(ke(t.id))).filter(p=>!p.dir&&ct(p.path)&&p.size<2e5).map(p=>p.path).sort(),r=n.lastRuns[t.id],l=t.lab={no:"",title:t.name,aim:"",theory:"",steps:"",result:"",date:Yi(),output:"",...t.lab};r&&r.output&&(l.output=r.output);let c=new Set((l.files||[]).filter(p=>s.includes(p)));c.size||(c=new Set(s.filter(p=>ne[ye(p)]||/\.(html|css|sql)$/i.test(p)).slice(0,4)));let h=r?r.images||[]:[],d=p=>b=>{a[p]=b,We("student",a)},u=p=>b=>{l[p]=b,on("lab",()=>nt())},m=async()=>{if(!l.title.trim()){C(i("Type a title"),"bad");return}if(!c.size){C(i("Choose at least one file"),"bad");return}l.files=[...c],await nt();let p=[];for(let b of s)c.has(b)&&p.push({path:b,text:await F.read(`${ke(t.id)}/${b}`)});try{await Ta(`${l.no?`Experiment ${l.no} `:""}${l.title}`,Ui({...l,name:a.name,roll:a.roll,cls:a.cls,college:a.college,subject:a.subject,files:p,images:h}),16)}catch(b){C(b.message,"bad")}};return o("div",{class:"page form"},o("p",{class:"lead"},t.name),o("fieldset",null,o("legend",null,i("About you (saved for next time)")),de(i("Name"),a.name,d("name")),de(i("Roll number"),a.roll,d("roll")),de(i("Class or semester"),a.cls,d("cls")),de(i("School or college"),a.college,d("college")),de(i("Subject"),a.subject,d("subject"))),o("fieldset",null,o("legend",null,i("This experiment")),de(i("Experiment number"),l.no,u("no")),de(i("Title"),l.title,u("title")),de(i("Date"),l.date,u("date")),de(i("Aim"),l.aim,u("aim"),{rows:2}),de(i("Theory (optional)"),l.theory,u("theory"),{rows:4}),de(i("Algorithm (optional)"),l.steps,u("steps"),{rows:4})),o("fieldset",null,o("legend",null,i("Program files")),s.map(p=>o("label",{class:"check"},o("input",{type:"checkbox",checked:c.has(p),onchange:b=>{b.target.checked?c.add(p):c.delete(p)}}),p))),o("fieldset",null,o("legend",null,i("Output")),r?null:o("p",{class:"hint"},i("Run the program first and the output is filled in for you.")),de(i("Output text"),l.output,u("output"),{rows:6,code:!0}),h.length?o("p",{class:"hint"},i("{n} charts from the last run will be added.",{n:h.length})):null,de(i("Conclusion"),l.result,u("result"),{rows:2})),o("button",{class:"btn primary wide",type:"button",onclick:m},R("print",20),i("Make PDF")),o("p",{class:"hint"},i('On the next screen choose "Save as PDF", or pick your printer.')))}var hr=async n=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)))].slice(0,5).map(e=>e.toString(16).padStart(2,"0")).join("").toUpperCase();function Vi(n){let e=O.student;return o("div",{class:"page"},o("p",{class:"lead"},i("Finish every lesson of a course to get its certificate as a PDF.")),de(i("Your name on the certificate"),e.name,t=>{e.name=t,We("student",e)}),Mt.map(t=>{let a=St(t),s=a===t.items.length;return o("section",{class:"cert"+(s?" ok":"")},o("h2",null,K(t.t)),o("p",{class:"muted"},i("{n} of {m} lessons done",{n:a,m:t.items.length})),s?o("button",{class:"btn primary",type:"button",onclick:async()=>{if(!e.name.trim()){C(i("Type your name first"),"bad");return}let r=new Date(Math.max(...t.items.map(c=>Ce.lessons[c.id].at))),l=Ce.certs.find(c=>c.track===t.id&&c.name===e.name.trim());l||(l={track:t.id,name:e.name.trim(),id:"CT-"+await hr(`${t.id}|${e.name.trim()}|${r.getTime()}`)},Ce.certs.push(l),await Ut());try{await Ta(`CodeTakhti certificate ${e.name}`,Gi({name:l.name,course:Yt(t.t),lessons:t.items.length,topics:t.items.filter((c,h)=>h%2===0).map(c=>Yt(c.t)).join(", "),date:Yi(r),id:l.id}))}catch(c){C(c.message,"bad")}}},R("award",20),i("Make certificate")):o("button",{class:"btn",type:"button",onclick:()=>n.nav("learn")},i("Continue learning")))}),o("p",{class:"hint"},i("The certificate says that it was made on your own phone. It is a record of your learning, not a verified document.")))}var Qe=null,Va=async()=>{if(!Qe)try{Qe=await F.exists("meta/assignments.json")?JSON.parse(await F.read("meta/assignments.json")):{made:[]}}catch{Qe={made:[]}}return Qe},Rn=()=>{let n=JSON.stringify(Qe);return on("assign",()=>F.write("meta/assignments.json",n))},cr=n=>rt(n).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,""),dr=n=>{let{works:e,...t}=n;return"CTA1:"+cr(_a(ta(JSON.stringify(t)),{level:9}))};function Za(n){let e=null;try{e=ft(String(n).trim().match(/CTA1:([\w-]+)/)[1].replaceAll("-","+").replaceAll("_","/"))}catch{}if(e&&e.length>2e5)throw new Error(i("This assignment is too large."));let t=null;try{t=JSON.parse(na(Da(e)))}catch{}return ur(t)}function ur(n){if(!n||typeof n.title!="string"||!ln.includes(n.lang))throw new Error(i("This is not a CodeTakhti assignment."));let e=(t,a)=>String(t||"").slice(0,a);return{id:e(n.id,40),title:e(n.title,120),by:e(n.by,80),text:e(n.text,5e3),due:e(n.due,20),lang:n.lang,start:e(n.start,2e4),tests:(Array.isArray(n.tests)?n.tests:[]).slice(0,30).map(t=>t.fn?{fn:e(t.fn,60),args:Array.isArray(t.args)?t.args:[],want:t.want===void 0?null:t.want}:t.types?{types:e(t.types,3e3),say:e(t.say,300),use:(Array.isArray(t.use)?t.use:[]).slice(0,5).map(a=>e(a,60))}:{stdin:e(t.stdin,5e3),want:e(t.want,1e4)})}}async function Zi(n){await Va();let e=ht.filter(t=>t.assign);return o("div",{class:"page"},o("section",null,o("h2",null,i("For students")),o("p",{class:"muted"},i("Get an assignment from your teacher as a QR code, a file or a text code.")),o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:()=>gr(n)},R("qr",20),i("Scan QR")),o("button",{class:"btn",type:"button",onclick:()=>mr(n)},i("Open file")),o("button",{class:"btn",type:"button",onclick:()=>fr(n)},i("Paste code"))),e.length?o("ul",{class:"rows"},e.map(t=>o("li",null,o("button",{type:"button",class:"lesson-row",onclick:()=>n.openProject(t)},R("file",20),o("span",{class:"grow"},t.assign.title,o("small",null,[t.assign.by,t.assign.due?`${i("due")} ${t.assign.due}`:""].filter(Boolean).join(", "))),R("next",16))))):null),o("section",null,o("h2",null,i("For teachers")),o("p",{class:"muted"},i("Create an assignment, share it, and check the work your students send back. Everything stays on your phone.")),o("button",{class:"btn primary",type:"button",onclick:()=>n.nav("assign-edit",{})},R("plus",20),i("New assignment")),Qe.made.length?o("ul",{class:"rows"},Qe.made.map(t=>o("li",null,o("button",{type:"button",class:"lesson-row",onclick:()=>n.nav("assign-one",{id:t.id})},R("people",20),o("span",{class:"grow"},t.title,o("small",null,i("{n} submissions",{n:t.works.length}))),R("next",16))))):null))}async function Ki(n,{id:e}){await Va();let t=Qe.made.find(h=>h.id===e),a=t?structuredClone(t):{id:us(),title:"",by:O.student.name||"",text:"",due:"",lang:"py",start:"",tests:[{stdin:"",want:""}],works:[]},s=o("div"),r=o("div",{class:"page form"}),l=()=>z(s,a.tests.map((h,d)=>h.fn?o("pre",{class:"code-block",dir:"ltr"},`${h.fn}(${h.args.map(u=>JSON.stringify(u)).join(", ")}) = ${JSON.stringify(h.want)}`):h.types?o("pre",{class:"code-block",dir:"ltr"},h.say):o("div",{class:"test-edit"},o("b",null,i("Test {n}",{n:d+1})),de(i("What the student types (one per line)"),h.stdin,u=>{h.stdin=u},{rows:2,code:!0}),de(i("What the program must print"),h.want,u=>{h.want=u},{rows:2,code:!0}),a.tests.length>1?o("button",{class:"btn small",type:"button",onclick:()=>{a.tests.splice(d,1),l()}},i("Remove")):null)),a.tests[0]&&a.tests[0].fn?null:o("button",{class:"btn small",type:"button",onclick:()=>{a.tests.push({stdin:"",want:""}),l()}},i("Add a test"))),c=()=>{z(r,o("button",{class:"btn",type:"button",onclick:()=>pr(h=>{Object.assign(a,{title:K(h.t),text:K(h.d).replaceAll("`",""),lang:h.lang,start:h.start,tests:structuredClone(h.tests)}),c()})},i("Start from a practice problem")),de(i("Title"),a.title,h=>{a.title=h}),de(i("Teacher"),a.by,h=>{a.by=h}),de(i("Instructions"),a.text,h=>{a.text=h},{rows:5}),de(i("Due date (optional)"),a.due,h=>{a.due=h},{type:"date"}),o("label",{class:"field"},o("span",null,i("Language")),o("select",{onchange:h=>{a.lang=h.target.value}},ln.map(h=>o("option",{value:h,selected:a.lang===h},ze(h))))),de(i("Starter code (optional)"),a.start,h=>{a.start=h},{rows:5,code:!0}),o("h2",null,i("Tests")),o("p",{class:"hint"},i("The first test is shown to students. The others are hidden on screen, but a determined student could find them in the file.")),s,o("button",{class:"btn primary wide",type:"button",onclick:async()=>{if(!a.title.trim()){C(i("Type a title"),"bad");return}a.tests=a.tests.filter(d=>d.fn||d.types||d.want.trim());let h=Qe.made.findIndex(d=>d.id===a.id);h>=0?Qe.made[h]=a:Qe.made.unshift(a),await Rn(),n.nav("assign-one",{id:a.id},!0)}},i("Save assignment"))),l()};return c(),r}function pr(n){let e;he(i("Practice problems"),o("div",null,pt.map(t=>o("button",{type:"button",class:"sheet-item",onclick:()=>{e.close(),n(t)}},R("target",18),o("span",null,K(t.t),o("small",null,ze(t.lang)))))),[],{ref:t=>{e=t},class:"tall"})}async function Qi(n,{id:e}){await Va();let t=Qe.made.find(p=>p.id===e);if(!t)return o("p",{class:"page"},i("This assignment was deleted."));let a=o("div"),s=dr(t),r=()=>z(a,t.works.length?[o("div",{class:"table-wrap"},o("table",{class:"data"},o("thead",null,o("tr",null,[i("Roll number"),i("Name"),i("Tests passed"),""].map(p=>o("th",null,p)))),o("tbody",null,t.works.map(p=>o("tr",null,o("td",null,p.roll),o("td",null,p.name),o("td",null,p.checked?`${p.passed}/${p.total}`:i("not checked")),o("td",null,o("button",{class:"btn small",type:"button",onclick:()=>h(p)},i("Open")))))))),o("div",{class:"row"},o("button",{class:"btn",type:"button",onclick:c},i("Check all again")),o("button",{class:"btn",type:"button",onclick:d},i("Marks as CSV")))]:o("p",{class:"muted"},i("No submissions yet. Students send you a .ctwork file; add it here."))),l=async p=>{let b=await jn(t.lang,p.code,t.tests);return p.checked=!0,p.total=t.tests.length,p.passed=b.results.filter(v=>v.ok).length,p.error=b.error?b.error.text:"",b},c=async()=>{for(let p of t.works){C(i("Checking {name}...",{name:p.name||p.roll}));try{await l(p)}catch(b){p.error=b.message}}await Rn(),r(),C(i("All checked"))},h=p=>he(p.name||p.roll,o("div",null,o("p",{class:"muted"},`${p.roll} ${new Date(p.at).toLocaleString("en-IN")}`),o("pre",{class:"code-block",dir:"ltr"},p.code),p.error?o("pre",{class:"con-err"},p.error):null),[{label:i("Delete"),kind:"danger",run:async()=>(t.works.splice(t.works.indexOf(p),1),await Rn(),r(),!0)}],{class:"tall"}),d=async()=>{let p=v=>{let f=String(v??"");return`"${(/^[=+\-@]/.test(f)?"'"+f:f).replaceAll('"','""')}"`},b="\uFEFF"+[["Roll number","Name","Passed","Total","Submitted"],...t.works.map(v=>[v.roll,v.name,v.passed,v.total,new Date(v.at).toLocaleString("en-IN")])].map(v=>v.map(p).join(",")).join(`\r
`);try{await xn(`${t.title} marks.csv`,"text/csv",kn(b))&&C(i("Saved to this phone"))}catch(v){C(v.message,"bad")}},u=async()=>{try{let p=await zt();if(!p)return;let b=JSON.parse(Dn(p.data));if(b.kind!=="ctwork")throw new Error(i("This is not a CodeTakhti submission."));if(b.aid!==t.id)throw new Error(i("This work is for another assignment: {name}",{name:String(b.title).slice(0,80)}));let v={name:String(b.name||"").slice(0,80),roll:String(b.roll||"").slice(0,40),code:String(b.code||"").slice(0,1e5),at:+b.at||Date.now()};C(i("Checking..."));try{await l(v)}catch(w){v.error=w.message}let f=t.works.findIndex(w=>w.roll===v.roll&&w.name===v.name);f>=0?t.works[f]=v:t.works.push(v),await Rn(),r(),C(i("Added {name}",{name:v.name||v.roll}))}catch(p){C(p instanceof SyntaxError?i("This is not a CodeTakhti submission."):p.message,"bad")}},m=o("div",{class:"qr"});if(s.length<=1400){let{default:p}=await import("./part-CDO4GCGF.js"),b=p(0,"L");b.addData(s),b.make();let v=b.getModuleCount(),f=o("canvas",{width:String((v+8)*6),height:String((v+8)*6),role:"img","aria-label":i("QR code for this assignment")}),w=f.getContext("2d");w.fillStyle="#fff",w.fillRect(0,0,f.width,f.height),w.fillStyle="#000";for(let U=0;U<v;U++)for(let G=0;G<v;G++)b.isDark(U,G)&&w.fillRect((G+4)*6,(U+4)*6,6,6);m.append(f,o("p",{class:"muted"},i("Students open Assignments and tap Scan QR.")))}else m.append(o("p",{class:"muted"},i("This assignment is too long for a QR code. Share it as a file.")));return r(),o("div",{class:"page"},o("h1",null,t.title),t.text?o("p",null,t.text):null,m,o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:()=>Wt(`${t.title}.ctassign`,"application/octet-stream",kn(s)).catch(p=>C(p.message,"bad"))},R("share",20),i("Share file")),o("button",{class:"btn",type:"button",onclick:()=>{Ht(s),C(i("Copied"))}},i("Copy code")),o("button",{class:"btn",type:"button",onclick:()=>n.nav("assign-edit",{id:e})},i("Edit")),o("button",{class:"btn danger",type:"button",onclick:async()=>{await mt(i("Delete {name}?",{name:t.title}),i("The assignment and all its submissions will be deleted from this phone."),i("Delete"),i("Cancel"),!0)&&(Qe.made.splice(Qe.made.indexOf(t),1),await Rn(),n.back())}},i("Delete"))),o("h2",null,i("Submissions")),o("button",{class:"btn primary",type:"button",onclick:u},R("plus",20),i("Add a submission")),a)}async function Ka(n,e){let t=ht.find(s=>s.assign&&s.assign.id===e.id),a=await he(e.title,o("div",null,o("p",{class:"muted"},[e.by,Jt[e.lang],e.due?`${i("due")} ${e.due}`:""].filter(Boolean).join(", ")),o("p",{class:"pre"},e.text),t?o("p",{class:"hint"},i("You already started this assignment.")):null),t?[{label:i("Open my work"),value:"open",kind:"primary"}]:[{label:i("Not now"),value:!1},{label:i("Start"),value:!0,kind:"primary"}]);a==="open"?n.openProject(t):a&&n.openProject(await gt(e.title,ne[e.lang].kind,{[ne[e.lang].main]:e.start||""},{assign:e}))}async function mr(n){try{let e=await zt();e&&await Ka(n,Za(Dn(e.data)))}catch(e){C(e.message,"bad")}}async function fr(n){let e="";if(await he(i("Paste code"),o("div",null,de(i("The code starts with CTA1:"),"",a=>{e=a},{rows:5,code:!0})),[{label:i("Cancel"),value:!1},{label:i("Open"),value:!0,kind:"primary"}]))try{await Ka(n,Za(e))}catch(a){C(a.message,"bad")}}async function gr(n){let{default:e}=await import("./part-YOCIS5CD.js"),t,a=!0,s,r=o("video",{class:"cam",playsinline:!0,muted:!0});r.muted=!0;let l=o("p",{class:"muted",role:"status"},i("Point the camera at the QR code.")),c=document.createElement("canvas"),h=c.getContext("2d",{willReadFrequently:!0});he(i("Scan QR"),o("div",null,r,l),[],{ref:u=>{s=u}}).then(()=>{a=!1,t&&t.getTracks().forEach(u=>u.stop())});try{t=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280}}})}catch{r.remove(),l.textContent=i("The camera is not available. Allow it in Android settings, or ask for the file or code.");return}if(!a){t.getTracks().forEach(u=>u.stop());return}r.srcObject=t,await r.play();let d=()=>{if(a){if(r.videoWidth){let u=Math.min(1,900/r.videoWidth);c.width=r.videoWidth*u,c.height=r.videoHeight*u,h.drawImage(r,0,0,c.width,c.height);let m=e(h.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:"dontInvert"});if(m&&m.data)try{let p=Za(m.data);s.close(),Ka(n,p);return}catch{l.textContent=i("This QR code is not a CodeTakhti assignment.")}}setTimeout(d,160)}};d()}async function Xi(n,e){let t=e.p.assign;await e.saveNow();let a=e.active&&ye(e.active.path)===t.lang?e.active.path:ne[t.lang].main,s=await e.read(a),r=O.student,l=o("div",{"aria-live":"polite"},o("p",{class:"muted"},i("Checking..."))),c=async()=>{if(!r.name.trim()){C(i("Type your name first"),"bad");return}We("student",r);try{return await Wt(`${t.title} ${r.roll||r.name}.ctwork`,"application/octet-stream",kn(JSON.stringify({kind:"ctwork",aid:t.id,title:t.title,name:r.name.trim(),roll:r.roll.trim(),code:s,at:Date.now()}))),!0}catch(h){C(h.message,"bad");return}};if(he(t.title,o("div",null,o("p",{class:"pre"},t.text),o("h3",null,`${i("Checking {name}",{name:a})}`),l,de(i("Name"),r.name,h=>{r.name=h}),de(i("Roll number"),r.roll,h=>{r.roll=h})),[{label:i("Send to teacher"),kind:"primary",run:c}],{class:"tall"}),!t.tests.length){l.replaceChildren(o("p",null,i("This assignment has no automatic tests.")));return}try{let h=await jn(t.lang,s,t.tests),d=h.results.filter(u=>u.ok).length;l.replaceChildren(h.error?o("pre",{class:"con-err",dir:"ltr"},h.error.text):o("p",null,o("b",null,i("{n} of {m} tests passed",{n:d,m:t.tests.length}))),h.error?"":Ja(h,t.tests,t.lang,1))}catch(h){l.replaceChildren(o("p",{class:"field-error"},h.message))}}var qt=n=>o("p",{class:"muted busy"},n),On=()=>o("div",null,o("p",null,i("Uploading to GitHub and publishing websites will arrive in an update.")),o("p",null,i("You can already clone any public repository, and share your project as a ZIP.")));async function fn(){if(await Wn())return!0;if(!it())return await he(i("GitHub sign-in is coming soon"),On()),!1;let n,e=!1,t=o("div",null,qt(i("Asking GitHub for a code..."))),a=he(i("Sign in to GitHub"),t,[],{ref:s=>{n=s}}).then(()=>{e=!0});try{let s=await Si((r,l)=>{z(t,o("ol",{class:"plain"},o("li",null,i("Copy this code")),o("li",null,i("Open GitHub, sign in, and paste it")),o("li",null,i("Come back here")))),t.append(o("div",{class:"big-code",dir:"ltr"},r),o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:()=>{Ht(r),lt(l)}},i("Copy code and open GitHub"))),qt(i("Waiting for GitHub...")),o("p",{class:"hint"},i("CodeTakhti asks for access to your repositories so that it can clone, push and publish. The sign-in is encrypted on this phone.")))},()=>e);return s?(n.close(),C(i("Signed in as {name}",{name:s.login})),!0):!1}catch(s){return e||z(t,o("p",{class:"field-error"},s.message)),await a,!1}}async function eo(n){let e,t=o("input",{type:"text",placeholder:"owner/repository",autocapitalize:"off",spellcheck:"false",dir:"ltr",autofocus:!0}),a=o("div",{"aria-live":"polite"}),s=o("div"),r=async c=>{let h=typeof c=="string"?$i(c):c;if(!h){z(a,o("p",{class:"field-error"},i("Write it like owner/repository, or paste the GitHub link.")));return}z(a,qt(i("Reading repository...")));try{let d=await Ci(h,u=>z(a,qt(u)));e.close(),C(i("Project created")),n.openProject(d)}catch(d){z(a,o("p",{class:"field-error"},d.message))}};t.addEventListener("keydown",c=>{c.key==="Enter"&&r(t.value)});let l=async()=>{if(await fn()){z(s,qt(i("Loading...")));try{let c=await Ai();z(s,o("h3",null,i("Your repositories")),c.map(h=>o("button",{type:"button",class:"sheet-item",onclick:()=>r({owner:h.owner.login,repo:h.name})},R("git",18),o("span",null,h.full_name,o("small",null,h.private?i("private"):i("public"))))))}catch(c){z(s,o("p",{class:"field-error"},c.message))}}};he(i("Clone from GitHub"),o("div",null,o("label",{class:"field"},o("span",null,i("Repository")),t),o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:()=>r(t.value)},i("Clone")),it()?o("button",{class:"btn",type:"button",onclick:l},i("Choose from mine")):null),a,s),[],{ref:c=>{e=c},class:"tall"})}var br=()=>({added:i("new"),changed:i("changed"),deleted:i("deleted")});async function Qa(n,e){let t=e.p,a=o("div");await e.saveNow();let s=async(h,d)=>{z(a,qt(h));try{await d(u=>z(a,qt(u)))}catch(u){if(u.message==="behind"){z(a,o("p",null,i("GitHub has newer changes. Get them first, then push.")),o("button",{class:"btn primary",type:"button",onclick:r},i("Get changes")));return}z(a,o("p",{class:"field-error"},u.message),o("button",{class:"btn",type:"button",onclick:l},i("Back")))}},r=()=>s(i("Checking for changes..."),async h=>{let d=await Wi(t,h);await e.reload(),await e.refreshOpen([...e.files.keys()].filter(ct));for(let u of[...e.tabs])e.files.has(u.path)||(u.dirty=!1,await e.closeTab(u));d.conflicts.length&&await he(i("Some files changed in both places"),o("div",null,o("p",null,i("Your version is kept. The GitHub version is saved next to it, so you can compare and join them:")),o("ul",null,d.conflicts.map(u=>o("li",{dir:"ltr"},`${u.path}  /  ${u.copy}`))))),C(d.updated||d.conflicts.length?i("{n} files updated",{n:d.updated}):i("Already up to date")),await l()}),l=async()=>{z(a,qt(i("Loading...")));let h=await Wn();if(!t.git&&!it()){z(a,o("h3",null,i("GitHub sign-in is coming soon")),On());return}if(!t.git){let b=t.name.trim().replace(/[^\w.-]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase()||"my-project",v=!1;z(a,o("p",null,i("Put this project on GitHub to back it up, share it and publish websites.")),o("label",{class:"field"},o("span",null,i("Repository name")),o("input",{type:"text",value:b,dir:"ltr",autocapitalize:"off",oninput:f=>{b=f.target.value.trim()}})),o("label",{class:"check"},o("input",{type:"checkbox",onchange:f=>{v=f.target.checked}}),i("Private (only you can see it)")),o("p",{class:"hint"},i("Public repositories can be read by everyone. Check that there are no passwords or keys in your files.")),o("button",{class:"btn primary",type:"button",onclick:async()=>{if(!/^[\w.-]{1,100}$/.test(b)){C(i("Use letters, numbers, - and _ in the name"),"bad");return}await fn()&&await s(i("Creating repository..."),async f=>{await Ri(t,b,v,f),C(i("Uploaded to GitHub")),n.header(),e.drawStatus(),await l()})}},i("Create repository")));return}let d=t.git,u;try{u=await ua(t)}catch(b){z(a,o("p",{class:"field-error"},b.message));return}let m="",p=br();z(a,o("p",null,o("button",{class:"link",type:"button",dir:"ltr",onclick:()=>lt(d.url)},`${d.owner}/${d.repo}`)," ",o("span",{class:"muted"},`(${d.branch})`)),o("div",{class:"row"},o("button",{class:"btn",type:"button",onclick:r},R("save",18),i("Get changes")),u.length||!e.files.has("index.html")||!it()?null:o("button",{class:"btn",type:"button",onclick:c},R("globe",18),d.site?i("Website address"):i("Publish website")),h?o("button",{class:"btn",type:"button",onclick:async()=>{await mt(i("Sign out of GitHub?"),i("Your projects stay on this phone."),i("Sign out"),i("Cancel"))&&(await ca(),C(i("Signed out")),l())}},i("Sign out")):null),u.length?[o("h3",null,i("{n} files changed",{n:u.length})),o("ul",{class:"changes",dir:"ltr"},u.slice(0,100).map(b=>o("li",{class:b.kind},o("span",{class:"tag"},p[b.kind]),b.path))),it()?[o("label",{class:"field"},o("span",null,i("What did you change?")),o("input",{type:"text",placeholder:i("For example: Added login page"),oninput:b=>{m=b.target.value}})),o("button",{class:"btn primary",type:"button",onclick:async()=>{if(!m.trim()){C(i("Describe the change first"),"bad");return}await fn()&&await s(i("Uploading..."),async b=>{await Ha(t,m.trim(),u,b),C(i("Uploaded to GitHub")),await l()})}},R("upload",18),i("Commit and push"))]:On()]:o("p",{class:"muted"},i("Everything is on GitHub. Nothing to upload.")))},c=async()=>{await fn()&&await s(i("Publishing..."),async()=>{let h=await Oi(t);z(a,o("p",null,i("Your website address:")),o("p",{class:"big-code small",dir:"ltr"},h),o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:()=>lt(h)},i("Open")),o("button",{class:"btn",type:"button",onclick:()=>{Ht(h),C(i("Copied"))}},i("Copy"))),o("p",{class:"hint"},i("GitHub needs a minute or two before a new site opens. After every push it updates by itself.")))})};he("GitHub",a,[],{class:"tall"}),await l()}var wr=document.getElementById("app"),g={info:{},ide:null,stack:[],lastRuns:{},leaving:null},Xa={home:"CodeTakhti",projects:()=>i("My projects"),learn:()=>i("Learn"),course:()=>i("Learn"),lesson:()=>i("Learn"),practice:()=>i("Practice"),problem:()=>i("Practice"),lab:()=>i("Lab record"),certs:()=>i("Certificates"),assign:()=>i("Assignments"),"assign-edit":()=>i("Assignment"),"assign-one":()=>i("Assignment"),help:()=>i("Help and shortcuts"),about:()=>i("About")},yr=[["home","home",()=>i("Home")],["projects","code",()=>i("Code")],["learn","book",()=>i("Learn")],["practice","target",()=>i("Practice")]],vr={course:"learn",lesson:"learn",problem:"practice",certs:"learn",ide:"projects",lab:"projects"},no=o("header",{class:"top"}),gn=o("main",{id:"main",tabindex:"-1"}),es=o("nav",{class:"bottom"});wr.append(no,gn,es);g.current=()=>g.stack[g.stack.length-1];g.onLeave=n=>{g.leaving=n};g.header=()=>{let n=g.current();if(!n)return;let e=n.view==="ide"?g.ide:null,t=e?e.p.name:typeof Xa[n.view]=="function"?Xa[n.view]():Xa[n.view],a=g.stack.length>1&&!e;z(no,be("menu",i("Menu"),Pr),a?be("back",i("Back"),()=>g.back()):null,o("div",{class:"title"+(n.view==="home"?" brand":"")},t),e?[e.tabs.length?be("tools","Tools",async()=>(await import("./part-OXYMJLF4.js")).openTools(e)):null,o("button",{type:"button",class:"btn primary run"+(we()?" stop":""),onclick:()=>e.run()},R(we()?"stop":"play",18),we()?i("Stop"):i("Run")),e.panel.hidden?be("split",i("Show output"),()=>e.togglePanel(!0)):null,be("more",i("Project menu"),$r)]:be("gear",i("Settings"),as))};function ao(){let n=g.current(),e=vr[n.view]||n.view;es.setAttribute("aria-label",i("Main sections")),z(es,yr.map(([t,a,s])=>o("button",{type:"button",class:e===t?"on":"","aria-current":e===t?"page":null,onclick:()=>g.root(t)},R(a,22),o("span",null,s()))))}async function _t(){let{view:n,params:e={}}=g.current();document.body.dataset.view=n;let t=g.tick=(g.tick||0)+1;if(g.header(),ao(),n==="ide"){z(gn,g.ide.el);return}let s=await{home:kr,projects:Sr,learn:Li,course:Mi,lesson:qi,practice:Bi,problem:zi,lab:Ji,certs:Vi,assign:Zi,"assign-edit":Ki,"assign-one":Qi,help:Cr,about:Ir}[n](g,e);t===g.tick&&(z(gn,s),gn.scrollTop=g.current().scroll||0)}function Fn(){if(g.leaving){let e=g.leaving;g.leaving=null,e()}let n=g.current();if(n&&(n.scroll=gn.scrollTop,n.view==="ide"&&g.ide)){let e=we();e&&e.stop(),g.ide.chrome&&g.ide.chrome.end(),g.ide.saveNow()}}g.nav=(n,e,t)=>(Fn(),t&&g.stack.pop(),g.stack.push({view:n,params:e}),_t());g.root=n=>{let e=g.current();if(e&&e.view===n&&g.stack.length===1){gn.scrollTo({top:0,behavior:O.calm?"auto":"smooth"});return}return Fn(),g.stack=n==="home"?[{view:n}]:[{view:"home"},{view:n}],_t()};g.back=()=>g.stack.length<2?!1:(Fn(),g.stack.pop(),_t(),!0);g.refresh=()=>{if(g.current().view!=="ide")return Fn(),_t();g.header(),ao()};g.openProject=async(n,e)=>{Fn(),g.ide&&g.ide.p!==n&&(g.ide.destroy(),g.ide=null),g.ide?(g.stack=[{view:"home"},{view:"projects"},{view:"ide"}],await _t(),e&&g.ide.openFile(e)):(g.ide=new ra(n,g),g.stack=[{view:"home"},{view:"projects"},{view:"ide"}],await _t(),e&&(n.last=e),await g.ide.open()),g.header()};g.git=n=>Qa(g,n);rs(()=>{if(xa())return is();let n=g.current();return n&&n.view==="ide"&&g.ide&&!g.ide.panel.hidden&&window.innerWidth<900?(g.ide.togglePanel(!1),g.header(),!0):g.back()});ls(()=>{g.ide&&g.ide.saveNow()});async function kr(){let n=ht[0],e=['print("Namaste, world!")'],t="";if(n){t=n.last||"";try{let d=(n.last&&await F.exists(`${ke(n.id)}/${n.last}`)?await F.read(`${ke(n.id)}/${n.last}`):"").split(`
`).filter(u=>u.trim()).slice(0,5);e=d.length?d:[i("This file is empty")]}catch{}}let a=ds(),s=[],r=new Date;r.setDate(r.getDate()-6);let l=new Intl.DateTimeFormat(O.lang==="hi"?"hi-IN":"en-IN",{weekday:"narrow"});for(let h=0;h<7;h++)s.push([l.format(r),!!Ce.days[Gt(r)],h===6]),r.setDate(r.getDate()+1);let c=Fi();return o("div",{class:"page home"},o("section",{class:"takhti"},o("div",{class:"handle","aria-hidden":"true"}),o("div",{class:"takhti-top"},o("h1",null,n?n.name:i("Write your first program")),t?o("span",{dir:"ltr"},t):null),o("pre",{dir:"ltr","aria-label":i("First lines of the file")},e.map(h=>o("span",null,h.slice(0,80)+`
`))),o("div",{class:"row"},o("button",{class:"btn gold",type:"button",onclick:()=>n?g.openProject(n):wa(Xt[0])},n?i("Continue"):i("Start writing")),o("button",{class:"btn chalk",type:"button",onclick:io},i("New project")))),o("section",{class:"streak"},o("div",null,o("b",null,a===0?i("Start a streak today"):a===1?i("1 day in a row"):i("{n} days in a row",{n:a})),o("p",{class:"muted small"},Ce.days[Gt()]?i("You practised today."):a?i("Run some code today to keep it going."):i("Run code on two days in a row to build one."))),o("ol",{class:"week"},s.map(([h,d,u])=>o("li",{class:(d?"on":"")+(u?" now":""),"aria-label":`${h}: ${d?i("practised"):i("not yet")}`},o("i"),o("span",{"aria-hidden":"true"},h))))),Ga(g),c?o("section",{class:"nextup"},o("h2",null,K(c.tr.t)),ma(St(c.tr),c.tr.items.length),o("button",{type:"button",class:"lesson-row next",onclick:()=>g.nav("lesson",{track:c.tr.id,id:c.l.id})},o("span",{class:"num"},c.tr.items.indexOf(c.l)+1),o("span",{class:"grow"},K(c.l.t)),R("next",16))):null,o("section",null,o("h2",null,i("For class")),o("ul",{class:"rows"},[["print",i("Make a lab record PDF"),()=>g.nav("lab",{})],["people",i("Assignments"),()=>g.nav("assign")],["db",i("Practise SQL"),()=>wa(Xt.find(h=>h.id==="sql"))]].map(([h,d,u])=>o("li",null,o("button",{type:"button",class:"lesson-row",onclick:u},R(h,20),o("span",{class:"grow"},d),R("next",16)))))),so())}var so=()=>o("footer",{class:"brand-foot"},o("b",null,"Ibtidaa Tech"),o("p",{class:"muted"},i("From beginning to impact.")),o("p",{class:"sdg"},o("span",null,"SDG 4"),i("Quality Education")));async function wa(n,e){let t=await gt(e||ns(K(n.t)),n.kind,n.files);n.first&&(t.last=n.first),await g.openProject(t)}g.startTemplate=wa;function ns(n){let e=n,t=2;for(;ht.some(a=>a.name===e);)e=`${n} ${t++}`;return e}function io(){let n,e=(t,a)=>o("button",{type:"button",class:"sheet-item","aria-label":a?null:K(t.t),onclick:async()=>{n.close();let s=await Dt(i("New project"),i("Project name"),ns(K(t.t)),i("Create"),i("Cancel"),r=>In(r)||(ht.some(l=>l.name===r)?i("That name is already used"):""));s&&wa(t,s)}},R(t.icon,20),o("span",null,a?[K(t.t),o("small",null,K(t.d))]:Tn(t.kind)?ze(Tn(t.kind)):K(t.t)));he(i("New project"),o("div",null,o("div",{class:"starters"},Xt.filter(t=>t.plain).map(t=>e(t))),o("h3",null,i("Ready examples")),Xt.filter(t=>!t.plain).map(t=>e(t,!0)),o("hr"),o("button",{type:"button",class:"sheet-item",onclick:()=>{n.close(),eo(g)}},R("git",20),o("span",null,i("Clone from GitHub"),o("small",null,it()?i("Your own or any public repository"):i("Any public repository")))),o("button",{type:"button",class:"sheet-item",onclick:()=>{n.close(),xr()}},R("upload",20),o("span",null,i("Open a ZIP file"),o("small",null,i("From this phone"))))),[],{ref:t=>{n=t},class:"tall"})}async function xr(){try{let n=await zt();if(!n)return;C(i("Opening...")),g.openProject(await Qs(n.name,n.data))}catch(n){C(n.message==="zip-empty"?i("There are no files in this ZIP."):n.message==="zip-large"?i("This ZIP is too large for a phone."):i("This file is not a ZIP, or it is damaged."),"bad")}}var Tr=n=>{let e=new Intl.RelativeTimeFormat(O.lang==="hi"?"hi":"en",{numeric:"auto"}),t=Math.round((n-Date.now())/6e4);return Math.abs(t)<60?e.format(t,"minute"):Math.abs(t)<1440?e.format(Math.round(t/60),"hour"):e.format(Math.round(t/1440),"day")};function Sr(){let n={web:i("Website"),sql:"SQL",code:i("Files")},e=t=>Tn(t)?ze(Tn(t)):n[t]||"";return o("div",{class:"page"},o("div",{class:"row"},o("button",{class:"btn primary",type:"button",onclick:io},R("plus",20),i("New project"))),ht.length?o("ul",{class:"rows"},ht.map(t=>o("li",{class:"project"},o("button",{type:"button",class:"lesson-row",onclick:()=>g.openProject(t)},R(t.kind==="web"?"globe":t.kind==="sql"?"db":"code",20),o("span",{class:"grow"},t.name,o("small",null,`${e(t.kind)}${t.git?", GitHub":""}, ${Tr(t.updated)}`))),be("more",i("Options for {name}",{name:t.name}),()=>Ar(t))))):o("p",{class:"pad muted"},i("Your projects will appear here. Start with an empty program, a website or a ready example.")))}function Ar(n){an(n.name,[{icon:"edit",label:i("Rename"),run:async()=>{let e=await Dt(i("Rename"),i("Project name"),n.name,i("Rename"),i("Cancel"),t=>t.trim()?"":i("Type a name"));e&&(n.name=e,await nt(),g.refresh())}},{icon:"copy",label:i("Duplicate"),run:async()=>{let e=await gt(ns(n.name),n.kind,{},{last:n.last});await F.remove(ke(e.id)),await F.copy(ke(n.id),ke(e.id)),g.refresh()}},{icon:"share",label:i("Share as ZIP"),run:async()=>{try{await Wt(`${n.name}.zip`,"application/zip",await oa(n))}catch(e){C(e.message,"bad")}}},{icon:"print",label:i("Make a lab record PDF"),run:()=>g.nav("lab",{pid:n.id})},{icon:"trash",label:i("Delete"),danger:!0,run:async()=>{await mt(i("Delete {name}?",{name:n.name}),n.git?i("It will be deleted from this phone. The copy on GitHub stays."):i("All files and old versions will be deleted from this phone. This cannot be undone."),i("Delete"),i("Cancel"),!0)&&(g.ide&&g.ide.p===n&&(g.ide.dead=!0,g.ide.tabs=[],g.ide.destroy(),g.ide=null),await ps(n),C(i("Deleted")),g.current().view==="ide"?(g.stack=[{view:"home"},{view:"projects"}],_t()):g.refresh())}}])}function $r(){let n=g.ide,e=n.p;n.lastRun&&(g.lastRuns[e.id]=n.lastRun);let t=n.active,a=t&&t.path.endsWith(".py");an(e.name,[t?{icon:"tools",label:"Tools",hint:"See, check and make things for this language",run:async()=>(await import("./part-OXYMJLF4.js")).openTools(n)}:null,{icon:"globe",label:"Open in Chrome",hint:"The website, or your code with its output",run:()=>n.openInChrome()},e.assign?{icon:"check",label:i("Check and send assignment"),run:()=>Xi(g,n)}:null,(ne[ye(t?t.path:"")]||{}).trace?{icon:"steps",label:i("Run step by step"),hint:i("See every variable change"),run:()=>n.run({trace:!0})}:null,t&&/\.php$/i.test(t.path)?{icon:"globe",label:i("Run as a web page"),run:()=>n.run({as:"web"})}:null,t&&/\.php$/i.test(t.path)?{icon:"code",label:i("Run in the console"),run:()=>n.run({as:"console"})}:null,t?{icon:"search",label:i("Find and replace"),run:()=>n.find()}:null,t?{icon:"brush",label:i("Format code"),run:()=>n.format()}:null,t?{icon:"clock",label:i("Version history"),run:()=>n.history()}:null,{icon:"keyboard",label:i("Ready-made input"),hint:i("Lines the program reads first"),run:async()=>{let s=n.preset;await he(i("Ready-made input"),o("div",null,de(i("One answer on each line"),s,l=>{s=l},{rows:5,code:!0}),o("p",{class:"hint"},i("Useful when you run the same program many times. Leave it empty to type while the program runs."))),[{label:i("Cancel"),value:!1},{label:i("Save"),value:!0,kind:"primary"}])&&(n.preset=s.replace(/\n+$/,""))}},n.files.has("practice.db")?{icon:"db",label:i("Reset the database"),run:()=>n.resetDb()}:null,{icon:"git",label:"GitHub",hint:e.git?`${e.git.owner}/${e.git.repo}`:it()?i("Upload, update, publish a website"):i("Coming soon"),run:()=>Qa(g,n)},{icon:"print",label:i("Make a lab record PDF"),run:()=>{n.lastRun&&(g.lastRuns[e.id]=n.lastRun),g.nav("lab",{pid:e.id})}},{icon:"share",label:i("Share as ZIP"),run:()=>n.exportZip(!0)},{icon:"save",label:i("Save ZIP to this phone"),run:()=>n.exportZip(!1)},{icon:"gear",label:i("Settings"),run:as},{icon:"close",label:i("Close project"),run:()=>{g.stack=[{view:"home"},{view:"ide"}],g.root("projects")}}])}function Pr(){let n,e=s=>()=>{n.close(),s()},t=[["home",i("Home"),()=>g.root("home")],["code",i("My projects"),()=>g.root("projects")],["book",i("Learn"),()=>g.root("learn")],["target",i("Practice"),()=>g.root("practice")],null,["people",i("Assignments"),()=>g.nav("assign")],["print",i("Lab record"),()=>g.nav("lab",{})],["award",i("Certificates"),()=>g.nav("certs")],null,["gear",i("Settings"),as],["keyboard",i("Help and shortcuts"),()=>g.nav("help")],["info",i("About"),()=>g.nav("about")]],a=o("nav",{class:"drawer","aria-label":i("Menu"),tabindex:"-1"},o("div",{class:"drawer-head"},o("b",null,"CodeTakhti"),o("span",null,"Ibtidaa Tech")),t.map(s=>s?o("button",{type:"button",class:"drawer-item",onclick:e(s[2])},R(s[0],21),s[1]):o("hr")),o("p",{class:"sdg"},o("span",null,"SDG 4"),i("Quality Education")));n=vn(a,{side:"left"})}function as(){let n=o("aside",{class:"drawer right","aria-label":i("Settings"),tabindex:"-1"}),e=vn(n,{side:"right"}),t=async(l,c,h=!0)=>{if(await We(l,c),h){let d=n.scrollTop;r(),n.scrollTop=d}},a=(l,c,h)=>o("label",{class:"switch"},o("span",{class:"grow"},c,h?o("small",null,h):null),o("input",{type:"checkbox",role:"switch",checked:O[l],onchange:d=>t(l,d.target.checked)}),o("i",{"aria-hidden":"true"})),s=(l,c,h)=>o("div",{class:"choice",role:"radiogroup","aria-label":c},o("span",{class:"label"},c),o("div",{class:"chips"},h.map(([d,u])=>o("button",{type:"button",role:"radio",class:"chip"+(O[l]===d?" on":""),"aria-checked":String(O[l]===d),onclick:()=>t(l,d)},u)))),r=async()=>{let l=await Wn().catch(()=>!1);z(n,o("div",{class:"dialog-head"},o("h2",null,i("Settings")),be("close",i("Close"),()=>e.close())),o("h3",null,i("Language and look")),s("lang","Language / \u092D\u093E\u0937\u093E",[["en","English"],["hi","\u0939\u093F\u0928\u094D\u0926\u0940"]]),s("theme",i("Theme"),[["light",i("Light")],["dark",i("Dark")]]),s("uiScale",i("Text size"),[[.9,i("Small")],[1,i("Normal")],[1.15,i("Large")],[1.3,i("Largest")]]),o("h3",null,i("Editor")),s("fontSize",i("Code size"),[[12,"12"],[14,"14"],[16,"16"],[18,"18"],[22,"22"]]),s("tabSize",i("Spaces in a tab"),[[2,"2"],[4,"4"],[8,"8"]]),a("wrap",i("Wrap long lines")),a("suggest",i("Suggestions while typing")),a("live",i("Refresh web preview by itself")),a("split",i("Code and output side by side on wide screens")),o("h3",null,i("Easier to use")),a("dyslexic",i("Dyslexia-friendly font"),i("OpenDyslexic for menus and lessons")),a("contrast",i("High contrast")),a("calm",i("Less movement")),a("low",i("Low data and low memory"),i("Blocks internet files in previews, keeps fewer old versions and frees memory after each run")),o("h3",null,"GitHub"),o("div",{class:"row pad-x"},l?o("button",{class:"btn",type:"button",onclick:async()=>{await ca(),C(i("Signed out")),r()}},i("Sign out")):it()?o("button",{class:"btn",type:"button",onclick:async()=>{await fn()&&r()}},i("Sign in")):On()),o("h3",null,i("AI help")),o("p",{class:"hint"},i("Optional. Uses your own key from Gemini, Groq, OpenRouter or OpenAI.")),o("div",{class:"row pad-x"},o("button",{class:"btn",type:"button",onclick:ea},R("key",18),i("AI settings"))),o("h3",null,i("About this app")),o("dl",{class:"facts"},o("dt",null,i("Version")),o("dd",null,g.info.version||"-"),o("dt",null,i("Build")),o("dd",null,String(g.info.build||"-"))))};r()}var Er=()=>`${i("Version")} ${g.info.version||"-"}, ${i("build")} ${g.info.build||"-"}`;function ya(){let n=document.documentElement;n.lang=O.lang,ss.close=i("Close"),n.dataset.theme=O.contrast?"contrast":O.theme,n.classList.toggle("calm",O.calm),n.classList.toggle("dys",O.dyslexic),n.style.setProperty("--scale",O.uiScale),n.style.setProperty("--code-size",O.fontSize+"px");let e=O.theme==="dark"||O.contrast;ya.dark!==e&&(ya.dark=e,Be("app.theme",{dark:e}))}var ts;hs(n=>{if(n==="settings"&&(ya(),g.ide&&g.ide.settingsChanged(),ts!==O.lang))if(ts=O.lang,g.ide){let e=g.ide.p,t=g.current().view==="ide";g.ide.saveNow().then(()=>{g.ide.destroy(),g.ide=null,t?g.openProject(e):g.refresh()})}else g.refresh()});function Cr(){let n=[["Ctrl + Enter / F5",i("Run or stop")],["F10",i("Run step by step")],["Ctrl + S",i("Save a version")],["Ctrl + F",i("Find and replace")],["Shift + Alt + F",i("Format code")],["Ctrl + /",i("Comment line")],["Ctrl + P",i("Open file")],["Ctrl + N",i("New file")],["Ctrl + B",i("Show or hide files")],["Ctrl + J",i("Show or hide output")],["Ctrl + 1 ... 9",i("Go to a tab")],["Ctrl + W",i("Close tab")],["Ctrl + Z / Y",i("Undo or redo")]],e=[["What do the tools do?","The button with the spanner shows ten tools for the language of the open file: pictures of memory and calls, dry-run tables, flowcharts, diagrams, checks, code makers and a version helper. Open a file and tap it. The pictures can be saved."],["How does Open in Chrome work?","It shows a running website in the browser of this phone, without internet. For other programs it makes a page with the code, the output and the charts. The address contains a secret code, only this phone can reach it, and it stops when you close the project. Pages made by PHP or Go load only while Chrome stays in the window that CodeTakhti opened, because Android puts apps in the background to sleep."],[i("Which Python packages work?"),i("The standard library, NumPy, Pandas and Matplotlib. Other packages cannot be installed, and programs that open windows (Tkinter, Pygame) do not run.")],[i("Does it work without internet?"),i("Yes. Coding, running, lessons, practice and PDFs work offline. GitHub, AI help and websites that load internet files need a connection.")],[i("My program never stops"),i("Tap Stop. The program is ended at once, and loops in web pages are stopped after 4 seconds.")],[i("Where are my files?"),i("Inside CodeTakhti on this phone. Uninstalling the app deletes them, so save a ZIP or use GitHub for work you want to keep.")],[i("Why is the first run slow?"),i("The language itself has to start, which takes a few seconds. Later runs are quick until the app is closed.")],[i("What works in TypeScript?"),i("TypeScript 6 with strict checking, as in new projects. While you write, mistakes are underlined, and the line below the code tells what each name is. import and export work between your files, and a tsconfig.json in the project changes how strict the check is. In a website, script.ts becomes script.js when you tap Run. npm packages, Node.js and React are not available.")],[i("What works in C?"),i("The standard library, your own .h and .c files, and reading and writing files in the project. conio.h has clrscr(), getch() and getche(), and graphics.h draws on a picture as in Turbo C. windows.h and threads do not work. The tools choose C89 to C23. If a program reads until the end of input, tap End.")],[i("What works in C++?"),i("C++17 with the whole standard library: string, vector, map, algorithm, exceptions, templates and files. bits/stdc++.h works, and so do iostream.h from older books and graphics.h. thread and windows.h do not work. The tools choose C++11 to C++23. The first C++ program after opening the app takes a little longer.")],[i("What works in Java?"),i("The Java 25 language with the Java 21 library: Scanner, collections, streams, records, dates, files and threads. Packages and several files work too. Swing windows, JUnit tests and JDBC work with our own small versions of these libraries, and JDBC keeps its tables in a SQLite file. Applets, JavaFX and network classes do not work. About 4,000 method calls fit inside each other, fewer than on a computer.")],[i("What works in Go?"),i("Go 1.27 with its own compiler and nearly the whole standard library, goroutines, generics, several packages with go.mod, and files. A server with http.ListenAndServe opens in the preview: links, forms, cookies and JSON work offline. Files that end with _test.go run their tests and benchmarks, and Format code also adds missing imports. Packages from the internet such as Gin or GORM, https, database/sql, os/exec and cgo are not available. Goroutines take turns on one processor core.")],[i("What works in PHP?"),i("PHP 8.4 in two ways. A program with readline and echo runs in the console. A file that makes HTML opens in the preview with a small web server on your phone: links, forms, uploads, cookies, sessions, redirects and JSON all work offline. If the app chose the wrong way, the project menu has the other one. SQLite works through PDO, and Hindi text through the mb_ functions. Programs with mysqli, or PDO for MySQL, run too: their database is a SQLite file in the project, so rare MySQL commands may differ. curl, mail, GD pictures, XML, Composer and frameworks such as Laravel are not available.")]];return o("div",{class:"page"},o("h2",null,i("Questions")),e.map(([t,a])=>o("details",null,o("summary",null,t),o("p",null,a))),o("h2",null,i("Keyboard shortcuts")),o("p",{class:"muted"},i("For a Bluetooth or USB keyboard.")),o("table",{class:"data keys"},o("tbody",null,n.map(([t,a])=>o("tr",null,o("td",{dir:"ltr"},o("kbd",null,t)),o("td",null,a))))))}async function Nn(n,e){let t=await Promise.all(e.map(a=>fetch(a).then(s=>s.ok?s.text():"")));he(n,o("pre",{class:"licence",dir:"ltr"},t.join(`

`)),[],{class:"tall"})}function Ir(){let n=[["Website","https://ibtidaatech.com/"],["YouTube","https://www.youtube.com/@IbtidaaTech"],["Instagram","https://www.instagram.com/ibtidaatech/"],["LinkedIn","https://www.linkedin.com/company/ibtidaatech/"],["WhatsApp","https://whatsapp.com/channel/0029Vb6R2Pq0wajovObeUw1d"],["ibtidaatech@gmail.com","mailto:ibtidaatech@gmail.com"]],e=[["Go: compiler, linker and standard library","BSD 3-Clause"],["zstddec with Zstandard","MIT, BSD 3-Clause"],["PHP and the Zend Engine","PHP License 3.01, Zend Engine License 2.00"],["libmbfl and libbcmath, parts of PHP","LGPL 2.1"],["PCRE2, timelib and xxHash, parts of PHP","BSD, MIT"],["SQLite","Public domain"],["Prettier plugin for PHP","MIT"],["php-parser","BSD 3-Clause"],["Java compiler and library (OpenJDK)","GPL 2 with Classpath Exception"],["TeaVM and teavm-javac, which bring the Java compiler to the phone","Apache 2.0"],["TypeScript","Apache 2.0"],["Clang, LLVM and LLD (YoWASP build)","Apache 2.0 with LLVM exception"],["libc++, libc++abi and libunwind (LLVM)","Apache 2.0 with LLVM exception"],["wasi-libc","Apache 2.0 with LLVM exception, MIT, BSD"],["Python and Pyodide","PSF License, MPL 2.0"],["NumPy, Pandas","BSD 3-Clause"],["Matplotlib","Matplotlib License (BSD style)"],["CodeMirror, Acorn, fflate, browser_wasi_shim, sql.js, Prettier, autopep8, qrcode-generator","MIT"],["jsQR","Apache 2.0"],["Source Serif, Source Sans, JetBrains Mono, OpenDyslexic","SIL Open Font License 1.1"],["Flutter","BSD 3-Clause"]];return o("div",{class:"page"},o("h1",null,"CodeTakhti"),o("p",null,i("Write, run and learn code on your phone.")),o("p",{class:"muted"},Er()),o("p",null,i("Designed and developed by Ibtidaa Tech.")),o("p",null,i("A takhti is the wooden board on which generations of children learned to write. This one is for code.")),o("h2",null,i("Sustainable Development Goal")),o("ul",{class:"goals"},[[4,i("Quality Education"),i("Free lessons and tools that work offline. No laptop needed.")]].map(([t,a,s])=>o("li",null,o("span",{class:"goal"},t),o("span",null,o("b",null,a),o("small",null,s))))),o("h2",null,i("Follow and contact")),o("div",{class:"row"},n.map(([t,a])=>o("button",{class:"btn small",type:"button",onclick:()=>lt(a)},t))),o("h2",null,i("Privacy")),o("p",null,i("Your code stays on this phone. There are no ads, no tracking and no account. Data leaves the phone only when you use GitHub, AI help, sharing, or a program that opens the internet. The app also asks Google Play whether a newer version is ready.")),o("button",{class:"link",type:"button",onclick:()=>lt(un.privacyUrl)},i("Privacy policy")),o("h2",null,i("Open-source software")),o("table",{class:"data"},o("tbody",null,e.map(([t,a])=>o("tr",null,o("td",null,t),o("td",null,a))))),o("p",null,"The source code of the Java parts is free for everyone. We changed the packing, one small part of the compiler, so that it keeps the names of variables, and added java.lang.IO. JUnit, JDBC and Swing in this app are our own small versions and contain no code of the originals."),o("p",null,i("We changed the Go tools so that they fit on a phone, and connected web servers and the step-by-step view to the app. Go is a trademark of Google, and this app is not made or approved by Google.")),o("p",null,i("This product includes PHP software, freely available from www.php.net/software. We compiled it for phones. Our changes are in the source code of CodeTakhti.")),o("div",{class:"row"},o("button",{class:"btn small",type:"button",onclick:()=>Nn("Java",["/java/LICENSE.txt","/java/ADDITIONAL_LICENSE_INFO.txt","/java/ASSEMBLY_EXCEPTION.txt","/java/NOTICES.txt"])},i("Java licence")),o("button",{class:"btn small",type:"button",onclick:()=>Nn("C, C++",["/c/LICENSE.txt"])},i("C and C++ licence")),o("button",{class:"btn small",type:"button",onclick:()=>Nn("TypeScript",["/ts/LICENSE.txt","/ts/NOTICES.txt"])},i("TypeScript licence")),o("button",{class:"btn small",type:"button",onclick:()=>Nn("Go",["/go/LICENSE.txt"])},i("Go licence")),o("button",{class:"btn small",type:"button",onclick:()=>Nn("PHP",["/php/LICENSE.txt","/php/NOTICES.txt"])},i("PHP licence")),o("button",{class:"btn small",type:"button",onclick:()=>lt("https://github.com/openjdk/jdk21u")},i("Java library source")),o("button",{class:"btn small",type:"button",onclick:()=>lt("https://github.com/Vsprocessing/teavm-javac")},i("Java compiler source"))),so())}document.addEventListener("keydown",n=>{n.defaultPrevented||xa()||g.current()&&g.current().view==="ide"&&g.ide.shortcut(n)&&n.preventDefault()});var ba=0,to=0,oo=()=>{window.innerWidth!==to&&(ba=0,to=window.innerWidth),ba=Math.max(ba,window.innerHeight),document.body.classList.toggle("kb",window.innerHeight<ba*.75&&window.innerHeight<620)};window.addEventListener("resize",oo);oo();document.addEventListener("visibilitychange",()=>{document.hidden&&g.ide&&g.ide.saveNow()});async function jr(){await he("CodeTakhti",o("div",null,o("p",null,"Choose your language. You can change it later in Settings."),o("p",null,"\u0905\u092A\u0928\u0940 \u092D\u093E\u0937\u093E \u091A\u0941\u0928\u0947\u0902\u0964 \u0907\u0938\u0947 \u092C\u093E\u0926 \u092E\u0947\u0902 Settings \u092E\u0947\u0902 \u092C\u0926\u0932 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964")),[{label:"English",run:()=>(We("lang","en"),!0),kind:"primary"},{label:"\u0939\u093F\u0928\u094D\u0926\u0940",run:()=>(We("lang","hi"),!0),kind:"primary"}]),We("welcomed",!0)}(async()=>{try{g.info=await Be("app.info"),ks(g.info.ramMb)}catch{}await cs(g.info),ts=O.lang,ya(),g.stack=[{view:"home"}],await _t(),await Be("app.ready"),O.welcomed||jr(),O.low||setTimeout(()=>{we()||(Re[O.lastLang]||Re.py).start()},2500)})();
