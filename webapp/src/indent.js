// Lines up code written with { }, for languages that have no formatter that works offline.
// It changes only the spaces at the start and end of lines, never the code itself.
export function indentBraces(code, size = 4) {
  const unit = ' '.repeat(size); const out = []; const stack = []; // open brackets, each with the level of its line
  let comment = false; let raw3 = false; let extra = 0; let carry = false; let sw = false; let blank = 0;
  for (const raw of code.replace(/\r\n?/g, '\n').split('\n')) {
    const quotes = (raw.match(/"""/g) || []).length; if (raw3) { out.push(raw); if (quotes % 2) raw3 = false; continue; } // the spaces inside a Java text block belong to the text
    if (quotes % 2) raw3 = true;
    const line = raw.trim();
    if (!line) { if (++blank < 2 && out.length) out.push(''); continue; }
    blank = 0;
    const inside = comment; let bare = ''; let q = '';
    for (let i = 0; i < line.length; i++) {
      const c = line[i]; const two = c + (line[i + 1] || '');
      if (comment) { if (two === '*/') { comment = false; i++; } continue; }
      if (q) { if (c === '\\') i++; else if (c === q) { q = ''; bare += '"'; } continue; }
      if (two === '//') break; if (two === '/*') { comment = true; i++; continue; }
      if (c === '"' || c === "'") { q = c; continue; }
      bare += c;
    }
    bare = bare.trim();
    if (line[0] === '#') { out.push(line); continue; }
    if (inside) { out.push(unit.repeat(stack.length ? stack[stack.length - 1].at + 1 : 0) + (line[0] === '*' ? ' ' : '   ') + line); continue; }
    // Closing brackets at the start line up with the line that opened them.
    const lead = (bare.match(/^[}\])]+/) || [''])[0].length; const top = stack[stack.length - 1]; const label = /^(case\b.*|default\s*):/.test(bare) || /^(case\b.*|default)\s*->/.test(bare); const access = /^(public|private|protected)\s*:/.test(bare);
    let level = top ? top.at + 1 : 0;
    if (access) level = top ? top.at : 0;
    else if (lead) level = (stack[Math.max(0, stack.length - lead)] || { at: 0 }).at;
    else { if (top && top.t === 'switch' && !label) level++; if (bare[0] === '{') level += Math.max(0, extra - 1); else level += extra + (carry ? 1 : 0); }
    if (/^\.[A-Za-z_]/.test(bare)) level += 2; // .filter(...) on its own line belongs to the line above
    out.push(unit.repeat(level) + line);
    if (!bare) continue;
    if (/\bswitch\s*\(/.test(bare)) sw = true;
    const had = extra;
    for (const c of bare) {
      if (c === '{') { stack.push({ t: sw ? 'switch' : c, at: level }); sw = false; } else if (c === '(' || c === '[') stack.push({ t: c, at: level });
      else if (c === '}' || c === ')' || c === ']') stack.pop();
    }
    const round = stack.some((x) => x.t === '(');
    if (round) continue;
    const control = /^(\}\s*)?(else\s+)?(if|for|while)\s*\(.*\)$/.test(bare) && !/^\}\s*while/.test(bare) || /^(\}\s*)?else$/.test(bare) || bare === 'do';
    carry = !control && /[=+*/%&|<>?]$/.test(bare) && !/(\+\+|--)$/.test(bare);
    if (control) extra = bare[0] === '}' ? 1 : had + 1; else if (/[;}]$/.test(bare) || /\{$/.test(bare)) extra = 0;
  }
  while (out.length && !out[out.length - 1]) out.pop();
  return out.map((l) => l.trimEnd()).join('\n') + '\n';
}
