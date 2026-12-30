import{loadPyodide as R}from"./py/pyodide.mjs";var s,h="",N=0,_=[],a=(e,t)=>self.postMessage(e,t||[]),W={out:new TextDecoder,err:new TextDecoder},p=[],g="out",O=0,y=0,v=4e5,d="",b=!1;function l(){p.length&&(a({type:g,text:p.join("")}),p=[]),O=performance.now()}function w(e,t){let n=W[e].decode(t,{stream:!0});return b&&d.length<6e4&&(d+=n),e!==g&&(l(),g=e),y<v&&(p.push(n),y+=n.length,y>=v&&p.push(`
... output cut here: the program printed too much ...
`)),performance.now()-O>40&&l(),t.length}function K(){if(l(),_.length){let t=_.shift();return a({type:"echo",text:t}),t}if(!h)return null;let e=N++;for(a({type:"ask",n:e});;){let t=new XMLHttpRequest;t.open("GET",`/__stdin?sid=${h}&n=${e}&t=${Date.now()}`,!1),t.send();let n=t.responseText;if(n[0]==="D")return n.slice(1);if(n[0]==="C")return null;if(n[0]!=="W")throw new Error("Typing input is not available")}}var S=(async()=>{s=await R({indexURL:"/py/",checkIntegrity:!1,env:{MPLBACKEND:"agg",HOME:"/home/pyodide"}}),s.setStdout({write:e=>w("out",e),isatty:!0}),s.setStderr({write:e=>w("err",e),isatty:!0}),s.setStdin({stdin:K,isatty:!1}),s.registerJsModule("_takhti",{printed:()=>d.length,image:e=>{l(),a({type:"image",b64:e})}}),s.runPython(T),a({type:"ready"})})();S.catch(e=>a({type:"fatal",text:String(e&&e.message||e)}));var c="/home/pyodide/project";function j(e,t,n){for(let r of s.FS.readdir(e)){if(r==="."||r===".."||r==="__pycache__")continue;let o=`${e}/${r}`,i=s.FS.stat(o);s.FS.isDir(i.mode)?j(o,t+r+"/",n):n.set(t+r,{size:i.size,mtime:+i.mtime})}return n}function u(e){s.FS.chdir("/");try{s.runPython(`import shutil; shutil.rmtree('${c}', ignore_errors=True)`)}catch{}s.FS.mkdirTree(c);for(let t of e){let n=`${c}/${t.path}`;s.FS.mkdirTree(n.slice(0,n.lastIndexOf("/"))),s.FS.writeFile(n,t.text!==void 0?t.text:t.bytes),s.FS.utime(n,0,0)}s.FS.chdir(c)}function k(){let e=[];for(let[t,n]of j(c,"",new Map))if(n.mtime!==0){if(n.size>5e6){a({type:"err",text:`
${t} is larger than 5 MB, so it was not kept.
`});continue}e.push({path:t,bytes:s.FS.readFile(`${c}/${t}`)})}return e}async function f(e){let t=new Set;for(let r of e)for(let o of s.globals.get("_ct_imports")(r).toJs())t.add(o);let n=["numpy","pandas","matplotlib","PIL","dateutil","pytz","packaging","pyparsing","six"].filter(r=>t.has(r));n.length&&(a({type:"status",text:"packages"}),await s.loadPackage(n.map(r=>({PIL:"pillow",dateutil:"python-dateutil"})[r]||r),{messageCallback(){},errorCallback(r){a({type:"err",text:r+`
`})}}),t.has("matplotlib")&&s.runPython("_ct_plots()"),a({type:"status",text:"running"}))}var x,F={async run({files:e,entry:t,code:n,trace:r,stdin:o}){_=o||[],u(e),await f([n,...e.filter(m=>m.path.endsWith(".py")&&m.path!==t).map(m=>m.text||"")]),d="",b=!!r;let i=s.globals.get("_ct_run")(t,n,!!r),E=JSON.parse(i);return l(),b=!1,{...E,text:r?d:void 0,files:k()}},async repl({code:e}){await f([e]);let t=JSON.parse(s.globals.get("_ct_repl")(e));return l(),t},async speed({files:e,entry:t,code:n,stdin:r}){_=r||[],u(e),await f([n,...e.filter(i=>i.path.endsWith(".py")&&i.path!==t).map(i=>i.text||"")]);let o=JSON.parse(s.globals.get("_ct_speed")(t,n));return l(),o},async frames(){return JSON.parse(s.globals.get("_ct_frames")())},async frame({name:e}){return JSON.parse(s.globals.get("_ct_frame")(e))},async cell({files:e,code:t,reset:n}){n&&(u(e||[]),s.runPython(`import types as _t
_ct_forget()
_m = _t.ModuleType('__main__')
sys.modules['__main__'] = _m
_ct_ns = _m.__dict__
sys.path[:] = [p for p in sys.path if not p.startswith(_WORK)]
sys.path.insert(0, _WORK)`)),await f([t]);let r=JSON.parse(s.globals.get("_ct_repl")(t));l();let o=k();for(let i of o)s.FS.utime(`${c}/${i.path}`,0,0);return{...r,files:o}},async tests({code:e,tests:t}){return h="",u([]),await f([e]),JSON.parse(s.globals.get("_ct_tests")(e,JSON.stringify(t)))},async format({code:e}){if(!x){for(let t of["pycodestyle-2.15.0-py2.py3-none-any.whl","autopep8-2.3.2-py2.py3-none-any.whl"]){let n=await fetch("/py/"+t);s.unpackArchive(await n.arrayBuffer(),"wheel")}x=s.runPython(`import importlib; importlib.invalidate_caches(); import autopep8, ast
def _fmt(s):
    ast.parse(s)
    return autopep8.fix_code(s, options={"aggressive": 1, "max_line_length": 88})
_fmt`)}try{return{ok:!0,code:x(e)}}catch(t){return{ok:!1,error:String(t.message).trim().split(`
`).pop()}}}};self.onmessage=async({data:e})=>{try{await S,h=e.sid||"",N=0,_=[],y=0;let t=await F[e.job](e);a({type:"done",id:e.id,value:t})}catch(t){l(),a({type:"done",id:e.id,error:String(t&&t.message||t)})}};var T=`
import sys, json, io, ast, builtins, types, traceback, linecache, contextlib
_WORK = '${c}'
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
    if ' object at 0x' in r:  # the address says nothing to a student
        import re
        r = re.sub(r'<(?:[\\w.<>]+\\.)?(\\w+) object at 0x[0-9a-fA-F]+>', r'\\1 object', r)
    return r if len(r) <= 160 else r[:157] + '...'

class _CtLimit(BaseException):
    pass

def _ct_tracer(steps, nodes, limit=2000):
    import _takhti, collections
    skip = (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type)
    plain = (int, float, bool, complex, str, bytes, type(None), range)
    index = {}
    def node(v, heap):  # one object for the memory picture, see picture.js
        t = type(v).__name__
        if isinstance(v, dict):
            return {'k': 'map', 't': t, 'n': len(v), 'it': [[val(k, heap) if isinstance(k, plain) else _ct_short(k), val(x, heap)] for k, x in list(v.items())[:24]]}
        if isinstance(v, (list, tuple, collections.deque)):
            return {'k': 'seq', 't': t, 'n': len(v), 'it': [val(x, heap) for x in list(v)[:30]]}
        if isinstance(v, (set, frozenset)):
            return {'k': 'set', 't': t, 'n': len(v), 'it': [val(x, heap) for x in list(v)[:30]]}
        d = getattr(v, '__dict__', None)
        if isinstance(d, dict) and (d or not hasattr(v, '__len__')) and type(v).__module__ == '__main__' or isinstance(d, dict) and str(getattr(sys.modules.get(type(v).__module__), '__file__', '')).startswith(_WORK):
            return {'k': 'obj', 't': t, 'it': [[k, val(x, heap)] for k, x in list(d.items())[:24]]}
        slots = getattr(type(v), '__slots__', None)
        if slots and type(v).__module__ == '__main__':
            return {'k': 'obj', 't': t, 'it': [[k, val(getattr(v, k), heap)] for k in ([slots] if isinstance(slots, str) else slots) if hasattr(v, k)]}
        return {'k': 'obj', 't': t, 'it': [['', _ct_short(v)[:40]]]}
    def val(v, heap):
        if isinstance(v, plain):
            r = _ct_short(v)
            return r if len(r) < 48 else r[:46] + '...'
        if isinstance(v, skip):
            return getattr(v, '__name__', 'function') + ('()' if callable(v) else '')
        i = 'o' + str(id(v))
        if i not in heap:
            if len(heap) >= 80:
                return '...'
            heap[i] = 0
            try:
                text = json.dumps(node(v, heap))
            except Exception:
                text = json.dumps({'k': 'obj', 't': type(v).__name__, 'it': []})
            if text not in index:
                index[text] = len(nodes)
                nodes.append(json.loads(text))
            heap[i] = index[text]
        return [i]
    def picture(frame):
        heap, frames = {}, []
        f = frame
        while f and f.f_code.co_filename.startswith(_WORK) and len(frames) < 9:
            rows = []
            for k, v in list(f.f_locals.items()):
                if k.startswith('__') or isinstance(v, skip) or len(rows) >= 24:
                    continue
                rows.append([k, type(v).__name__, val(v, heap)])
            frames.append([f.f_code.co_name if f.f_code.co_name != '<module>' else 'main', rows])
            f = f.f_back
        return frames[::-1], heap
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
            sys.stdout.flush()
            frames, heap = picture(frame)
            steps.append({'frames': frames, 'heap': heap, 'o': _takhti.printed(), 'line': frame.f_lineno, 'file': frame.f_code.co_filename[len(_WORK) + 1:], 'ev': event, 'vars': grab(frame),
                          'stack': stack[::-1][-12:], 'ret': _ct_short(arg) if event == 'return' and frame.f_code.co_name != '<module>' else None})
            if len(steps) >= limit:
                raise _CtLimit()
        return local
    def start(frame, event, arg):
        if not frame.f_code.co_filename.startswith(_WORK) or frame.f_code.co_name != '<module>' and (frame.f_code.co_name.startswith('<') or not frame.f_code.co_flags & 1):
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
    steps, nodes, err, code_out = [], [], None, 0
    try:
        c = compile(code, path, 'exec')
        if trace:
            sys.settrace(_ct_tracer(steps, nodes))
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
    return json.dumps({'error': err, 'exit': code_out, 'steps': steps if trace else None, 'nodes': nodes if trace else None})

def _ct_speed(entry, code):
    global _ct_ns
    import time
    _ct_forget()
    path = _WORK + '/' + entry
    for p in [p for p in sys.path if p.startswith(_WORK)]:
        sys.path.remove(p)
    sys.path.insert(0, path.rsplit('/', 1)[0])
    main = types.ModuleType('__main__')
    main.__file__ = path
    sys.modules['__main__'] = main
    _ct_ns = main.__dict__
    now, spent, last = time.perf_counter, {}, [None, 0.0]
    def note(key):
        t = now()
        if last[0] is not None:
            e = spent.setdefault(last[0], [0, 0.0])
            e[1] += t - last[1]
        if key is not None:
            spent.setdefault(key, [0, 0.0])[0] += 1
        last[0], last[1] = key, now()
    def local(frame, event, arg):
        if event == 'line':
            note((frame.f_code.co_filename, frame.f_lineno))
        elif event == 'return':
            back = frame.f_back
            note(None)
            if back and back.f_code.co_filename.startswith(_WORK):
                last[0], last[1] = (back.f_code.co_filename, back.f_lineno), now()
        return local
    def start(frame, event, arg):
        return local if frame.f_code.co_filename.startswith(_WORK) else None
    err, began = None, now()
    try:
        c = compile(code, path, 'exec')
        began = now()
        sys.settrace(start)
        try:
            exec(c, main.__dict__)
        finally:
            sys.settrace(None)
            note(None)
    except SystemExit:
        pass
    except BaseException as e:
        err = _ct_error(e, entry)
    total = now() - began
    sys.stdout.flush(); sys.stderr.flush()
    return json.dumps({'error': err, 'total': total, 'lines': [[f[len(_WORK) + 1:], l, n, s] for (f, l), (n, s) in spent.items()]})

def _ct_frames():
    out = []
    pd, np = sys.modules.get('pandas'), sys.modules.get('numpy')
    for k, v in list(_ct_ns.items()):
        if k.startswith('_'):
            continue
        if pd and isinstance(v, (pd.DataFrame, pd.Series)):
            out.append([k, type(v).__name__, ' x '.join(map(str, v.shape))])
        elif np and isinstance(v, np.ndarray) and 0 < v.ndim < 3:
            out.append([k, 'array', ' x '.join(map(str, v.shape))])
        elif isinstance(v, (list, tuple)) and v and all(isinstance(x, (dict, list, tuple)) for x in v[:20]):
            out.append([k, type(v).__name__, str(len(v))])
    return json.dumps(out)

def _ct_frame(name, limit=5000):
    v = _ct_ns.get(name)
    pd, np = sys.modules.get('pandas'), sys.modules.get('numpy')
    cell = lambda x: x if isinstance(x, (int, float, str, bool)) and x == x else None if x is None or x != x else str(x)
    if pd and isinstance(v, pd.Series):
        v = v.to_frame()
    if pd and isinstance(v, pd.DataFrame):
        d = v.head(limit)
        cols = [str(v.index.name or 'index')] + [str(c) for c in d.columns]
        rows = [[cell(getattr(x, 'item', lambda: x)() if hasattr(x, 'item') else x) for x in (i,) + tuple(r)] for i, r in zip(d.index, d.itertuples(index=False, name=None))]
        return json.dumps({'cols': cols, 'rows': rows, 'count': len(v)}, default=str)
    if np is not None and isinstance(v, np.ndarray):
        v = v.tolist()
    rows = list(v or [])[:limit]
    if rows and isinstance(rows[0], dict):
        cols = list(dict.fromkeys(k for r in rows for k in r))
        return json.dumps({'cols': [str(c) for c in cols], 'rows': [[cell(r.get(c)) for c in cols] for r in rows], 'count': len(v)}, default=str)
    rows = [list(r) if isinstance(r, (list, tuple)) else [r] for r in rows]
    n = max([len(r) for r in rows] or [0])
    return json.dumps({'cols': [str(i) for i in range(n)], 'rows': [[cell(x) for x in r] + [None] * (n - len(r)) for r in rows], 'count': len(v)}, default=str)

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
        t, line = e.__traceback__, getattr(e, 'lineno', None) if isinstance(e, SyntaxError) else None
        while t:
            if t.tb_frame.f_code.co_filename == '<console>':
                line = t.tb_lineno
            t = t.tb_next
        err = {'type': type(e).__name__, 'msg': str(e), 'line': line, 'file': None, 'text': (f'Line {line}: ' if line and '\\n' in code.strip() else '') + text}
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
