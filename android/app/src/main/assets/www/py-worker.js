import{loadPyodide as N}from"./py/pyodide.mjs";var s,d="",w=0,m=[],i=(e,t)=>self.postMessage(e,t||[]),E={out:new TextDecoder,err:new TextDecoder},p=[],h="out",k=0,_=0,g=4e5;function a(){p.length&&(i({type:h,text:p.join("")}),p=[]),k=performance.now()}function b(e,t){let n=E[e].decode(t,{stream:!0});return e!==h&&(a(),h=e),_<g&&(p.push(n),_+=n.length,_>=g&&p.push(`
... output cut here: the program printed too much ...
`)),performance.now()-k>40&&a(),t.length}function F(){if(a(),m.length){let t=m.shift();return i({type:"echo",text:t}),t}if(!d)return null;let e=w++;for(i({type:"ask",n:e});;){let t=new XMLHttpRequest;t.open("GET",`/__stdin?sid=${d}&n=${e}&t=${Date.now()}`,!1),t.send();let n=t.responseText;if(n[0]==="D")return n.slice(1);if(n[0]==="C")return null;if(n[0]!=="W")throw new Error("Typing input is not available")}}var v=(async()=>{s=await N({indexURL:"/py/",checkIntegrity:!1,env:{MPLBACKEND:"agg",HOME:"/home/pyodide"}}),s.setStdout({write:e=>b("out",e),isatty:!0}),s.setStderr({write:e=>b("err",e),isatty:!0}),s.setStdin({stdin:F,isatty:!1}),s.registerJsModule("_takhti",{image:e=>{a(),i({type:"image",b64:e})}}),s.runPython(W),i({type:"ready"})})();v.catch(e=>i({type:"fatal",text:String(e&&e.message||e)}));var o="/home/pyodide/project";function S(e,t,n){for(let r of s.FS.readdir(e)){if(r==="."||r===".."||r==="__pycache__")continue;let l=`${e}/${r}`,c=s.FS.stat(l);s.FS.isDir(c.mode)?S(l,t+r+"/",n):n.set(t+r,{size:c.size,mtime:+c.mtime})}return n}function x(e){s.FS.chdir("/");try{s.runPython(`import shutil; shutil.rmtree('${o}', ignore_errors=True)`)}catch{}s.FS.mkdirTree(o);for(let t of e){let n=`${o}/${t.path}`;s.FS.mkdirTree(n.slice(0,n.lastIndexOf("/"))),s.FS.writeFile(n,t.text!==void 0?t.text:t.bytes),s.FS.utime(n,0,0)}s.FS.chdir(o)}function R(){let e=[];for(let[t,n]of S(o,"",new Map))if(n.mtime!==0){if(n.size>5e6){i({type:"err",text:`
${t} is larger than 5 MB, so it was not kept.
`});continue}e.push({path:t,bytes:s.FS.readFile(`${o}/${t}`)})}return e}async function u(e){let t=new Set;for(let r of e)for(let l of s.globals.get("_ct_imports")(r).toJs())t.add(l);let n=["numpy","pandas","matplotlib","PIL","dateutil","pytz","packaging","pyparsing","six"].filter(r=>t.has(r));n.length&&(i({type:"status",text:"packages"}),await s.loadPackage(n.map(r=>({PIL:"pillow",dateutil:"python-dateutil"})[r]||r),{messageCallback(){},errorCallback(r){i({type:"err",text:r+`
`})}}),t.has("matplotlib")&&s.runPython("_ct_plots()"),i({type:"status",text:"running"}))}var y,K={async run({files:e,entry:t,code:n,trace:r,stdin:l}){m=l||[],x(e),await u([n,...e.filter(f=>f.path.endsWith(".py")&&f.path!==t).map(f=>f.text||"")]);let c=s.globals.get("_ct_run")(t,n,!!r),O=JSON.parse(c);return a(),{...O,files:R()}},async repl({code:e}){await u([e]);let t=JSON.parse(s.globals.get("_ct_repl")(e));return a(),t},async tests({code:e,tests:t}){return d="",x([]),await u([e]),JSON.parse(s.globals.get("_ct_tests")(e,JSON.stringify(t)))},async format({code:e}){if(!y){for(let t of["pycodestyle-2.15.0-py2.py3-none-any.whl","autopep8-2.3.2-py2.py3-none-any.whl"]){let n=await fetch("/py/"+t);s.unpackArchive(await n.arrayBuffer(),"wheel")}y=s.runPython(`import importlib; importlib.invalidate_caches(); import autopep8, ast
def _fmt(s):
    ast.parse(s)
    return autopep8.fix_code(s, options={"aggressive": 1, "max_line_length": 88})
_fmt`)}try{return{ok:!0,code:y(e)}}catch(t){return{ok:!1,error:String(t.message).trim().split(`
`).pop()}}}};self.onmessage=async({data:e})=>{try{await v,d=e.sid||"",w=0,m=[],_=0;let t=await K[e.job](e);i({type:"done",id:e.id,value:t})}catch(t){a(),i({type:"done",id:e.id,error:String(t&&t.message||t)})}};var W=`
import sys, json, io, ast, builtins, types, traceback, linecache, contextlib
_WORK = '${o}'
_ct_ns = {}

def _ct_imports(src):
    from pyodide.code import find_imports
    try:
        return find_imports(src)
    except SyntaxError:
        return []

def _ct_plots():
    import matplotlib
    matplotlib.use('agg')
    import matplotlib.pyplot as plt
    import base64, warnings, _takhti
    warnings.filterwarnings('ignore', message=r'The [xy] parameter as float')
    def show(*a, **k):
        for n in plt.get_fignums():
            b = io.BytesIO()
            plt.figure(n).savefig(b, format='png', dpi=110, bbox_inches='tight')
            _takhti.image(base64.b64encode(b.getvalue()).decode())
        plt.close('all')
    plt.show = show

def _ct_flush_plots():
    plt = sys.modules.get('matplotlib.pyplot')
    if plt and plt.get_fignums():
        plt.show()

def _ct_forget():
    for name, m in list(sys.modules.items()):
        f = getattr(m, '__file__', None)
        if f and str(f).startswith(_WORK):
            del sys.modules[name]
    linecache.clearcache()

def _ct_error(e, entry):
    tb = e.__traceback__
    while tb and not tb.tb_frame.f_code.co_filename.startswith(_WORK):
        tb = tb.tb_next
    text = ''.join(traceback.format_exception(type(e), e, tb)).replace(_WORK + '/', '')
    line, file = None, entry
    if isinstance(e, SyntaxError) and e.filename and str(e.filename).startswith(_WORK):
        line, file = e.lineno, e.filename[len(_WORK) + 1:]
    else:
        t = tb
        while t:
            if t.tb_frame.f_code.co_filename.startswith(_WORK):
                line, file = t.tb_lineno, t.tb_frame.f_code.co_filename[len(_WORK) + 1:]
            t = t.tb_next
    return {'type': type(e).__name__, 'msg': str(e.msg if isinstance(e, SyntaxError) else e), 'line': line, 'file': file, 'text': text}

def _ct_short(v):
    try:
        r = repr(v)
    except Exception:
        r = '<' + type(v).__name__ + '>'
    return r if len(r) <= 160 else r[:157] + '...'

class _CtLimit(BaseException):
    pass

def _ct_tracer(steps, limit=2000):
    skip = (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type)
    def grab(frame):
        out = []
        for k, v in list(frame.f_locals.items()):
            if k.startswith('__') or isinstance(v, skip):
                continue
            out.append([k, type(v).__name__, _ct_short(v)])
            if len(out) >= 40:
                break
        return out
    def local(frame, event, arg):
        if event in ('line', 'return'):
            stack = []
            f = frame
            while f and f.f_code.co_filename.startswith(_WORK):
                stack.append(f.f_code.co_name if f.f_code.co_name != '<module>' else 'main')
                f = f.f_back
            steps.append({'line': frame.f_lineno, 'file': frame.f_code.co_filename[len(_WORK) + 1:], 'ev': event, 'vars': grab(frame),
                          'stack': stack[::-1][-12:], 'ret': _ct_short(arg) if event == 'return' and frame.f_code.co_name != '<module>' else None})
            if len(steps) >= limit:
                raise _CtLimit()
        return local
    def start(frame, event, arg):
        if not frame.f_code.co_filename.startswith(_WORK) or frame.f_code.co_name.startswith('<') and frame.f_code.co_name != '<module>':
            return None
        return local
    return start

def _ct_run(entry, code, trace):
    global _ct_ns
    _ct_forget()
    path = _WORK + '/' + entry
    folder = path.rsplit('/', 1)[0]
    for p in [p for p in sys.path if p.startswith(_WORK)]:
        sys.path.remove(p)
    sys.path.insert(0, folder)
    sys.argv = [entry]
    main = types.ModuleType('__main__')
    main.__file__ = path
    sys.modules['__main__'] = main
    ns = _ct_ns = main.__dict__
    steps, err, code_out = [], None, 0
    try:
        c = compile(code, path, 'exec')
        if trace:
            sys.settrace(_ct_tracer(steps))
        try:
            exec(c, ns)
        finally:
            sys.settrace(None)
        _ct_flush_plots()
    except _CtLimit:
        err = {'type': 'StepLimit', 'msg': '', 'line': None, 'file': entry, 'text': ''}
    except SystemExit as e:
        code_out = e.code if isinstance(e.code, int) else (0 if e.code is None else 1)
        if e.code is not None and not isinstance(e.code, int):
            print(e.code, file=sys.stderr)
    except BaseException as e:
        err = _ct_error(e, entry)
        try:
            _ct_flush_plots()
        except Exception:
            pass
    sys.stdout.flush(); sys.stderr.flush()
    return json.dumps({'error': err, 'exit': code_out, 'steps': steps if trace else None})

def _ct_repl(code):
    err = None
    try:
        tree = ast.parse(code, '<console>')
        last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
        exec(compile(tree, '<console>', 'exec'), _ct_ns)
        if last is not None:
            v = eval(compile(ast.Expression(last.value), '<console>', 'eval'), _ct_ns)
            if v is not None:
                print(repr(v))
        _ct_flush_plots()
    except BaseException as e:
        text = ''.join(traceback.format_exception_only(type(e), e)).strip()
        err = {'type': type(e).__name__, 'msg': str(e), 'line': None, 'file': None, 'text': text}
    sys.stdout.flush(); sys.stderr.flush()
    return json.dumps({'error': err})

def _ct_same(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) == type(b) and a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return a == b or abs(a - b) < 1e-6
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_ct_same(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_ct_same(a[k], b[k]) for k in a)
    return a == b

def _ct_tests(code, tests):
    tests = json.loads(tests)
    out = []
    path = _WORK + '/solution.py'
    try:
        c = compile(code, path, 'exec')
    except SyntaxError as e:
        return json.dumps({'error': _ct_error(e, 'solution.py'), 'results': []})
    linecache.cache[path] = (len(code), None, [l + '\\n' for l in code.split('\\n')], path)
    old = sys.stdin
    for t in tests:
        buf = io.StringIO()
        r = {'ok': False, 'got': '', 'error': None}
        try:
            ns = {'__name__': '__main__' if 'stdin' in t else 'solution'}
            sys.stdin = io.StringIO(t.get('stdin', ''))
            def ask(prompt=''):  # the prompt is not part of the answer
                line = sys.stdin.readline()
                if not line:
                    raise EOFError('EOF when reading a line')
                return line.rstrip('\\n')
            ns['input'] = ask
            with contextlib.redirect_stdout(buf):
                exec(c, ns)
                if 'fn' in t:
                    if t['fn'] not in ns:
                        raise NameError("function '%s' is not defined" % t['fn'])
                    got = ns[t['fn']](*json.loads(json.dumps(t['args'])))
            if 'fn' in t:
                r['got'] = _ct_short(got)
                r['ok'] = _ct_same(got, t['want'])
            else:
                text = buf.getvalue()
                r['got'] = text[:600]
                norm = lambda s: [l.rstrip() for l in s.strip().split('\\n')]
                r['ok'] = norm(text) == norm(t['want'])
        except BaseException as e:
            r['error'] = _ct_error(e, 'solution.py')
        finally:
            sys.stdin = old
        out.append(r)
    return json.dumps({'error': None, 'results': out})
`;
