// Finds the line that the person wrote for a line of compiled code.
const B64 = Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'].map((c, i) => [c, i]));
const read = new Map();
/** For each compiled line: [column, line, column in the source], all counted from 0. */
function decode(mappings) {
  let have = read.get(mappings); if (have) return have;
  let line = 0; let col = 0;
  have = mappings.split(';').map((row) => {
    let at = 0; const out = [];
    for (const part of row ? row.split(',') : []) {
      const nums = []; let n = 0; let shift = 0;
      for (const c of part) { const d = B64[c]; n += (d & 31) << shift; if (d & 32) shift += 5; else { nums.push(n & 1 ? -(n >> 1) : n >> 1); n = 0; shift = 0; } }
      at += nums[0]; if (nums.length > 3) { line += nums[2]; col += nums[3]; out.push([at, line, col]); }
    }
    return out;
  });
  if (read.size > 40) read.clear(); read.set(mappings, have); return have;
}
/** line and col count from 1. Without a column the first known place of the line is used. */
export function original(mappings, line, col) {
  const rows = decode(mappings); let hit = null;
  for (const x of rows[line - 1] || []) { if (hit && col !== undefined && x[0] > col - 1) break; if (hit && col === undefined) break; hit = x; }
  for (let i = line - 2; !hit && i >= 0; i--) if (rows[i] && rows[i].length) hit = rows[i][rows[i].length - 1];
  return hit ? { line: hit[1] + 1, col: hit[2] + 1 } : { line, col };
}
