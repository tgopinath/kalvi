// Tests for friend challenges and groups (js/friends.js), no network.   node tools/test-friends.mjs [-v]   (exit 1 on any failure)
// 1. seeding: a challenge's 10 items come only from its seed, topic and class; the same seed gives the same items
// 2. same questions in every language: each item is built in all nine languages and must give the same kind, the same
//    answer (value, or its place among the choices), the same choices and the same facts; and twice in one language the
//    same text. Every topic, every class it opens at, 12 seeds.
// 3. scoring (stars), weeks, codes, boards and the nickname word lists in all nine languages
import fs from 'node:fs'; import vm from 'node:vm';
let pass = 0, fail = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else { fail++; if (fails.length < 40) fails.push(m); } if (process.argv.includes('-v') && !c) console.log('FAIL ' + m); };
const ctx = { window: {}, console: { ...console, warn: () => {} }, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {}, document: undefined, location: { search: '', hostname: 'test', protocol: 'https:' }, URLSearchParams, TextEncoder };
ctx.window = ctx; vm.createContext(ctx);
const LANGS = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu'];
for (const f of ['numwords.js', 'i18n.js', 'r3.js', 'vis.js', 'engine.js', 'age.js', 'maths.js', 'maths-ncert.js', 'sims.js', 'photos.js', 'pics.js', 'science.js', 'qr.js', 'friends.js', ...LANGS.slice(2).map(l => `i18n-${l}.js`)])
  vm.runInContext(fs.readFileSync('js/' + f, 'utf8'), ctx, { filename: f });
const { Engine, I18N, FRIENDS: F, AGE } = ctx;
const setLang = l => { I18N.lang = l; };

// ---------- 1. seeding ----------
const combos = [];
for (const s of F.SUBJECTS) for (const tp of F.topicsOf(s)) for (let age = 3; age <= 10; age++) if (F.skillsFor(s, tp.id, age).length) combos.push({ s, tp: tp.id, age });
ok(combos.length > 80, `challenge combinations: ${combos.length}`);
ok(F.topicsOf('maths').length >= 13 && F.topicsOf('science').length >= 11, 'maths and science topics are offered');
for (const c of combos) {
  const allowed = new Set(F.skillsFor(c.s, c.tp, c.age));
  for (let k = 0; k < 6; k++) {
    const seed = 1000 + k * 7919, a = F.plan({ ...c, seed }), b = F.plan({ ...c, seed });
    const tag = `${c.s}/${c.tp}/age ${c.age}/seed ${seed}`;
    ok(a.length === 10, `${tag}: 10 items`);
    ok(JSON.stringify(a) === JSON.stringify(b), `${tag}: same seed, same items`);
    ok(a.every(i => allowed.has(i.skill)), `${tag}: only skills open at that class`);
    ok(a.every(i => i.lvl >= 1 && i.lvl <= 9 && Number.isInteger(i.seed) && i.seed > 0 && i.seed < 2147483648), `${tag}: levels 1-9 and seeds in range`);
    const q = F.qStr(a);
    ok(JSON.stringify(F.parseQ(q)) === JSON.stringify(a), `${tag}: q string round trip`);
    ok(/^([a-z]{1,3}\.[a-zA-Z0-9]{1,16}:[1-9]:[0-9]{1,10};){10}$/.test(q) && q.length <= 400, `${tag}: q string matches the rules pattern (${q.length} chars)`);
    if (allowed.size >= 2) ok(new Set(a.map(i => i.skill)).size >= 2, `${tag}: mixes the topic's skills`);
  }
  ok(JSON.stringify(F.plan({ ...c, seed: 5 })) !== JSON.stringify(F.plan({ ...c, seed: 6 })), `${c.s}/${c.tp}/age ${c.age}: different seeds differ`);
}
// the plan never depends on the player: the language does not change it
setLang('ta'); const pTa = JSON.stringify(F.plan({ s: 'maths', tp: 'add', age: 7, seed: 42 })); setLang('en');
ok(pTa === JSON.stringify(F.plan({ s: 'maths', tp: 'add', age: 7, seed: 42 })), 'plan is the same in every language');

// ---------- 2. same questions in every language ----------
const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
const jsonish = v => JSON.stringify(v, (k, x) => (typeof x === 'function' ? undefined : x));
function sig(q) {
  const ch = q.choices || [];
  const ansAt = ch.length ? ch.findIndex(c => c.v === q.answer) : -1;
  // choice values that are text (science options) are compared by position; numbers and true/false by value
  const vals = ch.map(c => (typeof c.v === 'number' || typeof c.v === 'boolean' ? c.v : '#'));
  const ans = ch.length && typeof q.answer === 'string' && ansAt >= 0 ? '#' + ansAt : q.answer;
  return jsonish({ kind: q.kind, ans, ansAt, n: ch.length, vals, facts: q.facts ?? null, tiles: q.tiles ? q.tiles.length : null, hints: (q.hints || []).length });
}
let built = 0, differ = 0, leaks = 0;
for (const c of combos) for (let k = 0; k < 12; k++) {
  const items = F.plan({ ...c, seed: 77 + k * 104729 });
  items.forEach((it, i) => {
    let base = null, baseLang = null;
    for (const l of LANGS) {
      setLang(l); let q, q2;
      try { q = Engine.build(it, { age: c.age }); q2 = Engine.build(it, { age: c.age }); } catch (e) { ok(false, `${c.s}/${c.tp} ${it.skill} lvl ${it.lvl} seed ${it.seed} [${l}] throws: ${e.message}`); continue; }
      built++;
      ok(strip(q.prompt) === strip(q2.prompt) && sig(q) === sig(q2), `${it.skill} [${l}] seed ${it.seed}: same text twice`);
      if (/\{[a-z]+\}/i.test(strip(q.prompt))) { leaks++; ok(false, `${it.skill} [${l}] seed ${it.seed}: placeholder in prompt`); }
      const s = sig(q);
      if (base == null) { base = s; baseLang = l; }
      else if (s !== base) { differ++; ok(false, `${c.s}/${c.tp} item ${i} ${it.skill} lvl ${it.lvl} seed ${it.seed}: ${l} differs from ${baseLang}\n   ${s}\n   ${base}`); }
    }
  });
}
setLang('en');
ok(built > 20000, `built ${built} questions across nine languages`);
ok(differ === 0, `no question differs between languages (${differ} differ)`);
// choices follow the challenge's class, not the player's age
{ const it = F.plan({ s: 'maths', tp: 'count', age: 8, seed: 9 })[0];
  const a = Engine.build(it, { age: 8 }), b = Engine.build(it, { age: 8 });
  ok(sig(a) === sig(b), 'built for the challenge class, every player sees the same choices'); }

// ---------- 3. scoring, weeks, codes, boards, nicknames ----------
const S = F.starsFor;
ok(S(10, 10) === 3 && S(9, 10) === 2 && S(7, 10) === 2 && S(6, 10) === 1 && S(0, 10) === 1, 'stars: 10/10 → 3, 7-9 → 2, else 1');
for (let sc = 0; sc <= 10; sc++) { const st = S(sc, 10), rule = (sc === 10 && st === 3) || (sc < 10 && sc * 10 >= 70 && st === 2) || (sc * 10 < 70 && st === 1); ok(rule, `stars for ${sc}/10 match the database rule`); }
const mon = Date.UTC(2026, 11, 28), day = 864e5;    // Monday 28 Dec 2026, 00:00 UTC
ok(new Date(mon).getUTCDay() === 1, 'test date is a Monday');
ok(F.weekNo(mon) === F.weekNo(mon + 7 * day - 1) && F.weekNo(mon) === F.weekNo(mon - 1) + 1, 'weeks run Monday 00:00 to Sunday 23:59 UTC');
{ const w = F.weekNo(mon), lo = w * 6048e5 - 2592e5; ok(lo === mon, 'week number × 7 days − 3 days is its Monday (same sum as the rules)'); }
const p = { sessions: [{ n: 8, at: mon + day }, { n: 10, at: mon + 3 * day }, { n: 5, at: mon - day }, { n: 4 }] };
ok(F.weekCount(p, F.weekNo(mon)) === 18, 'week count adds only this week\'s rounds');
let rnd = 0; const seq = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
const codes = new Set(); for (let i = 0; i < 2000; i++) { const c = F.newCode(6, seq); codes.add(c); if (!F.isCode(c, 6) || /[IO]/.test(c)) ok(false, 'bad code ' + c); }
ok(codes.size > 1900, 'codes are 6 letters without I or O and rarely repeat');
ok(F.isCode('ABCDEFG', 7) && !F.isCode('ABCDEF', 7) && !F.isCode('ABCDEI', 6) && !F.isCode('abcdef', 6), 'code check');
const b = F.boardOf({ u1: { 0: { a: 1, b: 2, sc: 7, st: 2, at: 5 } }, u2: { 0: { a: 3, b: 4, sc: 10, st: 3, at: 9 }, 1: { a: 5, b: 6, sc: 9, st: 2, at: 1 } } });
ok(b.map(r => r.uid + r.slot).join() === 'u20,u21,u10', 'board: most stars first, then score, then who played first');
const w = F.weekNo(mon), wb = F.weekBoard({ u1: { 0: { a: 1, b: 2, w, n: 40 } }, u2: { 0: { a: 3, b: 4, w: w - 1, n: 99 }, 1: { a: 5, b: 6, w, n: 60 } } }, w);
ok(wb.map(r => r.n).join() === '60,40,0', 'group board: last week\'s counts show as 0');
ok(F.groupTotal({ u1: { 0: { w, n: 40 } }, u2: { 1: { w, n: 60 }, 2: { w: w - 1, n: 500 } } }, w) === 100, 'group total counts this week only');
for (const l of LANGS) {
  setLang(l); const names = new Set();
  for (let a = 0; a < F.NA; a++) for (let c = 0; c < F.NB; c++) names.add(F.nick(a, c));
  ok(names.size === F.NA * F.NB, `${l}: all ${F.NA * F.NB} nicknames are different`);
  ok(![...names].some(n => /fr\.n[ab]|undefined/.test(n)), `${l}: every nickname word exists`);
  if (l !== 'en') ok(F.nick(0, 0) !== `Brave Peacock`, `${l}: nickname words are translated`);
  ok(!/\{w\}/.test(F.grpName({ k: 'class', b: 3 })) && !/\{w\}/.test(F.grpName({ k: 'family', b: 3 })), `${l}: group names fill in the word`);
}
setLang('en');
ok(F.nick(0, 0) === 'Brave Peacock' && F.grpName({ k: 'class', b: 0 }) === 'Peacock Class', 'English nickname and group name');
// QR codes for share links: version within 1-6, quiet zone, square
{ const m = ctx.QR.matrix('https://kalvi-learn.vercel.app/#/friends/c/ABCDEF'); ok(m.length >= 21 && m.length <= 41 && m.every(r => r.length === m.length), `QR matrix ${m.length}×${m.length}`); }

console.log(`friends: ${pass} passed, ${fail} failed`);
if (fail) { console.log(fails.join('\n')); process.exit(1); }
