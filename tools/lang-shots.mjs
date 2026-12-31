// Nine-language layout check in Chrome: for every language, the home page, a lesson page, a maths practice question
// and its lesson card, a science quiz and the Grown-ups progress page are opened at 360×740 and 768×1024, and the run
// fails on any page error, horizontal page overflow or text that spills out of its box. It also saves the three
// review screenshots: a Malayalam lesson, a Bengali quiz and the language picker.
//   python3 tools/serve.py 5330 &   then   node tools/lang-shots.mjs [outDir]      (default .work/shots/langs)
// Playwright is not a dependency of this static site: set PLAYWRIGHT to a folder that has node_modules/playwright.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const PW = process.env.PLAYWRIGHT || '/Users/gopi-4423/Documents/Office/uxbench';
const { chromium } = createRequire(path.join(PW, 'package.json'))('playwright');
const B = process.env.KALVI_URL || 'http://localhost:5330/', out = process.argv[2] || '.work/shots/langs'; fs.mkdirSync(out, { recursive: true });
const LANGS = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu'];
const prof = (age) => JSON.stringify({ profiles: [{ id: 'lg', name: 'Anu', band: age >= 7 ? 'older' : 'young', age, color: '#0c7777', created: 1, updated: 1, subjects: { maths: { skills: { 'm.add10': { lvl: 2, m: .6, n: 9, ok: 6, run: 0, miss: 0 } }, review: {}, lessons: {} }, english: { skills: {}, review: {}, lessons: {} }, science: { skills: {}, review: {}, lessons: {} }, world: { skills: {}, review: {}, lessons: {} } }, days: { '2026-12-28': 5 }, sessions: [{ subject: 'maths', topic: 'add', mode: 'topic', n: 8, right: 6, ms: 300000, date: '2026-12-28', at: 1 }], settings: { rate: .9 }, extras: { stickers: 99 } }], current: 'lg', updated: 1 });
const PAGES = [
  ['home', '#/', null],
  ['lesson', '#/t/maths/place', null],
  ['practice', '#/', `Engine.start({items:[{skill:'m.make10',lvl:1,seed:11}],title:t('m.topic.add.title'),subject:'maths',back:'#/'})`],
  ['card', '#/', `Engine.start({items:[{skill:'m.make10',lvl:1,seed:11}],title:t('m.topic.add.title'),subject:'maths',back:'#/'}); await sleep(400); document.querySelector('.numpad [data-k="1"]')?.click(); document.querySelector('.checkbtn')?.click(); await sleep(700)`],
  ['quiz', '#/', `SCIENCE.quizGame.start(Store.current())`],
  ['science', '#/t/science/magnets', null],
  ['progress', '#/progress', null],
];
// text that spills out of its own box or off the screen (skips things inside horizontal scrollers and hidden nodes)
const CHECK = () => {
  const W = innerWidth, bad = [];
  if (document.documentElement.scrollWidth > W + 1) bad.push(`page is ${document.documentElement.scrollWidth}px wide`);
  const scroller = el => { for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') return true; } return false; };
  for (const el of document.querySelectorAll('main *, .topbar *, .k-dialog *')) {
    if (!el.offsetParent || !el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const r = el.getBoundingClientRect(); if (!r.width || scroller(el)) continue;
    const cs = getComputedStyle(el);
    if (r.right > W + 1 || r.left < -1) bad.push(`off screen: <${el.tagName.toLowerCase()} class="${el.className}"> “${el.textContent.trim().slice(0, 40)}”`);
    else if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== 'visible' && el.clientWidth > 0 && cs.textOverflow !== 'ellipsis') bad.push(`clipped: <${el.tagName.toLowerCase()} class="${el.className}"> “${el.textContent.trim().slice(0, 40)}”`);
  }
  return bad.slice(0, 6);
};
const browser = await chromium.launch({ channel: 'chrome' }); const problems = [], errors = [];
async function open(lang, size, hash, js, age = 7) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1, colorScheme: 'light' }); const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`${lang} ${hash}: ${e.message}`)); page.on('console', m => m.type() === 'error' && !/favicon|404|Failed to load resource/.test(m.text()) && errors.push(`${lang} ${hash}: ${m.text()}`));
  await page.addInitScript(([p, l]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', 1); localStorage.setItem('kalvi.v1', p); localStorage.setItem('kalvi.lang', l); } }, [prof(age), lang]);
  await page.goto(B + hash); await page.waitForTimeout(900);
  if (js) { await page.evaluate(`(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); ${js} })()`); await page.waitForTimeout(900); }
  await page.evaluate(() => { document.getElementById('guide')?.remove(); document.querySelector('.sticker-modal')?.remove(); document.fonts?.ready; });
  await page.waitForTimeout(300);
  return { ctx, page };
}
for (const size of [{ width: 360, height: 740 }, { width: 768, height: 1024 }]) for (const lang of LANGS) for (const [name, hash, js] of PAGES) {
  let ctx;
  try {
    const o = await open(lang, size, hash, js); ctx = o.ctx;
    const bad = await o.page.evaluate(CHECK); if (bad.length) problems.push(`${lang} ${name} ${size.width}px: ${bad.join(' | ')}`);
    if (size.width === 360 && ['ml', 'bn'].includes(lang)) await o.page.screenshot({ path: path.join(out, `${name}-${lang}-360.png`), fullPage: true, timeout: 90000 });
  } catch (e) { errors.push(`${lang} ${name} ${size.width}px: ${e.message.split('\n')[0]}`); }
  await ctx?.close();
}
// the three review screenshots at 360 px
{ const { ctx, page } = await open('ml', { width: 360, height: 740 }, '#/t/maths/place', null); await page.screenshot({ path: path.join(out, 'review-lesson-malayalam-360.png'), fullPage: true, timeout: 90000 }); await ctx.close(); }
{ const { ctx, page } = await open('bn', { width: 360, height: 740 }, '#/', `SCIENCE.quizGame.start(Store.current())`); await page.screenshot({ path: path.join(out, 'review-quiz-bengali-360.png'), fullPage: true, timeout: 90000 }); await ctx.close(); }
{ const { ctx, page } = await open('en', { width: 360, height: 740 }, '#/', `document.querySelector('#langBtn').click(); await sleep(300)`);
  const bad = await page.evaluate(CHECK); if (bad.length) problems.push(`language picker 360px: ${bad.join(' | ')}`);
  await page.screenshot({ path: path.join(out, 'review-language-picker-360.png'), timeout: 90000 });
  // pick Malayalam from the picker and confirm the app switches, loads its table and draws Malayalam with the Noto face
  // (the picker itself shows every script, so the other faces load there too; elsewhere a face loads only for its script)
  await page.click('.lang-item[data-l="ml"]'); await page.waitForTimeout(1200);
  const st = await page.evaluate(async () => { await document.fonts.ready; return { lang: document.documentElement.lang, nav: document.querySelector('#nav a[href="#/s/maths"] span')?.textContent, font: [...document.fonts].filter(f => f.family.includes('Malayalam') && f.status === 'loaded').length, other: [...document.fonts].filter(f => /Telugu|Kannada|Bengali|Gujarati/.test(f.family) && f.status === 'loaded').length }; });
  if (st.lang !== 'ml' || !/[ഀ-ൿ]/.test(st.nav || '') || !st.font) problems.push('picker → Malayalam: ' + JSON.stringify(st)); else console.log('picker → Malayalam OK', JSON.stringify(st));
  await ctx.close(); }
await browser.close();
console.log(problems.length ? 'LAYOUT PROBLEMS:\n' + problems.join('\n') : 'no overflow in any language at 360 and 768 px');
console.log(errors.length ? 'PAGE ERRORS:\n' + [...new Set(errors)].slice(0, 20).join('\n') : 'no page errors');
console.log('screenshots in', out);
if (problems.length || errors.length) process.exitCode = 1;
