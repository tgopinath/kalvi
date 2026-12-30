// Answer checker for the NCERT chapter skills in js/maths-ncert.js.   node tools/test-ncert.mjs [-v]   (exit 1 on any failure)
// For every skill, every level, both age bands, 300 seeds and all three languages it generates the question and works the
// answer out again on its own: from the picture (counting cubes, tally strokes, fruit pictures, grid cells, bar heights,
// calendar cells, weights) or from the numbers in the question, using its own tables (real fruit weights, month lengths,
// a day-of-week formula). Then it checks the question is well formed: the answer is one of the choices exactly once,
// typed answers fit the 5-digit number pad, no {placeholder} or missing key leaks into any text, and Tamil and Hindi
// text really is Tamil and Hindi. It also checks the curriculum map: every chapter now has activities.
import fs from 'node:fs'; import vm from 'node:vm';
let pass = 0, fail = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else { fail++; if (fails.length < 40) fails.push(m); } if (process.argv.includes('-v') && !c) console.log('FAIL ' + m); };
const ctx = { window: {}, console: { ...console, warn: (...a) => { if (String(a[0]).includes('i18n missing')) ctx.missing.push(a[1]); } }, missing: [], setInterval: () => 0, document: undefined }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['i18n.js', 'r3.js', 'vis.js', 'engine.js', 'age.js', 'maths.js', 'maths-ncert.js', 'curriculum.js', 'i18n-hi.js']) vm.runInContext(fs.readFileSync('js/' + f, 'utf8'), ctx, { filename: f });
const { Engine, I18N, MATHS, CURRICULUM, AGE } = ctx;

// ---------- independent facts ----------
const GRAMS = { lemon: 60, tomato: 100, banana: 120, orange: 150, apple: 180, mango: 250 };   // typical single fruit, grams
const MINUTES = { clap: 0.05, drink: 0.5, brush: 2.5, bath: 10, lunch: 20, film: 120, school: 360, sleep: 600 };
const PARTS = ['morning', 'afternoon', 'evening', 'night'], EVENTS = ['wake', 'breakfast', 'lunch', 'play', 'dinner', 'sleep'];
const DAYS_IN = (y, m) => [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
const weekday = (y, m, d) => { const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]; if (m < 3) y -= 1; return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[m - 1] + d) % 7; };   // Sakamoto, m = 1..12, 0 = Sunday
const all = (s, re) => [...String(s).matchAll(re)];
const count = (s, re) => all(s, re).length;
const attr = (tag, a) => { const m = tag.match(new RegExp(`\\b${a}="([^"]*)"`)); return m ? m[1] : null; };
const argBest = (obj, max) => { const e = Object.entries(obj).sort((a, b) => max ? b[1] - a[1] : a[1] - b[1]); return e[0][1] !== e[1]?.[1] ? e[0][0] : null; };
const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
const TA = /[஀-௿]/, HI = /[ऀ-ॿ]/;

// ---------- recompute the answer from what the child sees ----------
function solve(id, q, lvl) {
  const f = q.facts, V = q.visual || '';
  switch (id) {
    case 'm.sort': {
      const its = q.choices.map(c => ({ shape: attr(c.vis, 'data-shape'), col: attr(c.vis, 'data-col') }));
      if (f.mode === 'match') { const tg = { shape: attr(V, 'data-shape'), col: attr(V, 'data-col') }, hits = its.map((x, i) => x.shape === tg.shape && x.col === tg.col ? i : -1).filter(i => i >= 0); return hits.length === 1 ? 'i' + hits[0] : 'ambiguous'; }
      const k = f.mode === 'col' ? 'col' : 'shape', o = f.mode === 'col' ? 'shape' : 'col';
      if (new Set(its.map(x => x[o])).size !== 1) return 'mixed';
      const odd = its.map((x, i) => its.filter(y => y[k] === x[k]).length === 1 ? i : -1).filter(i => i >= 0);
      return odd.length === 1 && new Set(its.map(x => x[k])).size === 2 ? 'i' + odd[0] : 'ambiguous';
    }
    case 'm.order': return new Set(f.vals).size === f.vals.length ? [...f.vals].sort((a, b) => f.up ? a - b : b - a).join(',') : 'dup';
    case 'm.longshort': {
      const len = {};
      if (f.kind === 'plant') for (const m of all(V, /<g class="nc-plant" data-c="(\w+)" data-top="([\d.]+)"/g)) len[m[1]] = (200 - +m[2]) / 16;
      else for (const m of all(V, /<rect class="nc-len" data-c="(\w+)"[^>]*?width="([\d.]+)"/g)) len[m[1]] = +m[2] / (f.kind === 'grid' ? 22 : 26);
      if (f.ask === 'diff') { const v = Object.values(len).sort((a, b) => b - a); return v[0] - v[1]; }
      return argBest(len, f.ask === 'max');
    }
    case 'm.balance': {
      const pans = V.split('<svg').slice(1).map(sv => { const side = {}; for (const p of sv.split('<g class="nc-pan"').slice(1)) { const s = p.match(/^ data-side="(\w)"/)[1]; side[s] = { fruit: (p.match(/counters\/(\w+)\.webp/) || [])[1], cubes: count(p.split('<g class="nc-pan"')[0], /class="nc-cube"/g) }; } return { side, tilt: +(sv.match(/tilt-(-?\d)/) || [0, 0])[1] }; });
      if (f.kind === 'tilt') { const { side, tilt } = pans[0], a = side.L.fruit, b = side.R.fruit, heavy = tilt > 0 ? b : a, light = heavy === a ? b : a;
        if ((GRAMS[heavy] > GRAMS[light]) !== true) return 'unreal'; return f.ask === 'heavy' ? heavy : light; }
      if (f.kind === 'level') { const { side, tilt } = pans[0]; return tilt === 0 ? (side.L.fruit ? side.R.cubes : side.L.cubes) : 'tilted'; }
      const w = {}; pans.forEach(p => { w[p.side.L.fruit] = p.side.R.cubes; });
      const [x, y] = Object.keys(w); if ((w[x] > w[y]) !== (GRAMS[x] > GRAMS[y])) return 'unreal';
      if (f.ask === 'diff') return Math.abs(w[x] - w[y]); return argBest(w, f.ask === 'heavy');
    }
    case 'm.weigh': {
      if (f.kind === 'bag') return all(V, /class="nc-wt" data-g="(\d+)"/g).reduce((s, m) => s + +m[1], 0);
      if (f.kind === 'kgg') return f.a * 1000 + f.b; if (f.kind === 'gkg') return f.g / 1000; if (f.kind === 'packets') return 1000 / f.p;
      if (f.kind === 'add') return f.a + f.b; if (f.kind === 'sub') return 1000 - f.b; return f.a * f.n;
    }
    case 'm.capacity': {
      if (f.kind === 'glasses') { const rows = {}; for (const part of V.split('<div class="nc-caprow"').slice(1)) rows[attr(part, 'data-k')] = count(part, /class="nc-glass"/g); return argBest(rows, f.ask === 'max'); }
      if (f.kind === 'jug') { const ticks = all(V, /class="nc-tick"[^>]*\sy="([\d.]+)"[^>]*>(\d+)</g).map(m => [+m[1] - 4, +m[2]]), [a, b] = [ticks[0], ticks[ticks.length - 1]], wy = +V.match(/class="nc-water"[^>]*\sy="([\d.]+)"/)[1];
        return Math.round(a[1] + (wy - a[0]) * (b[1] - a[1]) / (b[0] - a[0])); }
      if (f.kind === 'glassesL') return f.n * 1000 / f.c; if (f.kind === 'lToMl') return f.a * 1000 + f.b; return f.n / f.c;
    }
    case 'm.daytime': {
      if (f.kind === 'part') return PARTS[(f.i + (f.after ? 1 : 3)) % 4];
      if (f.kind === 'first') return EVENTS.indexOf(f.pair[0]) < EVENTS.indexOf(f.pair[1]) ? f.pair[0] : f.pair[1];
      if (f.kind === 'dur') { const r = Math.max(MINUTES[f.a], MINUTES[f.b]) / Math.min(MINUTES[f.a], MINUTES[f.b]); if (r < 4) return 'too close'; return argBest({ [f.a]: MINUTES[f.a], [f.b]: MINUTES[f.b] }, f.ask === 'max'); }
      return ((f.d + f.off) % 7 + 7) % 7;
    }
    case 'm.calendar': {
      if (f.kind === 'after') return (f.m + 1) % 12; if (f.kind === 'before') return (f.m + 11) % 12; if (f.kind === 'first') return 0; if (f.kind === 'last') return 11;
      if (f.kind === 'month') return DAYS_IN(2027, f.m); if (f.kind === 'week') return 7; if (f.kind === 'year') return 12;
      if (f.kind === 'weeks') return f.w * 7; if (f.kind === 'weeksDays') return f.w * 7 + f.d;
      const cells = all(V, /<g class="nc-day" data-d="(\d+)" data-col="(\d)"/g).map(m => [+m[1], +m[2]]);
      if (cells.length !== DAYS_IN(f.y, f.m) || cells.some(([d, c]) => weekday(f.y, f.m + 1, d) !== c)) return 'calendar is wrong';
      if (f.kind === 'day') return cells.find(([d]) => d === f.d)[1]; if (f.kind === 'count') return cells.filter(([, c]) => c === f.w).length;
      const below = cells.find(([d, c]) => c === cells.find(([x]) => x === f.d)[1] && d > f.d); return below ? below[0] : 'none';
    }
    case 'm.sortcount': {
      const n = {}; for (const m of all(V, /data-f="(\w+)"/g)) n[m[1]] = (n[m[1]] || 0) + 1;
      if (f.ask === 'count') return n[f.f]; if (f.ask === 'max' || f.ask === 'min') return argBest(n, f.ask === 'max');
      if (f.ask === 'diff') return n[f.a] - n[f.b]; return Object.values(n).reduce((a, b) => a + b, 0);
    }
    case 'm.tally': {
      const read = s => count(s, /class="nc-tv"/g) + count(s, /class="nc-t5"/g);
      if (f.kind === 'read') { const tv = count(V, /class="nc-tv"/g), t5 = count(V, /class="nc-t5"/g); if (tv - 4 * t5 < 0 || tv - 4 * t5 > 4) return 'bad bundles'; return read(V); }
      if (f.kind === 'pick') { const hits = q.choices.filter(c => read(c.vis) === f.n); return hits.length === 1 ? hits[0].v : 'ambiguous'; }
      const rows = {}; for (const part of V.split('<tr ').slice(1)) rows[attr(part, 'data-f')] = read(part);
      if (f.kind === 'how') return rows[f.f]; if (f.kind === 'most') return argBest(rows, true); return Object.values(rows).reduce((a, b) => a + b, 0);
    }
    case 'm.pictograph': case 'm.bargraph': {
      const v = {};
      if (id === 'm.pictograph') { const key = +V.match(/class="nc-key"[^>]*>[^<]*?(\d+)</)[1]; for (const part of V.split('<g class="nc-prow"').slice(1)) v[attr(part, 'data-f')] = count(part.split('</g>')[0], /class="nc-pic"/g) * key; }
      else { const ticks = all(V, /class="nc-tick"[^>]*\sy="([\d.]+)"[^>]*>(\d+)</g).map(m => [+m[1] - 5, +m[2]]), [a, b] = [ticks[0], ticks[ticks.length - 1]], val = y => a[1] + (y - a[0]) * (b[1] - a[1]) / (b[0] - a[0]);
        for (const m of all(V, /class="nc-bar" data-f="(\w+)"[^>]*\sy="([\d.]+)"/g)) v[m[1]] = Math.round(val(+m[2])); }
      if (f.kind === 'how') return v[f.f]; if (f.kind === 'most' || f.kind === 'least') return argBest(v, f.kind === 'most');
      if (f.kind === 'more') return v[f.a] - v[f.b]; return Object.values(v).reduce((a, b) => a + b, 0);
    }
    case 'm.lines': {
      if (f.kind === 'kind') return /class="nc-cv"/.test(V) ? 'curved' : 'straight';
      if (f.kind === 'dir') { const m = V.match(/x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/).slice(1).map(Number); return Math.abs(m[0] - m[2]) < 1e-6 ? 'standing' : Math.abs(m[1] - m[3]) < 1e-6 ? 'sleeping' : 'slanting'; }
      return count(V, f.ask === 'curved' ? /class="nc-cv"/g : /class="nc-st"/g);
    }
    case 'm.area': {
      if (f.kind === 'rectArea' || f.kind === 'rectPerim') { const [L, W] = strip(q.prompt).match(/\d+/g).map(Number); return f.kind === 'rectArea' ? L * W : 2 * (L + W); }
      const cells = new Set(all(V, /class="nc-on" data-x="(\d+)" data-y="(\d+)"/g).map(m => m[1] + ',' + m[2]));
      if (f.kind === 'area') return cells.size;
      let p = 0; for (const c of cells) { const [x, y] = c.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!cells.has(`${x + dx},${y + dy}`)) p++; } return p;
    }
    case 'm.lakh': {
      const num = s => +String(s).replace(/,/g, '');
      if (f.kind === 'digit') { const s = String(f.n); return +s[f.idx] * 10 ** (s.length - 1 - f.idx); }
      if (f.kind === 'expanded') return strip(q.prompt).match(/[\d,]+/g).map(num).reduce((a, b) => a + b, 0);
      if (f.kind === 'biggest') return Math.max(...q.choices.map(c => num(strip(c.html))));
      if (f.kind === 'inLakh') return 100000 / f.unit; return num(strip(q.prompt).match(/[\d,]{5,}/g).pop()) + 10000;
    }
  }
  return 'no solver';
}

// ---------- run ----------
const IDS = ['m.sort', 'm.order', 'm.longshort', 'm.balance', 'm.weigh', 'm.capacity', 'm.daytime', 'm.calendar', 'm.sortcount', 'm.tally', 'm.pictograph', 'm.bargraph', 'm.lines', 'm.area', 'm.lakh'];
const SEEDS = +(process.argv.find(a => /^--seeds=/.test(a))?.split('=')[1] || 300);
let questions = 0;
const textsOf = q => [q.prompt, q.answerText, ...(q.hints || []).map(h => h.text ?? h), ...(q.why?.steps || []).map(s => s.text), q.why?.rule, ...(q.choices || []).map(c => c.html), q.unit].filter(x => x != null && x !== '');
for (const id of IDS) {
  const sk = Engine.SK[id]; ok(!!sk, `${id} is registered`); if (!sk) continue;
  ok(MATHS.TOPICS.some(tp => tp.skills.includes(id) && tp.id === sk.topic), `${id} is on its topic page (${sk.topic})`);
  const lv = new Set(); for (const b of ['young', 'older']) for (let l = sk.min(b); l <= sk.max(b); l++) lv.add(l);
  const seen = new Set();
  for (const lang of ['en', 'ta', 'hi']) { I18N.lang = lang;
    for (const l of lv) for (let seed = 1; seed <= SEEDS; seed++) for (const age of [4, 8]) {
      const tag = `${id} L${l} seed ${seed} ${lang} age ${age}`; let q;
      try { q = sk.gen(l, Engine.rng(seed), { band: age < 7 ? 'young' : 'older', age, lang, seed }); } catch (e) { ok(false, `${tag}: throws ${e.message}`); continue; }
      questions++;
      const want = solve(id, q, l); if (process.env.DBG && tag.startsWith(process.env.DBG)) console.log(tag, q.answer, want, (q.visual||"").slice(0, 900));
      ok(want === q.answer, `${tag}: answer ${JSON.stringify(q.answer)} but the picture/numbers give ${JSON.stringify(want)}`);
      ok(['num', 'choice', 'custom'].includes(q.kind), `${tag}: kind ${q.kind}`);
      if (q.kind === 'num') ok(Number.isInteger(q.answer) && q.answer >= 0 && String(q.answer).length <= 5, `${tag}: typed answer ${q.answer} fits the 5-digit pad`);
      if (q.kind === 'choice') { const vs = q.choices.map(c => c.v); ok(vs.length >= 2 && new Set(vs).size === vs.length, `${tag}: distinct choices`); ok(vs.filter(v => v === q.answer).length === 1, `${tag}: answer is one of the choices`);
        ok(q.choices.every(c => c.html || c.vis || c.img), `${tag}: every choice shows something`); if (q.choices.length > 2 && !q.keepChoices) ok(true, ''); }
      if (q.kind === 'custom') ok(typeof q.mount === 'function' && typeof q.check === 'function' && q.answerText, `${tag}: custom answer has mount, check, answerText`);
      ok(q.hints?.length > 0 && q.why?.steps?.length > 0, `${tag}: has hints and a worked why`);
      const texts = textsOf(q).map(strip);
      ok(texts.every(s => !/\{\w+\}|undefined|NaN|\bm\.(nc|skill|q|y|h|w)\.|\bu\.\w+/.test(s)), `${tag}: clean text: ${texts.find(s => /\{\w+\}|undefined|NaN|\bm\.(nc|skill|q|y|h|w)\.|\bu\.\w+/.test(s))}`);
      if (lang === 'ta' && /\p{L}{2}/u.test(strip(q.prompt))) ok(TA.test(strip(q.prompt)), `${tag}: prompt is in Tamil`);
      if (lang === 'hi') ok((!/\p{L}{2}/u.test(strip(q.prompt)) || HI.test(strip(q.prompt))) && !TA.test(texts.join(' ')), `${tag}: prompt is in Hindi, no Tamil in Hindi mode`);
      if (lang === 'en') ok(!TA.test(texts.join(' ')) && !HI.test(texts.join(' ')), `${tag}: English mode is all English`);
      if (lang === 'en') { const again = sk.gen(l, Engine.rng(seed), { band: age < 7 ? 'young' : 'older', age, lang, seed }); ok(again.prompt === q.prompt && JSON.stringify(again.answer) === JSON.stringify(q.answer), `${tag}: same seed, same question`); seen.add(q.prompt + '|' + (q.visual || '') + '|' + JSON.stringify((q.choices || []).map(c => c.v)) + '|' + JSON.stringify(q.facts)); }
    }
  }
  ok(seen.size >= 20, `${id}: varied questions (${seen.size} different)`);
  I18N.lang = 'en';
}
ok(ctx.missing.length === 0, `no missing i18n keys at run time: ${[...new Set(ctx.missing)].slice(0, 5)}`);

// ---------- topics, lessons, age gates ----------
for (const id of ['sort', 'time', 'weigh', 'data', 'shapes', 'place']) {
  const tp = MATHS.TOPICS.find(x => x.id === id); ok(!!tp, `topic ${id}`); if (!tp) continue;
  const steps = tp.lesson(); ok(steps.length >= 2 && steps.every(s => s.title && s.body && typeof s.widget === 'function'), `topic ${id}: every lesson step has text and a widget (${steps.length})`);
  ok(AGE.topicMin('maths', id) >= 3, `topic ${id} has an age`);
}
ok(new Set(MATHS.TOPICS.map(x => x.id)).size === MATHS.TOPICS.length, 'no repeated maths topic');

// ---------- curriculum map: nothing left "coming soon" ----------
const chs = CURRICULUM.CLASSES.flatMap(c => c.chapters.map(x => ({ ...x, age: c.age })));
const empty = chs.filter(x => !x.acts.length);
ok(empty.length === 0, `every chapter has activities (missing: ${empty.map(x => `${x.age}:${x.n}`).join(', ')})`);
ok(CURRICULUM.coverage().soon === 0 && CURRICULUM.coverage().withActs === chs.length, `coverage ${CURRICULUM.coverage().withActs} of ${chs.length}`);
for (const x of chs) for (const a of x.acts) if (a.startsWith('m.')) ok(!!Engine.SK[a], `map activity ${a} is a real skill`);
const BY = { 3: ['sort', 'measureWords', 'timeWords'], 4: ['seriation'], 6: ['time', 'data'], 7: ['lines', 'timeCal', 'data'], 8: ['tally', 'capWeight'], 9: ['weighPour', 'data'], 10: ['large', 'weighPour', 'area', 'pictograph'] };
for (const [age, topics] of Object.entries(BY)) for (const tpc of topics) { const x = chs.find(c => c.age === +age && c.topic === tpc); ok(x && x.acts.some(a => IDS.includes(a)), `age ${age} ${tpc}: uses a new NCERT activity (${x?.acts})`); }
// every activity linked from a chapter opens for a child of that class
for (const x of chs) for (const a of x.acts) if (IDS.includes(a)) ok(AGE.allowSkill({ age: x.age }, a), `age ${x.age} ${x.topic}: ${a} is open at that age`);

console.log(`${questions} questions generated and checked.`);
if (fails.length) console.log(fails.join('\n'));
console.log(`${pass} passed, ${fail} failed`); if (fail) process.exit(1);
