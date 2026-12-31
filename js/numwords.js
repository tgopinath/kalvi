// Number words, ordinals and the fixed maths vocabulary (place value, money, time, measures) for all nine languages.
// Numbers are built by rule, not translated one by one, in the Indian system (thousand, lakh, crore), up to 99,99,99,999.
//   NUMWORDS.words(1234, 'ml')   → "ആയിരത്തി ഇരുനൂറ്റിമുപ്പത്തിനാല്"
//   NUMWORDS.ordinal(3, 'bn')    → "তৃতীয়"        NUMWORDS.TERMS.kn.hundreds → "ನೂರು"
// Hindi, Marathi, Gujarati and Bengali have an irregular word for every number below 100, so those are full tables;
// Tamil, Telugu, Kannada and Malayalam join tens and units with their sandhi rules. Tests: node tools/test-numwords.mjs.
// MACHINE-WRITTEN (December 2026): the word lists and joining rules need a check by a native speaker of each language.
(function (root) {
  const sp = s => s.trim().split(/\s+/);
  // ---------- English (Indian system) ----------
  const EN1 = sp('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen');
  const EN10 = sp('_ _ twenty thirty forty fifty sixty seventy eighty ninety');
  const en99 = n => n < 20 ? EN1[n] : EN10[Math.floor(n / 10)] + (n % 10 ? '-' + EN1[n % 10] : '');
  const en999 = n => n < 100 ? en99(n) : EN1[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + en99(n % 100) : '');

  // ---------- full 0–99 tables ----------
  const HI = sp(`शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस
    बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस
    चालीस इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ
    साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी
    अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानबे बानबे तिरानबे चौरानबे पचानबे छियानबे सत्तानबे अट्ठानबे निन्यानबे`);
  const MR = sp(`शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस
    वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहेतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस
    चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ
    साठ एकसष्ठ बासष्ठ त्रेसष्ठ चौसष्ठ पासष्ठ सहासष्ठ सदुसष्ठ अडुसष्ठ एकोणसत्तर सत्तर एक्काहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंच्याहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी
    ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्याण्णव`);
  const GU = sp(`શૂન્ય એક બે ત્રણ ચાર પાંચ છ સાત આઠ નવ દસ અગિયાર બાર તેર ચૌદ પંદર સોળ સત્તર અઢાર ઓગણીસ
    વીસ એકવીસ બાવીસ ત્રેવીસ ચોવીસ પચ્ચીસ છવ્વીસ સત્તાવીસ અઠ્ઠાવીસ ઓગણત્રીસ ત્રીસ એકત્રીસ બત્રીસ તેત્રીસ ચોત્રીસ પાંત્રીસ છત્રીસ સાડત્રીસ આડત્રીસ ઓગણચાલીસ
    ચાલીસ એકતાલીસ બેતાલીસ તેતાલીસ ચુંમાલીસ પિસ્તાલીસ છેતાલીસ સુડતાલીસ અડતાલીસ ઓગણપચાસ પચાસ એકાવન બાવન ત્રેપન ચોપન પંચાવન છપ્પન સત્તાવન અઠ્ઠાવન ઓગણસાઠ
    સાઠ એકસઠ બાસઠ ત્રેસઠ ચોસઠ પાંસઠ છાસઠ સડસઠ અડસઠ ઓગણસિત્તેર સિત્તેર એકોતેર બોતેર તોતેર ચુમોતેર પંચોતેર છોતેર સિત્યોતેર ઇઠ્યોતેર ઓગણએંસી
    એંસી એક્યાસી બ્યાસી ત્યાસી ચોર્યાસી પંચાસી છ્યાસી સિત્યાસી ઈઠ્યાસી નેવ્યાસી નેવું એકાણું બાણું ત્રાણું ચોરાણું પંચાણું છન્નું સત્તાણું અઠ્ઠાણું નવ્વાણું`);
  const BN = sp(`শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চোদ্দো পনেরো ষোলো সতেরো আঠারো উনিশ
    কুড়ি একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আঠাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ
    চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট
    ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি
    আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই`);

  // ---------- Dravidian: units, teens, tens, joined by rule ----------
  // Tamil: tens stem ends in -த்து/-ற்று; a vowel-initial unit fuses with that consonant (இருபத்து + ஒன்று → இருபத்தொன்று)
  const VSIGN = { ta: { 'அ': '', 'ஆ': 'ா', 'இ': 'ி', 'ஈ': 'ீ', 'உ': 'ு', 'ஊ': 'ூ', 'எ': 'ெ', 'ஏ': 'ே', 'ஐ': 'ை', 'ஒ': 'ொ', 'ஓ': 'ோ' },
    kn: { 'ಅ': '', 'ಆ': 'ಾ', 'ಇ': 'ಿ', 'ಈ': 'ೀ', 'ಉ': 'ು', 'ಊ': 'ೂ', 'ಎ': 'ೆ', 'ಏ': 'ೇ', 'ಐ': 'ೈ', 'ಒ': 'ೊ', 'ಓ': 'ೋ' },
    ml: { 'അ': '', 'ആ': 'ാ', 'ഇ': 'ി', 'ഈ': 'ീ', 'ഉ': 'ു', 'ഊ': 'ൂ', 'എ': 'െ', 'ഏ': 'േ', 'ഐ': 'ൈ', 'ഒ': 'ൊ', 'ഓ': 'ോ' } };
  const TA1 = sp('பூஜ்ஜியம் ஒன்று இரண்டு மூன்று நான்கு ஐந்து ஆறு ஏழு எட்டு ஒன்பது பத்து பதினொன்று பன்னிரண்டு பதின்மூன்று பதினான்கு பதினைந்து பதினாறு பதினேழு பதினெட்டு பத்தொன்பது');
  const TA10 = sp('_ _ இருபது முப்பது நாற்பது ஐம்பது அறுபது எழுபது எண்பது தொண்ணூறு');
  const TA100 = sp('_ நூறு இருநூறு முந்நூறு நானூறு ஐந்நூறு அறுநூறு எழுநூறு எண்ணூறு தொள்ளாயிரம்');
  // stem before a following number: -து → -த்து, -று → -ற்று, -ம் → -த்து
  const taStem = w => w.endsWith('று') ? w.slice(0, -2) + 'ற்று' : w.endsWith('து') ? w.slice(0, -2) + 'த்து' : w.endsWith('ம்') ? w.slice(0, -2) + 'த்து' : w;
  // stem ends in "த்து"/"ற்று" (…் + C + ு): a vowel-initial next word drops the ு and takes the vowel sign; ப/த/க/ச double
  function taJoin(stem, next) {
    const v = VSIGN.ta[next[0]];
    if (v != null) return stem.slice(0, -1) + v + next.slice(1);
    if ('பதகச'.includes(next[0])) return stem + next[0] + '்' + next;
    return stem + next;
  }
  const ta99 = n => n < 20 ? TA1[n] : n % 10 ? taJoin(taStem(TA10[Math.floor(n / 10)]), TA1[n % 10]) : TA10[n / 10];
  const ta999 = n => n < 100 ? ta99(n) : n % 100 ? taJoin(taStem(TA100[Math.floor(n / 100)]), ta99(n % 100)) : TA100[n / 100];
  function taThousand(k) {           // k × 1000 for k = 1..99
    if (k === 1) return 'ஆயிரம்'; if (k === 3) return 'மூவாயிரம்';
    const w = ta99(k);
    if (/ொன்று$/.test(w)) return w.replace(/ொன்று$/, 'ோராயிரம்');
    return w.slice(0, -1) + 'ாயிரம்';                       // every Tamil number word ends in ு: drop it, fuse ஆ
  }

  // Telugu: compounds are written as separate words (ఇరవై ఒకటి); hundreds and thousands take their combining forms
  const TE1 = sp('సున్నా ఒకటి రెండు మూడు నాలుగు ఐదు ఆరు ఏడు ఎనిమిది తొమ్మిది పది పదకొండు పన్నెండు పదమూడు పద్నాలుగు పదిహేను పదహారు పదిహేడు పద్దెనిమిది పందొమ్మిది');
  const TE10 = sp('_ _ ఇరవై ముప్పై నలభై యాభై అరవై డెబ్బై ఎనభై తొంభై');
  const te99 = n => n < 20 ? TE1[n] : TE10[Math.floor(n / 10)] + (n % 10 ? ' ' + TE1[n % 10] : '');
  const te999 = n => { const h = Math.floor(n / 100), r = n % 100; if (!h) return te99(n);
    if (h === 1) return r ? 'నూట ' + te99(r) : 'వంద';
    return TE1[h] + (r ? ' వందల ' + te99(r) : ' వందలు'); };

  // Kannada: tens end in -ತ್ತು; a vowel-initial unit takes the vowel sign (ಇಪ್ಪತ್ತೊಂದು), a consonant one joins after ್ (ಇಪ್ಪತ್ಮೂರು)
  const KN1 = sp('ಸೊನ್ನೆ ಒಂದು ಎರಡು ಮೂರು ನಾಲ್ಕು ಐದು ಆರು ಏಳು ಎಂಟು ಒಂಬತ್ತು ಹತ್ತು ಹನ್ನೊಂದು ಹನ್ನೆರಡು ಹದಿಮೂರು ಹದಿನಾಲ್ಕು ಹದಿನೈದು ಹದಿನಾರು ಹದಿನೇಳು ಹದಿನೆಂಟು ಹತ್ತೊಂಬತ್ತು');
  const KN10 = sp('_ _ ಇಪ್ಪತ್ತು ಮೂವತ್ತು ನಲವತ್ತು ಐವತ್ತು ಅರವತ್ತು ಎಪ್ಪತ್ತು ಎಂಬತ್ತು ತೊಂಬತ್ತು');
  const KN100 = sp('_ ನೂರು ಇನ್ನೂರು ಮುನ್ನೂರು ನಾನೂರು ಐನೂರು ಆರುನೂರು ಏಳುನೂರು ಎಂಟುನೂರು ಒಂಬೈನೂರು');
  function kn99(n) {
    if (n < 20) return KN1[n];
    const t = KN10[Math.floor(n / 10)], u = n % 10; if (!u) return t;
    const w = KN1[u], v = VSIGN.kn[w[0]];
    return v != null ? t.slice(0, -1) + v + w.slice(1) : t.slice(0, -3) + '್' + w;   // ಇಪ್ಪತ್ತು → ಇಪ್ಪತ + ್ + ಮೂರು
  }
  // hundreds: ನೂರು → ನೂರ before the rest (ನೂರ ಒಂದು, ಇನ್ನೂರ ಐವತ್ತು)
  const kn999 = n => { const h = Math.floor(n / 100), r = n % 100; if (!h) return kn99(n); return r ? KN100[h].slice(0, -1) + ' ' + kn99(r) : KN100[h]; };

  // Malayalam: tens/hundreds stem -ത്തി/-റ്റി; vowel-initial next word takes യ + vowel sign (ഇരുപത്തിയൊന്ന്), പ/ത/ക/ച double
  const ML1 = sp('പൂജ്യം ഒന്ന് രണ്ട് മൂന്ന് നാല് അഞ്ച് ആറ് ഏഴ് എട്ട് ഒൻപത് പത്ത് പതിനൊന്ന് പന്ത്രണ്ട് പതിമൂന്ന് പതിനാല് പതിനഞ്ച് പതിനാറ് പതിനേഴ് പതിനെട്ട് പത്തൊൻപത്');
  const ML10 = sp('_ _ ഇരുപത് മുപ്പത് നാൽപ്പത് അൻപത് അറുപത് എഴുപത് എൺപത് തൊണ്ണൂറ്');
  const ML100 = sp('_ നൂറ് ഇരുനൂറ് മുന്നൂറ് നാനൂറ് അഞ്ഞൂറ് അറുനൂറ് എഴുനൂറ് എണ്ണൂറ് തൊള്ളായിരം');
  const mlStem = w => w.endsWith('ത്') ? w.slice(0, -2) + 'ത്തി' : w.endsWith('റ്') ? w.slice(0, -2) + 'റ്റി' : w.endsWith('ം') ? w.slice(0, -1) + 'ത്തി' : w;
  function mlJoin(stem, next) {
    const v = VSIGN.ml[next[0]];
    if (v != null) return stem + 'യ' + v + next.slice(1);
    if ('പതകച'.includes(next[0])) return stem + next[0] + '്' + next;
    return stem + next;
  }
  const ml99 = n => n < 20 ? ML1[n] : n % 10 ? mlJoin(mlStem(ML10[Math.floor(n / 10)]), ML1[n % 10]) : ML10[n / 10];
  const ml999 = n => n < 100 ? ml99(n) : n % 100 ? mlJoin(mlStem(ML100[Math.floor(n / 100)]), ml99(n % 100)) : ML100[n / 100];
  function mlThousand(k) {           // k × 1000 for k = 1..99, with the sandhi of the last word
    if (k === 1) return 'ആയിരം';
    const w = ml99(k);
    if (/ഒന്ന്$|ൊന്ന്$/.test(w)) return w.replace(/ഒന്ന്$/, 'ഓരായിരം').replace(/ൊന്ന്$/, 'ോരായിരം');
    if (/മൂന്ന്$/.test(w)) return w.replace(/മൂന്ന്$/, 'മൂവായിരം');
    if (/ഞ്ച്$/.test(w)) return w.replace(/ഞ്ച്$/, 'യ്യായിരം');
    if (/ട്ട്$/.test(w)) return w.replace(/ട്ട്$/, 'ണ്ണായിരം');
    if (/ത്ത്$/.test(w)) return w.replace(/ത്ത്$/, 'തിനായിരം');
    if (/ത്$/.test(w)) return w.replace(/ത്$/, 'തിനായിരം');
    return w.slice(0, -1) + 'ായിരം';
  }

  // ---------- one builder for the Indian system ----------
  // each language: below(n<1000), and how to say/join thousands, lakhs and crores
  const L = {
    en: { below: en999, units: ['thousand', 'lakh', 'crore'] },
    hi: { below: n => n < 100 ? HI[n] : HI[Math.floor(n / 100)] + ' सौ' + (n % 100 ? ' ' + HI[n % 100] : ''), units: ['हज़ार', 'लाख', 'करोड़'] },
    mr: { below: n => n < 100 ? MR[n] : n === 100 ? 'शंभर' : MR[Math.floor(n / 100)] + 'शे' + (n % 100 ? ' ' + MR[n % 100] : ''), units: ['हजार', 'लाख', 'कोटी'] },
    gu: { below: n => n < 100 ? GU[n] : GU[Math.floor(n / 100)].replace(/^બે$/, 'બ') + 'સો' + (n % 100 ? ' ' + GU[n % 100] : ''), units: ['હજાર', 'લાખ', 'કરોડ'] },
    bn: { below: n => n < 100 ? BN[n] : ['', 'এক', 'দু', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়'][Math.floor(n / 100)] + 'শো' + (n % 100 ? ' ' + BN[n % 100] : ''), units: ['হাজার', 'লক্ষ', 'কোটি'] },
    ta: { below: ta999, thousand: taThousand, units: ['', 'இலட்சம்', 'கோடி'], one: 'ஒரு', stemBig: taStem },
    te: { below: te999, units: ['', 'లక్ష', 'కోటి'], one: 'ఒక' },
    kn: { below: kn999, units: ['ಸಾವಿರ', 'ಲಕ್ಷ', 'ಕೋಟಿ'], one: 'ಒಂದು' },
    ml: { below: ml999, thousand: mlThousand, units: ['', 'ലക്ഷം', 'കോടി'], one: 'ഒരു', stemBig: w => w.endsWith('ം') ? w.slice(0, -1) + 'ത്തി' : w },
  };
  // Mr "100" alone is शंभर but 1xx is एकशे …; fix the below() for 101–199
  { const b = L.mr.below; L.mr.below = n => n > 100 && n < 200 ? 'एकशे ' + MR[n - 100] : b(n); }

  // the word for k (1–99) of a big unit, and its combining form before more words
  function bigWord(l, k, i) {
    const d = L[l];
    if (l === 'en') return words(k, 'en') + ' ' + d.units[i];
    if (l === 'ta') { if (i === 0) return taThousand(k); return (k === 1 ? 'ஒரு' : ta99(k)) + ' ' + d.units[i]; }
    if (l === 'ml') { if (i === 0) return mlThousand(k); return (k === 1 ? 'ഒരു' : ml99(k)) + ' ' + d.units[i]; }
    if (l === 'te') {
      if (i === 0) return k === 1 ? 'వెయ్యి' : te99(k) + ' వేలు';
      return (k === 1 ? 'ఒక' : te99(k)) + ' ' + (k === 1 ? d.units[i] : i === 1 ? 'లక్షలు' : 'కోట్లు');
    }
    return d.below(k) + ' ' + d.units[i];
  }
  function bigJoinForm(l, w, k, i) {   // the form used when more words follow
    if (l === 'ta') return taStem(w);   // ஆயிரம் → ஆயிரத்து, இலட்சம் → இலட்சத்து, கோடி stays
    if (l === 'ml') return L.ml.stemBig(w);
    if (l === 'te') { if (i === 0) return k === 1 ? 'వెయ్యి' : w.replace(/వేలు$/, 'వేల'); if (k === 1) return w; return w.replace(/లక్షలు$/, 'లక్షల').replace(/కోట్లు$/, 'కోట్ల'); }
    if (l === 'kn') return w.replace(/ಸಾವಿರ$/, 'ಸಾವಿರದ').replace(/ಲಕ್ಷ$/, 'ಲಕ್ಷದ');
    return w;
  }
  function words(n, l = 'en') {
    n = Math.floor(Math.abs(+n)); const d = L[l] || L.en;
    if (!Number.isFinite(n) || n > 999999999) return String(n);
    if (n < 1000) return d.below(n);
    const cr = Math.floor(n / 1e7), lk = Math.floor(n / 1e5) % 100, th = Math.floor(n / 1000) % 100, rest = n % 1000;
    const parts = [];
    [[cr, 2], [lk, 1], [th, 0]].forEach(([k, i]) => { if (k) parts.push([bigWord(l, k, i), k, i]); });
    let out = '';
    parts.forEach(([w, k, i], j) => { const more = j < parts.length - 1 || rest; out += (out ? ' ' : '') + (more ? bigJoinForm(l, w, k, i) : w); });
    if (rest) {
      if (l === 'en') out += (rest < 100 ? ' and ' : ' ') + en999(rest);
      else if (l === 'ta') out += ' ' + ta999(rest);
      else out += ' ' + d.below(rest);
    }
    return out;
  }

  // ---------- ordinals ----------
  const ORD = {
    en: sp('_ first second third fourth fifth sixth seventh eighth ninth tenth'),
    hi: sp('_ पहला दूसरा तीसरा चौथा पाँचवाँ छठा सातवाँ आठवाँ नौवाँ दसवाँ'),
    mr: sp('_ पहिला दुसरा तिसरा चौथा पाचवा सहावा सातवा आठवा नववा दहावा'),
    gu: sp('_ પહેલો બીજો ત્રીજો ચોથો પાંચમો છઠ્ઠો સાતમો આઠમો નવમો દસમો'),
    bn: sp('_ প্রথম দ্বিতীয় তৃতীয় চতুর্থ পঞ্চম ষষ্ঠ সপ্তম অষ্টম নবম দশম'),
    ta: sp('_ முதல் இரண்டாம் மூன்றாம் நான்காம் ஐந்தாம் ஆறாம் ஏழாம் எட்டாம் ஒன்பதாம் பத்தாம்'),
    te: sp('_ మొదటి రెండవ మూడవ నాలుగవ ఐదవ ఆరవ ఏడవ ఎనిమిదవ తొమ్మిదవ పదవ'),
    kn: sp('_ ಮೊದಲನೆಯ ಎರಡನೆಯ ಮೂರನೆಯ ನಾಲ್ಕನೆಯ ಐದನೆಯ ಆರನೆಯ ಏಳನೆಯ ಎಂಟನೆಯ ಒಂಬತ್ತನೆಯ ಹತ್ತನೆಯ'),
    ml: sp('_ ഒന്നാം രണ്ടാം മൂന്നാം നാലാം അഞ്ചാം ആറാം ഏഴാം എട്ടാം ഒൻപതാം പത്താം'),
  };
  const ORD_SUFFIX = { en: n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'), hi: n => n + 'वाँ', mr: n => n + 'वा', gu: n => n + 'મો', bn: n => n + 'তম', ta: n => n + '-ஆம்', te: n => n + 'వ', kn: n => n + 'ನೆಯ', ml: n => n + '-ാം' };
  const ordinal = (n, l = 'en') => (ORD[l] || ORD.en)[n] || (ORD_SUFFIX[l] || ORD_SUFFIX.en)(n);

  // ---------- fixed maths vocabulary ----------
  // place value (Indian system), money, time and measures, as the state school books write them. Malayalam keeps the
  // Latin unit symbols (cm, kg), as Kerala books print them; the others use their own short forms. The column-header
  // strings in the language tables ("Hundreds", "kg" …) must match these; tools/test-numwords.mjs checks it.
  const T = (ones, tens, hundreds, thousands, tenThousands, lakhs, rupee, paise, hour, minute, oclock, cm, m, km, g, kg, mL, L_) =>
    ({ ones, tens, hundreds, thousands, tenThousands, lakhs, rupee, paise, hour, minute, oclock, cm, m, km, g, kg, mL, L: L_ });
  const TERMS = {
    en: T('ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'lakhs', 'rupees', 'paise', 'hours', 'minutes', 'o’clock', 'cm', 'm', 'km', 'g', 'kg', 'mL', 'L'),
    ta: T('ஒன்றுகள்', 'பத்துகள்', 'நூறுகள்', 'ஆயிரங்கள்', 'பத்தாயிரங்கள்', 'இலட்சங்கள்', 'ரூபாய்', 'பைசா', 'மணி', 'நிமிடம்', 'மணி', 'செ.மீ', 'மீ', 'கி.மீ', 'கி', 'கி.கி', 'மி.லி', 'லி'),
    hi: T('इकाई', 'दहाई', 'सैकड़ा', 'हज़ार', 'दस हज़ार', 'लाख', 'रुपये', 'पैसे', 'घंटे', 'मिनट', 'बजे', 'सेमी', 'मी', 'किमी', 'ग्रा.', 'कि.ग्रा.', 'मि.ली.', 'ली.'),
    mr: T('एकक', 'दशक', 'शतक', 'हजार', 'दशहजार', 'लाख', 'रुपये', 'पैसे', 'तास', 'मिनिटे', 'वाजता', 'सेमी', 'मी', 'किमी', 'ग्रॅ', 'किग्रॅ', 'मिली', 'लि'),
    gu: T('એકમ', 'દશક', 'સો', 'હજાર', 'દસ હજાર', 'લાખ', 'રૂપિયા', 'પૈસા', 'કલાક', 'મિનિટ', 'વાગ્યે', 'સેમી', 'મી', 'કિમી', 'ગ્રામ', 'કિગ્રા', 'મિલી', 'લિટર'),
    bn: T('একক', 'দশক', 'শতক', 'হাজার', 'অযুত', 'লক্ষ', 'টাকা', 'পয়সা', 'ঘণ্টা', 'মিনিট', 'টা', 'সেমি', 'মি', 'কিমি', 'গ্রাম', 'কিগ্রা', 'মিলি', 'লি'),
    te: T('ఒకట్లు', 'పదులు', 'వందలు', 'వేలు', 'పదివేలు', 'లక్షలు', 'రూపాయలు', 'పైసలు', 'గంటలు', 'నిమిషాలు', 'గంటలకు', 'సెం.మీ.', 'మీ.', 'కి.మీ.', 'గ్రా.', 'కి.గ్రా.', 'మి.లీ.', 'లీ.'),
    kn: T('ಬಿಡಿ', 'ಹತ್ತು', 'ನೂರು', 'ಸಾವಿರಗಳು', 'ಹತ್ತು ಸಾವಿರಗಳು', 'ಲಕ್ಷಗಳು', 'ರೂಪಾಯಿ', 'ಪೈಸೆ', 'ಗಂಟೆ', 'ನಿಮಿಷ', 'ಗಂಟೆಗೆ', 'ಸೆಂ.ಮೀ', 'ಮೀ', 'ಕಿ.ಮೀ', 'ಗ್ರಾಂ', 'ಕೆ.ಜಿ', 'ಮಿ.ಲೀ', 'ಲೀ'),
    ml: T('ഒറ്റകൾ', 'പത്തുകൾ', 'നൂറുകൾ', 'ആയിരങ്ങൾ', 'പതിനായിരങ്ങൾ', 'ലക്ഷങ്ങൾ', 'രൂപ', 'പൈസ', 'മണിക്കൂർ', 'മിനിറ്റ്', 'മണി', 'cm', 'm', 'km', 'g', 'kg', 'mL', 'L'),
  };
  // ₹ amounts and clock times read out in words: money(25, 50, 'hi') → "पच्चीस रुपये पचास पैसे"
  const money = (r, p = 0, l = 'en') => { const x = TERMS[l] || TERMS.en, w = n => words(n, l);
    if (l === 'en') return [r ? `${w(r)} ${r === 1 ? 'rupee' : 'rupees'}` : '', p ? `${w(p)} paise` : ''].filter(Boolean).join(' and ');
    return [r ? `${w(r)} ${x.rupee}` : '', p ? `${w(p)} ${x.paise}` : ''].filter(Boolean).join(' '); };
  const clock = (h, m = 0, l = 'en') => { const x = TERMS[l] || TERMS.en, w = n => words(n, l);
    if (l === 'en') return m ? `${w(h)} ${m < 10 ? 'oh ' + w(m) : w(m)}` : `${w(h)} o’clock`;
    return m ? `${w(h)} ${x.hour} ${w(m)} ${x.minute}` : `${w(h)} ${x.oclock}`; };

  const LANGS = Object.keys(L);
  root.NUMWORDS = { words, ordinal, money, clock, TERMS, LANGS, TABLES: { hi: HI, mr: MR, gu: GU, bn: BN } };
})(typeof window !== 'undefined' ? window : globalThis);
