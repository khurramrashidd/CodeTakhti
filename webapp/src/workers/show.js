/** Console-style text for any value. */
export function show(v, depth = 0, seen = new Set(), stackOf = null) {
  if (typeof v === 'string') return depth ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return v + 'n';
  if (typeof v === 'symbol') return v.toString();
  if (typeof v === 'function') return `[Function${v.name ? ': ' + v.name : ' (anonymous)'}]`;
  if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
  if (v instanceof Error) return depth ? `${v.name}: ${v.message}` : (stackOf ? stackOf(v) : `${v.name}: ${v.message}`);
  if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
  if (v instanceof RegExp) return String(v);
  if (v instanceof Promise) return 'Promise {}';
  if (seen.has(v)) return '[Circular]';
  if (depth > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
  seen.add(v);
  let out;
  const many = (arr, f) => arr.slice(0, 100).map(f).concat(arr.length > 100 ? [`... ${arr.length - 100} more`] : []);
  if (Array.isArray(v) || ArrayBuffer.isView(v)) out = (Array.isArray(v) ? '' : v.constructor.name + ' ') + (v.length ? `[ ${many(Array.from(v), (x) => show(x, depth + 1, seen)).join(', ')} ]` : '[]');
  else if (v instanceof Map) out = `Map(${v.size}) { ${many([...v], ([k, x]) => `${show(k, depth + 1, seen)} => ${show(x, depth + 1, seen)}`).join(', ')} }`;
  else if (v instanceof Set) out = `Set(${v.size}) { ${many([...v], (x) => show(x, depth + 1, seen)).join(', ')} }`;
  else {
    const name = v.constructor && v.constructor.name !== 'Object' ? v.constructor.name + ' ' : '';
    const keys = Object.keys(v);
    out = name + (keys.length ? `{ ${many(keys, (k) => `${/^[\w$]+$/.test(k) ? k : JSON.stringify(k)}: ${show(v[k], depth + 1, seen)}`).join(', ')} }` : '{}');
  }
  seen.delete(v);
  return out;
}
