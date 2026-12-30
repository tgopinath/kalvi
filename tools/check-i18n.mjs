// Checks i18n: every leaf is an [en, ta] pair with Tamil text, every literal t('key') used in js/ exists, and every
// string that has Tamil also has Hindi in js/i18n-hi.js (same placeholders). Exits 1 if any Hindi is missing.
import fs from 'node:fs'; import vm from 'node:vm'; import { tamilPairs } from './i18n-pairs.mjs';
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
const files = fs.readdirSync('js').filter(f => f.endsWith('.js') && f !== 'i18n-hi.js');
vm.runInContext(fs.readFileSync('js/i18n.js', 'utf8'), ctx);
// videos.js builds part of its string table from its data file (X = explainers, C = clips); give it that data
vm.runInContext(fs.readFileSync('js/videos-data.js', 'utf8'), ctx); ctx.X = ctx.VID_DATA?.EXPLAINERS || []; ctx.C = ctx.VID_DATA?.CLIPS || [];
// modules that register their own strings with I18N.add(...) — evaluate just those calls
for (const f of files) { const src = fs.readFileSync('js/' + f, 'utf8'); for (const m of src.matchAll(/I18N\.add\((\{[\s\S]*?\})\s*\);?\s*\n/g)) { if (f === 'i18n.js') continue; try { vm.runInContext('I18N.add(' + m[1] + ')', ctx); } catch {} } }
const L = ctx.I18N.L, bad = [], noTa = [];
const isPair = v => Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'string');
(function walk(o, p) { for (const [k, v] of Object.entries(o)) { const q = p ? p + '.' + k : k; if (isPair(v)) { if (!v[1]) bad.push(q); else if (!/[஀-௿]/.test(v[1]) && /[a-z]{3}/i.test(v[0]) && v[0] !== v[1] && !/^[A-Z]+$/.test(v[0])) noTa.push(q + ' = ' + v[1]); } else if (Array.isArray(v)) v.forEach((x, i) => x && typeof x === 'object' && walk(isPair(x) ? { [i]: x } : x, q + '.' + i)); else if (v && typeof v === 'object') walk(v, q); } })(L, '');
const get = k => k.split('.').reduce((o, x) => o?.[x], L), missing = new Set();
// every literal key used in code must exist. A key glued to a variable (t('m.nc.fr.' + f), t('draw.ta.w' + i)) is a prefix:
// it must be the start of at least one real key. Comment lines are skipped.
const paths = []; (function walk(o, p) { for (const [k, v] of Object.entries(o)) { const q = p ? p + '.' + k : k; paths.push(q); if (v && typeof v === 'object' && !isPair(v)) walk(v, q); } })(L, '');
for (const f of files) { const src = fs.readFileSync('js/' + f, 'utf8').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
  for (const m of src.matchAll(/\bt\('([a-zA-Z0-9_.]+)'(\s*\+)?/g)) { const k = m[1]; if (m[2] ? !paths.some(p => p.startsWith(k) && p.length > k.length) : get(k) == null) missing.add(f + ': ' + k + (m[2] ? '…' : '')); } }
console.log('empty Tamil:', bad.length, bad.slice(0, 20)); console.log('Tamil looks untranslated:', noTa.length, noTa.slice(0, 30)); console.log('missing keys:', missing.size, [...missing].slice(0, 40));

// ---- Hindi: no missing keys against Tamil ----
vm.runInContext(fs.readFileSync('js/i18n-hi.js', 'utf8'), ctx);
const HI = ctx.I18N.HI, hiMissing = [], hiPh = [], ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
const treePairs = []; (function walk(o) { for (const v of Object.values(o)) { if (isPair(v)) { if (/[஀-௿]/.test(v[1]) && !/[஀-௿]/.test(v[0])) treePairs.push(v[0]); } else if (v && typeof v === 'object') walk(v); } })(L);
const want = new Set([...treePairs, ...tamilPairs('js').map(p => p.en)]);
for (const en of want) { const hi = HI[en]; if (!hi) hiMissing.push(en); else if (ph(en) !== ph(hi)) hiPh.push(en); }
console.log(`Hindi: ${want.size - hiMissing.length} of ${want.size} Tamil-translated strings have Hindi`); console.log('Hindi missing:', hiMissing.length, hiMissing.slice(0, 20)); console.log('Hindi placeholders differ:', hiPh.length, hiPh.slice(0, 20));
if (hiMissing.length || hiPh.length) process.exitCode = 1;
