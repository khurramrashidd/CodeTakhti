// What all languages have in common when a program is recorded step by step.
//   step: { line, file, ev, stack: [names], vars: [[name, type, text]], ret, frames, heap, out, loop }
/** Variables of the function on top, for the table. */
export const topVars = (step) => step.vars || [];
/** One line for every time a loop line was reached, with all values at that moment. */
export function dryRun(steps, only) {
  const cols = []; const rows = []; const seen = new Set(); let last = null;
  for (const st of steps) { if (only && st.stack[st.stack.length - 1] !== only) continue; const now = Object.fromEntries((st.vars || []).map(([k, , v]) => [k, v])); for (const k of Object.keys(now)) if (!seen.has(k)) { seen.add(k); cols.push(k); }
    const text = JSON.stringify(now); if (text === last && st.ev !== 'return') { rows[rows.length - 1].line = st.line; continue; } last = text; rows.push({ line: st.line, now, ret: st.ret }); }
  return { cols, rows };
}
/** The calls of the program as a tree: { name, args, ret, from, to, kids }. */
export function calls(steps) {
  const root = { name: 'main', args: '', ret: null, from: 0, to: steps.length - 1, kids: [] }; const first = steps.length ? steps[0].on : undefined; const each = new Map([[first, [root]]]);
  steps.forEach((st, i) => {
    if (!each.has(st.on)) { const n = { name: st.on, args: '', ret: null, from: i, to: steps.length - 1, kids: [] }; root.kids.push(n); each.set(st.on, [n]); } const open = each.get(st.on); // every thread has calls of its own
    const depth = st.stack.length; while (open.length > depth) open.pop().to = i; const top = open[open.length - 1];
    if (open.length === depth && depth > 1 && (st.ev === 'call' || top.done) && !(st.ev === 'return')) { open.pop().to = i; } // the same depth again: a new call
    while (open.length < depth) { const n = { name: st.stack[open.length], args: open.length === depth - 1 ? (st.args || (st.vars || []).map(([k, , v]) => `${k}=${v}`).join(', ')) : '', ret: null, from: i, to: i, kids: [] }; open[open.length - 1].kids.push(n); open.push(n); }
    if (st.ev === 'return') { const n = open[open.length - 1]; if (n !== root && open.length > 1) { n.ret = st.ret; n.done = true; } }
  }); return root;
}
