// The prepared C++ headers make every standard name known, even when its #include is missing.
// Other compilers would refuse such a program, so CodeTakhti points it out itself.
const NEED = [
  ['iostream', /\b(cout|cin|cerr|clog|endl)\b/, true],
  ['vector', /\bvector\s*</], ['map', /\b(multi)?map\s*</], ['set', /\b(multi)?set\s*</], ['unordered_map', /\bunordered_(multi)?map\s*</], ['unordered_set', /\bunordered_(multi)?set\s*</], ['queue', /\b(queue|priority_queue)\s*</], ['stack', /\bstack\s*</], ['deque', /\bdeque\s*</], ['list', /\blist\s*</], ['array', /\barray\s*</], ['bitset', /\bbitset\s*</], ['tuple', /\btuple\s*<|\bmake_tuple\b/],
  ['algorithm', /\b(sort|stable_sort|reverse|find_if|count_if|binary_search|lower_bound|upper_bound|max_element|min_element|next_permutation|remove_if|transform|for_each|unique)\s*\(/], ['numeric', /\b(accumulate|iota|gcd|lcm|partial_sum)\s*\(/],
  ['iomanip', /\b(setprecision|setw|setfill)\s*\(/], ['fstream', /\b(ifstream|ofstream|fstream)\b/], ['sstream', /\b(stringstream|istringstream|ostringstream)\b/], ['memory', /\b(unique_ptr|shared_ptr|weak_ptr|make_unique|make_shared)\b/], ['functional', /\bfunction\s*</],
  ['cstring', /\b(strlen|strcpy|strcmp|strcat|memset|memcpy)\s*\(/], ['climits', /\b(INT_MAX|INT_MIN|LONG_MAX|LLONG_MAX|LLONG_MIN|CHAR_BIT)\b/], ['cassert', /\bassert\s*\(/],
];
const ALSO = { cstring: 'string.h', climits: 'limits.h', cassert: 'assert.h', iostream: 'iostream.h', iomanip: 'iomanip.h', fstream: 'fstream.h' };
const bare = (s) => s.replace(/\/\*[\s\S]*?\*\/|\/\/.*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (x) => x.replace(/[^\n]/g, ' '));
export function missingHeaders(path, sources) {
  const all = Object.values(sources).join('\n'); const has = new Set([...all.matchAll(/^\s*#\s*include\s*[<"]([^>"]+)[>"]/gm)].map((m) => m[1]));
  if (has.has('bits/stdc++.h')) return [];
  const mine = bare(all); const code = bare(sources[path]).split('\n'); const out = [];
  for (const [header, re, must] of NEED) {
    if (has.has(header) || has.has(ALSO[header]) || (header === 'iostream' && ['fstream', 'sstream', 'iomanip'].some((x) => has.has(x)) && !must)) continue;
    const line = code.findIndex((l) => !/^\s*#/.test(l) && re.test(l)); if (line < 0) continue;
    const word = code[line].match(re)[0].replace(/\s*[<(]$/, '');
    if (!must && new RegExp(`\\b(class|struct)\\s+${word}\\b|^\\s*(?!return\\b|else\\b)[\\w:<>*&]+\\s+[*&]?${word}\\s*\\([^;()]*\\)\\s*(\\{|$)`, 'm').test(mine)) continue; // the person wrote one with this name
    out.push({ kind: must ? 'error' : 'warning', file: path, line: line + 1, col: 1, msg: `${word} needs #include <${header}>` });
  }
  return out;
}
