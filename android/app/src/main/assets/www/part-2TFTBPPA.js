import{b as k,c as j}from"./part-KIMG4ZMS.js";import"./part-54DVIFDB.js";import{l as L,m as F,u as P}from"./part-JJIEQP4Q.js";import"./part-5LXKWQFC.js";import{a as n,b as $,c as O,m as S}from"./part-SXMUGBZH.js";import{i as U}from"./part-6HOC2VDO.js";import{k as M,o as q}from"./part-4YZKPBEI.js";import"./part-QD5EPKYP.js";import"./part-2S7SWONJ.js";import"./part-26NKXJDY.js";import"./part-IUN3QCTP.js";var E=e=>s=>s.run({trace:e}),mt=E("cells"),ht=E("lists"),dt=E("cells"),gt=E("life"),ft=E("owners"),wt=E("check"),Y=e=>{let s=e.active&&P(e.active.path);if(s!=="c"&&s!=="cpp")throw new Error("Open a C or C++ file first");return s},R=async e=>{let s=e.target();if(!s||s.kind!=="c"&&s.kind!=="cpp")throw new Error("Open a C or C++ file first");if(F())throw new Error("Stop the program first");return await e.saveNow(),{...s,code:await e.read(s.file),files:await e.projectFiles(t=>(t.size||0)<8e6),std:e.p.std&&e.p.std[s.kind]}},X=["#000000","#0000aa","#00aa00","#00aaaa","#aa0000","#aa00aa","#aa5500","#aaaaaa","#555555","#5555ff","#55ff55","#55ffff","#ff5555","#ff55ff","#ffff55","#ffffff"].map(e=>[1,3,5].map(s=>parseInt(e.slice(s,s+2),16)));function bt(e){let s=n("canvas",{width:640,height:480,class:"bgi",role:"img","aria-label":"Picture of the program"}),t=n("div",{class:"bgi-in"}),p=s.getContext("2d"),u=k("Press a key","check",()=>{e.con.asking&&(e.con.input.value="",e.con.submit(),u.hidden=!0)},"primary");return u.hidden=!0,e.showTool("Drawing",[s,t,n("div",{class:"row"},u,k("Save picture","save",async()=>{await M(`${e.p.name}.png`,"image/png",s.toDataURL("image/png").split(",")[1])&&S("Saved to this phone")}))]),{draw(g){s.width!==g.w&&(s.width=g.w,s.height=g.h);let d=p.createImageData(g.w,g.h),o=new Uint32Array(d.data.buffer),b=X.map(([f,a,i])=>255<<24|i<<16|a<<8|f);for(let f=0;f<g.px.length;f++)o[f]=b[g.px[f]&15];p.putImageData(d,0,0)},image:()=>s.toDataURL("image/png"),ask(){s.isConnected&&(t.append(e.con.form),u.hidden=!1)}}}var tt=`#include <graphics.h>
#include <conio.h>

int main()
{
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "C:\\\\TC\\\\BGI");

    setcolor(YELLOW);
    circle(320, 200, 90);
    setfillstyle(SOLID_FILL, YELLOW);
    floodfill(320, 200, YELLOW);

    setcolor(BLACK);
    circle(290, 180, 10);
    circle(350, 180, 10);
    arc(320, 210, 200, 340, 45);

    setcolor(WHITE);
    settextstyle(DEFAULT_FONT, HORIZ_DIR, 2);
    outtextxy(200, 330, "graphics.h works");

    getch();
    closegraph();
    return 0;
}
`;async function $t(e){let s=e.target(),t=s&&(s.kind==="c"||s.kind==="cpp")?await e.read(s.file):"";if(/#\s*include\s*[<"]graphics\.h/.test(t)){await e.run();return}let p=[["Lines and shapes","line, lineto, rectangle, circle, ellipse, arc, drawpoly"],["Filled","bar, bar3d, pieslice, sector, fillpoly, fillellipse, floodfill, setfillstyle"],["Points","putpixel, getpixel, getimage, putimage"],["Text","outtext, outtextxy, settextstyle, settextjustify, textwidth"],["Colours","setcolor, setbkcolor, 16 names from BLACK to WHITE"],["Others","delay, cleardevice, getmaxx, getmaxy, setviewport, setlinestyle, kbhit"]];e.showTool("graphics.h",[n("p",null,"Programs with ",n("code",null,"#include <graphics.h>")," draw on a picture of 640 x 480, as in Turbo C. Run them as usual. The path in initgraph does not matter."),n("div",{class:"row"},k("Make an example","plus",async()=>{let u=s&&s.kind==="cpp"?"cpp":"c",g=`drawing.${u}`,d=2;for(;e.files.has(g);)g=`drawing${d++}.${u}`;await e.addFile(g,tt,!0),await e.run()},"primary")),n("table",{class:"data"},n("tbody",null,p.map(([u,g])=>n("tr",null,n("td",null,u),n("td",{class:"mono small"},g))))),n("p",{class:"muted small"},"Sound is silent. kbhit() answers yes after 15 seconds, because there is no real keyboard.")])}function yt(e,s){let t=s.memory,p=o=>o<1024?`${o} bytes`:`${(o/1024).toFixed(1)} kB`,u=o=>o.line?n("button",{type:"button",class:"link",onclick:()=>e.jump({line:o.line,file:o.file})},`Line ${o.line}`):null,g=!t.faults.length&&!t.leaks.length,d={malloc:"free()",calloc:"free()",realloc:"free()",new:"delete","new[]":"delete[]",fopen:"fclose()",strdup:"free()"};e.showTool("Memory check",[n("p",{class:g?"good":"bad-text"},g?t.blocks?"No mistakes. Everything was given back.":"No mistakes. The program did not ask for memory.":[t.faults.length?`${t.faults.length} ${t.faults.length===1?"mistake":"mistakes"}`:"",t.leaks.length?`${t.leaks.reduce((o,b)=>o+b.blocks,0)} blocks never freed`:""].filter(Boolean).join(", ")),s.error?n("p",null,"The program stopped with an error, so the memory it still had could not be freed."):null,t.faults.length?n("ul",{class:"note-list"},t.faults.map(o=>n("li",null,n("b",null,{PastEnd:"Behind the end",BeforeStart:"Before the start",UseAfterFree:"Used after free",DoubleFree:"Freed twice",BadFree:"Wrong free",TextTooLong:"Text too long"}[o.type]||o.type)," ",u(o),n("p",null,(/^\w+\(/.test(o.msg)?o.msg:o.msg[0].toUpperCase()+o.msg.slice(1))+(/[.)]$/.test(o.msg)?"":"."))))):null,t.leaks.length?[n("h3",null,"Never given back"),n("ul",{class:"note-list"},t.leaks.map(o=>n("li",null,u(o),` ${p(o.bytes)}${o.blocks>1?` in ${o.blocks} blocks`:""} from ${o.by}`,n("p",{class:"muted small"},`Call ${d[o.by]||"free() or delete"} when it is no longer needed, and before the last pointer to it is gone.`))))]:null,n("p",{class:"muted small"},`${t.blocks} blocks asked for, ${t.freed} freed, at most ${p(t.most)} at a time.`),k("Check again","refresh",()=>e.run({trace:"check"}),"primary")])}async function vt(e){let s=e.view?e.view.state.sliceDoc(e.view.state.selection.main.from,e.view.state.selection.main.to).trim():"",t={bits:8,v:0n,text:"42",op:"&",b:15n},p=a=>{a=a.trim().replace(/[uUlL]+$/,"");let i=a[0]==="-";i&&(a=a.slice(1));try{if(/^'.'$/.test(a))return BigInt(a.charCodeAt(1));let l=/^0[0-7]+$/.test(a)?BigInt("0o"+a.slice(1)):BigInt(a);return i?-l:l}catch{return null}};s&&p(s)!==null&&(t.text=s);let u=e.showTool("Bits",null),g=n("div",{class:"bits"}),d=n("div"),o=n("input",{type:"text",class:"mono",value:t.text,autocapitalize:"off",spellcheck:"false",oninput:a=>{t.text=a.target.value;let i=p(t.text);i!==null?(t.v=BigInt.asUintN(t.bits,i),i>(1n<<BigInt(t.bits))-1n||i<-(1n<<BigInt(t.bits-1))?t.wrap=!0:t.wrap=!1,b()):$(d,n("p",{class:"bad-text"},"Type a number such as 42, -5, 0x2A, 0b1010 or 'A'."))}}),b=()=>{let a=t.v.toString(2).padStart(t.bits,"0");$(g,[...a].map((h,w)=>{let B=t.bits-1-w;return n("button",{type:"button",class:h==="1"?"on":"","aria-label":`Bit ${B} is ${h}`,onclick:()=>{t.v^=1n<<BigInt(B),t.text=String(BigInt.asIntN(t.bits,t.v)),o.value=t.text,t.wrap=!1,b()}},n("small",null,B),h)}));let i=BigInt.asIntN(t.bits,t.v),l=(h,w)=>n("tr",null,n("td",null,h),n("td",{class:"mono"},w)),r=[...a].filter(h=>h==="1").length,c=null;if(t.bits>=32){let h=new DataView(new ArrayBuffer(8));t.bits===32?(h.setUint32(0,Number(t.v)),c=[h.getFloat32(0),8,23]):(h.setBigUint64(0,t.v),c=[h.getFloat64(0),11,52])}let T=BigInt.asUintN(t.bits,t.b),v={"&":(h,w)=>h&w,"|":(h,w)=>h|w,"^":(h,w)=>h^w,"<<":(h,w)=>h<<w%BigInt(t.bits),">>":(h,w)=>BigInt.asIntN(t.bits,h)>>w%BigInt(t.bits),"~":h=>~h},C=BigInt.asUintN(t.bits,v[t.op](t.v,T)),x=h=>h.toString(2).padStart(t.bits,"0").replace(/(.{4})(?=.)/g,"$1 ");$(d,t.wrap?n("p",{class:"bad-text"},`The number does not fit into ${t.bits} bits, so the upper bits are cut off.`):null,n("table",{class:"data"},n("tbody",null,l("Signed",String(i)),l("Unsigned",String(t.v)),l("Hexadecimal","0x"+t.v.toString(16).toUpperCase().padStart(t.bits/4,"0")),l("Octal","0"+t.v.toString(8)),l("Bits that are 1",String(r)),t.bits===8&&t.v>31n&&t.v<127n?l("Character",`'${String.fromCharCode(Number(t.v))}'`):null,c?l(t.bits===32?"As a float":"As a double",String(c[0])):null)),c?n("p",{class:"muted small"},`As a ${t.bits===32?"float":"double"}: 1 bit for the sign, ${c[1]} for the exponent, ${c[2]} for the digits.`):n("p",{class:"muted small"},i<0n?`The highest bit counts as ${-(1n<<BigInt(t.bits-1))}. That makes the number negative (two's complement).`:"The highest bit is the sign. Tap the bits to change them."),n("h3",null,"Calculate with bits"),n("div",{class:"chips"},Object.keys(v).map(h=>j(h,t.op===h,()=>{t.op=h,b()}))),t.op==="~"?null:n("label",{class:"field"},n("span",null,"Second number"),n("input",{type:"text",class:"mono",value:String(t.b),onchange:h=>{let w=p(h.target.value);w!==null&&(t.b=w,b())}})),n("pre",{dir:"ltr"},t.op==="~"?`~  ${x(t.v)}
=  ${x(C)}  (${BigInt.asIntN(t.bits,C)})`:`${" ".repeat(t.op.length+1)}${x(t.v)}
${t.op} ${t.op.length>1?String(T%BigInt(t.bits)):x(T)}
${"=".padEnd(t.op.length+1)}${x(C)}  (${BigInt.asIntN(t.bits,C)})`))};$(u,n("label",{class:"field"},n("span",null,"Number"),o),n("div",{class:"chips"},[[8,"char, 8"],[16,"short, 16"],[32,"int, 32"],[64,"long long, 64"]].map(([a,i])=>j(i,t.bits===a,l=>{t.bits=a;for(let r of l.target.parentElement.children)r.classList.toggle("on",r===l.target);o.dispatchEvent(new Event("input"))}))),g,d);let f=p(t.text);f!==null&&(f>255n||f<-128n)&&(t.bits=32,u.querySelectorAll(".chips .chip").forEach((a,i)=>a.classList.toggle("on",i===2))),o.dispatchEvent(new Event("input"))}var z={c:[["gnu89","C89","The first standard, used by Turbo C and many older books.","Variables stand at the start of a block. No // remarks in strict C89."],["gnu99","C99","Variables anywhere, for (int i...), // remarks.","New: long long, bool, arrays with a variable size, inline."],["gnu11","C11","Nameless structs and _Generic.","New: _Static_assert, aligned memory. gets() is gone."],["gnu17","C17","C11 with corrections. The app uses this one.","No new features."],["gnu23","C23","The newest: nullptr, true and false without a header.","New: 0b1010, typeof, auto. f() means f(void) now."]],cpp:[["gnu++11","C++11","auto, range-for, lambdas, smart pointers.","The start of modern C++."],["gnu++14","C++14","make_unique, auto as the type a function returns.","Small additions to C++11."],["gnu++17","C++17","The app uses this one.","New: auto [a, b] = pair, if with a start, optional, string_view."],["gnu++20","C++20","Ranges, concepts, <=>.","New: std::span, designated initializers, more constexpr."],["gnu++23","C++23","The newest.","New: std::expected, print for ranges, if consteval."]]},G={c:"gnu17",cpp:"gnu++17"};async function kt(e){let s=Y(e),t=e.showTool("Standard",null),p={},u=()=>{let g=e.p.std&&e.p.std[s]||G[s];$(t,n("p",null,"Your college or a contest may ask for an older or newer standard. The choice counts for this project."),s==="cpp"?n("p",{class:"muted small"},"C++17 is prepared and compiles fastest. The others take some seconds longer."):null,k("Test this file with all of them","check",async()=>{let d=await R(e);for(let[o]of z[s]){p[o]="testing",u();let b=await L[s].run({job:"check",lang:s,entry:d.file,code:d.code,files:d.files,std:o},{},12e4);if(b.stopped){delete p[o],u();break}p[o]=b}e.app.header(),u()}),z[s].map(([d,o,b,f])=>{let a=p[d];return n("div",{class:"age"+(d===g?" on":"")},n("div",{class:"row"},n("b",{class:"grow"},o),d===g?n("span",{class:"good"},"in use"):k("Use","check",async()=>{e.p.std={...e.p.std,[s]:d===G[s]?void 0:d},await U(),S(`Programs are now compiled as ${o}`),u()})),n("p",null,b),n("p",{class:"muted small"},f),a==="testing"?n("p",{class:"busy muted"},"Testing..."):a?n("p",{class:a.error?"bad-text":"good"},a.error?`Line ${a.error.line}: ${a.error.msg}`:`This file works${a.warnings?`, with ${a.warnings} ${a.warnings===1?"warning":"warnings"}`:""}`):null)}))};u()}var I=(e,s="")=>`#include <iostream>
using namespace std;

${s}int main() {
    int a[] = {7, 3, 9, 1, 8, 2, 6, 4};
    int n = 8;
${e}    return 0;
}
`,D=[["Bubble sort","Compares neighbours and swaps them. After each round the largest is at the end.",I(`    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1])
                swap(a[j], a[j + 1]);
        }
    }
`)],["Selection sort","Looks for the smallest of the rest and puts it in front.",I(`    for (int i = 0; i < n - 1; i++) {
        int least = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[least])
                least = j;
        }
        swap(a[i], a[least]);
    }
`)],["Insertion sort","Takes one number after the other and puts it at its place among those before.",I(`    for (int i = 1; i < n; i++) {
        int x = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > x) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = x;
    }
`)],["Quick sort","Puts smaller numbers left and larger ones right of one number, then sorts both sides.",I(`    sortPart(a, 0, n - 1);
`,`void sortPart(int a[], int low, int high) {
    if (low >= high)
        return;
    int middle = a[high];
    int i = low;
    for (int j = low; j < high; j++) {
        if (a[j] < middle) {
            swap(a[i], a[j]);
            i++;
        }
    }
    swap(a[i], a[high]);
    sortPart(a, low, i - 1);
    sortPart(a, i + 1, high);
}

`)],["Merge sort","Sorts both halves and then puts them together.",I(`    sortPart(a, 0, n - 1);
`,`void merge(int a[], int low, int mid, int high) {
    int b[8];
    int i = low, j = mid + 1, k = 0;
    while (i <= mid || j <= high) {
        if (j > high || (i <= mid && a[i] <= a[j]))
            b[k++] = a[i++];
        else
            b[k++] = a[j++];
    }
    for (int m = 0; m < k; m++)
        a[low + m] = b[m];
}

void sortPart(int a[], int low, int high) {
    if (low >= high)
        return;
    int mid = (low + high) / 2;
    sortPart(a, low, mid);
    sortPart(a, mid + 1, high);
    merge(a, low, mid, high);
}

`)],["Linear search","Looks at one number after the other.",I(`    int wanted = 2;
    int i = 0;
    while (i < n && a[i] != wanted)
        i++;
    cout << "found at " << i << endl;
`)],["Binary search","Cuts the sorted array in half each time.",I(`    int wanted = 11;
    int low = 0, high = n - 1, mid = 0;
    while (low <= high) {
        mid = (low + high) / 2;
        if (a[mid] == wanted)
            break;
        if (a[mid] < wanted)
            low = mid + 1;
        else
            high = mid - 1;
    }
    cout << "found at " << a[mid] - a[mid] + mid << endl;
`).replace("{7, 3, 9, 1, 8, 2, 6, 4}","{1, 2, 4, 5, 8, 11, 13, 17}")]];async function Tt(e){let{StepView:s}=await import("./part-5JLKPPFE.js"),t=await import("./part-BTA2ELLJ.js"),p=e.showTool("Algorithms",null),u=-1,g={},d=n("div",{class:"data-view"}),o=e.target(),b=async a=>{u=a,f();let[i,,l]=D[a];if(F()){S("Stop the program first","bad");return}$(d,n("p",{class:"busy muted"},"Running..."));let r=g[a];if(!r){if(r=await L.cpp.run({job:"run",lang:"cpp",entry:"algorithm.cpp",code:l,files:[],trace:"bars",stdin:[]},{},6e4),e.app.header(),r.stopped||r.error){$(d,n("p",{class:"bad-text"},r.error?r.error.text:"Stopped"));return}g[a]=r}if(u!==a)return;let c=n("div",{class:"cell-code algo"}),T=t.createEditor(c,t.makeState(l,"algorithm.cpp",{readOnly:!0,label:i})),v=new s({trace:{steps:r.steps,nodes:r.nodes,text:r.text,lang:"cpp"},view:"bars",name:i,code:l,onStep:C=>t.mark(T,C.line,"ct-step-line")});$(d,n("p",null,D[a][1]),n("div",{class:"algo-steps"},v.el),c,k("Copy the program","copy",()=>{q(l),S("Copied")})),v.play()},f=()=>{$(p,n("div",{class:"chips"},o&&(o.kind==="cpp"||o.kind==="c")?j("My program",!1,()=>e.run({trace:"bars"})):null,D.map(([a],i)=>j(a,i===u,()=>b(i)))),d),u<0&&$(d,n("p",null,"Choose an algorithm to see it move, or run your own program. Every array with numbers in it is drawn as bars."))};f()}async function xt(e){let s=await R(e);e.p.contest=e.p.contest||[{stdin:"",want:""}];let t=e.p.contest,p=e.showTool("Contest",null),u=2,g=n("div",{class:"data-view"}),d=(a,i)=>{let l=r=>r.trim().split(`
`).map(c=>c.trimEnd()).join(`
`);return l(a)===l(i)},o=async()=>{let a=await R(e);await U(),$(g,n("p",{class:"busy muted"},"Compiling..."));let i=await L[a.kind].run({job:"contest",lang:a.kind,entry:a.file,code:a.code,files:a.files,std:a.std,tests:t.map(r=>({stdin:r.stdin}))},{status:r=>{g.firstChild.textContent=r.text}},6e4+t.length*1e4);if(e.app.header(),i.stopped){$(g,n("p",{class:"bad-text"},"Stopped. A program that never ends, or one that waits for more input, has to be stopped by hand."));return}if(i.error){$(g,n("p",{class:"bad-text"},i.error.text)),i.error.line&&e.jump(i.error);return}let l=(r,c)=>!r.error&&r.ms<=u*1e3&&(!t[c].want.trim()||d(r.out,t[c].want));$(g,n("p",{class:i.results.every(l)?"good":"bad-text"},`${i.results.filter(l).length} of ${i.results.length} good`,n("span",{class:"muted"},`, compiled in ${(i.compiled/1e3).toFixed(1)} s`)),n("ul",{class:"results"},i.results.map((r,c)=>n("li",{class:l(r,c)?"ok":"no"},O(l(r,c)?"check":"close",20),n("div",{class:"grow"},n("b",null,`Input ${c+1}: `),r.error?`${r.error.msg}${r.error.line?` (line ${r.error.line})`:""}`:r.ms>u*1e3?"Too slow":t[c].want.trim()?l(r,c)?"Accepted":"Wrong answer":"Ran",n("span",{class:"muted small"},` ${r.ms} ms, ${(r.mem/1048576).toFixed(1)} MB`),n("details",{open:!l(r,c)},n("summary",null,"Output"),n("pre",{dir:"ltr"},r.out||"nothing")),t[c].want.trim()&&!r.error&&!d(r.out,t[c].want)?n("p",{class:"muted small"},b(r.out,t[c].want)):null)))))},b=(a,i)=>{let l=a.trim().split(`
`),r=i.trim().split(`
`),c=r.findIndex((T,v)=>(l[v]===void 0?"":l[v]).trimEnd()!==T.trimEnd());return c<0?`There are ${l.length-r.length} lines too many.`:`Line ${c+1} is "${(l[c]||"").slice(0,60)}", but it should be "${r[c].slice(0,60)}".`},f=()=>$(p,n("p",{class:"muted small"},`${s.file} is compiled once and then run with each input. Leave the expected output empty if you only want to see the result.`),t.map((a,i)=>n("div",{class:"col-form"},n("div",{class:"row nowrap"},n("b",{class:"grow"},`Input ${i+1}`),t.length>1?n("button",{type:"button",class:"icon-btn mini","aria-label":`Remove input ${i+1}`,onclick:()=>{t.splice(i,1),f()}},O("trash",18)):null),n("textarea",{rows:3,class:"mono","aria-label":`Input ${i+1}`,value:a.stdin,spellcheck:"false",oninput:l=>{a.stdin=l.target.value}}),n("textarea",{rows:2,class:"mono",placeholder:"Expected output","aria-label":`Expected output ${i+1}`,value:a.want,spellcheck:"false",oninput:l=>{a.want=l.target.value}}))),n("div",{class:"row"},k("Add an input","plus",()=>{t.push({stdin:"",want:""}),f()}),k("Run all","play",()=>o().catch(a=>S(a.message,"bad")),"primary")),n("label",{class:"field"},n("span",null,"Time limit in seconds"),n("input",{type:"number",min:1,max:60,value:u,onchange:a=>{u=Math.max(1,+a.target.value||2)}})),n("p",{class:"muted small"},"A phone runs programs about two to four times slower than the servers of contests."),g);f()}function et(e,s){let t=0;for(let p=s;p<e.length;p++){let u=e[p];if(u==="/"&&e[p+1]==="/"){if(p=e.indexOf(`
`,p),p<0)return-1}else if(u==="/"&&e[p+1]==="*")p=e.indexOf("*/",p)+1;else if(u==='"'||u==="'")for(p++;p<e.length&&e[p]!==u;p++)e[p]==="\\"&&p++;else if(u==="{")t++;else if(u==="}"&&--t===0)return p}return-1}var V=e=>e[0].toUpperCase()+e.slice(1),Z=e=>/^(std::)?(string|vector|map|set|list|deque|pair|unordered_|stack|queue|array)|^[A-Z]/.test(e)&&!/[*&]$/.test(e),H=e=>Z(e.type)?`const ${e.type}& ${e.name}`:`${e.type} ${e.name}`,nt={full:["Constructor with all fields",(e,s)=>[`${e.name}(${s.map(H).join(", ")})`,`    : ${s.map(t=>`${t.name}(${t.name})`).join(", ")} {}`]],empty:["Constructor without values",(e,s)=>[`${e.name}() : ${s.map(t=>`${t.name}()`).join(", ")} {}`]],get:["Getters",(e,s)=>s.map(t=>`${Z(t.type)?`const ${t.type}&`:t.type} get${V(t.name)}() const { return ${t.name}; }`)],set:["Setters",(e,s)=>s.map(t=>`void set${V(t.name)}(${H(t)}) { this->${t.name} = ${t.name}; }`)],eq:["operator ==",(e,s)=>[`bool operator==(const ${e.name}& other) const {`,`    return ${s.map(t=>`${t.name} == other.${t.name}`).join(" && ")};`,"}"]],lt:["operator < (for sorting)",(e,s)=>[`bool operator<(const ${e.name}& other) const {`,...s.slice(0,-1).map(t=>`    if (${t.name} != other.${t.name}) return ${t.name} < other.${t.name};`),`    return ${s[s.length-1].name} < other.${s[s.length-1].name};`,"}"]],out:["operator << (for cout)",(e,s)=>[`friend std::ostream& operator<<(std::ostream& out, const ${e.name}& x) {`,`    return out << ${s.map((t,p)=>`"${p?", ":""}${t.name}: " << x.${t.name}`).join(" << ")};`,"}"]]};async function Ct(e){let{classes:s}=await import("./part-Q4DA4XFA.js");if(Y(e)!=="cpp")throw new Error("Open a C++ file first");await st(e,s,"cpp",nt,t=>t.kind!=="interface")}async function st(e,s,t,p,u){let g=e.showTool("Code maker",null),d=0,o=new Set(["full"]),b=new Set,f=new Set,a=()=>{let i=e.active.path;if(P(i)!==t)return;let l=e.text(i),r=s(l,t,i).filter(m=>u(m)&&m.fields.some(y=>!y.stat));if(!r.length){$(g,n("p",null,"This file has no class with fields yet. Write the class and its fields first, and the rest is made for you."));return}d=Math.min(d,r.length-1);let c={...r[d]};c.name=c.name.split(/\.|::/).pop(),b.has(d)||(b.add(d),o.has("full")&&c.methods.some(m=>m.name===c.name&&m.args.trim())&&(o.delete("full"),o.add("get")));let T=c.fields.filter(m=>!m.stat&&!/\[/.test(m.name)),v=T.filter(m=>!f.has(m.name)),C=l.split(`
`),x=C.slice(0,c.line-1).join(`
`).length+(c.line>1?1:0),h=et(l,x),w=/^\s*/.exec(C[c.line-1])[0],B=/\n( +|\t)\S/.exec(l.slice(x,h))&&/\n(\s+)\S/.exec(l.slice(x,h))[1].slice(w.length)||"    ",K=t==="cpp"?B.replace(/^( {1,2})$/,"    "):B,Q=m=>({full:new RegExp(`\\b${c.name}\\s*\\(\\s*[^)\\s]`),empty:new RegExp(`\\b${c.name}\\s*\\(\\s*\\)`)})[m]&&c.methods.some(N=>N.name===c.name&&(m==="full"?N.args.trim():!N.args.trim())),A=Object.keys(p).filter(m=>o.has(m)&&v.length).map(m=>p[m][1](c,v,{code:l})).map(m=>m.map(y=>y?w+K+y:"").join(`
`)).join(t==="java"?`

`:`
`),W=[...l.slice(x,h).matchAll(/\b(public|private|protected)\s*:/g)].pop(),_=t==="cpp"&&(W?W[1]!=="public":c.kind==="class"),J=async()=>{let m=l.slice(0,h).replace(/[ \t]*$/,""),y=`${m}${m.endsWith(`
`)?"":`
`}${t==="java"?`
`:_?`${/\n\s*$/.test(m)?`
`:""}${w}public:
`:""}${A}
${w}${l.slice(h)}`;await e.replaceText(i,y),S("Added at the end of the class. Undo takes it back."),o.clear(),a()};$(g,r.length>1?n("div",{class:"chips"},r.map((m,y)=>j(m.name,y===d,()=>{d=y,f=new Set,a()}))):n("h3",null,c.name),n("p",{class:"muted small"},"Fields to use"),n("div",{class:"chips"},T.map(m=>j(`${m.type} ${m.name}`,!f.has(m.name),()=>{f.has(m.name)?f.delete(m.name):f.add(m.name),a()}))),n("p",{class:"muted small"},"What to make"),n("div",{class:"chips"},Object.entries(p).map(([m,[y]])=>j(y,o.has(m),()=>{o.has(m)?o.delete(m):o.add(m),a()}))),[...o].filter(Q).map(m=>n("p",{class:"bad-text"},`${c.name} has a ${m==="full"?"constructor with values":"constructor without values"} already.`)),A?[n("pre",{dir:"ltr"},(_?`public:
`:"")+A),k("Add to the class","plus",J,"primary")]:n("p",{class:"muted"},"Choose what to make."))};a(),e.toolDraw=a}export{D as ALGOS,nt as CPP_MAKE,Tt as algorithmTool,mt as arrayTool,vt as bitTool,et as closing,dt as containerTool,xt as contestTool,$t as graphicsTool,gt as lifeTool,ht as listTool,st as makeFor,Ct as makerTool,yt as memoryReport,wt as memoryTool,bt as picture,ft as smartTool,kt as standardTool};
