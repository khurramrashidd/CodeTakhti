// Values as they are written in Go. The types come from the first line of the function.
/** Parameter and result types of a function in the text. */
export function goTypes(src, fn) {
  const m = new RegExp(`^func\\s+${fn}\\s*\\(`, 'm').exec(src || ''); if (!m) return { params: [], results: [] }; let at = m.index + m[0].length;
  const list = (end) => { const out = []; let depth = 0; let from = at; for (; at < src.length; at++) { const c = src[at]; if ('([{'.includes(c)) depth++; else if (depth && ')]}'.includes(c)) depth--; else if (!depth && (c === ',' || c === end)) { out.push(src.slice(from, at).trim()); from = at + 1; if (c === end) { at++; break; } } } return out.filter(Boolean); };
  const types = (l) => { const named = l.some((x) => /^\w+\s+\S/.test(x) && !/^(chan|func|map|struct)\b/.test(x)); if (!named) return l; let last = ''; return l.slice().reverse().map((x) => { const p = /^(\w+)\s+(.+)$/s.exec(x); if (p) last = p[2]; return last; }).reverse(); };
  const params = types(list(')')).map((t) => t.replace(/^\.\.\./, '[]')); while (src[at] === ' ') at++; let results; if (src[at] === '(') { at++; results = types(list(')')); } else { const r = src.slice(at).split('\n')[0].replace(/\s*\{\s*$/, '').trim(); results = r ? [r] : []; } return { params, results };
}
export function goValue(v, type = '', short = false) {
  const head = short ? '' : type; if (type === 'error') return v === null ? 'nil' : `error ${JSON.stringify(v)}`; if (v === null || v === undefined) return /^\[\]|^map/.test(type) ? `${head}{}` : 'nil'; if (type.startsWith('*')) return '&' + goValue(v, type.slice(1)); if (typeof v === 'string') return type === 'rune' ? `'${v}'` : JSON.stringify(v); if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) { const inner = type.replace(/^\[\w*\]/, ''); return `${head}{${v.map((x) => goValue(x, inner, true)).join(', ')}}`; } const map = /^map\[(\w+)\](.+)$/s.exec(type); if (map) return `${head}{${Object.entries(v).map(([k, x]) => `${/int|float/.test(map[1]) ? k : JSON.stringify(k)}: ${goValue(x, map[2], true)}`).join(', ')}}`;
  return `${head}{${Object.entries(v).map(([k, x]) => `${k}: ${goValue(x)}`).join(', ')}}`;
}
/** The call of a test, and what it should give. */
export const goCall = (src, fn, args) => { const { params } = goTypes(src, fn); return `${fn}(${args.map((a, i) => goValue(a, params[i])).join(', ')})`; };
export const goWant = (src, fn, want) => { const { results } = goTypes(src, fn); return results.length > 1 && Array.isArray(want) ? want.map((w, i) => goValue(w, results[i])).join(', ') : goValue(want, results[0]); };
