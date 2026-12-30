import{a as W,c as q}from"./part-ZL7M3W53.js";import{l as M,m as L,x as H,y as V}from"./part-JJIEQP4Q.js";import"./part-5LXKWQFC.js";import{a as e,b as N,c as $,m as C}from"./part-SXMUGBZH.js";import"./part-6HOC2VDO.js";import{k as J,l as R}from"./part-4YZKPBEI.js";import"./part-QD5EPKYP.js";import"./part-2S7SWONJ.js";import"./part-26NKXJDY.js";import"./part-IUN3QCTP.js";async function Q(t){let l=t.showTool("Data",e("p",{class:"muted"},"Looking for tables...")),c=[...t.files.keys()].filter(o=>/\.(csv|tsv)$/i.test(o)),a=[];if(M.py.warm&&!L()){let o=await M.py.run({job:"frames"},{},1e4).catch(()=>null);Array.isArray(o)&&(a=o)}let g=async(o,u)=>{let d=e("button",{type:"button",class:"btn small",onclick:()=>Q(t)},$("back",18),"All tables");N(l,d,e("p",{class:"muted"},"Loading..."));let m;if(o==="file")m=W(await t.read(u));else{if(L()){C("Stop the program first","bad");return}m=await M.py.run({job:"frame",name:u},{},2e4)}m.stopped||N(l,d,e("h3",null,u),q(m,{name:u.replace(/.*\/|\.\w+$/g,"")}))},b=(o,u,d,m)=>e("button",{type:"button",class:"sheet-item",onclick:m},$(o,20),e("span",null,u,e("small",null,d)));N(l,c.length?[e("h3",null,"CSV files in this project"),c.map(o=>b("file",o,"Tap to open",()=>g("file",o)))]:null,a.length?[e("h3",null,"Tables of the last run"),a.map(([o,u,d])=>b("db",o,`${u}, ${d}`,()=>g("var",o)))]:null,!c.length&&!a.length?e("p",null,"No table yet. Run a program that makes a DataFrame or a list of rows, or add a CSV file to the project. Then open this tool again."):null)}var O=t=>JSON.stringify(t),P=t=>t.split(/[,\n]/).map(l=>l.trim()).filter(Boolean),y=t=>P(t).map(Number),p=t=>`[${t.map(l=>typeof l=="number"?l:O(l)).join(", ")}]`,S=`import matplotlib.pyplot as plt
`,F=t=>`plt.title(${O(t.title)})
`+(t.x?`plt.xlabel(${O(t.x)})
`:"")+(t.y?`plt.ylabel(${O(t.y)})
`:"")+`plt.tight_layout()
plt.show()
`,D=[["Bars",{labels:"Maths, Physics, Hindi, Computer",values:"82, 74, 91, 88"},t=>`${S}
labels = ${p(P(t.labels))}
values = ${p(y(t.values))}

bars = plt.bar(labels, values, color="#1f4e96")
plt.bar_label(bars)
${F(t)}`],["Lying bars",{labels:"Pune, Mumbai, Nagpur, Nashik",values:"3.1, 12.4, 2.4, 1.5"},t=>`${S}
labels = ${p(P(t.labels))}
values = ${p(y(t.values))}

bars = plt.barh(labels, values, color="#177a6f")
plt.bar_label(bars)
plt.gca().invert_yaxis()
${F(t)}`],["Two groups",{labels:"Test 1, Test 2, Test 3",values:"60, 72, 81",more:"55, 78, 74"},t=>`import numpy as np
${S}
labels = ${p(P(t.labels))}
first = ${p(y(t.values))}
second = ${p(y(t.more))}

x = np.arange(len(labels))
plt.bar(x - 0.2, first, 0.4, label="First", color="#1f4e96")
plt.bar(x + 0.2, second, 0.4, label="Second", color="#d9a12b")
plt.xticks(x, labels)
plt.legend()
${F(t)}`],["Line",{labels:"Mon, Tue, Wed, Thu, Fri",values:"31, 33, 30, 34, 36"},t=>`${S}
labels = ${p(P(t.labels))}
values = ${p(y(t.values))}

plt.plot(labels, values, marker="o", color="#1f4e96")
plt.grid(alpha=0.3)
${F(t)}`],["Two lines",{labels:"Jan, Feb, Mar, Apr",values:"20, 24, 29, 35",more:"18, 25, 27, 30"},t=>`${S}
labels = ${p(P(t.labels))}
first = ${p(y(t.values))}
second = ${p(y(t.more))}

plt.plot(labels, first, marker="o", label="First", color="#1f4e96")
plt.plot(labels, second, marker="s", label="Second", color="#d9a12b")
plt.legend()
plt.grid(alpha=0.3)
${F(t)}`],["Pie",{labels:"Rent, Food, Travel, Books",values:"45, 30, 15, 10"},t=>`${S}
labels = ${p(P(t.labels))}
values = ${p(y(t.values))}

plt.pie(values, labels=labels, autopct="%1.0f%%", startangle=90)
${F({title:t.title})}`],["Dots",{labels:"1, 2, 3, 4, 5, 6",values:"35, 48, 50, 63, 72, 79"},t=>`${S}
x = ${p(y(t.labels))}
y = ${p(y(t.values))}

plt.scatter(x, y, color="#a8324a")
plt.grid(alpha=0.3)
${F(t)}`],["Dots with a trend",{labels:"1, 2, 3, 4, 5, 6",values:"35, 48, 50, 63, 72, 79"},t=>`import numpy as np
${S}
x = np.array(${p(y(t.labels))})
y = np.array(${p(y(t.values))})

slope, start = np.polyfit(x, y, 1)
plt.scatter(x, y, color="#a8324a")
plt.plot(x, slope * x + start, color="#1f4e96", label=f"y = {slope:.2f}x + {start:.2f}")
plt.legend()
${F(t)}`],["Histogram",{values:"45, 51, 56, 58, 60, 61, 63, 64, 66, 68, 70, 72, 75, 80, 91"},t=>`${S}
values = ${p(y(t.values))}

plt.hist(values, bins=6, color="#177a6f", edgecolor="white")
${F(t)}`],["Boxes",{values:"45, 51, 56, 60, 66, 70, 91",more:"50, 58, 62, 64, 65, 71, 78"},t=>`${S}
first = ${p(y(t.values))}
second = ${p(y(t.more))}

plt.boxplot([first, second], tick_labels=["First", "Second"])
${F(t)}`]];async function lt(t){let l=0,c={title:"My chart",x:"",y:"",...D[0][1]},a=e("div"),g=null,b=(h,r)=>e("label",{class:"field"},e("span",null,h),e("textarea",{rows:2,value:c[r]||"",oninput:i=>{c[r]=i.target.value}})),o=(h,r)=>e("label",{class:"field"},e("span",null,h),e("input",{type:"text",value:c[r]||"",oninput:i=>{c[r]=i.target.value}})),u=()=>D[l][2](c),d=()=>{let h=D[l][1],r=y(c.values);if(r.some(Number.isNaN))return"The values must be numbers with commas between them.";let i=h.labels?P(c.labels).length:0;return i&&i!==r.length?`There are ${i} labels and ${r.length} values. Both must be equally many.`:h.more&&(y(c.more).some(Number.isNaN)||h.labels&&y(c.more).length!==r.length)?"The second row needs as many numbers as the first.":""},m=async()=>{let h=d();if(h){C(h,"bad");return}if(L()){C("Stop the program first","bad");return}N(a,e("p",{class:"busy"},"Drawing. The first chart takes a few seconds.")),g=null;let r=await M.py.run({job:"run",files:[],entry:"chart.py",code:u()},{image:i=>{g=i.b64}},9e4).catch(i=>({error:{text:i.message}}));if(t.app.header(),r.stopped){N(a);return}if(r.error||!g){N(a,e("pre",{class:"con-err"},r.error?r.error.text:"Nothing was drawn."));return}N(a,e("img",{class:"con-img",src:"data:image/png;base64,"+g,alt:c.title}),e("div",{class:"row"},e("button",{type:"button",class:"btn small",onclick:async()=>{await J("chart.png","image/png",g)&&C("Saved to this phone")}},$("save",18),"Save as PNG"),e("button",{type:"button",class:"btn small",onclick:()=>R("chart.png","image/png",g)},$("share",18),"Share")))},n=()=>{let h=D[l][1];N(x,e("div",{class:"chips"},D.map(([r],i)=>e("button",{type:"button",class:"chip"+(i===l?" on":""),onclick:()=>{l=i,Object.assign(c,{labels:"",values:"",more:""},D[i][1]),N(a),n()}},r))),o("Title","title"),h.labels?b(D[l][0].startsWith("Dots")?"Numbers to the right (x)":"Labels","labels"):null,b(h.more?"First numbers":"Numbers","values"),h.more?b("Second numbers","more"):null,e("details",null,e("summary",null,"Names of the axes"),o("Below","x"),o("Left","y")),e("div",{class:"row"},e("button",{type:"button",class:"btn primary",onclick:m},$("play",18),"Draw"),e("button",{type:"button",class:"btn",onclick:async()=>{let r=d();if(r){C(r,"bad");return}await t.addFile("chart.py",u())}},$("code",18),"Put the code in a file")),a)},x=t.showTool("Charts",null);n()}async function st(t){let l=t.target();if(!l||l.kind!=="py"){C("Open a Python file first","bad");return}if(L()){C("Stop the program first","bad");return}await t.saveNow(),t.con.clear(),t.con.cb.lang="py",t.showPane("console"),t.con.note("Measuring. Type the input if the program asks.","dim");let c=await t.read(l.file),a=t.con,g=M.py.run({job:"speed",files:await t.projectFiles(n=>(n.size||0)<8e6),entry:l.file,code:c,stdin:t.preset?t.preset.split(`
`):[]},{out:n=>a.write(n.text),err:n=>a.write(n.text,"err"),echo:n=>a.write(n.text+`
`,"in"),image:n=>a.image(n.b64),ask:()=>a.ask()});t.app.header();let b=await g.catch(n=>({error:{type:"Error",msg:n.message,text:n.message}}));if(t.finish(),a.stopAsking(),b.stopped){a.note("Stopped.","dim");return}if(b.error){a.error(b.error,"py"),t.markError(b.error,l.file);return}let o=b.lines.filter(n=>n[2]).sort((n,x)=>x[3]-n[3]),u=o.reduce((n,x)=>n+x[3],0)||1,d=new Map;for(let n of new Set(o.map(x=>x[0])))d.set(n,(await t.read(n)).split(`
`));let m=n=>n>=1?n.toFixed(2)+" s":n*1e3>=.1?(n*1e3).toFixed(1)+" ms":"< 0.1 ms";t.showTool("Speed",[e("p",null,e("b",null,`The program took ${m(b.total)}.`)," Measuring makes it slower than usual, so compare the lines with each other."),e("div",{class:"speed"},o.slice(0,40).map(([n,x,h,r])=>e("button",{type:"button",class:"speed-row",onclick:()=>t.jump({line:x,file:n})},e("span",{class:"speed-bar",style:{width:Math.max(1,r/u*100)+"%"}}),e("span",{class:"speed-code"},e("b",null,x)," ",(d.get(n)[x-1]||"").trim()),e("span",{class:"speed-n"},`${Math.round(r/u*100)}%, ${m(r)}, ${h===1?"once":h+" times"}`)))),o[0]&&o[0][2]>1e3?e("p",{class:"hint-box"},`Line ${o[0][1]} ran ${o[0][2]} times. Making the loop shorter, or moving work out of it, helps most there.`):null])}async function z(t){let l=t.active&&/\.ipynb$/i.test(t.active.path)?t.active.path:[...t.files.keys()].find(s=>/\.ipynb$/i.test(s)),c=t.showTool("Notebook",null);if(t.el.classList.add("max"),t.drawPaneBar(),!l){N(c,e("p",null,"A notebook is a page of small programs. Each piece shows its result below it, and all pieces share their variables. Files end with .ipynb and also open in Jupyter and Google Colab."),e("div",{class:"row"},e("button",{type:"button",class:"btn primary",onclick:async()=>{await t.addFile("notebook.ipynb",JSON.stringify(G(),null,1),!1),z(t)}},$("plus",18),"New notebook"),t.active&&/\.py$/i.test(t.active.path)?e("button",{type:"button",class:"btn",onclick:async()=>{let s=G();s.cells=U(t.text(t.active.path)).map(w=>E("code",w)),await t.addFile(t.active.path.replace(/\.py$/i,".ipynb"),JSON.stringify(s,null,1),!1),z(t)}},$("code",18),"From this Python file"):null));return}let a;try{if(a=JSON.parse(await t.read(l)),!Array.isArray(a.cells))throw new Error("no cells")}catch{N(c,e("p",{class:"bad-text"},`${l} is not a notebook, or it is damaged.`));return}let g=s=>Array.isArray(s.source)?s.source.join(""):s.source||"",b=!0,o=0,u=new Map,d=0,m=()=>{clearTimeout(d),d=setTimeout(async()=>{let s=JSON.stringify(a,null,1)+`
`;t.tab(l)&&(t.tab(l).dirty=!1),await t.writeFile(l,s)},500)},n=async s=>{if(L())return C("Wait until the other cell is finished","bad"),!1;let w=u.get(s),v=[],k=null,_=(f,B)=>{(!k||k.name!==f)&&(k={output_type:"stream",name:f,text:""},v.push(k)),k.text+=B};w.out.replaceChildren(e("p",{class:"busy muted"},M.py.warm?"Running":"Starting Python"));let j=M.py.run({job:"cell",code:g(s),files:b?await t.projectFiles(f=>(f.size||0)<8e6&&!/\.ipynb$/i.test(f.path)):null,reset:b},{out:f=>_("stdout",f.text),err:f=>_("stderr",f.text),image:f=>{k=null,v.push({output_type:"display_data",data:{"image/png":f.b64},metadata:{}})},ask:()=>{let f=prompt("The cell asks for input:");M.py.answer(f||"")}});b=!1,t.app.header();let T=await j.catch(f=>({error:{type:"Error",msg:f.message,text:f.message}}));return t.app.header(),T.stopped?(b=!0,w.out.replaceChildren(e("p",{class:"muted"},"Stopped. The variables are gone.")),!1):(T.files&&T.files.length&&await t.keepFiles(T.files),T.error&&v.push({output_type:"error",ename:T.error.type,evalue:T.error.msg,traceback:T.error.text.split(`
`)}),s.outputs=v,s.execution_count=++o,x(s),m(),!T.error)},x=s=>{let w=u.get(s);w&&(w.n.textContent=s.execution_count?`[${s.execution_count}]`:"[ ]",w.out.replaceChildren(...(s.outputs||[]).map(v=>{let k=j=>Array.isArray(j)?j.join(""):j||"";if(v.output_type==="stream")return e("pre",{class:v.name==="stderr"?"con-err":""},k(v.text));if(v.output_type==="error")return e("pre",{class:"con-err"},(v.traceback||[v.evalue]).join(`
`).replace(/\u001b\[[\d;]*m/g,""));let _=v.data||{};return _["image/png"]?e("img",{class:"con-img",src:"data:image/png;base64,"+k(_["image/png"]).replace(/\s/g,""),alt:"Chart"}):e("pre",null,k(_["text/plain"]))})))},h=s=>{let w=s.cell_type==="code",v=e("div",{class:"cell-code"}),k=e("div",{class:"cell-out"}),_=e("span",{class:"muted mono"},""),j=()=>a.cells.indexOf(s),T=(A,I,K)=>e("button",{type:"button",class:"icon-btn","aria-label":A,title:A,onclick:K},$(I,18)),f=()=>{let A=V(v,H(g(s),w?"cell.py":"cell.md",{onEdit:()=>{s.source=A.state.doc.toString().split(/(?<=\n)/),m()},label:w?"Code of this cell":"Text of this cell"}));return A},B=e("section",{class:"cell"+(w?"":" words")},e("div",{class:"cell-bar"},w?e("button",{type:"button",class:"btn small primary",onclick:()=>n(s)},$("play",16),"Run"):e("span",{class:"muted"},"Text"),_,e("span",{class:"grow"}),T("Move up","up",()=>{let A=j();A>0&&(a.cells.splice(A,1),a.cells.splice(A-1,0,s),m(),i())}),T("New cell below","plus",()=>{a.cells.splice(j()+1,0,E(w?"code":"markdown","")),m(),i()}),T("Delete cell","trash",()=>{a.cells.splice(j(),1),a.cells.length||a.cells.push(E("code","")),m(),i()})),v,k);return u.set(s,{out:k,n:_}),f(),w&&x(s),B},r=async()=>{b=!0,o=0;for(let s of a.cells)if(s.cell_type==="code"&&g(s).trim()&&(u.get(s).out.scrollIntoView({block:"nearest"}),!await n(s)))break},i=()=>{u.clear(),N(c,e("div",{class:"row"},e("button",{type:"button",class:"btn small primary",onclick:r},$("play",18),"Run all"),e("button",{type:"button",class:"btn small",onclick:()=>{a.cells.push(E("code","")),m(),i()}},$("plus",18),"Code"),e("button",{type:"button",class:"btn small",onclick:()=>{a.cells.push(E("markdown","")),m(),i()}},$("plus",18),"Text"),e("button",{type:"button",class:"btn small",onclick:async()=>{await t.addFile(l.replace(/\.ipynb$/i,".py"),a.cells.map(s=>(s.cell_type==="code"?g(s):g(s).replace(/^/gm,"# ")).trimEnd()).filter(Boolean).join(`

`)+`
`)}},$("code",18),"As Python file")),e("p",{class:"muted small"},l),a.cells.map(h))};i()}var E=(t,l)=>({cell_type:t,metadata:{},source:l.split(/(?<=\n)/),...t==="code"?{outputs:[],execution_count:null}:{}}),G=()=>({cells:[E("markdown","# My notebook"),E("code",`marks = [82, 74, 91]
sum(marks) / len(marks)`)],metadata:{kernelspec:{display_name:"Python 3",language:"python",name:"python3"},language_info:{name:"python"}},nbformat:4,nbformat_minor:5}),U=t=>{let l=[];for(let c of t.trim().split(/\n\s*\n(?=\S)/))l.length&&l[l.length-1].length+c.length<160?l[l.length-1]+=`

`+c:l.push(c);return l.length?l:[""]};export{lt as chartsTool,Q as framesTool,z as notebookTool,st as speedTool};
