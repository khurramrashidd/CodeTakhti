// Runs Python (Pyodide) away from the screen, so a stuck program can be ended at once.
import { loadPyodide } from './py/pyodide.mjs';

let py; let sid = ''; let lineNo = 0; let preset = [];
const send = (m, transfer) => self.postMessage(m, transfer || []);

const decoder = { out: new TextDecoder(), err: new TextDecoder() };
let buffer = []; let bufKind = 'out'; let lastFlush = 0; let total = 0;
const LIMIT = 400000;
function flush() {
  if (buffer.length) { send({ type: bufKind, text: buffer.join('') }); buffer = []; }
  lastFlush = performance.now();
}
function write(kind, bytes) {
  const text = decoder[kind].decode(bytes, { stream: true });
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
  py.registerJsModule('_takhti', { image: (b64) => { flush(); send({ type: 'image', b64 }); } });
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
    const r = py.globals.get('_ct_run')(entry, code, !!trace);
    const res = JSON.parse(r);
    flush();
    return { ...res, files: changes() };
  },
  async repl({ code }) {
    await prepare([code]);
    const r = JSON.parse(py.globals.get('_ct_repl')(code)); flush();
    return r;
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
