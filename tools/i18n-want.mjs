// The set of English strings that need a translation in every Indian language: every [en, ta] pair whose second
// string is Tamil, in the I18N tree (js/i18n.js plus modules that call I18N.add) and anywhere else in js/.
// Returns { ctx, want } where ctx is a vm context with I18N loaded (no language tables yet).
import fs from 'node:fs'; import vm from 'node:vm'; import { tamilPairs } from './i18n-pairs.mjs';
export const isPair = v => Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'string');
export function loadI18N(dir = 'js') {
  const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !/^i18n-[a-z]{2}\.js$/.test(f));
  vm.runInContext(fs.readFileSync(dir + '/i18n.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(dir + '/videos-data.js', 'utf8'), ctx); ctx.X = ctx.VID_DATA?.EXPLAINERS || []; ctx.C = ctx.VID_DATA?.CLIPS || [];
  for (const f of files) { if (f === 'i18n.js') continue; const src = fs.readFileSync(dir + '/' + f, 'utf8'); for (const m of src.matchAll(/I18N\.add\((\{[\s\S]*?\})\s*\);?\s*\n/g)) { try { vm.runInContext('I18N.add(' + m[1] + ')', ctx); } catch {} } }
  return { ctx, files };
}
export function wantedStrings(dir = 'js') {
  const { ctx, files } = loadI18N(dir), L = ctx.I18N.L, tree = [];
  (function walk(o) { for (const v of Object.values(o)) { if (isPair(v)) { if (/[஀-௿]/.test(v[1]) && !/[஀-௿]/.test(v[0])) tree.push(v[0]); } else if (v && typeof v === 'object') walk(v); } })(L);
  return { ctx, files, want: new Set([...tree, ...tamilPairs(dir).map(p => p.en)]) };
}
// load one language table file (js/i18n-xx.js) into ctx; returns the table
export function loadTable(ctx, code, dir = 'js') { vm.runInContext(fs.readFileSync(`${dir}/i18n-${code}.js`, 'utf8'), ctx); return ctx.I18N.T?.[code] || (code === 'hi' ? ctx.I18N.HI : {}); }
