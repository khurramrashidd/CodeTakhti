// Tools that work the same way in several languages.
import { h, icon, toast } from '../lib/dom.js';
import * as ed from '../editor.js';
import { functions, flowchart } from './flow.js';
import { board } from './draw.js';

/** Explains the marked lines, or starts when some are marked. */
export function stopTool(ide) {
  const marked = Object.entries(ide.stops()).flatMap(([f, x]) => [...x].map((n) => [f, n])); if (marked.length) return ide.run({ trace: 'vars' });
  const box = ide.showTool('Stop at a line', [h('p', null, 'Tap a line number in the code. It turns red. Then run the program step by step: it goes to that line at once, with all values.'), h('p', null, 'Tap the number again to remove the mark. You can mark several lines.'), h('button', { type: 'button', class: 'btn primary', onclick: () => { if (Object.values(ide.stops()).some((x) => x.size)) ide.run({ trace: 'vars' }); else toast('Tap a line number first', 'bad'); } }, icon('play', 18), 'Run to the marked line')]); return box;
}
export async function flowTool(ide) {
  const path = ide.active.path; const lang = ed.langOf(path); let pick = 0;
  const draw = () => { const list = functions(ide.text(path), lang); pick = Math.min(pick, Math.max(0, list.length - 1)); const at = ide.view.state.doc.lineAt(ide.view.state.selection.main.head).number; if (draw.first === undefined) { draw.first = 1; list.forEach((f, i) => { if (f.name !== 'program' && f.line <= at) pick = i; }); }
    box.replaceChildren(...(list.length ? [h('div', { class: 'chips' }, list.map((f, i) => h('button', { type: 'button', class: 'chip' + (i === pick ? ' on' : ''), onclick: () => { pick = i; draw(); } }, f.name === 'program' ? 'whole program' : f.name))), board(flowchart(list[pick], (line) => ide.jump({ line, file: path })), `${list[pick].name}-flowchart`, { fit: true }), h('p', { class: 'muted small' }, 'Tap a box to go to its line.')] : [h('p', null, 'Write some code first. The flowchart is drawn from it.')])); };
  const box = ide.showTool('Flowchart', null); draw(); ide.toolDraw = draw;
}
export async function classTool(ide) { const { umlTool } = await import('./uml.js'); return umlTool(ide); }
