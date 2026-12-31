// End-to-end test of Play with friends in Chrome against the Firebase emulators (never live; auth 9411, database 9410).
//   sh tools/friends-e2e.sh [outDir]      (starts the auth + database emulators with the stand-in rules + our block)
// Three devices (separate browser contexts, 360×740): a teacher makes a class group; two children turn online play on
// with the grown-up gate and join with the code; child 1 makes a group challenge; child 2 (in Hindi) plays it (7 of 10);
// child 1 plays it too (10 of 10); then the challenge board and the group board are checked on every device.
// Fails on any page error, horizontal overflow at 360 px or 768 px, or a board that does not update.
// Playwright is not a dependency of this static site: set PLAYWRIGHT to a folder that has node_modules/playwright.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
const PW = process.env.PLAYWRIGHT || '/Users/gopi-4423/Documents/Office/uxbench';
const { chromium } = createRequire(path.join(PW, 'package.json'))('playwright');
const PORT = +(process.env.PORT || 5341), AUTH = 9411, DBP = 9410, B = `http://localhost:${PORT}/?emu=${AUTH},${DBP}`, out = process.argv[2] || '.work/shots/friends';
fs.mkdirSync(out, { recursive: true });
const server = spawn('python3', ['tools/serve.py', String(PORT)], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const errors = [];
const ok = (c, m) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };

const prof = (id, name, age) => JSON.stringify({ profiles: [{ id, name, band: age >= 7 ? 'older' : 'young', age, color: '#0c7777', created: 1, updated: 1, subjects: { maths: { skills: {}, review: {}, lessons: {} }, english: { skills: {}, review: {}, lessons: {} }, science: { skills: {}, review: {}, lessons: {} }, world: { skills: {}, review: {}, lessons: {} } }, days: {}, sessions: [], settings: { rate: .9 }, extras: { stickers: 0, guides: { maths: 1, topic: 1, english: 1, science: 1, world: 1 } } }], current: id, updated: 1 });
async function device(browser, who, { id, name, age, lang = 'en', width = 360, height = 740 }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale: 'en-IN' });
  await ctx.addInitScript(([db, l]) => { if (!localStorage.getItem('kalvi.v1')) { localStorage.setItem('kalvi.v1', db); localStorage.setItem('kalvi.lang', l); localStorage.setItem('kalvi.sound', '0'); } }, [prof(id, name, age), lang]);
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`${who}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|baniantree|Failed to load resource/.test(m.text())) errors.push(`${who} console: ${m.text()}`); });
  page.who = who; return page;
}
async function shot(page, name) {
  await sleep(350);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(over <= 1, `${page.who} ${name}: no horizontal overflow at ${page.viewportSize().width} px (${over})`);
  await page.screenshot({ path: path.join(out, name + '.png'), fullPage: true });
}
async function go(page, hash) { if (page.url() === B + hash) await page.reload(); else await page.goto(B + hash); await page.waitForSelector('#main > *'); await sleep(300); }
// the grown-up gate (page or dialog): read the sum and answer it
async function passGate(page) {
  await page.waitForSelector('#frGateIn, #gateIn');
  const txt = await page.evaluate(() => (document.querySelector('.fr-sum') || document.querySelector('.gatecard h1')).textContent);
  const [a, b] = txt.match(/\d+/g).map(Number);
  const inp = await page.$('#frGateIn') ? '#frGateIn' : '#gateIn';
  await page.fill(inp, String(a + b)); await page.press(inp, 'Enter'); await sleep(400);
}
// answer the current question right or wrong (number pad, choices or true/false)
async function answer(page, right) {
  await page.waitForSelector('.checkbtn');
  const q = await page.evaluate(() => { const q = Engine.round.q; return { kind: q.kind, answer: q.answer, vals: (q.choices || []).map(c => c.v), key: q.key }; });
  if (q.kind === 'num') { const v = String(right ? q.answer : q.answer + 1); for (const d of v) await page.click(`.numpad [data-k="${d}"]`); }
  else { const i = q.vals.findIndex(v => (v === q.answer) === right); await page.click(`.choice[data-i="${i}"]`); }
  await page.click('.checkbtn'); await page.waitForSelector('.nextbtn'); return q;
}
async function playRound(page, nRight, shots = {}) {
  const keys = [];
  for (let i = 0; i < 10; i++) {
    if (i === 0 && shots.q) await shot(page, shots.q);
    const q = await answer(page, i < nRight); keys.push(q.key + '=' + q.answer);
    if (i === 0 && shots.card) await shot(page, shots.card);
    await page.click('.nextbtn'); await sleep(150);
  }
  await page.waitForSelector('.summary'); return keys;
}
const codeOn = page => page.evaluate(() => document.querySelector('.fr-bigcode')?.textContent.trim());

try {
  const browser = await chromium.launch({ channel: 'chrome' });
  const T = await device(browser, 'teacher', { id: 'tch', name: 'Ravi', age: 8 });
  const A = await device(browser, 'child1', { id: 'anu', name: 'Anu', age: 7 });
  const K = await device(browser, 'child2', { id: 'bala', name: 'Bala', age: 9, lang: 'hi' });

  // ---- teacher: Grown-ups, turn on, make a class group
  await go(T, '#/parent'); await passGate(T);
  await T.waitForSelector('#frOnSw'); ok(!(await T.isChecked('#frOnSw')), 'online play is off by default');
  await T.evaluate(() => document.querySelector('#friendsCard').scrollIntoView()); await shot(T, '01-grownups-off');
  await T.check('#frOnSw'); await sleep(300); await T.evaluate(() => document.querySelector('#friendsCard').scrollIntoView());
  await shot(T, '02-grownups-on');
  await go(T, '#/friends/newgroup'); await T.waitForSelector('#frMakeGrp'); await shot(T, '03-make-group');
  await T.click('#frMakeGrp'); await T.waitForSelector('.fr-bigcode', { timeout: 15000 });
  const G = await codeOn(T); ok(/^[A-HJ-NP-Z]{7}$/.test(G || ''), `teacher made group ${G}`);
  await shot(T, '04-group-owner-new');

  // ---- child 1: online is off, a grown-up turns it on; join the group with the code
  await go(A, '#/friends'); ok(await A.isVisible('#frOn'), 'child sees "Ask a grown-up" while online is off');
  await shot(A, '05-friends-off');
  await A.click('#frOn'); await A.waitForSelector('#frGateIn'); await shot(A, '06-gate');
  await passGate(A); await A.waitForSelector('#frCodeIn'); await shot(A, '07-friends-hub');
  const nickA = await A.evaluate(() => document.querySelector('.fr-nickname').textContent);
  await A.fill('#frCodeIn', G.toLowerCase()); await A.press('#frCodeIn', 'Enter');
  await A.waitForSelector('#frJoin', { timeout: 15000 }); await shot(A, '08-join-group');
  await A.click('#frJoin'); await A.waitForSelector('.fr-goal', { timeout: 15000 });
  ok((await A.textContent('.fr-board')).includes(nickA), `child 1 (${nickA}) is on the group board`);

  // ---- child 1 makes a challenge for the group (Maths, Addition, Class 2)
  await A.click(`a[href="#/friends/new/${G}"]`); await A.waitForSelector('#frCreate');
  await A.click('[data-tp="add"]'); await sleep(200);
  ok(await A.evaluate(g => document.querySelector('#frGrp')?.value === g, G), 'the group is picked for the challenge');
  await shot(A, '09-make-challenge');
  await A.click('#frCreate'); await A.waitForSelector('.fr-bigcode', { timeout: 15000 });
  const C = await codeOn(A); ok(/^[A-HJ-NP-Z]{6}$/.test(C || ''), `child 1 made challenge ${C}`);
  ok((await A.textContent('#frCh')).includes(await A.evaluate(() => t('fr.boardNone'))), 'new challenge board is empty');
  await shot(A, '10-challenge-share');
  const planA = await A.evaluate(async ([c, p]) => { const r = await fetch(`http://127.0.0.1:${p}/kv_ch/${c}/meta/q.json?ns=demo-kalvi-default-rtdb&auth=${encodeURIComponent(FRIENDS.state.id)}`); const q = await r.json(); return FRIENDS.parseQ(q).map(i => { const x = Engine.build(i, { age: 7 }); return `${i.skill}|${i.lvl}|${i.seed}=${x.answer}`; }); }, [C, DBP]);
  ok(planA.length === 10, 'challenge holds 10 seeded items');

  // ---- child 2 (Hindi): turn on, join the group from its link, play the group challenge
  await go(K, `#/friends/g/${G}`); ok(await K.isVisible('#frOn'), 'child 2 sees the off page first');
  await K.click('#frOn'); await passGate(K); await K.waitForSelector('#frJoin', { timeout: 15000 });
  const nickK = await K.evaluate(() => document.querySelector('.fr-join b:last-of-type').textContent);
  await K.click('#frJoin'); await K.waitForSelector('.fr-goal', { timeout: 15000 });
  ok(await K.isVisible(`a[href="#/friends/c/${C}"]`), 'child 2 sees the group challenge');
  await shot(K, '11-group-child2-hi');
  await K.click(`a[href="#/friends/c/${C}"]`); await K.waitForSelector('#frPlay', { timeout: 15000 });
  await shot(K, '12-challenge-child2-hi');
  await K.click('#frPlay');
  const keysK = await playRound(K, 7, { q: '13-question-hi', card: '14-lesson-card-hi' });
  ok(JSON.stringify(keysK) === JSON.stringify(planA), 'child 2 got the same 10 questions and answers (Hindi) as the plan (English)');
  await shot(K, '15-summary-hi');
  await sleep(1200); await K.click('.summary a.k-btn-primary'); await K.waitForSelector('.fr-done', { timeout: 15000 });
  ok((await K.textContent('.fr-done')).match(/7/), 'child 2 sees 7 of 10');
  ok((await K.$$('.fr-board li')).length === 1, 'board has child 2');
  await shot(K, '16-board-after-child2-hi');

  // ---- child 1 plays it too (all right), board updates on both devices
  await go(A, `#/friends/c/${C}`); await A.waitForSelector('.fr-board', { timeout: 15000 });
  ok((await A.textContent('.fr-board')).includes(await A.evaluate(([a, b]) => FRIENDS.nick(a, b), await K.evaluate(() => { const k = FRIENDS.kid(Store.current()); return [k.a, k.b]; }))), 'child 1 sees child 2 on the board (in English)');
  await A.click('#frPlay'); await playRound(A, 10);
  await sleep(1200); await A.click('.summary a.k-btn-primary'); await A.waitForSelector('.fr-done', { timeout: 15000 });
  const rowsA = await A.$$eval('.fr-board li', ls => ls.map(l => [l.querySelector('.fr-who').textContent, l.querySelectorAll('.star.on').length]));
  ok(rowsA.length === 2 && rowsA[0][1] === 3 && rowsA[1][1] === 2 && rowsA[0][0].includes(nickA), `board order: 3 stars then 2 stars ${JSON.stringify(rowsA)}`);
  await shot(A, '17-board-both');
  await go(K, `#/friends/c/${C}`); await K.waitForSelector('.fr-board', { timeout: 15000 });
  ok((await K.$$('.fr-board li')).length === 2, 'child 2 sees both results after reload');
  ok(!(await K.isVisible('#frPlay')), 'child 2 cannot play the same challenge again');

  // ---- weekly group board: both children pushed their questions (debounced ~4 s after the round)
  await sleep(6500);
  await go(T, `#/friends/g/${G}`); await T.waitForSelector('.fr-goal', { timeout: 15000 });
  const tRows = await T.$$eval('.fr-board li', ls => ls.map(l => l.querySelector('.fr-n').textContent));
  const tot = await T.textContent('.fr-goal');
  ok(tRows.length === 2 && tRows.every(x => /10/.test(x)), `group board shows 10 questions for each child ${JSON.stringify(tRows)}`);
  ok(/20/.test(tot) && /500/.test(tot), 'group goal bar: 20 of 500');
  await shot(T, '18-group-owner-board');
  await go(A, `#/friends/g/${G}`); await A.waitForSelector('.fr-goal', { timeout: 15000 }); await shot(A, '19-group-child1');
  await go(K, '#/friends'); await K.waitForSelector('#frGroups li .fr-bar', { timeout: 15000 }); await shot(K, '20-hub-child2-hi');

  // ---- owner changes the goal; a child cannot see owner controls
  ok(!(await A.isVisible('#frSetGoal')) && await T.isVisible('#frSetGoal'), 'only the owner sees the grown-up controls');
  await T.selectOption('#frGoal', '1000'); await T.click('#frSetGoal'); ok(await T.isVisible('#frGateIn'), 'changing the goal asks the grown-up gate again after a reload'); await passGate(T); await T.waitForFunction(() => /1000/.test(document.querySelector('.fr-goal')?.textContent || ''), null, { timeout: 15000 });
  ok(true, 'owner changed the goal to 1000');

  // ---- tablet width
  const Tab = await device(browser, 'tablet', { id: 'tab', name: 'Mira', age: 6, width: 768, height: 1024 });
  await go(Tab, '#/friends'); await shot(Tab, '21-friends-off-768');
  await go(Tab, '#/quests'); await shot(Tab, '22-quests-768');
  await go(A, '#/quests'); await shot(A, '23-quests-link');

  ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 5).join(' | ') : ''));
  await browser.close();
} catch (e) { fail++; console.log('FAIL ' + (e.stack || e)); }
finally { server.kill(); }
console.log(`friends e2e: ${pass} passed, ${fail} failed · screenshots in ${out}`);
process.exit(fail ? 1 : 0);
