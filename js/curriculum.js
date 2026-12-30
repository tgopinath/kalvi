// Curriculum map for grown-ups: Pre-KG to Class 5, NCERT maths chapter by chapter, linked to Kalvi's own activities
// (skill ids registered with Engine.skill), with the child's progress on each.
// Classes 1–5: chapter titles exactly as printed in the English editions of the current NCERT textbooks
// (contents pages, Reprint 2026-27): Joyful Mathematics 1 and 2 (2023), Maths Mela 3 (2024), Maths Mela 4 and 5 (2025).
// Pre-KG, LKG and UKG: NCERT has no maths textbook for these years, so the topics follow the numeracy goal CG-8 of
// NCF-FS 2022 (Learning Outcome Tables 29–41, read as ages 3–4, 4–5 and 5–6). Sources: README.md.
// Every chapter has at least one activity (the last 17, once "coming soon", are in js/maths-ncert.js); `part` marks one
// Kalvi covers only in part. Never add an id here that is not a real skill: tools/test-curriculum.mjs checks every id,
// and tools/test-ncert.mjs checks that no chapter is left without activities.
// The Tamil and Hindi topic lines were machine-written and need a native speaker's review (see README).
(function () {
  I18N.add({ cmap: {
    title: ['Curriculum map', 'பாடத்திட்ட வரைபடம்'], link: ['Curriculum map', 'பாடத்திட்ட வரைபடம்'],
    eyebrow: ['For grown-ups · NCERT maths', 'பெற்றோருக்கு · NCERT கணிதம்'],
    lede: ['Every NCERT maths chapter from Pre-KG to Class 5, the Kalvi activities that practise it, and which ones {name} has finished.', 'முன் மழலையர் முதல் 5-ஆம் வகுப்பு வரை ஒவ்வொரு NCERT கணிதப் பாடமும், அதைப் பயிற்சி செய்யும் கல்விச் செயல்பாடுகளும், {name} முடித்தவையும்.'],
    linkBody: ['See each NCERT maths chapter, Pre-KG to Class 5, with the activities that practise it.', 'முன் மழலையர் முதல் 5-ஆம் வகுப்பு வரை ஒவ்வொரு NCERT கணிதப் பாடத்தையும் அதற்கான செயல்பாடுகளையும் பாருங்கள்.'],
    book: ['NCERT textbook: {b} ({y})', 'NCERT பாடநூல்: {b} ({y})'],
    noBook: ['NCERT has no maths textbook for this year. Topics follow the numeracy goals of NCF-FS 2022 (CG-8).', 'இந்த ஆண்டுக்கு NCERT கணிதப் பாடநூல் இல்லை. தலைப்புகள் NCF-FS 2022 எண்ணறிவு இலக்குகளைப் (CG-8) பின்பற்றுகின்றன.'],
    chapter: ['Chapter {n}', 'பாடம் {n}'], topic: ['Topic {n}', 'தலைப்பு {n}'],
    covered: ['{a} of {b} chapters have activities', '{b} பாடங்களில் {a} பாடங்களுக்குச் செயல்பாடுகள் உள்ளன'],
    finished: ['{a} of {b} activities finished', '{b} செயல்பாடுகளில் {a} முடிந்தன'],
    part: ['Partly covered', 'பகுதியாக உள்ளது'],
    st: { done: ['Finished', 'முடிந்தது'], started: ['Started', 'தொடங்கியது'], none: ['Not started', 'தொடங்கவில்லை'] },
    legend: ['A tick means the activity is finished (strong, steady answers). Tap an activity to practise it.', 'டிக் குறி என்றால் செயல்பாடு முடிந்தது (சரியான, நிலையான பதில்கள்). பயிற்சி செய்ய ஒரு செயல்பாட்டைத் தட்டுங்கள்.'],
    sources: ['Chapter names are from the English editions of the NCERT textbooks (2026-27 reprint). Kalvi is not made by NCERT.', 'பாடப் பெயர்கள் NCERT பாடநூல்களின் ஆங்கிலப் பதிப்புகளில் உள்ளவை (2026-27 மறுபதிப்பு). கல்வி NCERT-ஆல் உருவாக்கப்பட்டது அல்ல.'],
    note: { to999: ['Kalvi calculates up to 999 for now.', 'இப்போதைக்குக் கல்வி 999 வரை மட்டுமே கணக்கிடுகிறது.'], compare: ['Kalvi compares numbers, not yet lengths or weights.', 'கல்வி எண்களை ஒப்பிடுகிறது; நீளம், எடையை இன்னும் இல்லை.'],
      cm: ['Kalvi measures in centimetres only.', 'கல்வி சென்டிமீட்டரில் மட்டும் அளக்கிறது.'], seconds: ['Kalvi reads clock times; timing in seconds is not in yet.', 'கல்வி கடிகார நேரத்தைப் படிக்கிறது; விநாடிகளில் நேரம் அளத்தல் இன்னும் இல்லை.'],
      turns: ['Turns appear in coding and the compass; angles in degrees are not in yet.', 'திருப்பங்கள் குறியீட்டிலும் திசைகாட்டியிலும் வருகின்றன; பாகைகளில் கோணம் இன்னும் இல்லை.'],
      maps: ['Kalvi has the compass and maps of Tamil Nadu and India; map scale is not in yet.', 'கல்வியில் திசைகாட்டியும் தமிழ்நாடு, இந்திய வரைபடங்களும் உள்ளன; வரைபட அளவுகோல் இன்னும் இல்லை.'],
      tables: ['Times tables practise multiples; factors are not in yet.', 'பெருக்கல் வாய்ப்பாடுகள் மடங்குகளைப் பயிற்றுவிக்கின்றன; காரணிகள் இன்னும் இல்லை.'] },
    t: {
      sort: ['Sorting and matching', 'வகைப்படுத்துதலும் பொருத்துதலும்'], pattern: ['Patterns', 'அமைப்புகள்'], count3: ['Counting to 3, number names to 5', '3 வரை எண்ணுதல், 5 வரை எண் பெயர்கள்'],
      more: ['More and less', 'அதிகம், குறைவு'], shapePos: ['Shapes and position words', 'வடிவங்களும் இட நிலைச் சொற்களும்'], measureWords: ['Long and short, heavy and light', 'நீளம், குட்டை, கனம், இலேசு'],
      timeWords: ['Today, tomorrow, before and after', 'இன்று, நாளை, முன், பின்'], count5: ['Counting to 5, number names to 10', '5 வரை எண்ணுதல், 10 வரை எண் பெயர்கள்'],
      numerals5: ['Numerals 1 to 5', '1 முதல் 5 வரை எண் உருக்கள்'], addTo5: ['Putting together and taking away (totals to 5)', 'சேர்த்தலும் எடுத்தலும் (மொத்தம் 5 வரை)'],
      seriation: ['Ordering by size', 'அளவுப்படி வரிசைப்படுத்துதல்'], shapeAttr: ['Shapes, colours and sizes', 'வடிவம், நிறம், அளவு'],
      count10: ['Counting to 10, zero, first and last', '10 வரை எண்ணுதல், பூஜ்ஜியம், முதல், கடைசி'], numerals9: ['Numerals to 9 and comparing them', '9 வரை எண் உருக்களும் ஒப்பிடுதலும்'],
      addTo9: ['Adding and taking away (totals to 9)', 'கூட்டலும் கழித்தலும் (மொத்தம் 9 வரை)'], share: ['Grouping and sharing', 'குழுவாக்குதலும் பகிர்தலும்'],
      coins: ['Coins and notes', 'நாணயங்களும் ரூபாய்த் தாள்களும்'], puzzles: ['Puzzles and problem solving', 'புதிர்களும் சிக்கல் தீர்த்தலும்'], solids: ['Solid shapes', 'திண்ம வடிவங்கள்'],
      prenum: ['Before numbers: position, comparing, sorting', 'எண்களுக்கு முன்: இடம், ஒப்பிடுதல், வகைப்படுத்துதல்'], shapes3d: ['3D shapes', 'முப்பரிமாண வடிவங்கள்'],
      n1to9: ['Numbers 1 to 9', '1 முதல் 9 வரை எண்கள்'], n10to20: ['Numbers 10 to 20', '10 முதல் 20 வரை எண்கள்'], addSub1: ['Adding and subtracting single-digit numbers', 'ஓரிலக்க எண்களைக் கூட்டுதல், கழித்தல்'],
      addSub20: ['Adding and subtracting up to 20', '20 வரை கூட்டல், கழித்தல்'], measure: ['Measurement: comparing length, height and weight', 'அளவீடு: நீளம், உயரம், எடையை ஒப்பிடுதல்'],
      n21to99: ['Numbers 21 to 99', '21 முதல் 99 வரை எண்கள்'], time: ['Time', 'நேரம்'], mulRep: ['Multiplication as repeated adding', 'மீண்டும் மீண்டும் கூட்டுதலாகப் பெருக்கல்'],
      money: ['Money', 'பணம்'], data: ['Data handling', 'தரவைக் கையாளுதல்'], groups: ['Counting in groups', 'குழுக்களாக எண்ணுதல்'], n1to100: ['Numbers 1 to 100', '1 முதல் 100 வரை எண்கள்'],
      shapes2d: ['2D shapes', 'இருபரிமாண வடிவங்கள்'], lines: ['Lines: straight, slanting, curved', 'கோடுகள்: நேர், சாய்வு, வளைவு'], addSub: ['Addition and subtraction', 'கூட்டலும் கழித்தலும்'],
      lenWeight: ['Measurement: length and weight', 'அளவீடு: நீளமும் எடையும்'], mulDiv: ['Multiplication and division', 'பெருக்கலும் வகுத்தலும்'], timeCal: ['Time: days, months and seasons', 'நேரம்: நாட்கள், மாதங்கள், பருவங்கள்'],
      tally: ['Counting and tally marks', 'எண்ணுதலும் கணக்குக் கோடுகளும்'], n200: ['Numbers up to 200, estimating', '200 வரை எண்கள், மதிப்பிடுதல்'], shapesCorners: ['2D shapes, lines and corners', 'இருபரிமாண வடிவங்கள், கோடுகள், மூலைகள்'],
      place999: ['Numbers up to 999 and place value', '999 வரை எண்களும் இடமதிப்பும்'], mul: ['Multiplication', 'பெருக்கல்'], fairShare: ['Equal sharing, halves and quarters', 'சமமாகப் பகிர்தல், அரை, கால்'],
      cmp999: ['Comparing and ordering 3-digit numbers', 'மூவிலக்க எண்களை ஒப்பிட்டு வரிசைப்படுத்துதல்'], lenM: ['Length in metres and centimetres', 'மீட்டரிலும் சென்டிமீட்டரிலும் நீளம்'],
      capWeight: ['Capacity and weight', 'கொள்ளளவும் எடையும்'], addSub3: ['Adding and subtracting 3-digit numbers, money', 'மூவிலக்க எண்களைக் கூட்டுதல், கழித்தல், பணம்'],
      clock: ['Time: clock and calendar', 'நேரம்: கடிகாரமும் நாட்காட்டியும்'], symPat: ['Symmetry and patterns', 'சமச்சீரும் அமைப்புகளும்'], shapesAngles: ['Shapes and right angles', 'வடிவங்களும் செங்கோணமும்'],
      views: ['Views from different sides, simple maps', 'வெவ்வேறு பக்கக் காட்சிகள், எளிய வரைபடங்கள்'], oddEven: ['Number patterns, odd and even', 'எண் அமைப்புகள், ஒற்றை, இரட்டை'],
      n9999: ['Numbers up to 9999', '9999 வரை எண்கள்'], fractions: ['Fractions', 'பின்னங்கள்'], perimeter: ['Length in cm and m, perimeter', 'செ.மீ., மீ. நீளம், சுற்றளவு'],
      addSub4: ['Adding and subtracting bigger numbers, money', 'பெரிய எண்களைக் கூட்டுதல், கழித்தல், பணம்'], weighPour: ['Weight and capacity', 'எடையும் கொள்ளளவும்'],
      estimate: ['Adding and subtracting with strategies, estimating', 'உத்திகளுடன் கூட்டல், கழித்தல், மதிப்பிடுதல்'], symmetry: ['Symmetry', 'சமச்சீர்'],
      bigMulDiv: ['Multiplying and dividing bigger numbers', 'பெரிய எண்களைப் பெருக்குதல், வகுத்தல்'], large: ['Large numbers, up to lakhs', 'பெரிய எண்கள், லட்சம் வரை'],
      angles: ['Angles as turns', 'திருப்பங்களாகக் கோணங்கள்'], addSubLarge: ['Adding and subtracting large numbers', 'பெரிய எண்களைக் கூட்டுதல், கழித்தல்'], distance: ['Length and distance: cm, m, km', 'நீளமும் தொலைவும்: செ.மீ., மீ., கி.மீ.'],
      division: ['Division', 'வகுத்தல்'], area: ['Area and perimeter', 'பரப்பளவும் சுற்றளவும்'], seconds: ['Time: seconds and minutes', 'நேரம்: வினாடிகளும் நிமிடங்களும்'],
      factors: ['Factors and multiples', 'காரணிகளும் மடங்குகளும்'], maps: ['Maps and directions', 'வரைபடங்களும் திசைகளும்'], pictograph: ['Data through pictures and bar graphs', 'படங்கள், பட்டை வரைபடங்கள் வழியே தரவு'],
    },
  } });

  const NCF = { title: 'NCF-FS 2022', url: 'https://ncert.nic.in/pdf/NCF_for_Foundational_Stage_20_October_2022.pdf' };
  // age → class (as in age.js), book, chapters [n, title (printed English) or null for NCF topics, topic key, activity ids, note key?]
  const C = [
    { age: 3, ncf: true, ch: [['C-8.1', null, 'sort', ['m.sort', 'm.order']], ['C-8.2', null, 'pattern', ['pz.pattern', 'mu.tap']], ['C-8.3', null, 'count3', ['m.count', 'mq.pics']], ['C-8.5', null, 'more', ['m.compare', 'mq.compare']],
      ['C-8.8', null, 'shapePos', ['mq.shape', 'dr.shape'], 'part'], ['C-8.9', null, 'measureWords', ['m.longshort', 'm.balance']], ['C-8.10', null, 'timeWords', ['m.daytime']]] },
    { age: 4, ncf: true, ch: [['C-8.3', null, 'count5', ['m.count', 'mq.pics', 'mem.maths']], ['C-8.5', null, 'numerals5', ['dr.digit', 'm.after']], ['C-8.6', null, 'addTo5', ['mq.sum']],
      ['C-8.4', null, 'seriation', ['m.order', 'm.longshort']], ['C-8.2', null, 'pattern', ['pz.pattern', 'mu.complete']], ['C-8.8', null, 'shapeAttr', ['mq.shape', 'dr.shape', 'pz.tangram', 'm.sort']]] },
    { age: 5, ncf: true, ch: [['C-8.3', null, 'count10', ['m.count', 'm.after', 'mq.pics']], ['C-8.5', null, 'numerals9', ['m.compare', 'mq.compare', 'dr.digit']], ['C-8.6', null, 'addTo9', ['m.add10', 'm.sub10', 'mq.sum', 'mq.missing']],
      ['C-8.7', null, 'share', ['dr.groups']], ['C-8.11', null, 'coins', ['mq.money']], ['C-8.13', null, 'puzzles', ['pz.path', 'pz.missing', 'pz.tangram', 'pz.balance', 'cd.seq']], ['C-8.8', null, 'solids', ['m.solids', 'm.sides']]] },
    { age: 6, book: 'Joyful Mathematics, Class 1', year: 2023, url: 'https://ncert.nic.in/textbook.php?aejm1=0-13', ch: [
      [1, 'Finding the Furry Cat!', 'prenum', ['mq.compare', 'm.sort', 'm.longshort'], 'part'], [2, 'What is Long? What is Round?', 'shapes3d', ['m.solids', 'mq.shape']], [3, 'Mango Treat', 'n1to9', ['m.count', 'mq.pics', 'm.after', 'dr.digit']],
      [4, 'Making 10', 'n10to20', ['m.make10', 'm.blocks', 'mem.maths']], [5, 'How Many?', 'addSub1', ['m.add10', 'm.sub10', 'mq.sum']], [6, 'Vegetable Farm', 'addSub20', ['m.make10', 'm.sub20', 'mq.missing']],
      [7, 'Lina’s Family', 'measure', ['m.longshort', 'm.balance', 'm.length']], [8, 'Fun with Numbers', 'n21to99', ['m.blocks', 'm.digit', 'm.compare']], [9, 'Utsav', 'pattern', ['pz.pattern', 'mu.tap', 'mu.complete']],
      [10, 'How do I Spend my Day?', 'time', ['m.daytime']], [11, 'How Many Times?', 'mulRep', ['m.groups', 'dr.groups']], [12, 'How Much Can We Spend?', 'money', ['m.money', 'mq.money']], [13, 'So Many Toys', 'data', ['m.sortcount', 'm.pictograph', 'm.sort']]] },
    { age: 7, book: 'Joyful Mathematics, Class 2', year: 2023, url: 'https://ncert.nic.in/textbook.php?bejm1=0-11', ch: [
      [1, 'A Day at the Beach', 'groups', ['m.groups', 'dr.groups']], [2, 'Shapes Around Us', 'shapes3d', ['m.solids']], [3, 'Fun with Numbers', 'n1to100', ['m.blocks', 'm.digit', 'm.compare', 'm.after']],
      [4, 'Shadow Story (Togalu)', 'shapes2d', ['m.sides', 'mq.shape', 'dr.shape', 'pz.tangram']], [5, 'Playing with Lines', 'lines', ['m.lines']], [6, 'Decoration for Festival', 'addSub', ['m.add2d', 'm.sub2d', 'mq.word', 'pz.missing']],
      [7, 'Rani’s Gift', 'lenWeight', ['m.length', 'm.longshort', 'm.balance']], [8, 'Grouping and Sharing', 'mulDiv', ['m.groups', 'm.share', 'dr.groups']], [9, 'Which Season is it?', 'timeCal', ['m.calendar', 'm.daytime']],
      [10, 'Fun at the Fair', 'money', ['m.money', 'mq.money']], [11, 'Data Handling', 'data', ['m.tally', 'm.pictograph', 'm.sortcount']]] },
    { age: 8, book: 'Maths Mela, Class 3', year: 2024, url: 'https://ncert.nic.in/textbook.php?cemm1=0-14', ch: [
      [1, 'What’s in a Name?', 'tally', ['m.tally', 'm.sortcount']], [2, 'Toy Joy', 'shapes3d', ['m.solids']], [3, 'Double Century', 'n200', ['m.blocks', 'm.compare', 'mq.estimate']],
      [4, 'Vacation with My Nani Maa', 'addSub', ['m.add2d', 'm.sub2d', 'pz.path', 'pz.balance']], [5, 'Fun with Shapes', 'shapesCorners', ['m.sides', 'dr.shape', 'pz.tangram']],
      [6, 'House of Hundreds – I', 'place999', ['m.digit', 'm.expanded', 'm.blocks']], [7, 'Raksha Bandhan', 'mul', ['m.groups', 'm.tables', 'mem.maths']], [8, 'Fair Share', 'fairShare', ['m.share', 'm.fracname', 'mq.frac']],
      [9, 'House of Hundreds – II', 'cmp999', ['m.compare', 'm.expanded']], [10, 'Fun at Class Party!', 'lenM', ['m.length'], 'cm'], [11, 'Filling and Lifting', 'capWeight', ['m.balance', 'm.capacity']],
      [12, 'Give and Take', 'addSub3', ['m.add2d', 'm.sub2d', 'm.money', 'mq.word']], [13, 'Time Goes On', 'clock', ['m.clock', 'mq.clock', 'm.calendar']], [14, 'The Surajkund Fair', 'symPat', ['dr.sym', 'pz.pattern']]] },
    { age: 9, book: 'Maths Mela, Grade 4', year: 2025, url: 'https://ncert.nic.in/textbook.php?demm1=0-14', ch: [
      [1, 'Shapes Around Us', 'shapesAngles', ['m.sides', 'm.solids']], [2, 'Hide and Seek', 'views', ['geo.compass'], 'part'], [3, 'Pattern Around Us', 'oddEven', ['pz.pattern', 'pz.magic']],
      [4, 'Thousands Around Us', 'n9999', ['m.digit', 'm.expanded'], 'to999'], [5, 'Sharing and Measuring', 'fractions', ['m.fracname', 'm.fraccmp', 'm.fracset', 'mq.frac', 'mu.frac']],
      [6, 'Measuring Length', 'perimeter', ['m.length', 'm.area'], 'cm'], [7, 'The Cleanest Village', 'addSub4', ['m.add2d', 'm.sub2d', 'm.money', 'mq.word'], 'to999'], [8, 'Weigh it, Pour it', 'weighPour', ['m.weigh', 'm.capacity', 'm.balance']],
      [9, 'Equal Groups', 'mul', ['m.groups', 'm.tables', 'mem.maths']], [10, 'Elephants,Tigers, and Leopards', 'estimate', ['mq.estimate', 'pz.balance', 'pz.kenken']], [11, 'Fun with Symmetry', 'symmetry', ['dr.sym']],
      [12, 'Ticking Clocks and Turning Calendar', 'clock', ['m.clock', 'mq.clock', 'm.calendar']], [13, 'The Transport Museum', 'bigMulDiv', ['m.tables', 'm.divfact', 'mq.word'], 'part'], [14, 'Data Handling', 'data', ['m.bargraph', 'm.pictograph', 'm.tally']]] },
    { age: 10, book: 'Maths Mela, Grade 5', year: 2025, url: 'https://ncert.nic.in/textbook.php?eemm1=0-15', ch: [
      [1, 'We the Travellers — I', 'large', ['m.lakh']], [2, 'Fractions', 'fractions', ['m.fracname', 'm.fraccmp', 'm.fracset', 'mu.frac']], [3, 'Angles as Turns', 'angles', ['cd.seq', 'geo.compass'], 'turns'],
      [4, 'We the Travellers — II', 'addSubLarge', ['m.add2d', 'm.sub2d'], 'to999'], [5, 'Far and Near', 'distance', ['m.length'], 'cm'], [6, 'The Dairy Farm', 'mul', ['m.tables', 'mq.word']],
      [7, 'Shapes and Patterns', 'shapesCorners', ['m.sides', 'pz.tangram', 'pz.pattern']], [8, 'Weight and Capacity', 'weighPour', ['m.weigh', 'm.capacity']], [9, 'Coconut Farm', 'division', ['m.divfact', 'm.share']],
      [10, 'Symmetrical Designs', 'symmetry', ['dr.sym'], 'part'], [11, 'Grandmother’s Quilt', 'area', ['m.area']], [12, 'Racing Seconds', 'seconds', ['m.clock', 'm.calendar'], 'seconds'],
      [13, 'Animal Jumps', 'factors', ['m.tables', 'mem.maths'], 'tables'], [14, 'Maps and Locations', 'maps', ['geo.compass', 'geo.india', 'geo.tn'], 'maps'], [15, 'Data Through Pictures', 'pictograph', ['m.pictograph', 'm.bargraph']]] },
  ];
  const CLASSES = C.map(c => ({ ...c, chapters: c.ch.map(([n, title, topic, acts, part]) => ({ n, title, topic, acts, part: part || null })) }));
  const ACT_IDS = [...new Set(CLASSES.flatMap(c => c.chapters.flatMap(x => x.acts)))];
  // label key for an activity, even before a late module (coding, memory) has loaded
  const PREFIX = { m: 'm.skill.', mq: 'mq.skill.', pz: 'pz.skill.', dr: 'draw.skill.', cd: 'coding.skill.', mu: 'music.skill.' };
  const nameKey = id => { const [a, b] = id.split('.'); return window.Engine?.SK?.[id]?.name || (PREFIX[a] ? PREFIX[a] + b : a === 'mem' ? 'mem.skill' : a === 'geo' ? `geo.mode.${b}.0` : id); };
  const coverage = () => { const all = CLASSES.flatMap(c => c.chapters); return { chapters: all.length, withActs: all.filter(x => x.acts.length).length, full: all.filter(x => x.acts.length && !x.part).length, soon: all.filter(x => !x.acts.length).length }; };   // soon is 0: kept for the tests
  window.CURRICULUM = { CLASSES, ACT_IDS, NCF, coverage, nameKey };
  if (!window.ROUTES) return;   // loaded in a test

  const esc = Engine.esc;
  const status = (p, id) => { const sk = Engine.SK[id]; if (!sk) return 'none'; const st = p.subjects[sk.subject]?.skills?.[id]; return !st ? 'none' : st.m >= .85 ? 'done' : (st.n || st.m) ? 'started' : 'none'; };
  // where an activity is practised: its topic page, its game screen, or a short round of just that skill
  const ROUTE_OF = { dr: '#/draw', mem: '#/memory', cd: '#/coding', mu: '#/music', geo: '#/geo' };
  function hrefOf(id) { const sk = Engine.SK[id], pre = id.split('.')[0]; if (pre === 'm' && sk) return '#/t/maths/' + sk.topic; return ROUTE_OF[pre] || null; }
  function practise(p, id) {
    const sk = Engine.SK[id]; if (!sk) return;
    Engine.start({ items: Engine.weighted(p, [id], 5), title: t(sk.name), subject: sk.subject, topic: sk.topic, back: '#/curriculum', again: () => practise(Store.current() || p, id) });
  }
  const ICON = { done: 'i-check', started: 'i-next', none: null };
  function actChip(p, id) {
    const s = status(p, id), href = hrefOf(id), label = esc(t(nameKey(id))), aria = `${label}: ${t('cmap.st.' + s)}`;
    const inner = `${ICON[s] ? `<svg class="k-icon" aria-hidden="true"><use href="#${ICON[s]}"/></svg>` : '<span class="cm-dot" aria-hidden="true"></span>'}<span>${label}</span>`;
    return `<li>${href ? `<a class="cm-act st-${s}" href="${href}" aria-label="${aria}">${inner}</a>` : `<button type="button" class="cm-act st-${s}" data-act="${id}" aria-label="${aria}">${inner}</button>`}</li>`;
  }
  function chapter(p, c, x) {
    const head = c.ncf ? `<p class="eyebrow">${t('cmap.topic', { n: esc(x.n) })}</p><h3>${t('cmap.t.' + x.topic)}</h3>`
      : `<p class="eyebrow">${t('cmap.chapter', { n: x.n })}</p><h3 lang="en">${esc(x.title)}</h3><p class="small muted">${t('cmap.t.' + x.topic)}</p>`;
    const badge = x.part ? `<span class="stk cm-part">${t('cmap.part')}</span>` : '';
    const note = x.part && x.part !== 'part' ? `<p class="small muted">${t('cmap.note.' + x.part)}</p>` : '';
    return `<li class="cm-ch"><div class="cm-head">${head}${badge}</div>${note}
      <ul class="cm-acts">${x.acts.map(id => actChip(p, id)).join('')}</ul></li>`;
  }
  function page(main) {
    const p = Store.current(), me = AGE.clamp(p.age);
    const all = CLASSES.flatMap(c => c.chapters), cov = coverage();
    const done = ACT_IDS.filter(id => status(p, id) === 'done').length;
    main.innerHTML = `<section class="page cmap">
      <a class="backlink" href="#/parent"><svg class="k-icon"><use href="#i-back"/></svg>${t('nav.grownups')}</a>
      <p class="eyebrow">${t('cmap.eyebrow')}</p><h1>${t('cmap.title')}</h1><p class="lede">${t('cmap.lede', { name: esc(p.name) })}</p>
      <p class="cm-sum"><span class="stk mint">${t('cmap.covered', { a: cov.withActs, b: all.length })}</span> <span class="stk">${t('cmap.finished', { a: done, b: ACT_IDS.length })}</span></p>
      <p class="small muted">${t('cmap.legend')}</p>
      <div class="cm-classes">${CLASSES.map(c => { const n = c.chapters.length, w = c.chapters.filter(x => x.acts.length).length;
        return `<details class="k-card cm-class ${c.age === me ? 'here' : ''}" ${c.age === me ? 'open' : ''} data-age="${c.age}"><summary><span class="cm-cls"><b>${AGE.cls(c.age)}</b>${c.age === me ? ` <span class="stk mint">${t('cpath.here', { name: esc(p.name) })}</span>` : ''}</span><span class="small muted">${t('cmap.covered', { a: w, b: n })}</span></summary>
          <p class="small muted">${c.ncf ? t('cmap.noBook') : t('cmap.book', { b: `<a href="${c.url}" target="_blank" rel="noopener" lang="en">${esc(c.book)}</a>`, y: c.year })}</p>
          <ol class="cm-chs">${c.chapters.map(x => chapter(p, c, x)).join('')}</ol></details>`; }).join('')}</div>
      <p class="small muted">${t('cmap.sources')}</p>
    </section>`;
    main.querySelectorAll('[data-act]').forEach(b => b.onclick = () => practise(p, b.dataset.act));
  }
  ROUTES.curriculum = { render: page };
})();
