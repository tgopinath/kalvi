// Number words in all nine languages (js/numwords.js): every number 0–10,000 has a word in the right script, no two
// numbers share a word (so words → number round-trips), known values match school-book forms, big numbers use the
// Indian system, ordinals/money/time read correctly, and the place-value and unit labels in each language table
// (js/i18n-<code>.js) are exactly NUMWORDS.TERMS.   node tools/test-numwords.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['numwords.js', 'i18n.js']) vm.runInContext(fs.readFileSync('js/' + f, 'utf8'), ctx);
const { NUMWORDS: N, I18N } = ctx;
let pass = 0, fail = 0; const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const SCRIPT = { en: /^[a-z -]+$/, ta: /^[஀-௿ ]+$/, hi: /^[ऀ-ॿ ]+$/, mr: /^[ऀ-ॿ ]+$/, gu: /^[઀-૿ ]+$/, bn: /^[ঀ-৿ ]+$/, te: /^[ఀ-౿ ]+$/, kn: /^[ಀ-೿ ]+$/, ml: /^[ഀ-ൿ ]+$/ };
const LANGS = Object.keys(SCRIPT);
ok(JSON.stringify(N.LANGS.slice().sort()) === JSON.stringify(LANGS.slice().sort()), 'NUMWORDS covers the nine languages');
// the ten world languages (js/i18n.js WORLD) show numbers as digits, so they need no number words
ok(LANGS.every(l => I18N.LANGS.includes(l)) && I18N.LANGS.length === LANGS.length + 10, 'I18N has the nine languages and the ten world languages');
for (const t of ['hi', 'mr', 'gu', 'bn']) ok(N.TABLES[t].length === 100 && new Set(N.TABLES[t]).size === 100, `${t}: 0–99 table has 100 distinct words`);

// ---------- 0–10,000: script, no gaps, round trip ----------
for (const l of LANGS) {
  const back = new Map(); let bad = 0, dup = 0;
  for (let n = 0; n <= 10000; n++) {
    const w = N.words(n, l);
    if (!w || /undefined|NaN|_|\s\s|^\s|\s$/.test(w) || !SCRIPT[l].test(w)) { if (bad++ < 3) console.log('  bad word', l, n, JSON.stringify(w)); }
    if (back.has(w)) { if (dup++ < 3) console.log('  same word', l, n, back.get(w), w); } else back.set(w, n);
  }
  ok(!bad, `${l}: 0–10,000 all well-formed in their script (${bad} bad)`);
  ok(!dup, `${l}: 0–10,000 all distinct (${dup} clashes)`);
  let rt = 0; for (let n = 0; n <= 10000; n++) if (back.get(N.words(n, l)) !== n) rt++;
  ok(!rt, `${l}: words → number → words round trip for 0–10,000`);
  // larger numbers: lakhs and crores, distinct and well-formed
  const big = [12345, 99999, 100000, 100001, 250000, 999999, 1000000, 1234567, 10000000, 12345678, 999999999];
  const bw = big.map(n => N.words(n, l));
  ok(bw.every(w => SCRIPT[l].test(w)) && new Set(bw).size === big.length, `${l}: lakhs and crores well-formed and distinct`);
  ok(I18N.numWord(7, l) === N.words(7, l) && I18N.numWord(1234, l) === N.words(1234, l), `${l}: I18N.numWord uses the generator`);
}

// ---------- compositional checks for languages that write numbers as separate words ----------
for (const l of ['en', 'hi', 'mr', 'gu', 'bn', 'te', 'kn']) {
  let bad = 0;
  for (let k = 1; k <= 9; k++) for (const r of [1, 7, 23, 99, 405]) { const w = N.words(k * 1000 + r, l); if (!w.endsWith(N.words(r, l))) bad++; }
  ok(!bad, `${l}: thousands + rest ends with the word for the rest`);
}

// ---------- known values (school-book forms) ----------
const KNOWN = {
  en: { 0: 'zero', 13: 'thirteen', 21: 'twenty-one', 105: 'one hundred and five', 999: 'nine hundred and ninety-nine', 1000: 'one thousand', 2500: 'two thousand five hundred', 10000: 'ten thousand', 100000: 'one lakh', 250000: 'two lakh fifty thousand', 10000000: 'one crore' },
  hi: { 0: 'शून्य', 5: 'पाँच', 11: 'ग्यारह', 19: 'उन्नीस', 25: 'पच्चीस', 29: 'उनतीस', 49: 'उनचास', 51: 'इक्यावन', 67: 'सड़सठ', 78: 'अठहत्तर', 89: 'नवासी', 99: 'निन्यानबे', 100: 'एक सौ', 101: 'एक सौ एक', 450: 'चार सौ पचास', 1000: 'एक हज़ार', 2024: 'दो हज़ार चौबीस', 10000: 'दस हज़ार', 100000: 'एक लाख', 10000000: 'एक करोड़' },
  mr: { 2: 'दोन', 9: 'नऊ', 10: 'दहा', 19: 'एकोणीस', 33: 'तेहेतीस', 50: 'पन्नास', 64: 'चौसष्ठ', 80: 'ऐंशी', 99: 'नव्याण्णव', 100: 'शंभर', 101: 'एकशे एक', 200: 'दोनशे', 500: 'पाचशे', 1000: 'एक हजार', 100000: 'एक लाख', 10000000: 'एक कोटी' },
  gu: { 2: 'બે', 12: 'બાર', 18: 'અઢાર', 25: 'પચ્ચીસ', 40: 'ચાલીસ', 50: 'પચાસ', 70: 'સિત્તેર', 90: 'નેવું', 99: 'નવ્વાણું', 100: 'એકસો', 200: 'બસો', 350: 'ત્રણસો પચાસ', 1000: 'એક હજાર', 100000: 'એક લાખ', 10000000: 'એક કરોડ' },
  bn: { 2: 'দুই', 6: 'ছয়', 14: 'চোদ্দো', 20: 'কুড়ি', 25: 'পঁচিশ', 30: 'ত্রিশ', 50: 'পঞ্চাশ', 75: 'পঁচাত্তর', 99: 'নিরানব্বই', 100: 'একশো', 200: 'দুশো', 1000: 'এক হাজার', 100000: 'এক লক্ষ', 10000000: 'এক কোটি' },
  ta: { 0: 'பூஜ்ஜியம்', 10: 'பத்து', 12: 'பன்னிரண்டு', 20: 'இருபது', 21: 'இருபத்தொன்று', 23: 'இருபத்துமூன்று', 25: 'இருபத்தைந்து', 50: 'ஐம்பது', 90: 'தொண்ணூறு', 99: 'தொண்ணூற்றொன்பது', 100: 'நூறு', 101: 'நூற்றொன்று', 110: 'நூற்றுப்பத்து', 200: 'இருநூறு', 500: 'ஐந்நூறு', 900: 'தொள்ளாயிரம்', 1000: 'ஆயிரம்', 2000: 'இரண்டாயிரம்', 3000: 'மூவாயிரம்', 10000: 'பத்தாயிரம்', 11000: 'பதினோராயிரம்', 100000: 'ஒரு இலட்சம்', 10000000: 'ஒரு கோடி' },
  te: { 0: 'సున్నా', 1: 'ఒకటి', 11: 'పదకొండు', 15: 'పదిహేను', 19: 'పందొమ్మిది', 20: 'ఇరవై', 21: 'ఇరవై ఒకటి', 50: 'యాభై', 90: 'తొంభై', 100: 'వంద', 101: 'నూట ఒకటి', 200: 'రెండు వందలు', 250: 'రెండు వందల యాభై', 1000: 'వెయ్యి', 2000: 'రెండు వేలు', 2500: 'రెండు వేల ఐదు వందలు', 100000: 'ఒక లక్ష', 10000000: 'ఒక కోటి' },
  kn: { 0: 'ಸೊನ್ನೆ', 9: 'ಒಂಬತ್ತು', 12: 'ಹನ್ನೆರಡು', 19: 'ಹತ್ತೊಂಬತ್ತು', 20: 'ಇಪ್ಪತ್ತು', 21: 'ಇಪ್ಪತ್ತೊಂದು', 25: 'ಇಪ್ಪತ್ತೈದು', 30: 'ಮೂವತ್ತು', 99: 'ತೊಂಬತ್ತೊಂಬತ್ತು', 100: 'ನೂರು', 200: 'ಇನ್ನೂರು', 500: 'ಐನೂರು', 1000: 'ಒಂದು ಸಾವಿರ', 100000: 'ಒಂದು ಲಕ್ಷ', 10000000: 'ಒಂದು ಕೋಟಿ' },
  ml: { 0: 'പൂജ്യം', 9: 'ഒൻപത്', 12: 'പന്ത്രണ്ട്', 20: 'ഇരുപത്', 21: 'ഇരുപത്തിയൊന്ന്', 22: 'ഇരുപത്തിരണ്ട്', 25: 'ഇരുപത്തിയഞ്ച്', 50: 'അൻപത്', 90: 'തൊണ്ണൂറ്', 99: 'തൊണ്ണൂറ്റിയൊൻപത്', 100: 'നൂറ്', 101: 'നൂറ്റിയൊന്ന്', 500: 'അഞ്ഞൂറ്', 900: 'തൊള്ളായിരം', 1000: 'ആയിരം', 2000: 'രണ്ടായിരം', 3000: 'മൂവായിരം', 5000: 'അയ്യായിരം', 10000: 'പതിനായിരം', 100000: 'ഒരു ലക്ഷം', 10000000: 'ഒരു കോടി' },
};
for (const [l, kv] of Object.entries(KNOWN)) { let bad = []; for (const [n, w] of Object.entries(kv)) if (N.words(+n, l) !== w) bad.push(`${n}: ${N.words(+n, l)} ≠ ${w}`); ok(!bad.length, `${l}: ${Object.keys(kv).length} known values` + (bad.length ? ' — ' + bad.join('; ') : '')); }
ok(KNOWN.ta && N.words(15, 'ta') === I18N.NUM_TA[15] && N.words(20, 'hi') === I18N.NUM_HI[20], 'generator agrees with the old Tamil and Hindi lists');

// ---------- ordinals, money, time ----------
const ORD3 = { en: 'third', hi: 'तीसरा', mr: 'तिसरा', gu: 'ત્રીજો', bn: 'তৃতীয়', ta: 'மூன்றாம்', te: 'మూడవ', kn: 'ಮೂರನೆಯ', ml: 'മൂന്നാം' };
for (const l of LANGS) {
  const o = [...Array(10)].map((_, i) => N.ordinal(i + 1, l));
  ok(new Set(o).size === 10 && o.every(x => x && !/undefined/.test(x)) && N.ordinal(3, l) === ORD3[l], `${l}: ordinals 1–10 distinct, 3rd = ${ORD3[l]}`);
  ok(/^12/.test(N.ordinal(12, l)) && N.ordinal(12, l) !== '12', `${l}: ordinal 12 has a suffix (${N.ordinal(12, l)})`);
  const m = N.money(25, 50, l), c = N.clock(3, 30, l), c0 = N.clock(7, 0, l);
  ok(m.includes(N.words(25, l)) && m.includes(N.words(50, l)) && (l === 'en' || m.includes(N.TERMS[l].rupee) && m.includes(N.TERMS[l].paise)), `${l}: ₹25.50 reads "${m}"`);
  ok(c.includes(N.words(3, l)) && c.includes(N.words(30, l)) && c0.includes(N.words(7, l)), `${l}: 3:30 reads "${c}", 7:00 reads "${c0}"`);
}
ok(N.ordinal(11, 'en') === '11th' && N.ordinal(22, 'en') === '22nd' && N.ordinal(13, 'en') === '13th', 'English ordinal suffixes');

// ---------- place-value and unit labels in the language tables match TERMS ----------
const KEYS = { Ones: 'ones', Tens: 'tens', Hundreds: 'hundreds', Thousands: 'thousands', 'Ten thousands': 'tenThousands', Lakhs: 'lakhs', cm: 'cm', g: 'g', kg: 'kg', mL: 'mL', L: 'L' };
for (const l of ['hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu']) {
  vm.runInContext(fs.readFileSync(`js/i18n-${l}.js`, 'utf8'), ctx);
  const T = I18N.T[l], bad = Object.entries(KEYS).filter(([k, f]) => k in T && T[k] !== N.TERMS[l][f]).map(([k, f]) => `${k}: ${T[k]} ≠ ${N.TERMS[l][f]}`);
  ok(!bad.length, `${l}: place-value and unit labels match NUMWORDS.TERMS` + (bad.length ? ' — ' + bad.join('; ') : ''));
  ok(Object.keys(N.TERMS[l]).length === 18 && Object.values(N.TERMS[l]).every(Boolean), `${l}: 18 maths terms`);
  // a number-word line keeps both the English word and the child's own-language word
  ok(/\{en\}/.test(T['{n} is “{en}” in English and “{ta}” in Tamil.']) && /\{ta\}/.test(T['{n} is “{en}” in English and “{ta}” in Tamil.']), `${l}: number-word lesson line keeps {en} and {ta}`);
  I18N.lang = l; ok(I18N.t('nav.maths') === T['Maths'] && SCRIPT[l].test(I18N.t('nav.maths').replace(/[^\p{L}\p{M} ]/gu, '')), `${l}: t() returns ${l} in ${l} mode`);
}
I18N.lang = 'en';
console.log(`${pass} passed, ${fail} failed`); if (fail) process.exitCode = 1;
