// Runs Python (Pyodide) away from the screen, so a stuck program can be ended at once.
import { loadPyodide } from './py/pyodide.mjs';

let py; let sid = ''; let lineNo = 0; let preset = [];
const send = (m, transfer) => self.postMessage(m, transfer || []);

const decoder = { out: new TextDecoder(), err: new TextDecoder() };
let buffer = []; let bufKind = 'out'; let lastFlush = 0; let total = 0;
const LIMIT = 400000; let shown = ''; let keepText = false; // the text so far, for the step view
function flush() {
  if (buffer.length) { send({ type: bufKind, text: buffer.join('') }); buffer = []; }
  lastFlush = performance.now();
}
function write(kind, bytes) {
  const text = decoder[kind].decode(bytes, { stream: true });
  if (keepText && shown.length < 60000) shown += text;
  if (kind !== bufKind) { flush(); bufKind = kind; }
  if (total < LIMIT) {
    buffer.push(text); total += text.length;
    if (total >= LIMIT) buffer.push('\n... output cut here: the program printed too much ...\n');
  }
  if (performance.now() - lastFlush > 40) flush();
  return bytes.length;
}
function readLine() {
  flush();
  if (preset.length) { const line = preset.shift(); send({ type: 'echo', text: line }); return line; }
  if (!sid) return null; // tests: no more input
  const n = lineNo++;
  send({ type: 'ask', n });
  for (;;) {
    const x = new XMLHttpRequest();
    x.open('GET', `/__stdin?sid=${sid}&n=${n}&t=${Date.now()}`, false);
    x.send();
    const body = x.responseText;
    if (body[0] === 'D') return body.slice(1);
    if (body[0] === 'C') return null;
    if (body[0] !== 'W') throw new Error('Typing input is not available'); // W: still waiting, ask again
  }
}

const boot = (async () => {
  py = await loadPyodide({ indexURL: '/py/', checkIntegrity: false, env: { MPLBACKEND: 'agg', HOME: '/home/pyodide' } });
  py.setStdout({ write: (b) => write('out', b), isatty: true });
  py.setStderr({ write: (b) => write('err', b), isatty: true });
  py.setStdin({ stdin: readLine, isatty: false }); // not a terminal: input() then prints its question normally
  py.registerJsModule('_takhti', { printed: () => shown.length, image: (b64) => { flush(); send({ type: 'image', b64 }); } });
  py.runPython(PRELUDE);
  send({ type: 'ready' });
})();
boot.catch((e) => send({ type: 'fatal', text: String(e && e.message || e) }));

const WORK = '/home/pyodide/project';
function walk(dir, base, out) {
  for (const name of py.FS.readdir(dir)) {
    if (name === '.' || name === '..' || name === '__pycache__') continue;
    const p = `${dir}/${name}`; const st = py.FS.stat(p);
    if (py.FS.isDir(st.mode)) walk(p, base + name + '/', out);
    else out.set(base + name, { size: st.size, mtime: +st.mtime });
  }
  return out;
}
function mount(files) {
  py.FS.chdir('/');
  try { py.runPython(`import shutil; shutil.rmtree('${WORK}', ignore_errors=True)`); } catch { /* first run */ }
  py.FS.mkdirTree(WORK);
  for (const f of files) {
    const full = `${WORK}/${f.path}`;
    py.FS.mkdirTree(full.slice(0, full.lastIndexOf('/')));
    py.FS.writeFile(full, f.text !== undefined ? f.text : f.bytes);
    py.FS.utime(full, 0, 0);
  }
  py.FS.chdir(WORK);
}
/** Files the program created or changed, so they appear in the project afterwards. */
function changes() {
  const out = [];
  for (const [path, st] of walk(WORK, '', new Map())) {
    if (st.mtime === 0) continue;
    if (st.size > 5e6) { send({ type: 'err', text: `\n${path} is larger than 5 MB, so it was not kept.\n` }); continue; }
    out.push({ path, bytes: py.FS.readFile(`${WORK}/${path}`) });
  }
  return out;
}
async function prepare(sources) {
  const need = new Set();
  for (const s of sources) for (const n of py.globals.get('_ct_imports')(s).toJs()) need.add(n);
  const heavy = ['numpy', 'pandas', 'matplotlib', 'PIL', 'dateutil', 'pytz', 'packaging', 'pyparsing', 'six'].filter((n) => need.has(n));
  if (heavy.length) {
    send({ type: 'status', text: 'packages' });
    await py.loadPackage(heavy.map((n) => ({ PIL: 'pillow', dateutil: 'python-dateutil' }[n] || n)), { messageCallback() {}, errorCallback(m) { send({ type: 'err', text: m + '\n' }); } });
    if (need.has('matplotlib')) py.runPython('_ct_plots()');
    send({ type: 'status', text: 'running' });
  }
}
let formatter;
const JOBS = {
  async run({ files, entry, code, trace, stdin }) {
    preset = stdin || [];
    mount(files);
    await prepare([code, ...files.filter((f) => f.path.endsWith('.py') && f.path !== entry).map((f) => f.text || '')]);
    shown = ''; keepText = !!trace;
    const r = py.globals.get('_ct_run')(entry, code, !!trace);
    const res = JSON.parse(r);
    flush(); keepText = false;
    return { ...res, text: trace ? shown : undefined, files: changes() };
  },
  async repl({ code }) {
    await prepare([code]);
    const r = JSON.parse(py.globals.get('_ct_repl')(code)); flush();
    return r;
  },
  /** Runs the program and measures every line. */
  async speed({ files, entry, code, stdin }) {
    preset = stdin || []; mount(files); await prepare([code, ...files.filter((f) => f.path.endsWith('.py') && f.path !== entry).map((f) => f.text || '')]);
    const r = JSON.parse(py.globals.get('_ct_speed')(entry, code)); flush(); return r;
  },
  /** The tables that the last program left behind. */
  async frames() { return JSON.parse(py.globals.get('_ct_frames')()); },
  async frame({ name }) { return JSON.parse(py.globals.get('_ct_frame')(name)); },
  /** One cell of a notebook. The cells share their variables. */
  async cell({ files, code, reset }) {
    if (reset) { mount(files || []); py.runPython("import types as _t\n_ct_forget()\n_m = _t.ModuleType('__main__')\nsys.modules['__main__'] = _m\n_ct_ns = _m.__dict__\nsys.path[:] = [p for p in sys.path if not p.startswith(_WORK)]\nsys.path.insert(0, _WORK)"); } await prepare([code]);
    const r = JSON.parse(py.globals.get('_ct_repl')(code)); flush(); const now = changes(); for (const f of now) py.FS.utime(`${WORK}/${f.path}`, 0, 0); return { ...r, files: now };
  },
  async tests({ code, tests }) {
    sid = '';
    mount([]);
    await prepare([code]);
    return JSON.parse(py.globals.get('_ct_tests')(code, JSON.stringify(tests)));
  },
  async format({ code }) {
    if (!formatter) {
      for (const w of ['pycodestyle-2.15.0-py2.py3-none-any.whl', 'autopep8-2.3.2-py2.py3-none-any.whl']) {
        const r = await fetch('/py/' + w); py.unpackArchive(await r.arrayBuffer(), 'wheel');
      }
      formatter = py.runPython('import importlib; importlib.invalidate_caches(); import autopep8, ast\ndef _fmt(s):\n    ast.parse(s)\n    return autopep8.fix_code(s, options={"aggressive": 1, "max_line_length": 88})\n_fmt');
    }
    try { return { ok: true, code: formatter(code) }; } catch (e) { return { ok: false, error: String(e.message).trim().split('\n').pop() }; }
  },
};
self.onmessage = async ({ data }) => {
  try {
    await boot;
    sid = data.sid || ''; lineNo = 0; preset = []; total = 0;
    const value = await JOBS[data.job](data);
    send({ type: 'done', id: data.id, value });
  } catch (e) {
    flush();
    send({ type: 'done', id: data.id, error: String(e && e.message || e) });
  }
};

const PRELUDE = `
import sys, json, io, ast, builtins, types, traceback, linecache, contextlib
_WORK = '${WORK}'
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
