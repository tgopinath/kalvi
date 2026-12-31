// Shared by the i18n checks: every English/Tamil pair written in js/ — ['en', 'ta'] arrays and { en, ta } objects —
// where the second string is Tamil. Returns [{ en, ta, file }], one per distinct English string.
import fs from 'node:fs';
const S = `'(?:[^'\\\\\\n]|\\\\.)*'|"(?:[^"\\\\\\n]|\\\\.)*"|\`(?:[^\`\\\\]|\\\\.)*\``;
const RES = [new RegExp(`\\[\\s*(${S})\\s*,\\s*(${S})\\s*\\]`, 'g'), new RegExp(`\\ben\\s*:\\s*(${S})\\s*,\\s*ta\\s*:\\s*(${S})`, 'g')];
const unq = s => { if (s[0] === '`') return s.slice(1, -1); try { return JSON.parse(s[0] === "'" ? '"' + s.slice(1, -1).replace(/\\'/g, "'").replace(/"/g, '\\"') + '"' : s); } catch { return s.slice(1, -1); } };
const TA = /[஀-௿]/;
export function tamilPairs(dir = 'js') {
  const out = new Map();
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && !/^i18n-[a-z]{2}\.js$/.test(f))) {
    const src = fs.readFileSync(dir + '/' + f, 'utf8');
    for (const re of RES) for (const m of src.matchAll(re)) { const en = unq(m[1]), ta = unq(m[2]); if (TA.test(ta) && !TA.test(en) && !out.has(en)) out.set(en, { en, ta, file: f }); }
  }
  return [...out.values()];
}
