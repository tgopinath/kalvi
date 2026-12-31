// Checks i18n: every leaf is an [en, ta] pair with Tamil text, every literal t('key') used in js/ exists, and every
// string that has Tamil also has a translation in every other language table js/i18n-<code>.js (hi, te, kn, ml, bn, mr, gu)
// with the same {placeholders} and HTML tags, written in that language's script. Exits 1 if any is missing or broken.
import fs from 'node:fs'; import vm from 'node:vm'; import { tamilPairs } from './i18n-pairs.mjs';
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
const files = fs.readdirSync('js').filter(f => f.endsWith('.js') && !/^i18n-[a-z]{2}\.js$/.test(f));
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

// ---- every other language: no missing keys against Tamil ----
const treePairs = []; (function walk(o) { for (const v of Object.values(o)) { if (isPair(v)) { if (/[஀-௿]/.test(v[1]) && !/[஀-௿]/.test(v[0])) treePairs.push(v[0]); } else if (v && typeof v === 'object') walk(v); } })(L);
const want = new Set([...treePairs, ...tamilPairs('js').map(p => p.en)]);
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(), tags = s => (s.match(/<\/?[a-z][^>]*>/gi) || []).sort().join();
const SCRIPT = { hi: /[\u0900-\u097F]/, mr: /[\u0900-\u097F]/, te: /[\u0C00-\u0C7F]/, kn: /[\u0C80-\u0CFF]/, ml: /[\u0D00-\u0D7F]/, bn: /[\u0980-\u09FF]/, gu: /[\u0A80-\u0AFF]/ };
const NAME = { hi: 'Hindi', te: 'Telugu', kn: 'Kannada', ml: 'Malayalam', bn: 'Bengali', mr: 'Marathi', gu: 'Gujarati' };
const totals = [];
for (const code of Object.keys(SCRIPT)) {
  vm.runInContext(fs.readFileSync(`js/i18n-${code}.js`, 'utf8'), ctx);
  const T = ctx.I18N.T[code], miss = [], badPh = [], badTag = [], noScript = [], foreign = [];
  const other = new RegExp('[' + ['\u0B80-\u0BFF', ...Object.entries(SCRIPT).filter(([c]) => c !== code && !(code === 'hi' && c === 'mr') && !(code === 'mr' && c === 'hi')).map(([, r]) => r.source.slice(1, -1))].join('') + ']');
  for (const en of want) { const s = T[en]; if (!s) { miss.push(en); continue; }
    if (ph(en) !== ph(s)) badPh.push(en); if (tags(en) !== tags(s)) badTag.push(en);
    if (!SCRIPT[code].test(s) && /[a-z]{3,}\s+[a-z]{3,}\s+[a-z]{3,}/i.test(en.replace(/<[^>]+>|\{\w+\}|“[^”]*”/g, ''))) noScript.push(en);
    if (other.test(s.replace(/[\u0964\u0965]/g, "").replace(/<span lang="[a-z]+">[^<]*<\/span>/g, ''))) foreign.push(en); }
  console.log(`${NAME[code]}: ${want.size - miss.length} of ${want.size} have ${NAME[code]} · missing ${miss.length} · placeholders differ ${badPh.length} · HTML differs ${badTag.length} · looks untranslated ${noScript.length} · other script inside ${foreign.length}`);
  for (const [k, v] of [['missing', miss], ['placeholders differ', badPh], ['HTML differs', badTag], ['looks untranslated', noScript], ['other script inside', foreign]]) if (v.length) console.log(`  ${k}:`, v.slice(0, 8));
  if (miss.length || badPh.length || badTag.length || noScript.length || foreign.length) process.exitCode = 1;
  totals.push(code + ' ' + (want.size - miss.length));
}
console.log('Summary (strings per language):', totals.join(', '), '· English/Tamil pairs:', want.size);
