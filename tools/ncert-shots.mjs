// Screenshots of the NCERT chapter activities (js/maths-ncert.js) at 360×640 and 768×1024, portrait, in Chrome.
//   python3 tools/serve.py 5330 &   then   node tools/ncert-shots.mjs   → .work/shots/ncert/*.png
// Each question is opened, a wrong-or-right answer is given, and the page is captured twice: the question, then the
// lesson card. It also taps the tower-ordering question in order and fails on any page error or horizontal overflow.
// Playwright is not a dependency of this static site: set PLAYWRIGHT to a folder that has node_modules/playwright.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const PW = process.env.PLAYWRIGHT || '/Users/gopi-4423/Documents/Office/uxbench';
const { chromium } = createRequire(path.join(PW, 'package.json'))('playwright');
const B = process.env.KALVI_URL || 'http://localhost:5330/', out = '.work/shots/ncert'; fs.mkdirSync(out, { recursive: true });
const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
const prof = (lang, age) => JSON.stringify({ profiles: [{ id: 'nc', name: 'Anu', band: age >= 7 ? 'older' : 'young', age, color: '#0c7777', lang, created: 1, updated: 1, subjects: { maths: { skills: {}, review: {}, lessons: {} }, english: { skills: {}, review: {}, lessons: {} }, science: { skills: {}, review: {}, lessons: {} }, world: { skills: {}, review: {}, lessons: {} } }, days: {}, sessions: [], settings: { rate: .9 }, extras: { stickers: 99 } }], current: 'nc', updated: 1 });
// [name, skill, level, seed, age]
const Q = [
  ['sort-col', 'm.sort', 1, 3, 3], ['sort-match', 'm.sort', 3, 5, 5], ['order-towers', 'm.order', 2, 4, 4], ['order-nums', 'm.order', 3, 2, 8],
  ['ribbons', 'm.longshort', 1, 2, 3], ['plants', 'm.longshort', 2, 6, 5], ['ribbons-grid', 'm.longshort', 4, 3, 8],
  ['balance-tilt', 'm.balance', 1, 4, 3], ['balance-cubes', 'm.balance', 2, 2, 6], ['balance-two', 'm.balance', 3, 7, 8],
  ['weigh-bag', 'm.weigh', 1, 6, 9], ['weigh-word', 'm.weigh', 3, 2, 10], ['cap-glasses', 'm.capacity', 1, 3, 8], ['cap-jug', 'm.capacity', 2, 1, 9],
  ['day-part', 'm.daytime', 1, 2, 3], ['day-longer', 'm.daytime', 2, 2, 6], ['day-week', 'm.daytime', 3, 4, 6],
  ['cal-month', 'm.calendar', 1, 3, 7], ['cal-grid', 'm.calendar', 3, 5, 8], ['cal-count', 'm.calendar', 3, 9, 9],
  ['sortcount', 'm.sortcount', 2, 2, 6], ['tally-read', 'm.tally', 1, 4, 7], ['tally-pick', 'm.tally', 2, 3, 7], ['tally-table', 'm.tally', 3, 2, 8],
  ['picto', 'm.pictograph', 3, 3, 10], ['picto-1', 'm.pictograph', 1, 2, 6], ['bars', 'm.bargraph', 3, 4, 9], ['bars-10', 'm.bargraph', 4, 2, 10],
  ['lines-dir', 'm.lines', 2, 3, 7], ['lines-letter', 'm.lines', 3, 5, 7], ['area-l', 'm.area', 3, 2, 10], ['area-rect', 'm.area', 4, 2, 10], ['perim', 'm.area', 2, 4, 10],
  ['lakh-digit', 'm.lakh', 1, 3, 10], ['lakh-big', 'm.lakh', 3, 2, 10],
];
const PAGES = [['topic-sort', '#/t/maths/sort', 3], ['topic-time', '#/t/maths/time', 6], ['topic-weigh', '#/t/maths/weigh', 8], ['topic-data', '#/t/maths/data', 8], ['curriculum', '#/curriculum', 10], ['maths', '#/s/maths', 8]];
const SIZES = [[360, 640], [768, 1024]], LANGS = (process.env.LANGS || 'en').split(',');
const browser = await chromium.launch({ channel: 'chrome' }); const errs = []; let n = 0;
for (const lang of LANGS) for (const [w, h] of SIZES) {
  const shoot = async (name, age, go) => {
    if (only && !only.test(name)) return;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const pg = await ctx.newPage(); const tag = `${name}-${lang}-${w}`;
    pg.on('pageerror', e => errs.push(`${tag}: ${e.message}`)); pg.on('console', m => m.type() === 'error' && !/404|favicon|Failed to load resource|net::|baniantree/i.test(m.text()) && errs.push(`${tag}: ${m.text()}`));
    await pg.addInitScript(p => { localStorage.setItem('kalvi.v1', p[0]); localStorage.setItem('kalvi.lang', p[1]); localStorage.setItem('kalvi.mani', 'off'); }, [prof(lang, age), lang]);
    await pg.goto(B + '#/'); await pg.waitForTimeout(900);
    await go(pg, tag); await ctx.close(); n++;
  };
  for (const [name, skill, lvl, seed, age] of Q) await shoot(name, age, async (pg, tag) => {
    await pg.evaluate(([skill, lvl, seed]) => Engine.start({ items: [{ skill, lvl, seed }], title: t('m.topic.' + Engine.SK[skill].topic + '.title'), subject: 'maths', back: '#/' }), [skill, lvl, seed]);
    await pg.waitForTimeout(900);
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 1) errs.push(`${tag}: page is ${over}px wider than the screen`);
    await pg.screenshot({ path: `${out}/${tag}-q.png`, fullPage: true });
    // answer: tap in order for the ordering task, else the first choice or a typed number
    await pg.evaluate(() => { const picks = [...document.querySelectorAll('.nc-pick')]; if (picks.length) { const v = b => +(b.getAttribute('aria-label').match(/\d+/) || [0])[0]; picks.sort((a, b) => v(a) - v(b)).forEach(b => b.click()); }
      else if (document.querySelector('.choice')) document.querySelector('.choice').click(); else document.querySelector('.numpad [data-k="1"]')?.click(); });
    await pg.waitForTimeout(150);
    if (/order/.test(tag)) await pg.screenshot({ path: `${out}/${tag}-picked.png`, fullPage: true });
    await pg.evaluate(() => document.querySelector('.checkbtn:not([disabled])')?.click()); await pg.waitForTimeout(3600);
    const over2 = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over2 > 1) errs.push(`${tag}: lesson card is ${over2}px wider than the screen`);
    await pg.screenshot({ path: `${out}/${tag}-card.png`, fullPage: true });
  });
  for (const [name, hash, age] of PAGES) await shoot(name, age, async (pg, tag) => {
    await pg.evaluate(h => { location.hash = h; }, hash); await pg.waitForTimeout(1000);
    if (name === 'curriculum') await pg.evaluate(() => document.querySelectorAll('details.cm-class').forEach(d => { d.open = d.dataset.age === '3' || d.dataset.age === '10'; }));
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 1) errs.push(`${tag}: page is ${over}px wider than the screen`);
    await pg.screenshot({ path: `${out}/${tag}.png`, fullPage: true });
    if (name.startsWith('topic-')) { const steps = await pg.evaluate(() => document.querySelectorAll('.lesson-rail button').length);
      for (let i = 1; i < steps; i++) { await pg.evaluate(k => document.querySelectorAll('.lesson-rail button')[k].click(), i); await pg.waitForTimeout(300); await pg.evaluate(() => document.querySelector('.widget button')?.click()); await pg.waitForTimeout(200);
        await pg.screenshot({ path: `${out}/${tag}-step${i + 1}.png`, clip: await pg.evaluate(() => { const r = document.querySelector('.lesson').getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: innerWidth, height: Math.min(r.height, 1400) }; }) }); } }
  });
}
await browser.close();
console.log(`${n} screens captured in ${out}`); console.log(errs.length ? errs.join('\n') : 'no page errors, no horizontal overflow'); if (errs.length) process.exit(1);
