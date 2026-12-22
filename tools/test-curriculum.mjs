// Tests for the curriculum map and the Hindi strings. node tools/test-curriculum.mjs  (exit 1 on any failure)
// 1. every activity id in js/curriculum.js is a real skill registered somewhere in js/
// 2. the map is well formed: Pre-KG to Class 5, chapter counts match the NCERT books, every label has a string
// 3. Hindi has no missing keys against Tamil: every string translated to Tamil has Hindi with the same placeholders
import fs from 'node:fs'; import vm from 'node:vm'; import { tamilPairs } from './i18n-pairs.mjs';
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; if (!c || process.argv.includes('-v')) console.log((c ? 'PASS ' : 'FAIL ') + m); };
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/i18n.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('js/curriculum.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('js/i18n-hi.js', 'utf8'), ctx);
const files = fs.readdirSync('js').filter(f => f.endsWith('.js') && f !== 'i18n-hi.js');
for (const f of files) { if (f === 'i18n.js' || f === 'curriculum.js') continue; for (const m of fs.readFileSync('js/' + f, 'utf8').matchAll(/I18N\.add\((\{[\s\S]*?\})\s*\);?\s*\n/g)) { try { vm.runInContext('I18N.add(' + m[1] + ')', ctx); } catch {} } }
const { CLASSES, ACT_IDS, coverage, nameKey } = ctx.CURRICULUM, I18N = ctx.I18N;
const get = k => k.split('.').reduce((o, x) => o?.[x], I18N.L), isPair = v => Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'string');

// ---- 1. skill ids registered in the source ----
const SK = new Set();
for (const f of files) {
  const src = fs.readFileSync('js/' + f, 'utf8');
  for (const m of src.matchAll(/\bid:\s*'([a-z]+\.[A-Za-z0-9]+)'\s*,[^\n]{0,160}?\bname:/g)) SK.add(m[1]);
  if (/id: 'cd\.' \+ c/.test(src)) { const g1 = src.slice(src.indexOf('const G1 = {')); for (const m of g1.slice(0, g1.indexOf('\n  };')).matchAll(/^ {4}(\w+)\(r\)/gm)) SK.add('cd.' + m[1]); }
}
for (const m of fs.readFileSync('js/app.js', 'utf8').matchAll(/MEMORY\?\.game\('(\w+)'\)/g)) SK.add('mem.' + m[1]);
ok(SK.size > 80, `found ${SK.size} registered skills`);
for (const id of ACT_IDS) { ok(SK.has(id), `activity ${id} exists`); ok(isPair(get(nameKey(id))), `activity ${id} has a name string (${nameKey(id)})`); }

// ---- 2. shape of the map ----
ok(JSON.stringify(CLASSES.map(c => c.age)) === '[3,4,5,6,7,8,9,10]', 'classes are Pre-KG, LKG, UKG, Class 1 to 5');
const COUNTS = { 6: 13, 7: 11, 8: 14, 9: 14, 10: 15 };   // chapters in Joyful Mathematics 1, 2 and Maths Mela 3, 4, 5
for (const c of CLASSES) {
  if (c.ncf) ok(!c.book && c.chapters.every(x => !x.title && /^C-8\.\d+$/.test(x.n)), `age ${c.age}: NCF-FS CG-8 topics`);
  else { ok(c.chapters.length === COUNTS[c.age], `age ${c.age}: ${c.chapters.length} chapters (NCERT ${COUNTS[c.age]})`); ok(c.chapters.every((x, i) => x.n === i + 1 && x.title), `age ${c.age}: chapters numbered 1..n with titles`); ok(/^https:\/\/ncert\.nic\.in\//.test(c.url) && c.year >= 2023, `age ${c.age}: current NCERT book with source link`); }
  for (const x of c.chapters) {
    ok(isPair(get('cmap.t.' + x.topic)), `age ${c.age} ${x.n}: topic string cmap.t.${x.topic}`);
    ok(!x.part || x.acts.length, `age ${c.age} ${x.n}: "partly covered" only when there are activities`);
    if (x.part && x.part !== 'part') ok(isPair(get('cmap.note.' + x.part)), `age ${c.age} ${x.n}: note cmap.note.${x.part}`);
    ok(new Set(x.acts).size === x.acts.length, `age ${c.age} ${x.n}: no repeated activity`);
  }
}
const cov = coverage();
console.log(`Coverage: ${cov.withActs} of ${cov.chapters} chapters have activities (${cov.full} fully, ${cov.withActs - cov.full} partly), ${cov.soon} coming soon; ${ACT_IDS.length} distinct activities used.`);

// ---- 3. Hindi vs Tamil ----
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
const want = new Set(tamilPairs('js').map(p => p.en));
(function walk(o) { for (const v of Object.values(o)) { if (isPair(v)) { if (/[஀-௿]/.test(v[1]) && !/[஀-௿]/.test(v[0])) want.add(v[0]); } else if (v && typeof v === 'object') walk(v); } })(I18N.L);
const missing = [...want].filter(en => !I18N.HI[en]), badPh = [...want].filter(en => I18N.HI[en] && ph(en) !== ph(I18N.HI[en]));
ok(!missing.length, `Hindi has every Tamil-translated string (${want.size - missing.length}/${want.size})${missing.length ? ': ' + missing.slice(0, 10).join(' | ') : ''}`);
ok(!badPh.length, `Hindi keeps every {placeholder}${badPh.length ? ': ' + badPh.slice(0, 10).join(' | ') : ''}`);
const deva = [...want].filter(en => /[\u0900-\u097F]/.test(I18N.HI[en] || '')).length;
ok(deva / want.size > .97, `Hindi strings are in Devanagari (${deva}/${want.size}; the rest are English words being taught, names or symbols)`);
ok(Object.values(I18N.HI).every(h => !/[\u0B80-\u0BFF]/.test(h)), 'no Tamil script inside Hindi');
// the picker: t() and loc() return Hindi, numbers words exist, unknown strings fall back to English
I18N.lang = 'hi'; ok(I18N.t('nav.maths') === I18N.HI['Maths'] && /[ऀ-ॿ]/.test(I18N.t('nav.maths')), 't() returns Hindi in Hindi mode');
ok(I18N.pick(['Not in the table zz', 'தமிழ்']) === 'Not in the table zz', 'missing Hindi falls back to English');
ok(I18N.numWord(5) === 'पाँच', 'Hindi number words');
I18N.lang = 'ta'; ok(I18N.t('nav.maths') === 'கணக்கு', 'Tamil unchanged'); I18N.lang = 'en'; ok(I18N.t('nav.maths') === 'Maths', 'English unchanged');
console.log(`${pass} passed, ${fail} failed`); if (fail) process.exit(1);
