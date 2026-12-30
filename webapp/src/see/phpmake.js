// Writes PHP pages: a form with checks, and pages to add, change and delete the rows of a table.
import { h, clear, toast } from '../lib/dom.js';
import { copyText, fs, fromB64 } from '../lib/bridge.js';
import { engines } from '../engine.js';
import { chip, btn } from './web.js';
import { dbFiles } from './dbview.js';

const free = (ide, name) => { let n = name; let i = 2; while (ide.files.has(n)) n = name.replace(/\.(\w+)$/, (x) => i++ + x); return n; }; const id = (s) => { const n = s.trim().toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); return /^[a-z]/.test(n) ? n : n ? 'f_' + n : 'field'; }; const title = (s) => s.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()); const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`; const html = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPES = { text: 'Text', email: 'E-mail', tel: 'Phone', number: 'Number', date: 'Date', password: 'Password', textarea: 'Long text', select: 'List', radio: 'One of these', checkbox: 'Yes or no' };
const HEAD = (t) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${html(t)}</title>
    <style>
        body { font: 16px/1.5 sans-serif; max-width: 46rem; margin: 0 auto; padding: 1rem; color: #1b2430; }
        label { display: block; margin: .8rem 0 .2rem; font-weight: 600; }
        input:not([type=radio]):not([type=checkbox]), select, textarea { width: 100%; box-sizing: border-box; padding: .6rem; font: inherit; border: 1px solid #8a94a3; border-radius: 6px; }
        button, .button { display: inline-block; margin-top: 1rem; padding: .6rem 1.1rem; font: inherit; border: 0; border-radius: 6px; background: #1f4e96; color: #fff; text-decoration: none; }
        .plain { background: none; color: #1f4e96; padding: .2rem .4rem; margin: 0; text-decoration: underline; }
        .error { color: #a3271d; } .good { color: #1b6e4b; }
        table { width: 100%; border-collapse: collapse; margin-top: 1rem; } th, td { text-align: left; padding: .5rem; border-bottom: 1px solid #d5dae1; } td form { display: inline; }
    </style>
</head>
<body>
`;
/** fields: [{ label, type, need, options }] */
export function formPhp({ name, fields }) {
  const list = fields.map((f) => ({ ...f, id: id(f.label), opts: (f.options || '').split(',').map((x) => x.trim()).filter(Boolean) })); const checks = list.map((f) => { const v = `$data[${q(f.id)}]`; const e = `$errors[${q(f.id)}]`; const out = []; const L = f.label.replace(/'/g, "\\'"); if (f.need && f.type !== 'checkbox') out.push(`    if (${v} === '') $${e.slice(1)} = '${L} is missing';`); if (f.need && f.type === 'checkbox') out.push(`    if (!${v}) ${e} = 'Please tick this box';`); const or = f.need && f.type !== 'checkbox' ? 'elseif (' : `if (${v} !== '' && `; const rule = { email: [`!filter_var(${v}, FILTER_VALIDATE_EMAIL)`, 'This is not an e-mail address'], number: [`!is_numeric(${v})`, `${L} must be a number`], tel: [`!preg_match('/^\\+?[0-9 ]{10,15}$/', ${v})`, 'This is not a phone number'], date: [`!DateTime::createFromFormat('Y-m-d', ${v})`, 'This is not a date'], password: [`strlen(${v}) < 8`, 'Use at least 8 letters'], select: [`!in_array(${v}, [${f.opts.map(q).join(', ')}], true)`, 'Choose one from the list'], radio: [`!in_array(${v}, [${f.opts.map(q).join(', ')}], true)`, 'Choose one of these'] }[f.type]; if (rule) out.push(`    ${or}${rule[0]}) ${e} = '${rule[1]}';`); return out.join('\n'); }).filter(Boolean).join('\n');
  const input = (f) => { const v = `<?= e($data[${q(f.id)}]) ?>`; const need = f.need ? ' required' : ''; if (f.type === 'textarea') return `<textarea id="${f.id}" name="${f.id}" rows="4"${need}>${v}</textarea>`; if (f.type === 'select') return `<select id="${f.id}" name="${f.id}"${need}>\n                <option value="">Choose</option>\n                <?php foreach ([${f.opts.map(q).join(', ')}] as $o): ?>\n                    <option <?= $data[${q(f.id)}] === $o ? 'selected' : '' ?>><?= e($o) ?></option>\n                <?php endforeach; ?>\n            </select>`; if (f.type === 'password') return `<input type="password" id="${f.id}" name="${f.id}" minlength="8" autocomplete="new-password"${need}>`; return `<input type="${f.type}" id="${f.id}" name="${f.id}" value="${v}"${f.type === 'number' ? ' step="any"' : ''}${need}>`; };
  const show = (f) => (f.type === 'checkbox' ? `        <p><label><input type="checkbox" name="${f.id}" value="yes" <?= $data[${q(f.id)}] ? 'checked' : '' ?>> ${html(f.label)}</label></p>` : f.type === 'radio' ? `        <label>${html(f.label)}</label>\n        <?php foreach ([${f.opts.map(q).join(', ')}] as $o): ?>\n            <input type="radio" name="${f.id}" id="${f.id}_<?= e($o) ?>" value="<?= e($o) ?>" <?= $data[${q(f.id)}] === $o ? 'checked' : '' ?>> <?= e($o) ?>\n\n        <?php endforeach; ?>` : `        <label for="${f.id}">${html(f.label)}</label>\n        ${input(f)}`) + `\n        <p class="error"><?= e($errors[${q(f.id)}] ?? '') ?></p>`;
  return `<?php
// ${name}
function e($text) { return htmlspecialchars((string) $text, ENT_QUOTES, 'UTF-8'); }

$data = [${list.map((f) => `${q(f.id)} => ''`).join(', ')}];
$errors = [];
$sent = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($data as $field => $_) $data[$field] = trim((string) ($_POST[$field] ?? ''));

${checks || '    // Checks can go here.'}

    if (!$errors) {
${list.some((f) => f.type === 'password') ? list.filter((f) => f.type === 'password').map((f) => `        $hash = password_hash($data[${q(f.id)}], PASSWORD_DEFAULT); // keep only this, never the password\n`).join('') : ''}        // Everything is right. Save it here or send a mail.
        $sent = true;
    }
}
?>
${HEAD(name)}    <h1>${html(name)}</h1>
    <?php if ($sent): ?>
        <p class="good">Thank you. Your answers have arrived.</p>
        <ul>
${list.filter((f) => f.type !== 'password').map((f) => `            <li>${html(f.label)}: <?= e($data[${q(f.id)}]) ?></li>`).join('\n')}
        </ul>
    <?php else: ?>
    <form method="post">
${list.map(show).join('\n')}
        <button>Send</button>
    </form>
    <?php endif; ?>
</body>
</html>
`;
}
const rows = (st, draw, types) => h('div', { class: 'fields' }, st.fields.map((f, i) => h('div', { class: 'mk-field' }, h('div', { class: 'row' }, h('input', { type: 'text', class: 'grow', value: f.label, placeholder: 'Name of the field', 'aria-label': 'Name of the field', onchange: (e) => { f.label = e.target.value; draw(); } }), h('select', { 'aria-label': 'Kind', onchange: (e) => { f.type = e.target.value; draw(); } }, Object.entries(types).map(([k, l]) => h('option', { value: k, selected: k === f.type }, l)))), /^(select|radio)$/.test(f.type) ? h('input', { type: 'text', value: f.options || '', placeholder: 'CSE, ECE, ME', 'aria-label': 'Choices', onchange: (e) => { f.options = e.target.value; draw(); } }) : null, h('div', { class: 'row' }, h('label', { class: 'grow' }, h('input', { type: 'checkbox', checked: f.need, onchange: (e) => { f.need = e.target.checked; draw(); } }), ' must be filled'), btn('Up', 'up', () => { if (i) { st.fields.splice(i - 1, 0, st.fields.splice(i, 1)[0]); draw(); } }), btn('Remove', 'trash', () => { st.fields.splice(i, 1); draw(); })))));
export async function formTool(ide) {
  const st = (ide.formDraft = ide.formDraft || { name: 'Registration', fields: [{ label: 'Name', type: 'text', need: true }, { label: 'E-mail', type: 'email', need: true }, { label: 'Branch', type: 'select', need: true, options: 'CSE, ECE, ME, CE' }, { label: 'Message', type: 'textarea', need: false }] }); const box = ide.showTool('Form', null);
  const draw = () => { const ok = st.fields.filter((f) => f.label.trim()); const names = ok.map((f) => id(f.label)); const twice = names.find((n, i) => names.indexOf(n) !== i); const code = ok.length && !twice ? formPhp({ name: st.name || 'Form', fields: ok }) : ''; clear(box, h('label', { class: 'field' }, h('span', null, 'Title'), h('input', { type: 'text', value: st.name, onchange: (e) => { st.name = e.target.value.trim(); draw(); } })), rows(st, draw, TYPES), btn('Add a field', 'plus', () => { st.fields.push({ label: '', type: 'text', need: false }); draw(); const l = box.querySelectorAll('.mk-field input[type=text]'); l[l.length - 1].focus(); }), twice ? h('p', { class: 'bad-text' }, `Two fields have the name ${twice}.`) : null, code ? [h('div', { class: 'row' }, btn('Make the page', 'check', async () => { const f = free(ide, `${id(st.name || 'form')}.php`); await ide.addFile(f, code, true); await ide.run({ as: 'web' }); }, 'primary'), btn('Copy the code', 'copy', () => { copyText(code); toast('Copied'); })), h('details', null, h('summary', null, 'See the code'), h('pre', { dir: 'ltr' }, code))] : null); }; draw();
}

// ---- pages for a table ----
const COL = { text: 'Text', number: 'Number', decimal: 'Decimal number', date: 'Date', email: 'E-mail', textarea: 'Long text' }; const SQLT = { text: 'TEXT', number: 'INTEGER', decimal: 'REAL', date: 'TEXT', email: 'TEXT', textarea: 'TEXT' };
/** table: name; key: name of the key; cols: [{ name, type, need }]; db: file. */
export function crudPhp({ table, key, cols, db, make }) {
  const T = `"${table}"`; const inputType = (c) => ({ number: 'number', decimal: 'number', date: 'date', email: 'email' }[c.type] || 'text'); const field = (c) => (c.type === 'textarea' ? `<textarea id="${c.name}" name="${c.name}" rows="4"${c.need ? ' required' : ''}><?= e($row[${q(c.name)}] ?? '') ?></textarea>` : `<input type="${inputType(c)}" id="${c.name}" name="${c.name}" value="<?= e($row[${q(c.name)}] ?? '') ?>"${c.type === 'decimal' ? ' step="any"' : ''}${c.need ? ' required' : ''}>`); const names = cols.map((c) => c.name); const search = cols.filter((c) => !/number|decimal/.test(c.type)).map((c) => c.name);
  return `<?php
session_start();
$db = new PDO('sqlite:' . __DIR__ . '/${db}');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
${make ? `$db->exec('CREATE TABLE IF NOT EXISTS ${T} (${key} INTEGER PRIMARY KEY AUTOINCREMENT, ${cols.map((c) => `"${c.name}" ${SQLT[c.type]}${c.need ? ' NOT NULL' : ''}`).join(', ')})');\n` : ''}
function e($text) { return htmlspecialchars((string) $text, ENT_QUOTES, 'UTF-8'); }

// A secret in every form, so that other websites cannot send it.
$_SESSION['token'] ??= bin2hex(random_bytes(16));
$here = basename(__FILE__);
$fields = [${names.map(q).join(', ')}];
$required = [${cols.filter((c) => c.need).map((c) => q(c.name)).join(', ')}];
$error = '';
$row = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['token'], $_POST['token'] ?? '')) { http_response_code(403); exit('The form is too old. Open the page again.'); }
    $id = (int) ($_POST['id'] ?? 0);

    if (($_POST['action'] ?? '') === 'delete') {
        $db->prepare('DELETE FROM ${T} WHERE ${key} = ?')->execute([$id]);
        header("Location: $here");
        exit;
    }

    foreach ($fields as $f) $row[$f] = trim((string) ($_POST[$f] ?? ''));
    foreach ($required as $f) if ($row[$f] === '') $error = 'Please fill in ' . str_replace('_', ' ', $f) . '.';

    if ($error === '') {
        $values = array_map(fn($v) => $v === '' ? null : $v, array_values($row));
        if ($id) {
            $db->prepare('UPDATE ${T} SET ${names.map((n) => `"${n}" = ?`).join(', ')} WHERE ${key} = ?')->execute([...$values, $id]);
        } else {
            $db->prepare('INSERT INTO ${T} (${names.map((n) => `"${n}"`).join(', ')}) VALUES (${names.map(() => '?').join(', ')})')->execute($values);
        }
        header("Location: $here");
        exit;
    }
    $row['${key}'] = $id;
} elseif (isset($_GET['edit'])) {
    $find = $db->prepare('SELECT * FROM ${T} WHERE ${key} = ?');
    $find->execute([(int) $_GET['edit']]);
    $row = $find->fetch() ?: null;
}

$q = trim((string) ($_GET['q'] ?? ''));
${search.length ? `$list = $db->prepare('SELECT * FROM ${T} WHERE ${search.map((n) => `"${n}" LIKE :q`).join(' OR ')}${search.length === names.length ? '' : " OR :q = \\'%%\\'"} ORDER BY ${key} DESC LIMIT 200');
$list->execute(['q' => "%$q%"]);` : `$list = $db->query('SELECT * FROM ${T} ORDER BY ${key} DESC LIMIT 200');`}
?>
${HEAD(title(table))}    <h1>${html(title(table))}</h1>

    <h2><?= $row && !empty($row['${key}']) ? 'Change' : 'Add' ?></h2>
    <?php if ($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?>
    <form method="post" action="<?= e($here) ?>">
        <input type="hidden" name="token" value="<?= e($_SESSION['token']) ?>">
        <input type="hidden" name="id" value="<?= e($row['${key}'] ?? '') ?>">
${cols.map((c) => `        <label for="${c.name}">${html(title(c.name))}</label>\n        ${field(c)}`).join('\n')}
        <button>Save</button>
        <?php if ($row): ?><a class="plain" href="<?= e($here) ?>">Cancel</a><?php endif; ?>
    </form>

    <h2>All</h2>
${search.length ? `    <form method="get">
        <input type="search" name="q" value="<?= e($q) ?>" placeholder="Find">
    </form>
` : ''}    <table>
        <tr>${cols.slice(0, 5).map((c) => `<th>${html(title(c.name))}</th>`).join('')}<th></th></tr>
        <?php foreach ($list as $r): ?>
        <tr>
${cols.slice(0, 5).map((c) => `            <td><?= e($r[${q(c.name)}]) ?></td>`).join('\n')}
            <td>
                <a class="plain" href="?edit=<?= (int) $r['${key}'] ?>">Edit</a>
                <form method="post" onsubmit="return confirm('Delete this row?')">
                    <input type="hidden" name="token" value="<?= e($_SESSION['token']) ?>">
                    <input type="hidden" name="id" value="<?= (int) $r['${key}'] ?>">
                    <button class="plain" name="action" value="delete">Delete</button>
                </form>
            </td>
        </tr>
        <?php endforeach; ?>
    </table>
</body>
</html>
`;
}
export async function crudTool(ide) {
  const box = ide.showTool('CRUD', null); const st = (ide.crudDraft = ide.crudDraft || { from: 'new', table: 'students', fields: [{ label: 'name', type: 'text', need: true }, { label: 'email', type: 'email', need: false }, { label: 'marks', type: 'number', need: true }] }); const known = []; for (const f of dbFiles(ide)) { try { const s = await engines.sql.run({ job: 'shape', db: fromB64(await fs.readB64(ide.path(f))) }, {}, 15000); for (const t of s.tables || []) known.push({ f, t }); } catch { /* another kind of file */ } }
  const kind = (c) => (/INT/i.test(c.type) ? 'number' : /REAL|DOUB|FLOA|DEC|NUM/i.test(c.type) ? 'decimal' : /DATE|TIME/i.test(c.type) || /date|_on$/i.test(c.name) ? 'date' : /mail/i.test(c.name) ? 'email' : /TEXT/i.test(c.type) && /desc|note|message|body|content|address/i.test(c.name) ? 'textarea' : 'text');
  const draw = () => {
    const pick = known.find((k) => `${k.f}:${k.t.name}` === st.from); let code = ''; let name = ''; let why = ''; if (pick) { const key = pick.t.cols.find((c) => c.pk); if (!key || !/^\w+$/.test(key.name) || pick.t.cols.filter((c) => c.pk).length > 1) why = 'This table has no single key column, so rows cannot be told apart.'; else { name = pick.t.name; code = crudPhp({ table: name, key: key.name, db: pick.f, cols: pick.t.cols.filter((c) => c !== key).map((c) => ({ name: c.name, type: kind(c), need: c.need && c.dflt === null })) }); } } else { const ok = st.fields.filter((f) => f.label.trim()); name = id(st.table); const names = ok.map((f) => id(f.label)); if (!ok.length) why = 'Add at least one field.'; else if (new Set(names).size !== names.length || names.includes('id')) why = 'Every field needs a name of its own. id is made by itself.'; else code = crudPhp({ table: name, key: 'id', db: 'data.db', make: true, cols: ok.map((f) => ({ name: id(f.label), type: f.type, need: f.need })) }); }
    clear(box, h('p', null, 'Makes one page that lists, adds, changes, finds and deletes the rows of a table.'), known.length ? h('div', { class: 'chips' }, chip('New table', !pick, () => { st.from = 'new'; draw(); }), known.map((k) => chip(k.t.name, pick === k, () => { st.from = `${k.f}:${k.t.name}`; draw(); }))) : null, pick ? h('p', { class: 'muted' }, `${pick.f}: ${pick.t.cols.map((c) => c.name).join(', ')}`) : [h('label', { class: 'field' }, h('span', null, 'Name of the table'), h('input', { type: 'text', class: 'mono', value: st.table, autocapitalize: 'off', onchange: (e) => { st.table = id(e.target.value); draw(); } })), rows(st, draw, COL), btn('Add a field', 'plus', () => { st.fields.push({ label: '', type: 'text', need: false }); draw(); })], why ? h('p', { class: 'bad-text' }, why) : null, code ? [h('div', { class: 'row' }, btn('Make the page', 'check', async () => { await ide.addFile(free(ide, `${id(name)}.php`), code, true); await ide.run({ as: 'web' }); }, 'primary')), h('details', null, h('summary', null, 'See the code'), h('pre', { dir: 'ltr' }, code)), h('p', { class: 'muted small' }, 'The page uses prepared statements, safe output and a secret in every form.')] : null);
  }; draw();
}
