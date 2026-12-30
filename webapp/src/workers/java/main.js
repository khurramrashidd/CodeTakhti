// Starts the Java library and runs a program on it.
import { VM, Halt, drive } from './vm.js';
import { parseDesc, ClassFile } from './classfile.js';

const dec = () => new TextDecoder('utf-8');
/** Connects System.out, System.err, System.in and files with the app. */
export function makeIO({ out, line, files = [], zone, system }) {
  const text = { out: dec(), err: dec() }; const map = new Map([['/dev/random', new Uint8Array(1)], ['/dev/urandom', new Uint8Array(1)], ...(system || [])]); for (const f of files) map.set('/project/' + f.path, f.bytes || new TextEncoder().encode(f.text));
  return { text: (k, s) => out.add(k, s), bytes: (k, b) => { const s = text[k].decode(b, { stream: true }); if (s) out.add(k, s); }, flush: () => out.flush(), read: line, rest: new Uint8Array(), over: false, files: map, dirs: new Set(['/project']), touched: new Set(), time: new Map(), born: Date.now(), zone };
}
function boot(vm) {
  vm.ready(vm.String); const T = vm.load('java/lang/Thread'); const G = vm.load('java/lang/ThreadGroup'); const H = vm.load('java/lang/Thread$FieldHolder');
  const sys = new G.K(); sys._name = vm.intern('system'); sys._maxPriority = 10; const grp = new G.K(); grp._name = vm.intern('main'); grp._maxPriority = 10; grp._parent = sys;
  const t = new T.K(); t._name = vm.intern('main'); t._tid = 1n; t._eetop = 1n; const h = new H.K(); h._group = grp; h._priority = 5; h._threadStatus = 5; t._holder = h;
  const main = vm.rt.thread(t, null); vm.rt.threads = [main]; vm.rt.cur = main;
  const M = vm.load('java/lang/Module'); vm.module = new M.K(); for (const c of vm.classes.values()) if (c.mirror) c.mirror._module = vm.module;
  vm.ready(T); t._interruptLock = new vm.Object.K(); for (const n of ['java/lang/ref/Reference', 'java/lang/reflect/Method']) vm.ready(vm.load(n)); vm.static('java/lang/System', 'initPhase1', '()V');
  for (const n of [2, 3, 4]) vm.static('jdk/internal/misc/VM', 'initLevel', '(I)V', n);
  return main;
}
/** Which class to start: the asked one if it has a main method, or the only one that has. */
export function findMain(vm, user, wanted) {
  const has = (n) => { const c = vm.load(n); for (const d of ['([Ljava/lang/String;)V', '()V']) { const m = vm.method(n, 'main', d); if (m && (m.cls.user) && !(m.access & 0x402)) return { cls: c, m }; } return null; };
  for (const n of wanted) if (user.has(n)) { const r = has(n); if (r) return r; } for (const n of user.keys()) { const r = has(n); if (r) return r; } return null;
}
/** Programs that use threads are translated in another way, which can switch between them. */
export function usesThreads(user) {
  for (const bytes of user.values()) { const cf = new ClassFile(bytes); for (let i = 1; i < cf.tag.length; i++) if (cf.tag[i] === 7) { if (/^javax\/swing\/|^java\/awt\//.test(cf.cls(i)) || /^java\/(lang\/(Thread|Thread\$.*|ThreadGroup|Process\w*)|util\/(Timer|TimerTask)|util\/concurrent\/(?!ThreadLocalRandom|atomic\/|ConcurrentHashMap|ConcurrentLinked|ConcurrentSkip|CopyOnWrite|Callable).*)$/.test(cf.cls(i))) return true; } else if (cf.tag[i] === 12 && /^(wait|notify|notifyAll|addShutdownHook)$/.test(cf.nt(i)[0])) return true; } return false;
}
/** Runs a program to its end. Gives { exit, error }. */
export async function execute(vm, { user, wanted = ['Main'], args = [], io, tracer = null }) {
  vm.tracer = tracer; vm.activate(); vm.reset(user); vm.io = io; vm.natives.resetFiles(); const { rt } = vm; Error.stackTraceLimit = 60; let exit = 0; let error = null;
  try {
    const t = boot(vm); const found = findMain(vm, user, wanted); if (!found) return { exit: 1, error: { kind: 'nomain' } }; if (tracer) tracer.main = found.cls;
    const a = rt.oa(vm.load('[Ljava/lang/String;'), args.length); args.forEach((x, i) => { a[i] = vm.str(x); }); const { cls, m } = found; const list = parseDesc(m.desc).args.length ? [a] : [];
    if (!vm.gen) { vm.ready(cls); let self = null; if (!(m.access & 8)) self = vm.create(cls.name); vm.link(m).apply(self, list); } else {
      t.gen = (function* () { let bad = null; try { if (!cls.i) yield* rt.ig(cls); const self = m.access & 8 ? null : vm.create(cls.name); yield* vm.callG(m, self, list); } catch (e) { bad = rt.w(e); error = { kind: 'java', o: bad }; exit = 1; const s = describe(vm, bad); error = { kind: 'java', ...s }; vm.onError && vm.onError(error); } yield* rt.finish(t); }());
      await rt.loop(); const last = vm.load('java/lang/Shutdown'); if (last.i) { const run = rt.thread(t.obj, null); run.gen = (function* () { yield* vm.callG(vm.method('java/lang/Shutdown', 'shutdown', '()V'), null); t.obj._holder._daemon = 1; }()); t.obj._holder._daemon = 0; rt.threads.push(run); await rt.loop(); }
    }
  } catch (e) {
    if (e instanceof Halt) { if (e.kind === 'exit') exit = e.value; else if (e.kind === 'deadlock') { exit = 1; error = { kind: 'deadlock', names: e.value.map((t) => vm.js(t.obj._name)), line: null }; } else if (e.kind === 'limit' || e.kind === 'steps') { exit = 1; error = { kind: e.kind }; } else throw e; } else { const x = rt.w(e); exit = 1; error = { kind: 'java', ...describe(vm, x) }; }
  }
  return { exit, error };
}
/** What a Java exception says: type, message, line of the program and the way to it. */
export function describe(vm, x) {
  const { rt } = vm; const parts = []; const seen = new Set(); let first = null;
  const cause = (o) => { try { return vm.virtual(o, 'getCause', '()Ljava/lang/Throwable;'); } catch { return null; } };
  for (let o = x; o && !seen.has(o); o = cause(o)) {
    seen.add(o); let text; try { text = vm.js(vm.virtual(o, 'toString', '()Ljava/lang/String;')); } catch { text = rt.nameOf(o.$c); }
    const frames = rt.trace(o).map(({ m, line }) => ({ cls: rt.nameOf(m.cls), method: m.name, file: m.cls.cf.source || m.cls.name.split('/').pop().split('$')[0] + '.java', line, user: !!m.cls.user })); const type = rt.nameOf(o.$c); if (!first) first = { type, text, frames }; parts.push({ type, text, frames });
  }
  const root = parts[parts.length - 1]; const spot = first.frames.find((f) => f.user) || root.frames.find((f) => f.user) || null;
  let msg = first.text; if (msg.startsWith(first.type)) msg = msg.slice(first.type.length).replace(/^: /, '');
  const show = (p, i) => `${i ? 'Caused by: ' : 'Exception in thread "main" '}${p.text}\n${p.frames.slice(0, 12).map((f) => `\tat ${f.user ? '' : 'java.base/'}${f.cls}.${f.method}(${f.file}${f.line ? ':' + f.line : ''})`).join('\n')}${p.frames.length > 12 ? `\n\t... ${p.frames.length - 12} more` : ''}`;
  return { type: first.type, msg, line: spot ? spot.line : null, file: spot ? spot.file : null, trace: parts.map(show).join('\n') };
}
export { VM, Halt, drive };
