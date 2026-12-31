// Maths, the rest of the NCERT chapters: sorting and ordering, long and short, heavy and light, the day and the
// calendar, weight and capacity, data handling (sort and count, tally marks, picture graphs, bar graphs), lines,
// area and perimeter, and numbers up to lakhs. These were "coming soon" on the curriculum map (js/curriculum.js).
// Same contract as maths.js: Engine.skill({ id, subject, topic, name, bands, gen }), all text in I18N (m.*), Hindi
// in js/i18n-hi.js. Pictures are flat SVG drawn here (fruit pictures are the bundled counters; no people).
// Every question also carries q.facts, the data its picture was drawn from; tools/test-ncert.mjs reads the answer
// back out of the SVG and the facts, and checks it against q.answer for thousands of seeds.
(function () {
  I18N.add({ m: {
    skill: {
      sort: ['Same and different', 'ஒன்றுபோல், வேறுபட்டது'], order: ['Order by size', 'அளவுப்படி வரிசைப்படுத்துதல்'], longshort: ['Long, short and tall', 'நீளம், குட்டை, உயரம்'],
      balance: ['Heavy and light', 'கனம், இலேசு'], weigh: ['Kilograms and grams', 'கிலோகிராமும் கிராமும்'], capacity: ['How much it holds', 'கொள்ளளவு'],
      daytime: ['Parts of the day', 'நாளின் பகுதிகள்'], calendar: ['Days, months and calendar', 'நாட்கள், மாதங்கள், நாட்காட்டி'],
      sortcount: ['Sort and count', 'வகைப்படுத்தி எண்ணுதல்'], tally: ['Tally marks', 'கணக்குக் கோடுகள்'], pictograph: ['Picture graphs', 'படவரைபடங்கள்'], bargraph: ['Bar graphs', 'பட்டை வரைபடங்கள்'],
      lines: ['Straight and curved lines', 'நேர்க்கோடும் வளைகோடும்'], area: ['Area and perimeter', 'பரப்பளவும் சுற்றளவும்'], lakh: ['Big numbers, up to lakhs', 'பெரிய எண்கள், இலட்சம் வரை'],
    },
    topic: {
      sort: { title: ['Sort and order', 'வகைப்படுத்து, வரிசைப்படுத்து'], blurb: ['Same and different, smallest to biggest, longer and shorter.', 'ஒன்றுபோல், வேறுபட்டது; சிறியதிலிருந்து பெரியது வரை; நீளம், குட்டை.'] },
      time: { title: ['Days and calendar', 'நாட்களும் நாட்காட்டியும்'], blurb: ['Morning to night, the days of the week, months and reading a calendar.', 'காலை முதல் இரவு வரை, வாரத்தின் நாட்கள், மாதங்கள், நாட்காட்டியைப் படித்தல்.'] },
      weigh: { title: ['Weight and capacity', 'எடையும் கொள்ளளவும்'], blurb: ['Heavy and light on a balance, grams and kilograms, millilitres and litres.', 'தராசில் கனமும் இலேசும், கிராம், கிலோகிராம், மில்லிலிட்டர், லிட்டர்.'] },
      data: { title: ['Data handling', 'தரவைக் கையாளுதல்'], blurb: ['Sort and count, tally marks, picture graphs and bar graphs.', 'வகைப்படுத்தி எண்ணுதல், கணக்குக் கோடுகள், படவரைபடங்கள், பட்டை வரைபடங்கள்.'] },
    },
    lesson: {
      sort: [
        { t: ['Sort by colour or shape', 'நிறப்படி அல்லது வடிவப்படி பிரி'], b: ['Tap a button to sort the same shapes in a new way. Things that are the same in one way go together.', 'ஒரே வடிவங்களைப் புதிய முறையில் பிரிக்க ஒரு பொத்தானைத் தட்டு. ஒரு வகையில் ஒன்றுபோல் இருப்பவை ஒன்றாகச் சேரும்.'] },
        { t: ['Smallest to biggest', 'சிறியதிலிருந்து பெரியது வரை'], b: ['Mix up the towers, then put them in order. Find the shortest first, then the next one, and so on.', 'கோபுரங்களைக் கலைத்து, பிறகு வரிசைப்படுத்து. முதலில் மிகக் குட்டையானதைக் கண்டுபிடி, பிறகு அடுத்ததை.'] },
        { t: ['Longer and shorter', 'நீளமானது, குட்டையானது'], b: ['Start both ribbons at the same line. The one that goes further is longer.', 'இரண்டு ரிப்பன்களையும் ஒரே கோட்டில் தொடங்கு. அதிக தூரம் செல்வது நீளமானது.'] },
      ],
      time: [
        { t: ['Morning to night', 'காலை முதல் இரவு வரை'], b: ['Tap a part of the day. The sun rises in the morning, is high in the afternoon and sets in the evening. At night we see the moon.', 'நாளின் ஒரு பகுதியைத் தட்டு. காலையில் சூரியன் உதிக்கும், மதியம் உச்சியில் இருக்கும், மாலையில் மறையும். இரவில் நிலவைப் பார்க்கிறோம்.'] },
        { t: ['Seven days in a week', 'ஒரு வாரத்தில் ஏழு நாட்கள்'], b: ['Move to the next day. After Saturday comes Sunday again, and a new week begins.', 'அடுத்த நாளுக்குச் செல். சனிக்கிழமைக்குப் பிறகு மீண்டும் ஞாயிறு வரும், புதிய வாரம் தொடங்கும்.'] },
        { t: ['Read a calendar', 'நாட்காட்டியைப் படி'], b: ['Each row is one week. Look up a date’s column to find its day. One row down is 7 days later.', 'ஒவ்வொரு வரிசையும் ஒரு வாரம். ஒரு தேதியின் நிரலுக்கு மேலே பார்த்தால் அதன் நாள் தெரியும். ஒரு வரிசை கீழே என்றால் 7 நாட்கள் பிறகு.'] },
      ],
      weigh: [
        { t: ['The heavier side goes down', 'கனமான பக்கம் கீழே இறங்கும்'], b: ['Put a fruit on each pan. The pan with the heavier fruit goes down. When both weigh the same, the beam stays level.', 'ஒவ்வொரு தட்டிலும் ஒரு பழம் வை. கனமான பழம் உள்ள தட்டு கீழே இறங்கும். இரண்டும் ஒரே எடை என்றால் கோல் சமமாக நிற்கும்.'] },
        { t: ['Grams and kilograms', 'கிராமும் கிலோகிராமும்'], b: ['Add weights to the pan. 1000 grams make 1 kilogram.', 'தட்டில் எடைக்கற்களைச் சேர். 1000 கிராம் = 1 கிலோகிராம்.'] },
        { t: ['Millilitres and litres', 'மில்லிலிட்டரும் லிட்டரும்'], b: ['Pour water into the measuring jug. Read the mark at the top of the water. 1000 millilitres make 1 litre.', 'அளவுக் குவளையில் தண்ணீர் ஊற்று. தண்ணீரின் மேல் உள்ள குறியைப் படி. 1000 மில்லிலிட்டர் = 1 லிட்டர்.'] },
      ],
      data: [
        { t: ['Tally marks', 'கணக்குக் கோடுகள்'], b: ['Count with tally marks. Every fifth mark crosses the four before it, so you can count in fives.', 'கணக்குக் கோடுகளால் எண்ணு. ஒவ்வொரு ஐந்தாவது கோடும் முந்தைய நான்கையும் குறுக்காகக் கடக்கும். அதனால் ஐந்து ஐந்தாக எண்ணலாம்.'] },
        { t: ['Picture graph', 'படவரைபடம்'], b: ['Each picture stands for some things. Read the key first, then count the pictures in each row.', 'ஒவ்வொரு படமும் சில பொருட்களைக் குறிக்கும். முதலில் குறிப்பைப் படி, பிறகு ஒவ்வொரு வரிசையிலும் உள்ள படங்களை எண்ணு.'] },
        { t: ['Bar graph', 'பட்டை வரைபடம்'], b: ['Change the numbers and watch the bars grow. Read across from the top of a bar to the scale.', 'எண்களை மாற்றிப் பட்டைகள் வளர்வதைப் பார். பட்டையின் உச்சியிலிருந்து அளவுகோலுக்குக் குறுக்கே படி.'] },
      ],
    },
    col: { red: ['red', 'சிவப்பு'], blue: ['blue', 'நீல'], yellow: ['yellow', 'மஞ்சள்'], green: ['green', 'பச்சை'] },
    shape: { star: ['star', 'நட்சத்திரம்'] },
    w: { thousandsPlace: ['thousands', 'ஆயிரங்கள்'], tenThousandsPlace: ['ten thousands', 'பத்தாயிரங்கள்'], Th: ['Th', 'ஆ'], TTh: ['TTh', 'ப.ஆ'] },
    nc: {
      fr: { mango: ['mango', 'மாம்பழம்'], apple: ['apple', 'ஆப்பிள்'], orange: ['orange', 'ஆரஞ்சு'], banana: ['banana', 'வாழைப்பழம்'], lemon: ['lemon', 'எலுமிச்சை'], tomato: ['tomato', 'தக்காளி'] },
      frs: { mango: ['mangoes', 'மாம்பழங்கள்'], apple: ['apples', 'ஆப்பிள்கள்'], orange: ['oranges', 'ஆரஞ்சுகள்'], banana: ['bananas', 'வாழைப்பழங்கள்'], lemon: ['lemons', 'எலுமிச்சைகள்'], tomato: ['tomatoes', 'தக்காளிகள்'] },
      cont: { jug: ['jug', 'கூஜா'], bottle: ['bottle', 'பாட்டில்'], bucket: ['bucket', 'வாளி'], pot: ['pot', 'குடம்'], mug: ['mug', 'குவளை'] },
      part: { morning: ['morning', 'காலை'], afternoon: ['afternoon', 'மதியம்'], evening: ['evening', 'மாலை'], night: ['night', 'இரவு'] },
      ev: { wake: ['waking up', 'எழுந்திருத்தல்'], breakfast: ['eating breakfast', 'காலை உணவு உண்ணுதல்'], lunch: ['eating lunch', 'மதிய உணவு உண்ணுதல்'], play: ['playing in the evening', 'மாலையில் விளையாடுதல்'], dinner: ['eating dinner', 'இரவு உணவு உண்ணுதல்'], sleep: ['going to sleep', 'தூங்கச் செல்லுதல்'] },
      act: { clap: ['clapping your hands 3 times', 'கைகளை 3 முறை தட்டுதல்'], drink: ['drinking a glass of water', 'ஒரு டம்ளர் தண்ணீர் குடித்தல்'], brush: ['brushing your teeth', 'பல் துலக்குதல்'], bath: ['taking a bath', 'குளித்தல்'],
        lunch: ['eating lunch', 'மதிய உணவு உண்ணுதல்'], film: ['watching a film', 'ஒரு திரைப்படம் பார்த்தல்'], school: ['a school day', 'ஒரு பள்ளி நாள்'], sleep: ['sleeping at night', 'இரவில் தூங்குதல்'] },
      dur: { clap: ['a few seconds', 'சில விநாடிகள்'], drink: ['less than a minute', 'ஒரு நிமிடத்துக்கும் குறைவு'], brush: ['2 to 3 minutes', '2 முதல் 3 நிமிடங்கள்'], bath: ['about 10 minutes', 'சுமார் 10 நிமிடங்கள்'],
        lunch: ['about 20 minutes', 'சுமார் 20 நிமிடங்கள்'], film: ['about 2 hours', 'சுமார் 2 மணி நேரம்'], school: ['about 6 hours', 'சுமார் 6 மணி நேரம்'], sleep: ['about 10 hours', 'சுமார் 10 மணி நேரம்'] },
      day: { 0: ['Sunday', 'ஞாயிற்றுக்கிழமை'], 1: ['Monday', 'திங்கட்கிழமை'], 2: ['Tuesday', 'செவ்வாய்க்கிழமை'], 3: ['Wednesday', 'புதன்கிழமை'], 4: ['Thursday', 'வியாழக்கிழமை'], 5: ['Friday', 'வெள்ளிக்கிழமை'], 6: ['Saturday', 'சனிக்கிழமை'] },
      mon: { 0: ['January', 'ஜனவரி'], 1: ['February', 'பிப்ரவரி'], 2: ['March', 'மார்ச்'], 3: ['April', 'ஏப்ரல்'], 4: ['May', 'மே'], 5: ['June', 'ஜூன்'], 6: ['July', 'ஜூலை'], 7: ['August', 'ஆகஸ்ட்'], 8: ['September', 'செப்டம்பர்'], 9: ['October', 'அக்டோபர்'], 10: ['November', 'நவம்பர்'], 11: ['December', 'டிசம்பர்'] },
      ribbonOf: ['{c} ribbon', '{c} ரிப்பன்'], flowerOf: ['{c} flower', '{c} பூ'], straight: ['straight', 'நேர்க்கோடு'], curved: ['curved', 'வளைகோடு'],
      standing: ['standing line', 'நிற்கும் கோடு'], sleeping: ['sleeping line', 'படுத்த கோடு'], slanting: ['slanting line', 'சாய்ந்த கோடு'],
      key: ['Each picture = {k}', 'ஒவ்வொரு படமும் = {k}'],
      q: {
        sortCol: ['Which one is a different colour?', 'எது வேறு நிறம்?'], sortShape: ['Which one is a different shape?', 'எது வேறு வடிவம்?'], sortMatch: ['Find the one that is just like this.', 'இதைப் போலவே உள்ளதைக் கண்டுபிடி.'],
        orderUp: ['Tap the towers from shortest to tallest.', 'குட்டை முதல் உயரம் வரை கோபுரங்களை வரிசையாகத் தட்டு.'], orderDown: ['Tap the towers from tallest to shortest.', 'உயரம் முதல் குட்டை வரை கோபுரங்களை வரிசையாகத் தட்டு.'],
        orderNumUp: ['Tap the numbers from smallest to biggest.', 'சிறியது முதல் பெரியது வரை எண்களை வரிசையாகத் தட்டு.'], orderNumDown: ['Tap the numbers from biggest to smallest.', 'பெரியது முதல் சிறியது வரை எண்களை வரிசையாகத் தட்டு.'],
        ribLonger: ['Which ribbon is longer?', 'எந்த ரிப்பன் நீளமானது?'], ribShorter: ['Which ribbon is shorter?', 'எந்த ரிப்பன் குட்டையானது?'],
        plantTall: ['Which plant is the tallest?', 'எந்தச் செடி மிக உயரமானது?'], plantShort: ['Which plant is the shortest?', 'எந்தச் செடி மிகக் குட்டையானது?'],
        ribLongest: ['Which ribbon is the longest?', 'எந்த ரிப்பன் மிக நீளமானது?'], ribShortest: ['Which ribbon is the shortest?', 'எந்த ரிப்பன் மிகக் குட்டையானது?'],
        ribDiff: ['How many squares longer is the {a} ribbon than the {b} ribbon?', '{a} ரிப்பன் {b} ரிப்பனை விட எத்தனை சதுரங்கள் நீளமானது?'],
        heavier: ['Which is heavier?', 'எது கனமானது?'], lighter: ['Which is lighter?', 'எது இலேசானது?'],
        cubes: ['The {f} balances some cubes. How many cubes weigh the same as the {f}?', '{f} சில கனசதுரங்களுக்குச் சமமாக நிற்கிறது. எத்தனை கனசதுரங்கள் {f}-இன் எடைக்குச் சமம்?'],
        cubeDiff: ['How many cubes heavier is the {f} than the {g}?', '{f} {g}-ஐ விட எத்தனை கனசதுரங்கள் கனமானது?'],
        bag: ['The bag balances these weights. How many grams does the bag weigh?', 'பை இந்த எடைக்கற்களுக்குச் சமமாக நிற்கிறது. பையின் எடை எத்தனை கிராம்?'],
        kgToG: ['{a} kg {b} g = how many grams?', '{a} கி.கி. {b} கி. = எத்தனை கிராம்?'], gToKg: ['{g} g = how many kilograms?', '{g} கி. = எத்தனை கிலோகிராம்?'],
        packets: ['How many {p} g packets make 1 kg?', 'எத்தனை {p} கி. பொட்டலங்கள் சேர்ந்தால் 1 கி.கி.?'],
        wAdd: ['A basket has {a} g of beans and {b} g of peas. How many grams is that in all?', 'ஒரு கூடையில் {a} கி. பீன்ஸும் {b} கி. பட்டாணியும் உள்ளன. மொத்தம் எத்தனை கிராம்?'],
        wSub: ['A packet has 1 kg of sugar. {b} g is used for sweets. How many grams are left?', 'ஒரு பொட்டலத்தில் 1 கி.கி. சர்க்கரை உள்ளது. இனிப்புக்கு {b} கி. பயன்படுத்தப்பட்டது. எத்தனை கிராம் மீதி?'],
        wMul: ['One bag of rice weighs {a} kg. How many kilograms do {n} bags weigh?', 'ஒரு அரிசிப் பை {a} கி.கி. எடை. {n} பைகள் எத்தனை கிலோகிராம்?'],
        holdsMore: ['Each one is poured into glasses. Which holds more?', 'ஒவ்வொன்றையும் டம்ளர்களில் ஊற்றினோம். எது அதிகம் கொள்ளும்?'], holdsLess: ['Each one is poured into glasses. Which holds less?', 'ஒவ்வொன்றையும் டம்ளர்களில் ஊற்றினோம். எது குறைவாகக் கொள்ளும்?'],
        jug: ['How much water is in the measuring jug?', 'அளவுக் குவளையில் எவ்வளவு தண்ணீர் உள்ளது?'],
        glasses: ['How many {c} mL glasses can be filled from a {n} L bottle?', '{n} லி. பாட்டிலில் இருந்து எத்தனை {c} மி.லி. டம்ளர்களை நிரப்பலாம்?'],
        lToMl: ['{a} L {b} mL = how many millilitres?', '{a} லி. {b} மி.லி. = எத்தனை மில்லிலிட்டர்?'],
        bucket: ['A bucket holds {n} L. How many {c} L jugs of water fill it?', 'ஒரு வாளியில் {n} லி. பிடிக்கும். அதை நிரப்ப எத்தனை {c} லி. கூஜாக்கள் தண்ணீர் வேண்டும்?'],
        partAfter: ['What comes after {p}?', '{p}-க்குப் பிறகு என்ன வரும்?'], partBefore: ['What comes before {p}?', '{p}-க்கு முன் என்ன வரும்?'],
        first: ['Which do we usually do first in a day?', 'ஒரு நாளில் பொதுவாக எதை முதலில் செய்வோம்?'], longer: ['Which takes longer?', 'எதற்கு அதிக நேரம் ஆகும்?'], shorter: ['Which takes less time?', 'எதற்குக் குறைவான நேரம் ஆகும்?'],
        tomorrow: ['Today is {d}. What day will it be tomorrow?', 'இன்று {d}. நாளை என்ன கிழமை?'], yesterday: ['Today is {d}. What day was it yesterday?', 'இன்று {d}. நேற்று என்ன கிழமை?'],
        afterTomorrow: ['Today is {d}. What day will it be the day after tomorrow?', 'இன்று {d}. நாளை மறுநாள் என்ன கிழமை?'],
        monAfter: ['Which month comes after {m}?', '{m}-க்கு அடுத்த மாதம் எது?'], monBefore: ['Which month comes before {m}?', '{m}-க்கு முந்தைய மாதம் எது?'],
        monFirst: ['Which is the first month of the year?', 'ஆண்டின் முதல் மாதம் எது?'], monLast: ['Which is the last month of the year?', 'ஆண்டின் கடைசி மாதம் எது?'],
        daysIn: ['How many days are there in {m}?', '{m} மாதத்தில் எத்தனை நாட்கள்?'], daysWeek: ['How many days are there in a week?', 'ஒரு வாரத்தில் எத்தனை நாட்கள்?'], monthsYear: ['How many months are there in a year?', 'ஓர் ஆண்டில் எத்தனை மாதங்கள்?'],
        calDay: ['Which day of the week is date {d} in this calendar?', 'இந்த நாட்காட்டியில் {d}-ஆம் தேதி என்ன கிழமை?'], calCount: ['How many times does {w} come in this month?', 'இந்த மாதத்தில் {w} எத்தனை முறை வருகிறது?'],
        calWeek: ['What date is one week after date {d}?', '{d}-ஆம் தேதிக்கு ஒரு வாரம் கழித்து என்ன தேதி?'],
        weeks: ['How many days are there in {w} weeks?', '{w} வாரங்களில் எத்தனை நாட்கள்?'], weeksDays: ['{w} weeks and {d} days = how many days?', '{w} வாரங்கள் {d} நாட்கள் = எத்தனை நாட்கள்?'],
        howMany: ['How many {fs} are there?', 'எத்தனை {fs} உள்ளன?'], mostKind: ['Which kind is there the most of?', 'எந்த வகை அதிகமாக உள்ளது?'], fewestKind: ['Which kind is there the fewest of?', 'எந்த வகை மிகக் குறைவாக உள்ளது?'],
        moreThan: ['How many more {a} than {b} are there?', '{b}-ஐ விட எத்தனை {a} அதிகம் உள்ளன?'], inAll: ['How many are there in all?', 'மொத்தம் எத்தனை உள்ளன?'],
        tallyRead: ['What number do these tally marks show?', 'இந்தக் கணக்குக் கோடுகள் எந்த எண்ணைக் காட்டுகின்றன?'], tallyPick: ['Which tally marks show {n}?', '{n}-ஐக் காட்டும் கணக்குக் கோடுகள் எவை?'],
        voteIntro: ['A class chose their favourite fruit.', 'ஒரு வகுப்பு தங்களுக்குப் பிடித்த பழத்தைத் தேர்ந்தெடுத்தது.'], voteHow: ['How many chose {f}?', 'எத்தனை பேர் {f}-ஐத் தேர்ந்தெடுத்தனர்?'],
        voteMost: ['Which fruit got the most votes?', 'எந்தப் பழத்துக்கு அதிக வாக்குகள் கிடைத்தன?'], voteAll: ['How many children voted in all?', 'மொத்தம் எத்தனை குழந்தைகள் வாக்களித்தனர்?'],
        pictoIntro: ['The picture graph shows fruits sold in a day.', 'படவரைபடம் ஒரு நாளில் விற்ற பழங்களைக் காட்டுகிறது.'], barIntro: ['The bar graph shows fruits sold in a day.', 'பட்டை வரைபடம் ஒரு நாளில் விற்ற பழங்களைக் காட்டுகிறது.'],
        sold: ['How many {fs} were sold?', 'எத்தனை {fs} விற்றன?'], soldMost: ['Which fruit sold the most?', 'எந்தப் பழம் அதிகம் விற்றது?'], soldLeast: ['Which fruit sold the least?', 'எந்தப் பழம் மிகக் குறைவாக விற்றது?'],
        soldMore: ['How many more {a} than {b} were sold?', '{b}-ஐ விட எத்தனை {a} அதிகம் விற்றன?'], soldAll: ['How many fruits were sold in all?', 'மொத்தம் எத்தனை பழங்கள் விற்றன?'],
        lineKind: ['Is this line straight or curved?', 'இந்தக் கோடு நேர்க்கோடா, வளைகோடா?'], lineWhich: ['What kind of straight line is this?', 'இது எந்த வகை நேர்க்கோடு?'],
        letterStraight: ['How many straight lines make this letter?', 'இந்த எழுத்தை எத்தனை நேர்க்கோடுகள் உருவாக்குகின்றன?'], letterCurved: ['How many curved lines are in this letter?', 'இந்த எழுத்தில் எத்தனை வளைகோடுகள் உள்ளன?'],
        area: ['How many squares cover the shape? That is its area.', 'வடிவத்தை எத்தனை சதுரங்கள் மூடுகின்றன? அதுவே அதன் பரப்பளவு.'],
        perim: ['Each square side is 1 cm. What is the perimeter of the shape?', 'ஒவ்வொரு சதுரப் பக்கமும் 1 செ.மீ. வடிவத்தின் சுற்றளவு என்ன?'],
        rectArea: ['A rectangle is {l} cm long and {w} cm wide. What is its area?', 'ஒரு செவ்வகம் {l} செ.மீ. நீளம், {w} செ.மீ. அகலம். அதன் பரப்பளவு என்ன?'],
        rectPerim: ['A rectangle is {l} cm long and {w} cm wide. What is its perimeter?', 'ஒரு செவ்வகம் {l} செ.மீ. நீளம், {w} செ.மீ. அகலம். அதன் சுற்றளவு என்ன?'],
        biggest: ['Which number is the biggest?', 'இவற்றில் மிகப் பெரிய எண் எது?'], inLakh: ['How many {u} make 1 lakh?', 'எத்தனை {u} சேர்ந்தால் 1 இலட்சம்?'],
        more10k: ['What is 10,000 more than {n}?', '{n}-ஐ விட 10,000 அதிகம் என்ன?'],
      },
      h: {
        col: ['Look at the colours.', 'நிறங்களைப் பார்.'], shape: ['Look at the shapes.', 'வடிவங்களைப் பார்.'], match: ['Check the colour, then the shape.', 'முதலில் நிறம், பிறகு வடிவம் பார்.'],
        shortest: ['Find the shortest one first.', 'முதலில் மிகக் குட்டையானதைக் கண்டுபிடி.'], tallest: ['Find the tallest one first.', 'முதலில் மிக உயரமானதைக் கண்டுபிடி.'],
        smallest: ['Find the smallest number first.', 'முதலில் மிகச் சிறிய எண்ணைக் கண்டுபிடி.'], biggest: ['Find the biggest number first.', 'முதலில் மிகப் பெரிய எண்ணைக் கண்டுபிடி.'],
        ribbon: ['Both start at the same line. Look at the other end.', 'இரண்டும் ஒரே கோட்டில் தொடங்குகின்றன. மறு முனையைப் பார்.'], plant: ['All stand on the same ground. Look at the tops.', 'எல்லாம் ஒரே தரையில் நிற்கின்றன. உச்சிகளைப் பார்.'],
        grid: ['They start at different places. Count the squares each one covers.', 'அவை வெவ்வேறு இடங்களில் தொடங்குகின்றன. ஒவ்வொன்றும் மூடும் சதுரங்களை எண்ணு.'],
        down: ['The heavier side goes down.', 'கனமான பக்கம் கீழே இறங்கும்.'], level: ['The beam is level, so both sides weigh the same. Count the cubes.', 'கோல் சமமாக உள்ளது, அதனால் இரு பக்கமும் ஒரே எடை. கனசதுரங்களை எண்ணு.'],
        twoBal: ['Compare the number of cubes on each balance.', 'ஒவ்வொரு தராசிலும் உள்ள கனசதுரங்களின் எண்ணிக்கையை ஒப்பிடு.'],
        kg: ['1 kg is 1000 g.', '1 கி.கி. = 1000 கி.'], addW: ['Add the weights, biggest first.', 'எடைக்கற்களைக் கூட்டு, பெரியதில் தொடங்கு.'],
        glasses: ['Count the glasses each one fills.', 'ஒவ்வொன்றும் எத்தனை டம்ளர்களை நிரப்புகிறது என்று எண்ணு.'], jug: ['Find the mark at the top of the water.', 'தண்ணீரின் மேற்பரப்பில் உள்ள குறியைக் கண்டுபிடி.'],
        half: ['Each small mark is 50 mL.', 'ஒவ்வொரு சிறிய குறியும் 50 மி.லி.'], litre: ['1 L is 1000 mL.', '1 லி. = 1000 மி.லி.'],
        sun: ['Think of the sun: it rises, climbs high, sets, and then it is dark.', 'சூரியனை நினை: உதிக்கிறது, உயரே ஏறுகிறது, மறைகிறது, பிறகு இருட்டு.'],
        ownDay: ['Think about your own day, from waking up to bedtime.', 'எழுந்தது முதல் தூங்கும் வரை உன் நாளை நினைத்துப் பார்.'],
        week: ['Say the days of the week in order.', 'வாரத்தின் நாட்களை வரிசையாகச் சொல்.'], months: ['Say the months in order, starting from January.', 'ஜனவரியிலிருந்து தொடங்கி மாதங்களை வரிசையாகச் சொல்.'],
        knuckles: ['Use your knuckles: a month on a knuckle has 31 days.', 'கைமுட்டிகளைப் பயன்படுத்து: முட்டியில் வரும் மாதத்துக்கு 31 நாட்கள்.'],
        calDay: ['Find {d}, then look up to the top of its column.', '{d}-ஐக் கண்டுபிடி, பிறகு அதன் நிரலின் மேலே பார்.'], calCol: ['Count the dates in that column.', 'அந்த நிரலில் உள்ள தேதிகளை எண்ணு.'],
        calWeek: ['One week later is one row down.', 'ஒரு வாரம் கழித்து என்றால் ஒரு வரிசை கீழே.'], week7: ['1 week has 7 days.', '1 வாரத்தில் 7 நாட்கள்.'],
        touch: ['Touch each {f} as you count it.', 'ஒவ்வொரு {f}-ஐயும் தொட்டு எண்ணு.'], groups: ['Sort them into groups first, then count each group.', 'முதலில் குழுக்களாகப் பிரி, பிறகு ஒவ்வொரு குழுவையும் எண்ணு.'],
        tally: ['Each bundle with a line across is 5. Count in fives, then count the rest.', 'குறுக்குக் கோடுள்ள ஒவ்வொரு கட்டும் 5. ஐந்து ஐந்தாக எண்ணி, பிறகு மீதியை எண்ணு.'],
        rowCount: ['Count the pictures in the row.', 'அந்த வரிசையில் உள்ள படங்களை எண்ணு.'], key: ['Read the key: each picture stands for {k}.', 'குறிப்பைப் படி: ஒவ்வொரு படமும் {k}-ஐக் குறிக்கும்.'],
        bar: ['Go to the top of the bar, then look across to the numbers.', 'பட்டையின் உச்சிக்குச் சென்று, எண்களுக்குக் குறுக்கே பார்.'], scale: ['The scale goes up by {s}.', 'அளவுகோல் {s}, {s} ஆக உயர்கிறது.'],
        bend: ['Does the line bend anywhere?', 'கோடு எங்காவது வளைகிறதா?'], lineDir: ['Does it go up and down, side to side, or lean?', 'அது மேலும் கீழும் செல்கிறதா, பக்கவாட்டில் செல்கிறதா, அல்லது சாய்கிறதா?'],
        trace: ['Trace each line with your finger. A new line starts where two lines meet.', 'ஒவ்வொரு கோட்டையும் விரலால் தடவிப் பார். இரண்டு கோடுகள் சந்திக்கும் இடத்தில் புதிய கோடு தொடங்கும்.'],
        rows: ['Count the squares in one row, then count the rows.', 'ஒரு வரிசையில் உள்ள சதுரங்களை எண்ணு, பிறகு வரிசைகளை எண்ணு.'],
        edge: ['Walk round the edge and count every square side you pass.', 'விளிம்பைச் சுற்றி நடந்து, கடக்கும் ஒவ்வொரு சதுரப் பக்கத்தையும் எண்ணு.'],
        areaRule: ['Area = length × width.', 'பரப்பளவு = நீளம் × அகலம்.'], perimRule: ['Perimeter = all four sides added.', 'சுற்றளவு = நான்கு பக்கங்களின் கூட்டுத்தொகை.'],
        place: ['Name the place of each digit, starting from the ones.', 'ஒன்றுகளில் தொடங்கி, ஒவ்வொரு இலக்கத்தின் இடத்தையும் சொல்.'], left: ['Compare from the left, place by place.', 'இடப்பக்கத்திலிருந்து இடம் இடமாக ஒப்பிடு.'],
        lakh: ['1 lakh = 1,00,000.', '1 இலட்சம் = 1,00,000.'], tenK: ['Only the ten thousands digit changes.', 'பத்தாயிரங்கள் இலக்கம் மட்டுமே மாறும்.'],
      },
      y: {
        sortCol: ['All the others are {a}. This one is {b}, so it is different.', 'மற்றவை எல்லாம் {a} நிறம். இது {b} நிறம், அதனால் இது வேறுபட்டது.'],
        sortShape: ['Each of the others is a {a}. This one is a {b}, so it is different.', 'மற்றவை ஒவ்வொன்றும் {a}. இது {b}, அதனால் இது வேறுபட்டது.'],
        sortMatch: ['It has the same colour and the same shape: {x}.', 'இது அதே நிறம், அதே வடிவம்: {x}.'],
        towers: ['Count the blocks in each tower: {list}.', 'ஒவ்வொரு கோபுரத்திலும் உள்ள கட்டைகளை எண்ணு: {list}.'], inOrder: ['In order: {list}.', 'வரிசையாக: {list}.'],
        ribLong: ['The {c} ribbon goes further, so it is longer.', '{c} ரிப்பன் அதிக தூரம் செல்கிறது, அதனால் அது நீளமானது.'], ribShort: ['The {c} ribbon stops first, so it is shorter.', '{c} ரிப்பன் முதலில் முடிகிறது, அதனால் அது குட்டையானது.'],
        plantTall: ['The plant with the {c} flower reaches highest, so it is the tallest.', '{c} பூ உள்ள செடி மிக உயரம் வரை செல்கிறது, அதனால் அதுவே மிக உயரமானது.'],
        plantShort: ['The plant with the {c} flower is the lowest, so it is the shortest.', '{c} பூ உள்ள செடி மிகத் தாழ்வாக உள்ளது, அதனால் அதுவே மிகக் குட்டையானது.'],
        squares: ['Count the squares: {list}.', 'சதுரங்களை எண்ணு: {list}.'], ribLongest: ['So the {c} ribbon is the longest.', 'ஆகவே {c} ரிப்பன் மிக நீளமானது.'], ribShortest: ['So the {c} ribbon is the shortest.', 'ஆகவே {c} ரிப்பன் மிகக் குட்டையானது.'],
        down: ['The {f} side goes down, so the {f} is heavier than the {g}.', '{f} உள்ள பக்கம் கீழே இறங்குகிறது. அதனால் {f} {g}-ஐ விடக் கனமானது.'],
        up: ['The {f} side goes up, so the {f} is lighter than the {g}.', '{f} உள்ள பக்கம் மேலே எழுகிறது. அதனால் {f} {g}-ஐ விட இலேசானது.'],
        level: ['The beam is level, so the {f} weighs the same as {n} cubes.', 'கோல் சமமாக உள்ளது. அதனால் {f}-இன் எடை {n} கனசதுரங்களின் எடைக்குச் சமம்.'],
        twoBal: ['The {f} weighs {a} cubes and the {g} weighs {b} cubes.', '{f} = {a} கனசதுரங்கள், {g} = {b} கனசதுரங்கள்.'],
        moreCubes: ['{a} is more than {b}, so the {f} is heavier.', '{a} என்பது {b}-ஐ விட அதிகம். அதனால் {f} கனமானது.'], fewerCubes: ['{a} is less than {b}, so the {f} is lighter.', '{a} என்பது {b}-ஐ விடக் குறைவு. அதனால் {f} இலேசானது.'],
        weights: ['The weights are {list}.', 'எடைக்கற்கள்: {list}.'], grams: ['In grams: {sum} = {g} g.', 'கிராமில்: {sum} = {g} கி.'],
        kgIs: ['{a} kg = {a1000} g.', '{a} கி.கி. = {a1000} கி.'], gIs: ['So {a1000} + {b} = {g} g.', 'ஆகவே {a1000} + {b} = {g} கி.'],
        gToKg: ['1000 g make 1 kg, so {g} g = {k} kg.', '1000 கி. = 1 கி.கி. அதனால் {g} கி. = {k} கி.கி.'], packets: ['1 kg = 1000 g, and 1000 ÷ {p} = {n}.', '1 கி.கி. = 1000 கி. 1000 ÷ {p} = {n}.'],
        wAdd: ['Add: {a} + {b} = {s} g.', 'கூட்டு: {a} + {b} = {s} கி.'], wSub: ['1 kg = 1000 g, and 1000 − {b} = {s} g.', '1 கி.கி. = 1000 கி. 1000 − {b} = {s} கி.'], wMul: ['{n} × {a} = {s} kg.', '{n} × {a} = {s} கி.கி.'],
        glasses: ['The {a} fills {x} glasses and the {b} fills {y} glasses.', '{a} {x} டம்ளர்களை நிரப்புகிறது, {b} {y} டம்ளர்களை நிரப்புகிறது.'],
        holdsMore: ['More glasses means it holds more, so the {a} holds more.', 'அதிக டம்ளர்கள் என்றால் அதிகம் கொள்ளும். அதனால் {a} அதிகம் கொள்ளும்.'],
        holdsLess: ['Fewer glasses means it holds less, so the {a} holds less.', 'குறைவான டம்ளர்கள் என்றால் குறைவாகக் கொள்ளும். அதனால் {a} குறைவாகக் கொள்ளும்.'],
        jug: ['The water reaches the {m} mL mark.', 'தண்ணீர் {m} மி.லி. குறி வரை உள்ளது.'], jugHalf: ['It is halfway between {a} and {b}, so it is {m} mL.', 'அது {a}-க்கும் {b}-க்கும் நடுவில் உள்ளது. அதனால் {m} மி.லி.'],
        glassesL: ['{n} L = {ml} mL, and {ml} ÷ {c} = {k}.', '{n} லி. = {ml} மி.லி. {ml} ÷ {c} = {k}.'], lIs: ['1 L = 1000 mL, so {a} L = {a1000} mL.', '1 லி. = 1000 மி.லி. அதனால் {a} லி. = {a1000} மி.லி.'],
        mlIs: ['So {a1000} + {b} = {s} mL.', 'ஆகவே {a1000} + {b} = {s} மி.லி.'],
        dayOrder: ['A day goes morning, afternoon, evening, night, then morning again.', 'ஒரு நாள்: காலை, மதியம், மாலை, இரவு, பிறகு மீண்டும் காலை.'],
        partAfter: ['So {a} comes after {p}.', 'ஆகவே {p}-க்குப் பிறகு {a} வரும்.'], partBefore: ['So {a} comes before {p}.', 'ஆகவே {p}-க்கு முன் {a} வரும்.'],
        firstLater: ['First: {a}. Later: {b}.', 'முதலில்: {a}. பிறகு: {b}.'], takes: ['{a}: {x}.', '{a}: {x}.'],
        weekOrder: ['The days go Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and then Sunday again.', 'நாட்கள்: ஞாயிறு, திங்கள், செவ்வாய், புதன், வியாழன், வெள்ளி, சனி, பிறகு மீண்டும் ஞாயிறு.'],
        dayAfter: ['The day after {d} is {a}.', '{d}-க்கு அடுத்த நாள் {a}.'], dayBefore: ['The day before {d} is {a}.', '{d}-க்கு முந்தைய நாள் {a}.'], twoAfter: ['Two days after {d}: {b}, then {a}.', '{d}-க்குப் பிறகு இரண்டு நாட்கள்: {b}, பிறகு {a}.'],
        months: ['The 12 months in order: {list}.', 'வரிசையாக 12 மாதங்கள்: {list}.'], newYear: ['After December, a new year starts with January.', 'டிசம்பருக்குப் பிறகு ஜனவரியுடன் புதிய ஆண்டு தொடங்கும்.'],
        daysIn: ['{m} has {n} days.', '{m} மாதத்தில் {n} நாட்கள்.'],
        monthRule: ['30 days: April, June, September, November. February has 28, or 29 in a leap year. All the rest have 31.', '30 நாட்கள்: ஏப்ரல், ஜூன், செப்டம்பர், நவம்பர். பிப்ரவரிக்கு 28, லீப் ஆண்டில் 29. மற்ற எல்லா மாதங்களுக்கும் 31.'],
        week: ['Sunday to Saturday is 7 days.', 'ஞாயிறு முதல் சனி வரை 7 நாட்கள்.'], year: ['January to December is 12 months.', 'ஜனவரி முதல் டிசம்பர் வரை 12 மாதங்கள்.'],
        calDay: ['Date {d} is in the {w} column.', '{d}-ஆம் தேதி {w} நிரலில் உள்ளது.'], calCount: ['Count down the {w} column: {list}.', '{w} நிரலில் கீழே எண்ணு: {list}.'],
        calWeek: ['One week is 7 days: {d} + 7 = {a}. It is just below {d}.', 'ஒரு வாரம் = 7 நாட்கள்: {d} + 7 = {a}. அது {d}-க்கு நேர் கீழே உள்ளது.'],
        weeks: ['1 week = 7 days, so {w} × 7 = {a}.', '1 வாரம் = 7 நாட்கள். ஆகவே {w} × 7 = {a}.'], weeksDays: ['{w} × 7 = {x}, and {x} + {d} = {a}.', '{w} × 7 = {x}. பிறகு {x} + {d} = {a}.'],
        groups: ['Sort them into groups: {list}.', 'குழுக்களாகப் பிரி: {list}.'], most: ['The {f} group is the biggest.', '{f} குழுவே பெரியது.'], fewest: ['The {f} group is the smallest.', '{f} குழுவே சிறியது.'],
        tallyB: ['{b} bundles of 5 make {f}.', '5-களின் {b} கட்டுகள் = {f}.'], tallyR: ['{f} and {r} more make {n}.', '{f}-உம் இன்னும் {r}-உம் சேர்ந்து {n}.'], tallyN: ['Count the marks: {n}.', 'கோடுகளை எண்ணு: {n}.'],
        tallyIs: ['{n} = {b} bundles of 5 and {r} more.', '{n} = 5-களின் {b} கட்டுகளும் இன்னும் {r}-உம்.'], rows: ['Count each row: {list}.', 'ஒவ்வொரு வரிசையையும் எண்ணு: {list}.'],
        picto: ['{n} pictures × {k} = {v}.', '{n} படங்கள் × {k} = {v}.'], bar: ['The {f} bar reaches {v}.', '{f} பட்டை {v} வரை செல்கிறது.'],
        straight: ['A straight line does not bend. A curved line bends.', 'நேர்க்கோடு வளையாது. வளைகோடு வளையும்.'],
        standing: ['It goes straight up and down, like a flagpole.', 'அது கொடிக்கம்பம் போல நேராக மேலும் கீழும் செல்கிறது.'], sleeping: ['It lies flat from side to side, like the edge of a table.', 'அது மேசையின் விளிம்பு போலப் பக்கவாட்டில் படுத்திருக்கிறது.'],
        slanting: ['It leans to one side, like a slide in a park.', 'அது பூங்காவின் சறுக்குமரம் போல ஒரு பக்கம் சாய்ந்துள்ளது.'],
        letter: ['The letter {l} has {s} straight lines and {c} curved lines.', '{l} என்ற எழுத்தில் {s} நேர்க்கோடுகளும் {c} வளைகோடுகளும் உள்ளன.'],
        area: ['{r} rows of {c} squares: {r} × {c} = {a}.', '{c} சதுரங்கள் கொண்ட {r} வரிசைகள்: {r} × {c} = {a}.'],
        areaCut: ['The big rectangle has {R} × {C} = {A} squares. {x} × {y} = {cut} are cut away, and {A} − {cut} = {a}.', 'பெரிய செவ்வகத்தில் {R} × {C} = {A} சதுரங்கள். {x} × {y} = {cut} சதுரங்கள் வெட்டப்பட்டுள்ளன. {A} − {cut} = {a}.'],
        perim: ['Round the edge: {sides} = {p} cm.', 'விளிம்பைச் சுற்றி: {sides} = {p} செ.மீ.'],
        corner: ['Cutting a corner out of a rectangle does not change its perimeter.', 'செவ்வகத்தின் ஒரு மூலையை வெட்டினால் சுற்றளவு மாறாது.'],
        rectArea: ['Area = length × width = {l} × {w} = {a} sq cm.', 'பரப்பளவு = நீளம் × அகலம் = {l} × {w} = {a} ச.செ.மீ.'], rectPerim: ['Perimeter = {l} + {w} + {l} + {w} = {p} cm.', 'சுற்றளவு = {l} + {w} + {l} + {w} = {p} செ.மீ.'],
        sameLen: ['All have the same number of digits. Compare from the left, place by place.', 'எல்லாவற்றிலும் ஒரே எண்ணிக்கை இலக்கங்கள். இடப்பக்கத்திலிருந்து இடம் இடமாக ஒப்பிடு.'],
        bigPlace: ['In the {place} place, {x} is the biggest digit, so {n} is the biggest.', '{place} இடத்தில் {x} பெரிய இலக்கம். அதனால் {n} மிகப் பெரியது.'],
        inLakh: ['1 lakh = 1,00,000, and 1,00,000 ÷ {u} = {k}.', '1 இலட்சம் = 1,00,000. 1,00,000 ÷ {u} = {k}.'], tenK: ['Add 1 to the ten thousands digit: {n} → {a}.', 'பத்தாயிரங்கள் இலக்கத்துடன் 1 சேர்: {n} → {a}.'],
      },
      ui: {
        undo: ['Tap one again to take it back.', 'மீண்டும் தட்டினால் திரும்ப எடுக்கலாம்.'], tower: ['{n} blocks tall', '{n} கட்டைகள் உயரம்'],
        byCol: ['By colour', 'நிறப்படி'], byShape: ['By shape', 'வடிவப்படி'], mix: ['Mix up', 'கலை'], putOrder: ['Put in order', 'வரிசைப்படுத்து'],
        sortedCol: ['Sorted by colour: {n} groups.', 'நிறப்படி பிரித்தது: {n} குழுக்கள்.'], sortedShape: ['Sorted by shape: {n} groups.', 'வடிவப்படி பிரித்தது: {n} குழுக்கள்.'], mixed: ['All mixed up.', 'எல்லாம் கலந்துள்ளன.'],
        shortToTall: ['Shortest to tallest: {list}', 'குட்டையிலிருந்து உயரம் வரை: {list}'],
        isLonger: ['The {c} ribbon is longer.', '{c} ரிப்பன் நீளமானது.'], sameLen: ['Both are the same length.', 'இரண்டும் ஒரே நீளம்.'],
        rises: ['The sun rises.', 'சூரியன் உதிக்கிறது.'], high: ['The sun is high in the sky.', 'சூரியன் வானில் உயரே உள்ளது.'], sets: ['The sun sets.', 'சூரியன் மறைகிறது.'], dark: ['It is dark. We see the moon and stars.', 'இருட்டாக உள்ளது. நிலவையும் நட்சத்திரங்களையும் பார்க்கிறோம்.'],
        nextDay: ['Next day', 'அடுத்த நாள்'], todayTomorrow: ['Today: {d}. Tomorrow: {a}.', 'இன்று: {d}. நாளை: {a}.'],
        prevMonth: ['Previous month', 'முந்தைய மாதம்'], nextMonth: ['Next month', 'அடுத்த மாதம்'], monthIs: ['{m} has {n} days and starts on a {d}.', '{m} மாதத்தில் {n} நாட்கள், அது {d} அன்று தொடங்குகிறது.'],
        changeL: ['Change left', 'இடப்பக்கத்தை மாற்று'], changeR: ['Change right', 'வலப்பக்கத்தை மாற்று'], isHeavier: ['The {f} is heavier.', '{f} கனமானது.'], same: ['They weigh the same.', 'இரண்டும் ஒரே எடை.'],
        emptyPan: ['Empty the pan', 'தட்டைக் காலி செய்'], gKg: ['{g} g = {k} kg {r} g', '{g} கி. = {k} கி.கி. {r} கி.'],
        pour: ['+100 mL', '+100 மி.லி.'], pourOut: ['−100 mL', '−100 மி.லி.'], ml: ['{m} mL', '{m} மி.லி.'], litre: ['1000 mL = 1 litre', '1000 மி.லி. = 1 லிட்டர்'],
        count: ['Count', 'எண்ணிக்கை'], areaIs: ['Area: {a} squares. Perimeter: {p} cm.', 'பரப்பளவு: {a} சதுரங்கள். சுற்றளவு: {p} செ.மீ.'],
        lakhs: ['Lakhs', 'இலட்சங்கள்'], tenThousands: ['Ten thousands', 'பத்தாயிரங்கள்'], thousands: ['Thousands', 'ஆயிரங்கள்'],
      },
    },
  }, u: { g: ['g', 'கி.'], kg: ['kg', 'கி.கி.'], mL: ['mL', 'மி.லி.'], L: ['L', 'லி.'], sq: ['squares', 'சதுரங்கள்'], sqcm: ['sq cm', 'ச.செ.மீ.'], days: ['days', 'நாட்கள்'], cubes: ['cubes', 'கனசதுரங்கள்'] } });

  // day names for the calendar header: three short forms per language (pick, not pairs, because "Sun" is already the sun)
  // short weekday heads; machine-written for te, kn, ml, bn, mr, gu (needs a native check)
  const DAY3 = [['Sun', 'ஞா', 'रवि', 'ఆది', 'ಭಾನು', 'ഞാ', 'রবি', 'रवि', 'રવિ'], ['Mon', 'தி', 'सोम', 'సోమ', 'ಸೋಮ', 'തി', 'সোম', 'सोम', 'સોમ'], ['Tue', 'செ', 'मंगल', 'మంగళ', 'ಮಂಗಳ', 'ചൊ', 'মঙ্গল', 'मंगळ', 'મંગળ'],
    ['Wed', 'பு', 'बुध', 'బుధ', 'ಬುಧ', 'ബു', 'বুধ', 'बुध', 'બુધ'], ['Thu', 'வி', 'गुरु', 'గురు', 'ಗುರು', 'വ്യാ', 'বৃহঃ', 'गुरु', 'ગુરુ'], ['Fri', 'வெ', 'शुक्र', 'శుక్ర', 'ಶುಕ್ರ', 'വെ', 'শুক্র', 'शुक्र', 'શુક્ર'], ['Sat', 'ச', 'शनि', 'శని', 'ಶನಿ', 'ശ', 'শনি', 'शनि', 'શનિ']]
    .map(([en, ta, hi, te, kn, ml, bn, mr, gu]) => ({ en, ta, hi, te, kn, ml, bn, mr, gu }));

  const { skill } = Engine, V = VIS, S = 'maths', C = V.C, esc = Engine.esc;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const distinct = (r, lo, hi, n) => r.shuffle(range(lo, hi)).slice(0, n);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const fmtIN = n => { const s = String(n); if (s.length <= 3) return s; return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3); };
  const HEX = { red: '#e0533d', blue: '#3b82c4', yellow: '#f0c02f', green: '#3a9d4f' };
  const CO = Object.keys(HEX), SH = ['circle', 'square', 'triangle', 'star'];
  const col = c => t('m.col.' + c), shp = s => t('m.shape.' + s);
  const FR = ['mango', 'apple', 'orange', 'banana', 'lemon', 'tomato'];   // counter pictures (img/counters); carrot left out: feminine in Hindi
  const frImg = f => `img/counters/${f}.webp`, fr = f => t('m.nc.fr.' + f), frs = f => t('m.nc.frs.' + f);
  const fruitChoice = f => ({ v: f, img: frImg(f), html: fr(f) });
  const swatch = c => `<span class="nc-sw" style="background:${HEX[c]}" aria-hidden="true"></span>`;
  const svg = (vb, body, label, cls = '') => `<svg class="r3 nc-svg ${cls}" viewBox="${vb}" role="img" aria-label="${esc(label || '')}">${body}</svg>`;

  // ======================= pictures =======================
  function shapeSvg({ shape, col: c }, cls = '') {
    let el;
    if (shape === 'circle') el = '<circle cx="50" cy="50" r="34"/>';
    if (shape === 'square') el = '<rect x="20" y="20" width="60" height="60" rx="4"/>';
    if (shape === 'triangle') el = '<polygon points="50,14 88,82 12,82"/>';
    if (shape === 'star') el = `<polygon points="${range(0, 9).map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 16 : 40; return `${(50 + Math.cos(a) * rr).toFixed(1)},${(53 + Math.sin(a) * rr).toFixed(1)}`; }).join(' ')}"/>`;
    return svg('0 0 100 100', `<g class="nc-it" data-shape="${shape}" data-col="${c}" fill="${HEX[c]}" stroke="#00000055" stroke-width="3" stroke-linejoin="round">${el}</g>`, `${col(c)} ${shp(shape)}`, 'nc-shape ' + cls);
  }
  function towerSvg(v, c) {
    const H = 9 * 15 + 8; let s = `<rect x="0" y="${H - 4}" width="40" height="4" rx="2" fill="currentColor" opacity=".35"/>`;
    for (let i = 0; i < v; i++) s += `<rect class="nc-blk" x="5" y="${H - 4 - (i + 1) * 15}" width="30" height="13" rx="2" fill="${HEX[c]}" stroke="#00000044"/>`;
    return svg(`0 0 40 ${H}`, s, t('m.nc.ui.tower', { n: v }), 'nc-tower');
  }
  // ribbons (aligned or on a grid) and plants: data-c names the colour, geometry carries the length
  function ribbons(items, { grid = false } = {}) {
    const u = grid ? 22 : 26, W = grid ? 12 * u + 20 : 300, rowH = grid ? u + 10 : 44, H = items.length * rowH + 16; let s = '';
    if (grid) { for (let i = 0; i <= 12; i++) s += `<line x1="${10 + i * u}" y1="6" x2="${10 + i * u}" y2="${H - 6}" stroke="currentColor" opacity=".22"/>`; }
    else s += `<line x1="20" y1="4" x2="20" y2="${H - 4}" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/>`;
    items.forEach((it, i) => { const y = 10 + i * rowH + (grid ? 5 : 8), x = grid ? 10 + it.start * u : 20;
      s += `<rect class="nc-len" data-c="${it.col}" x="${x}" y="${y}" width="${it.len * u}" height="${grid ? u - 8 : 22}" rx="6" fill="${HEX[it.col]}" stroke="#00000044"/>`;
      if (grid) for (let k = 1; k < it.len; k++) s += `<line x1="${x + k * u}" y1="${y}" x2="${x + k * u}" y2="${y + u - 8}" stroke="#00000033"/>`; });
    return svg(`0 0 ${W} ${H}`, s, items.map(it => t('m.nc.ribbonOf', { c: col(it.col) })).join(', '), 'nc-ribbons');
  }
  function plants(items) {
    let s = '<rect x="0" y="200" width="300" height="10" rx="3" fill="#8a6a42"/>';
    items.forEach((it, i) => { const x = 60 + i * 90, top = 200 - it.h * 16;
      s += `<g class="nc-plant" data-c="${it.col}" data-top="${top}"><line x1="${x}" y1="200" x2="${x}" y2="${top + 10}" stroke="#3a9d4f" stroke-width="6" stroke-linecap="round"/>`;
      for (let k = 1; k < it.h - 1; k += 2) s += `<ellipse cx="${x + (k % 4 === 1 ? 12 : -12)}" cy="${200 - k * 16}" rx="12" ry="6" fill="#4cb563"/>`;
      s += `<circle cx="${x}" cy="${top + 4}" r="12" fill="${HEX[it.col]}" stroke="#00000044"/><circle cx="${x}" cy="${top + 4}" r="4" fill="#fff6c8"/></g>`; });
    return svg('0 0 300 214', s, items.map(it => t('m.nc.flowerOf', { c: col(it.col) })).join(', '), 'nc-plants');
  }
  // a balance: side = { fruit } | { cubes: n } | { weights: [g...] } | { bag: true }; tilt > 0 means the right pan is lower
  function balance(L, R, tilt = 0) {
    const a = tilt * 12 * Math.PI / 180, cx = 160, cy = 54, half = 110;
    const end = sgn => [cx + sgn * half * Math.cos(a), cy + sgn * half * Math.sin(a)];
    const pan = (side, [x, y], which) => {
      const py = y + 58; let s = `<line x1="${x}" y1="${y}" x2="${x - 34}" y2="${py}" stroke="currentColor" stroke-width="1.5" opacity=".7"/><line x1="${x}" y1="${y}" x2="${x + 34}" y2="${py}" stroke="currentColor" stroke-width="1.5" opacity=".7"/>`;
      s += `<path d="M${x - 44} ${py} Q${x} ${py + 22} ${x + 44} ${py} Z" fill="${C.brass}" stroke="#00000055"/>`;
      let inner = '';
      if (side.fruit) inner = `<image href="${frImg(side.fruit)}" x="${x - 32}" y="${py - 60}" width="64" height="64"/>`;
      if (side.cubes) for (let i = 0; i < side.cubes; i++) { const c = i % 5, rr = Math.floor(i / 5); inner += `<rect class="nc-cube" x="${x - 38 + c * 15.5}" y="${py - 14 - rr * 15}" width="13" height="13" rx="2" fill="${C.ten}" stroke="#00000044"/>`; }
      if (side.weights) { // two weights to a row, labels inside, biggest at the bottom
        const ww = g => g >= 1000 ? 44 : g >= 500 ? 40 : g >= 200 ? 37 : g >= 100 ? 34 : 31, wh = g => g >= 1000 ? 26 : g >= 500 ? 23 : 21;
        const rows = []; side.weights.forEach((g, i) => { (rows[i >> 1] = rows[i >> 1] || []).push(g); }); let base = py - 2;
        rows.forEach(row => { const h = Math.max(...row.map(wh)); let wx = x - (sum(row.map(ww)) + 3 * (row.length - 1)) / 2;
          row.forEach(g => { const w = ww(g), hh = wh(g); inner += `<g class="nc-wt" data-g="${g}"><path d="M${wx} ${base} L${wx + 4} ${base - hh} L${wx + w - 4} ${base - hh} L${wx + w} ${base} Z" fill="#596273" stroke="#00000088"/><text x="${wx + w / 2}" y="${base - hh / 2 + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${esc(wLabel(g))}</text></g>`; wx += w + 3; });
          base -= h + 2; }); }
      if (side.bag) inner = `<path d="M${x - 24} ${py} Q${x - 30} ${py - 30} ${x - 12} ${py - 42} L${x + 12} ${py - 42} Q${x + 30} ${py - 30} ${x + 24} ${py} Z" fill="#c9a36b" stroke="#00000066"/><text x="${x}" y="${py - 14}" text-anchor="middle" font-size="18" font-weight="900" fill="#3a2c18">?</text>`;
      return `<g class="nc-pan" data-side="${which}">${s}${inner}</g>`;
    };
    const l = end(-1), r = end(1);
    let s = `<rect x="${cx - 40}" y="190" width="80" height="10" rx="4" fill="${C.slab}"/><rect x="${cx - 5}" y="${cy}" width="10" height="138" fill="${C.steel}"/>`;
    s += `<line x1="${l[0]}" y1="${l[1]}" x2="${r[0]}" y2="${r[1]}" stroke="${C.wood}" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${C.brass}"/>`;
    s += pan(L, l, 'L') + pan(R, r, 'R');
    return svg('0 -14 320 218', s, '', `nc-balance tilt-${tilt}`);
  }
  // containers and glasses for capacity
  const CONT = {
    jug: '<path d="M14 8 H46 L44 50 Q44 56 38 56 H22 Q16 56 16 50 Z" /><path d="M46 16 Q58 18 56 34 Q54 42 45 42" fill="none" stroke-width="4"/>',
    bottle: '<path d="M24 4 H36 V14 Q46 20 46 30 V54 Q46 58 42 58 H18 Q14 58 14 54 V30 Q14 20 24 14 Z"/>',
    bucket: '<path d="M8 16 H52 L46 56 H14 Z"/><path d="M8 16 Q30 -6 52 16" fill="none" stroke-width="3"/>',
    pot: '<path d="M22 6 H38 V14 Q54 22 54 38 Q54 58 30 58 Q6 58 6 38 Q6 22 22 14 Z"/>',
    mug: '<path d="M12 12 H42 V52 Q42 56 38 56 H16 Q12 56 12 52 Z"/><path d="M42 20 Q54 22 52 34 Q50 42 42 42" fill="none" stroke-width="4"/>',
  };
  const contSvg = k => svg('0 0 60 60', `<g fill="${C.hund}" stroke="${C.hund}" stroke-linejoin="round">${CONT[k]}</g>`, t('m.nc.cont.' + k), 'nc-cont');
  const glass = () => '<svg class="nc-glass" viewBox="0 0 20 28" aria-hidden="true"><path d="M2 2 H18 L15 26 H5 Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.6 9 H16.4 L15 26 H5 Z" fill="#5fb3e6"/></svg>';
  function capRows(rows) {
    return `<div class="nc-cap">${rows.map(r => `<div class="nc-caprow" data-k="${r.k}">${contSvg(r.k)}<span class="nc-eq" aria-hidden="true">→</span><span class="nc-glasses" aria-label="${r.n}">${range(1, r.n).map(glass).join('')}</span></div>`).join('')}</div>`;
  }
  function jugSvg(ml, step) {
    const top = 24, bot = 244, px = (bot - top) / 1000, y = v => bot - v * px; let s = '';
    s += `<path d="M50 ${top - 12} H170 L166 ${bot + 4} Q166 ${bot + 12} 158 ${bot + 12} H62 Q54 ${bot + 12} 54 ${bot + 4} Z" fill="#ffffff22" stroke="currentColor" stroke-width="2.5"/>`;
    s += `<rect class="nc-water" x="56" y="${y(ml)}" width="108" height="${bot + 8 - y(ml)}" fill="#5fb3e6" opacity=".85"/>`;
    for (let v = 0; v <= 1000; v += 50) { const big = v % 100 === 0; s += `<line x1="${big ? 140 : 150}" y1="${y(v)}" x2="166" y2="${y(v)}" stroke="currentColor" stroke-width="${big ? 2 : 1}"/>`;
      if (big && v) s += `<text class="nc-tick" x="136" y="${y(v) + 4}" text-anchor="end" font-size="12" font-weight="800" fill="currentColor">${v}</text>`; }
    s += `<text x="110" y="${top - 16}" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">${t('u.mL')}</text>`;
    return svg('20 -10 180 272', s, t('m.nc.ui.ml', { m: '?' }), 'nc-jug' + (step === 50 ? ' half' : ''));
  }
  // sun, sky and moon for the parts of a day
  function partSvg(p) {
    const sky = { morning: '#ffd9a0', afternoon: '#8fd0ff', evening: '#f39a6b', night: '#1d2340' }[p]; let s = `<rect width="80" height="50" rx="8" fill="${sky}"/><rect y="38" width="80" height="12" rx="4" fill="#4c9a54"/>`;
    if (p === 'morning') s += '<circle cx="18" cy="38" r="11" fill="#f6b23c"/>';
    if (p === 'afternoon') s += '<circle cx="40" cy="14" r="10" fill="#ffd23c"/>';
    if (p === 'evening') s += '<circle cx="64" cy="40" r="11" fill="#e2552e"/>';
    if (p === 'night') s += '<path d="M48 10 A12 12 0 1 0 60 26 A9 9 0 1 1 48 10 Z" fill="#f4f1d0"/><circle cx="14" cy="10" r="1.6" fill="#fff"/><circle cx="26" cy="20" r="1.2" fill="#fff"/><circle cx="70" cy="8" r="1.4" fill="#fff"/>';
    return `<svg class="nc-part" viewBox="0 0 80 50" aria-hidden="true">${s}</svg>`;
  }
  // a month as a calendar grid (weeks start on Sunday); data-d and data-col let the checker read it back
  function calendarSvg(y, m, mark) {
    const first = new Date(Date.UTC(y, m, 1)).getUTCDay(), n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), rows = Math.ceil((first + n) / 7);
    const cw = 40, ch = 30, H = 58 + rows * ch; let s = `<text x="140" y="20" text-anchor="middle" font-size="16" font-weight="900" fill="currentColor">${esc(t('m.nc.mon.' + m))} ${y}</text>`;
    DAY3.forEach((d, i) => { s += `<text x="${i * cw + 20}" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor" opacity=".75">${I18N.pick(d)}</text>`; });
    for (let d = 1; d <= n; d++) { const k = first + d - 1, c = k % 7, r = Math.floor(k / 7), x = c * cw, yy = 52 + r * ch, on = mark?.includes(d);
      s += `<g class="nc-day" data-d="${d}" data-col="${c}"><rect x="${x + 2}" y="${yy}" width="${cw - 4}" height="${ch - 4}" rx="5" fill="${on ? C.one : 'currentColor'}" opacity="${on ? 1 : .08}"/><text x="${x + 20}" y="${yy + 18}" text-anchor="middle" font-size="13" font-weight="800" fill="${on ? '#1f2433' : 'currentColor'}">${d}</text></g>`; }
    return svg(`0 0 280 ${H}`, s, `${t('m.nc.mon.' + m)} ${y}`, 'nc-cal');
  }
  // tally marks: groups of five are four upright marks crossed by one slanting mark
  function tallySvg(n, h = 40) {
    const g = Math.floor(n / 5), rest = n % 5, gw = 46; let s = '', x = 6;
    for (let i = 0; i < g; i++) { for (let k = 0; k < 4; k++) s += `<line class="nc-tv" x1="${x + k * 9}" y1="4" x2="${x + k * 9}" y2="${h - 4}"/>`; s += `<line class="nc-t5" x1="${x - 5}" y1="${h - 8}" x2="${x + 32}" y2="8"/>`; x += gw; }
    for (let k = 0; k < rest; k++) s += `<line class="nc-tv" x1="${x + k * 9}" y1="4" x2="${x + k * 9}" y2="${h - 4}"/>`;
    const W = Math.max(40, x + rest * 9 + 4);
    return `<svg class="nc-tally" viewBox="0 0 ${W} ${h}" style="width:${W * 1.1}px" role="img" aria-label="${n}"><g stroke="currentColor" stroke-width="3.4" stroke-linecap="round">${s}</g></svg>`;
  }
  const fruitRowLabel = f => `<span class="nc-frl"><img src="${frImg(f)}" alt="">${esc(fr(f))}</span>`;
  function tallyTable(rows) { return `<table class="nc-table"><tbody>${rows.map(r => `<tr data-f="${r.f}"><th scope="row">${fruitRowLabel(r.f)}</th><td>${tallySvg(r.v, 32)}</td></tr>`).join('')}</tbody></table>`; }
  // picture graph: one row per fruit, icons = value / key
  function pictoSvg(rows, key) {
    const rh = 40, W = 330, H = rows.length * rh + 46; let s = '';
    rows.forEach((r, i) => { const y = 8 + i * rh;
      s += `<g class="nc-prow" data-f="${r.f}"><text x="4" y="${y + 25}" font-size="16" font-weight="800" fill="currentColor">${esc(fr(r.f))}</text><line x1="96" y1="${y - 2}" x2="96" y2="${y + rh - 2}" stroke="currentColor" opacity=".3"/>`;
      for (let k = 0; k < r.v / key; k++) s += `<image class="nc-pic" href="${frImg(r.f)}" x="${102 + k * 32}" y="${y + 3}" width="30" height="30"/>`;
      s += '</g>'; });
    const ky = rows.length * rh + 18;
    s += `<rect x="96" y="${ky - 4}" width="230" height="30" rx="8" fill="currentColor" opacity=".08"/><text class="nc-key" x="108" y="${ky + 16}" font-size="15" font-weight="900" fill="currentColor">${esc(t('m.nc.key', { k: key }))}</text>`;
    return svg(`0 0 ${W} ${H}`, s, t('m.nc.key', { k: key }), 'nc-picto');
  }
  // bar graph: grid lines every `step`, labelled scale, one bar per fruit with its picture under it
  function barSvg(rows, step) {
    const top = 14, bot = 196, max = Math.max(...rows.map(r => r.v)), n = Math.ceil(max / step) + 1, px = (bot - top) / (n * step), W = 330, y = v => bot - v * px; let s = '';
    for (let k = 0; k <= n; k++) { const v = k * step; s += `<line x1="44" y1="${y(v)}" x2="${W - 6}" y2="${y(v)}" stroke="currentColor" opacity="${k ? .16 : .6}"/><text class="nc-tick" x="38" y="${y(v) + 5}" text-anchor="end" font-size="14" font-weight="800" fill="currentColor">${v}</text>`; }
    const bw = Math.min(46, (W - 60) / rows.length - 14);
    rows.forEach((r, i) => { const x = 56 + i * ((W - 60) / rows.length) + ((W - 60) / rows.length - bw) / 2;
      s += `<rect class="nc-bar" data-f="${r.f}" x="${x}" y="${y(r.v)}" width="${bw}" height="${bot - y(r.v)}" rx="3" fill="${[C.one, C.ten, C.hund, C.rose, C.indigo][i % 5]}"/><image href="${frImg(r.f)}" x="${x + bw / 2 - 17}" y="${bot + 4}" width="34" height="34"/>`; });
    return svg(`0 0 ${W} ${bot + 42}`, s + `<line x1="44" y1="${top - 6}" x2="44" y2="${bot}" stroke="currentColor" stroke-width="2"/>`, rows.map(r => `${fr(r.f)} ${r.v}`).join(', '), 'nc-bars');
  }
  // lines and letters: straight strokes are <line class="nc-st">, curved ones <path class="nc-cv">
  const LETTERS = {
    E: [[20, 10, 20, 90], [20, 10, 75, 10], [20, 50, 65, 50], [20, 90, 75, 90]], F: [[22, 10, 22, 90], [22, 10, 78, 10], [22, 50, 68, 50]], H: [[20, 10, 20, 90], [80, 10, 80, 90], [20, 50, 80, 50]],
    L: [[25, 10, 25, 90], [25, 90, 78, 90]], T: [[15, 10, 85, 10], [50, 10, 50, 90]], A: [[50, 10, 15, 90], [50, 10, 85, 90], [30, 60, 70, 60]], N: [[20, 90, 20, 10], [20, 10, 80, 90], [80, 90, 80, 10]],
    M: [[12, 90, 12, 10], [12, 10, 50, 60], [50, 60, 88, 10], [88, 10, 88, 90]], K: [[22, 10, 22, 90], [22, 55, 78, 10], [40, 40, 80, 90]], V: [[15, 10, 50, 90], [50, 90, 85, 10]],
    W: [[8, 10, 28, 90], [28, 90, 50, 30], [50, 30, 72, 90], [72, 90, 92, 10]], X: [[18, 10, 82, 90], [82, 10, 18, 90]], Y: [[15, 10, 50, 50], [85, 10, 50, 50], [50, 50, 50, 90]], Z: [[18, 10, 82, 10], [82, 10, 18, 90], [18, 90, 82, 90]],
    I: [[50, 10, 50, 90]], D: [[25, 10, 25, 90], 'M25 10 C95 10 95 90 25 90'], P: [[25, 10, 25, 90], 'M25 10 C82 10 82 52 25 52'], B: [[25, 10, 25, 90], 'M25 10 C78 10 78 50 25 50', 'M25 50 C86 50 86 90 25 90'],
    O: ['M50 10 C95 10 95 90 50 90 C5 90 5 10 50 10'], C: ['M80 22 C64 2 16 6 16 50 C16 94 64 98 80 78'], S: ['M78 20 C66 4 22 6 24 30 C26 52 76 46 76 70 C76 96 30 96 20 78'],
  };
  const STROKE_COL = [C.one, C.ten, C.hund, C.rose, C.indigo];
  function letterSvg(k, colour = false) {
    const body = LETTERS[k].map((s, i) => { const c = colour ? STROKE_COL[i % 5] : 'currentColor';
      return typeof s === 'string' ? `<path class="nc-cv" d="${s}" fill="none" stroke="${c}"/>` : `<line class="nc-st" x1="${s[0]}" y1="${s[1]}" x2="${s[2]}" y2="${s[3]}" stroke="${c}"/>`; }).join('');
    return svg('0 0 100 100', `<g stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${body}</g>`, k, 'nc-letter');
  }
  // squared grid with shaded cells (data-x, data-y) for area and perimeter
  function gridSvg(cells, W, H, { labels = false } = {}) {
    const u = 30, pad = 10; let s = '';
    for (let x = 0; x <= W; x++) s += `<line x1="${pad + x * u}" y1="${pad}" x2="${pad + x * u}" y2="${pad + H * u}" stroke="currentColor" opacity=".25"/>`;
    for (let y = 0; y <= H; y++) s += `<line x1="${pad}" y1="${pad + y * u}" x2="${pad + W * u}" y2="${pad + y * u}" stroke="currentColor" opacity=".25"/>`;
    cells.forEach(([x, y]) => { s += `<rect class="nc-on" data-x="${x}" data-y="${y}" x="${pad + x * u + 1.5}" y="${pad + y * u + 1.5}" width="${u - 3}" height="${u - 3}" rx="3" fill="${C.ten}" opacity=".9"/>`; });
    if (labels) cells.forEach(([x, y], i) => { s += `<text x="${pad + x * u + u / 2}" y="${pad + y * u + u / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${i + 1}</text>`; });
    return svg(`0 0 ${W * u + pad * 2} ${H * u + pad * 2}`, s, '', 'nc-grid');
  }
  function rectSvg(l, w) {
    const sc = Math.min(220 / l, 120 / w), X = 40, Y = 20, RW = l * sc, RH = w * sc;
    const s = `<rect x="${X}" y="${Y}" width="${RW}" height="${RH}" rx="3" fill="${C.ten}" opacity=".85" stroke="currentColor" stroke-width="2"/><text x="${X + RW / 2}" y="${Y + RH + 22}" text-anchor="middle" font-size="15" font-weight="900" fill="currentColor">${l} ${t('u.cm')}</text><text x="${X - 8}" y="${Y + RH / 2 + 5}" text-anchor="end" font-size="15" font-weight="900" fill="currentColor">${w} ${t('u.cm')}</text>`;
    return svg(`0 0 ${X + RW + 20} ${Y + RH + 34}`, s, `${l} × ${w}`, 'nc-rect');
  }
  // perimeter of a set of unit cells: every cell side not shared with another cell
  const perimOf = cells => { const k = new Set(cells.map(c => c.join(','))); return cells.reduce((p, [x, y]) => p + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !k.has(`${x + dx},${y + dy}`)).length, 0); };
  // the straight runs round an L shape, for the worked step
  const sideList = (W, H, cw, chh) => cw ? [W, H - chh, cw, chh, W - cw, H] : [W, H, W, H];

  // ======================= SORT AND ORDER =======================
  skill({ id: 'm.sort', subject: S, topic: 'sort', name: 'm.skill.sort', bands: { young: [1, 3], older: [2, 3] }, gen(l, r, ctx) {
    const n = l === 1 && (ctx?.age ?? 5) <= 4 ? 3 : 4;
    if (l < 3) {
      const byCol = l === 1, [same, odd] = r.shuffle(byCol ? CO : SH).slice(0, 2), fixed = r.pick(byCol ? SH : CO), k = r.int(0, n - 1);
      const items = range(0, n - 1).map(i => byCol ? { shape: fixed, col: i === k ? odd : same } : { shape: i === k ? odd : same, col: fixed });
      const txt = it => `${col(it.col)} ${shp(it.shape)}`;
      return { kind: 'choice', keepChoices: true, prompt: t(byCol ? 'm.nc.q.sortCol' : 'm.nc.q.sortShape'), visual: null,
        choices: items.map((it, i) => ({ v: 'i' + i, vis: shapeSvg(it), html: '' })), answer: 'i' + k, answerText: txt(items[k]), hints: [t(byCol ? 'm.nc.h.col' : 'm.nc.h.shape')],
        why: { steps: [{ text: byCol ? t('m.nc.y.sortCol', { a: col(same), b: col(odd) }) : t('m.nc.y.sortShape', { a: shp(same), b: shp(odd) }) }] }, facts: { mode: byCol ? 'col' : 'shape', items } };
    }
    const target = { shape: r.pick(SH), col: r.pick(CO) }, oS = r.pick(SH.filter(s => s !== target.shape)), oC = r.pick(CO.filter(c => c !== target.col));
    const items = r.shuffle([{ ...target }, { shape: target.shape, col: oC }, { shape: oS, col: target.col }, { shape: oS, col: oC }]), k = items.findIndex(it => it.shape === target.shape && it.col === target.col);
    return { kind: 'choice', keepChoices: true, prompt: t('m.nc.q.sortMatch'), visual: `<div class="nc-target">${shapeSvg(target)}</div>`,
      choices: items.map((it, i) => ({ v: 'i' + i, vis: shapeSvg(it), html: '' })), answer: 'i' + k, answerText: `${col(target.col)} ${shp(target.shape)}`, hints: [t('m.nc.h.match')],
      why: { steps: [{ text: t('m.nc.y.sortMatch', { x: `${col(target.col)} ${shp(target.shape)}` }), vis: `<div class="nc-target">${shapeSvg(target)}</div>` }] }, facts: { mode: 'match', items, target } };
  } });

  // tap-in-order: a custom answer (the engine's choice and tile kinds cannot hold pictures in a sequence)
  skill({ id: 'm.order', subject: S, topic: 'sort', name: 'm.skill.order', bands: { young: [1, 2], older: [2, 3] }, gen(l, r) {
    const n = l === 1 ? 3 : l === 2 ? 4 : 5, nums = l === 3 && r() < 0.5, up = l === 1 || r() < 0.6;
    const vals = nums ? distinct(r, 10, 99, n) : distinct(r, 1, 9, n), cols = r.shuffle([...CO, 'red']).slice(0, n);
    const want = [...vals].sort((a, b) => up ? a - b : b - a), answer = want.join(',');
    const prompt = t(nums ? (up ? 'm.nc.q.orderNumUp' : 'm.nc.q.orderNumDown') : (up ? 'm.nc.q.orderUp' : 'm.nc.q.orderDown'));
    const q = { kind: 'custom', prompt, visual: null, answer, answerText: want.join(' → '), hints: [t(nums ? (up ? 'm.nc.h.smallest' : 'm.nc.h.biggest') : (up ? 'm.nc.h.shortest' : 'm.nc.h.tallest'))],
      why: { steps: [...(nums ? [] : [{ text: t('m.nc.y.towers', { list: vals.join(', ') }) }]), { text: t('m.nc.y.inOrder', { list: want.join(' → ') }), vis: nums ? null : `<div class="nc-order sm">${want.map(v => towerSvg(v, cols[vals.indexOf(v)])).join('')}</div>` }] },
      facts: { vals, up, nums } };
    q.mount = (el, { ready }) => {
      const picked = [];
      el.innerHTML = `<div class="nc-order ${nums ? 'nums' : ''}" role="group" aria-label="${esc(prompt)}">${vals.map((v, i) => `<button type="button" class="nc-pick" data-i="${i}" aria-pressed="false" aria-label="${nums ? v : esc(t('m.nc.ui.tower', { n: v }))}"><span class="nc-badge" aria-hidden="true"></span>${nums ? `<span class="bignum">${v}</span>` : towerSvg(v, cols[i])}</button>`).join('')}</div><p class="kbd-note">${t('m.nc.ui.undo')}</p>`;
      const bs = [...el.querySelectorAll('.nc-pick')];
      const draw = () => { bs.forEach((b, i) => { const k = picked.indexOf(i); b.setAttribute('aria-pressed', String(k >= 0)); b.querySelector('.nc-badge').textContent = k >= 0 ? k + 1 : ''; }); ready(picked.length === vals.length); };
      bs.forEach((b, i) => b.onclick = () => { if (b.disabled) return; const k = picked.indexOf(i); if (k >= 0) picked.splice(k, 1); else picked.push(i); draw(); });
      q._picked = picked; q._bs = bs; draw();
    };
    q.check = () => { const giv = q._picked.map(i => vals[i]).join(','), ok = giv === answer;
      q._bs.forEach((b, i) => { b.disabled = true; b.classList.add(want[q._picked.indexOf(i)] === vals[i] ? 'is-right' : 'is-wrong'); }); return { correct: ok, given: giv.replace(/,/g, ' → ') }; };
    return q;
  } });

  skill({ id: 'm.longshort', subject: S, topic: 'sort', name: 'm.skill.longshort', bands: { young: [1, 3], older: [2, 4] }, gen(l, r) {
    if (l === 1) {
      const cs = r.shuffle(CO).slice(0, 2), a = r.int(3, 10); let b = r.int(3, 10); while (Math.abs(a - b) < 2) b = r.int(3, 10);
      const items = [{ col: cs[0], len: a }, { col: cs[1], len: b }], long = r() < 0.5, win = items.reduce((x, y) => (long ? y.len > x.len : y.len < x.len) ? y : x);
      return { kind: 'choice', prompt: t(long ? 'm.nc.q.ribLonger' : 'm.nc.q.ribShorter'), visual: ribbons(items), boardClass: 'light', choices: items.map(it => ({ v: it.col, html: swatch(it.col) + esc(t('m.nc.ribbonOf', { c: col(it.col) })) })), answer: win.col,
        hints: [t('m.nc.h.ribbon')], why: { steps: [{ text: t(long ? 'm.nc.y.ribLong' : 'm.nc.y.ribShort', { c: col(win.col) }) }] }, facts: { kind: 'ribbon', ask: long ? 'max' : 'min', items } };
    }
    if (l === 2) {
      const cs = r.shuffle(CO).slice(0, 3), hs = r.shuffle([3, 5, 7, 9, 11]).slice(0, 3).map(h => h - (r() < 0.5 ? 1 : 0));
      const items = cs.map((c, i) => ({ col: c, h: hs[i] })), tall = r() < 0.6, win = items.reduce((x, y) => (tall ? y.h > x.h : y.h < x.h) ? y : x);
      return { kind: 'choice', prompt: t(tall ? 'm.nc.q.plantTall' : 'm.nc.q.plantShort'), visual: plants(items), boardClass: 'light', choices: items.map(it => ({ v: it.col, html: swatch(it.col) + esc(t('m.nc.flowerOf', { c: col(it.col) })) })), answer: win.col,
        hints: [t('m.nc.h.plant')], why: { steps: [{ text: t(tall ? 'm.nc.y.plantTall' : 'm.nc.y.plantShort', { c: col(win.col) }) }] }, facts: { kind: 'plant', ask: tall ? 'max' : 'min', items } };
    }
    // on a grid, starting at different places: count the squares
    const cs = r.shuffle(CO).slice(0, 3), lens = distinct(r, 3, 9, 3), items = cs.map((c, i) => { const len = lens[i]; return { col: c, len, start: r.int(0, 12 - len) }; });
    const list = items.map(it => `${col(it.col)} ${it.len}`).join(', ');
    if (l === 3) {
      const long = r() < 0.6, win = items.reduce((x, y) => (long ? y.len > x.len : y.len < x.len) ? y : x);
      return { kind: 'choice', prompt: t(long ? 'm.nc.q.ribLongest' : 'm.nc.q.ribShortest'), visual: ribbons(items, { grid: true }), boardClass: 'light', choices: items.map(it => ({ v: it.col, html: swatch(it.col) + esc(t('m.nc.ribbonOf', { c: col(it.col) })) })), answer: win.col,
        hints: [t('m.nc.h.grid')], why: { steps: [{ text: t('m.nc.y.squares', { list }) }, { text: t(long ? 'm.nc.y.ribLongest' : 'm.nc.y.ribShortest', { c: col(win.col) }) }] }, facts: { kind: 'grid', ask: long ? 'max' : 'min', items } };
    }
    const [A, B] = [...items].sort((x, y) => y.len - x.len).slice(0, 2), d = A.len - B.len;
    return { kind: 'num', prompt: t('m.nc.q.ribDiff', { a: col(A.col), b: col(B.col) }), visual: ribbons(items, { grid: true }), boardClass: 'light', answer: d, hints: [t('m.nc.h.grid')],
      why: { steps: [{ text: t('m.nc.y.squares', { list }) }, { text: t('m.y.so', { e: `${A.len} − ${B.len}`, r: d }) }] }, facts: { kind: 'grid', ask: 'diff', a: A.col, b: B.col, items } };
  } });

  // ======================= WEIGHT AND CAPACITY =======================
  const CUBES = { lemon: 2, tomato: 4, banana: 5, orange: 6, apple: 7, mango: 9 };   // roughly in line with real weights, lightest first
  skill({ id: 'm.balance', subject: S, topic: 'weigh', name: 'm.skill.balance', bands: { young: [1, 2], older: [2, 4] }, gen(l, r) {
    const pair = () => { let a = r.pick(FR), b = r.pick(FR); while (b === a || Math.abs(CUBES[a] - CUBES[b]) < 2) b = r.pick(FR); return [a, b]; };
    if (l === 1) {
      const [a, b] = pair(), heavy = CUBES[a] > CUBES[b] ? a : b, light = heavy === a ? b : a, askHeavy = r() < 0.55, ans = askHeavy ? heavy : light, other = ans === a ? b : a;
      return { kind: 'choice', prompt: t(askHeavy ? 'm.nc.q.heavier' : 'm.nc.q.lighter'), visual: balance({ fruit: a }, { fruit: b }, heavy === b ? 1 : -1), choices: [fruitChoice(a), fruitChoice(b)], answer: ans,
        hints: [t('m.nc.h.down')], why: { steps: [{ text: t(askHeavy ? 'm.nc.y.down' : 'm.nc.y.up', { f: fr(ans), g: fr(other) }) }] }, facts: { kind: 'tilt', left: a, right: b, ask: askHeavy ? 'heavy' : 'light' } };
    }
    if (l === 2) {
      const f = r.pick(FR), n = CUBES[f], left = r() < 0.5;
      return { kind: 'num', unit: t('u.cubes'), prompt: t('m.nc.q.cubes', { f: fr(f) }), visual: left ? balance({ fruit: f }, { cubes: n }, 0) : balance({ cubes: n }, { fruit: f }, 0), answer: n,
        hints: [t('m.nc.h.level')], why: { steps: [{ text: t('m.nc.y.level', { f: fr(f), n }) }] }, facts: { kind: 'level', fruit: f } };
    }
    const [a, b] = pair(), A = CUBES[a], B = CUBES[b], vis = `<div class="nc-two">${balance({ fruit: a }, { cubes: A }, 0)}${balance({ fruit: b }, { cubes: B }, 0)}</div>`;
    if (l === 3) {
      const askHeavy = r() < 0.55, ans = (A > B) === askHeavy ? a : b, other = ans === a ? b : a, x = CUBES[ans], y = CUBES[other];
      return { kind: 'choice', prompt: t(askHeavy ? 'm.nc.q.heavier' : 'm.nc.q.lighter'), visual: vis, choices: [fruitChoice(a), fruitChoice(b)], answer: ans, hints: [t('m.nc.h.twoBal')],
        why: { steps: [{ text: t('m.nc.y.twoBal', { f: fr(a), a: A, g: fr(b), b: B }) }, { text: t(askHeavy ? 'm.nc.y.moreCubes' : 'm.nc.y.fewerCubes', { a: x, b: y, f: fr(ans) }) }] }, facts: { kind: 'two', a, b, ask: askHeavy ? 'heavy' : 'light' } };
    }
    const [h, lt] = A > B ? [a, b] : [b, a], d = Math.abs(A - B);
    return { kind: 'num', unit: t('u.cubes'), prompt: t('m.nc.q.cubeDiff', { f: fr(h), g: fr(lt) }), visual: vis, answer: d, hints: [t('m.nc.h.twoBal')],
      why: { steps: [{ text: t('m.nc.y.twoBal', { f: fr(a), a: A, g: fr(b), b: B }) }, { text: t('m.y.so', { e: `${CUBES[h]} − ${CUBES[lt]}`, r: d }) }] }, facts: { kind: 'two', a, b, ask: 'diff', h, lt } };
  } });

  const wLabel = g => g >= 1000 ? `${g / 1000} ${t('u.kg')}` : `${g} ${t('u.g')}`;
  skill({ id: 'm.weigh', subject: S, topic: 'weigh', name: 'm.skill.weigh', bands: { young: [1, 1], older: [1, 3] }, gen(l, r) {
    if (l === 1) {
      const pool = [1000, 1000, 500, 200, 200, 100, 50], k = r.int(2, 4), ws = r.shuffle(pool).slice(0, k).sort((x, y) => y - x), g = sum(ws), left = r() < 0.5;
      return { kind: 'num', unit: t('u.g'), prompt: t('m.nc.q.bag'), visual: left ? balance({ bag: true }, { weights: ws }, 0) : balance({ weights: ws }, { bag: true }, 0), answer: g, hints: [t('m.nc.h.kg'), t('m.nc.h.addW')],
        why: { steps: [{ text: t('m.nc.y.weights', { list: ws.map(wLabel).join(', ') }) }, { text: t('m.nc.y.grams', { sum: ws.join(' + '), g }) }] }, facts: { kind: 'bag', weights: ws } };
    }
    if (l === 2) {
      const kind = r.pick(['kgg', 'kgg', 'gkg', 'packets']);
      if (kind === 'kgg') { const a = r.int(1, 9), b = r.pick([50, 100, 250, 300, 450, 500, 600, 750, 800, 900]) , g = a * 1000 + b;
        return { kind: 'num', unit: t('u.g'), prompt: t('m.nc.q.kgToG', { a, b }), visual: null, answer: g, hints: [t('m.nc.h.kg')], why: { steps: [{ text: t('m.nc.y.kgIs', { a, a1000: a * 1000 }) }, { text: t('m.nc.y.gIs', { a1000: a * 1000, b, g }) }] }, facts: { kind, a, b } }; }
      if (kind === 'gkg') { const k = r.int(2, 9), g = k * 1000;
        return { kind: 'num', unit: t('u.kg'), prompt: t('m.nc.q.gToKg', { g }), visual: null, answer: k, hints: [t('m.nc.h.kg')], why: { steps: [{ text: t('m.nc.y.gToKg', { g, k }) }] }, facts: { kind, g } }; }
      const p = r.pick([500, 250, 200, 100]), n = 1000 / p;
      return { kind: 'num', prompt: t('m.nc.q.packets', { p }), visual: null, answer: n, hints: [t('m.nc.h.kg')], why: { steps: [{ text: t('m.nc.y.packets', { p, n }) }] }, facts: { kind, p } };
    }
    const kind = r.pick(['add', 'sub', 'mul']);
    if (kind === 'add') { const a = r.int(2, 9) * 50, b = r.int(2, 9) * 50, s = a + b;
      return { kind: 'num', unit: t('u.g'), prompt: t('m.nc.q.wAdd', { a, b }), visual: null, answer: s, hints: [t('m.nc.h.addW')], why: { steps: [{ text: t('m.nc.y.wAdd', { a, b, s }) }] }, facts: { kind, a, b } }; }
    if (kind === 'sub') { const b = r.int(1, 19) * 50, s = 1000 - b;
      return { kind: 'num', unit: t('u.g'), prompt: t('m.nc.q.wSub', { b }), visual: null, answer: s, hints: [t('m.nc.h.kg')], why: { steps: [{ text: t('m.nc.y.wSub', { b, s }) }] }, facts: { kind, b } }; }
    const a = r.pick([2, 5, 10, 25]), n = r.int(2, 6), s = a * n;
    return { kind: 'num', unit: t('u.kg'), prompt: t('m.nc.q.wMul', { a, n }), visual: null, answer: s, hints: [t('m.h.skip', { c: a })], why: { steps: [{ text: t('m.nc.y.wMul', { a, n, s }) }] }, facts: { kind, a, n } };
  } });

  skill({ id: 'm.capacity', subject: S, topic: 'weigh', name: 'm.skill.capacity', bands: { young: [1, 1], older: [1, 3] }, gen(l, r) {
    const cn = k => t('m.nc.cont.' + k);
    if (l === 1) {
      const [a, b] = r.shuffle(Object.keys(CONT)).slice(0, 2), [x, y] = distinct(r, 2, 9, 2), more = r() < 0.6, ans = (x > y) === more ? a : b, other = ans === a ? b : a;
      const ax = ans === a ? x : y, oy = ans === a ? y : x;
      return { kind: 'choice', prompt: t(more ? 'm.nc.q.holdsMore' : 'm.nc.q.holdsLess'), visual: capRows([{ k: a, n: x }, { k: b, n: y }]), boardClass: 'light', choices: [a, b].map(k => ({ v: k, vis: contSvg(k), html: esc(cn(k)) })), answer: ans,
        hints: [t('m.nc.h.glasses')], why: { steps: [{ text: t('m.nc.y.glasses', { a: cn(ans), x: ax, b: cn(other), y: oy }) }, { text: t(more ? 'm.nc.y.holdsMore' : 'm.nc.y.holdsLess', { a: cn(ans) }) }] }, facts: { kind: 'glasses', rows: { [a]: x, [b]: y }, ask: more ? 'max' : 'min' } };
    }
    if (l === 2) {
      const half = r() < 0.4, ml = half ? r.int(1, 9) * 100 + 50 : r.int(1, 9) * 100;
      return { kind: 'num', unit: t('u.mL'), prompt: t('m.nc.q.jug'), visual: jugSvg(ml, half ? 50 : 100), boardClass: 'light', answer: ml, hints: [t('m.nc.h.jug'), ...(half ? [t('m.nc.h.half')] : [])],
        why: { steps: [{ text: half ? t('m.nc.y.jugHalf', { a: ml - 50, b: ml + 50, m: ml }) : t('m.nc.y.jug', { m: ml }), vis: jugSvg(ml, half ? 50 : 100) }] }, facts: { kind: 'jug', ml } };
    }
    const kind = r.pick(['glassesL', 'lToMl', 'bucket']);
    if (kind === 'glassesL') { const c = r.pick([100, 200, 250, 500]), n = r.int(1, 2), ml = n * 1000, k = ml / c;
      return { kind: 'num', prompt: t('m.nc.q.glasses', { c, n }), visual: null, answer: k, hints: [t('m.nc.h.litre')], why: { steps: [{ text: t('m.nc.y.glassesL', { n, ml, c, k }) }] }, facts: { kind, c, n } }; }
    if (kind === 'lToMl') { const a = r.int(1, 5), b = r.pick([100, 200, 250, 300, 500, 750, 900]), s = a * 1000 + b;
      return { kind: 'num', unit: t('u.mL'), prompt: t('m.nc.q.lToMl', { a, b }), visual: null, answer: s, hints: [t('m.nc.h.litre')], why: { steps: [{ text: t('m.nc.y.lIs', { a, a1000: a * 1000 }) }, { text: t('m.nc.y.mlIs', { a1000: a * 1000, b, s }) }] }, facts: { kind, a, b } }; }
    const c = r.pick([2, 5]), k = r.int(2, 6), n = c * k;
    return { kind: 'num', prompt: t('m.nc.q.bucket', { n, c }), visual: null, answer: k, hints: [t('m.h.skip', { c })], why: { steps: [{ text: t('m.y.so', { e: `${n} ÷ ${c}`, r: k }) }] }, facts: { kind, n, c } };
  } });

  // ======================= DAYS AND CALENDAR =======================
  const PARTS = ['morning', 'afternoon', 'evening', 'night'], EVENTS = ['wake', 'breakfast', 'lunch', 'play', 'dinner', 'sleep'];
  const ACTS = { clap: 0.05, drink: 0.5, brush: 2.5, bath: 10, lunch: 20, film: 120, school: 360, sleep: 600 };   // typical minutes
  const part = p => t('m.nc.part.' + p), dayName = d => t('m.nc.day.' + ((d % 7 + 7) % 7)), monName = m => t('m.nc.mon.' + ((m % 12 + 12) % 12));
  skill({ id: 'm.daytime', subject: S, topic: 'time', name: 'm.skill.daytime', bands: { young: [1, 2], older: [2, 3] }, gen(l, r) {
    if (l === 1) {
      const i = r.int(0, 3), after = r() < 0.6, j = (i + (after ? 1 : 3)) % 4, opts = r.shuffle([j, ...r.shuffle([0, 1, 2, 3].filter(k => k !== j && k !== i)).slice(0, 2)]);
      return { kind: 'choice', keepChoices: true, prompt: t(after ? 'm.nc.q.partAfter' : 'm.nc.q.partBefore', { p: part(PARTS[i]) }), visual: partSvg(PARTS[i]).replace('class="nc-part"', 'class="nc-part big"'), boardClass: 'light',
        choices: opts.map(k => ({ v: PARTS[k], vis: partSvg(PARTS[k]), html: esc(part(PARTS[k])) })), answer: PARTS[j], hints: [t('m.nc.h.sun')],
        why: { steps: [{ text: t('m.nc.y.dayOrder') }, { text: t(after ? 'm.nc.y.partAfter' : 'm.nc.y.partBefore', { a: part(PARTS[j]), p: part(PARTS[i]) }) }] }, facts: { kind: 'part', i, after } };
    }
    if (l === 2) {
      if (r() < 0.5) {
        const [i, j] = distinct(r, 0, EVENTS.length - 1, 2), a = Math.min(i, j), b = Math.max(i, j), ev = k => t('m.nc.ev.' + EVENTS[k]);
        return { kind: 'choice', prompt: t('m.nc.q.first'), visual: null, choices: r.shuffle([i, j]).map(k => ({ v: EVENTS[k], html: esc(ev(k)) })), answer: EVENTS[a], hints: [t('m.nc.h.ownDay')],
          why: { steps: [{ text: t('m.nc.y.firstLater', { a: ev(a), b: ev(b) }) }] }, facts: { kind: 'first', pair: [EVENTS[i], EVENTS[j]] } };
      }
      const ks = Object.keys(ACTS); let a = r.pick(ks), b = r.pick(ks); while (b === a || Math.max(ACTS[a], ACTS[b]) / Math.min(ACTS[a], ACTS[b]) < 4) b = r.pick(ks);
      const longer = r() < 0.6, ans = (ACTS[a] > ACTS[b]) === longer ? a : b, act = k => t('m.nc.act.' + k);
      return { kind: 'choice', prompt: t(longer ? 'm.nc.q.longer' : 'm.nc.q.shorter'), visual: null, choices: [a, b].map(k => ({ v: k, html: esc(act(k)) })), answer: ans, hints: [t('m.nc.h.ownDay')],
        why: { steps: [a, b].map(k => ({ text: t('m.nc.y.takes', { a: act(k), x: t('m.nc.dur.' + k) }) })) }, facts: { kind: 'dur', a, b, ask: longer ? 'max' : 'min' } };
    }
    const d = r.int(0, 6), off = r.pick([1, 1, -1, -1, 2]), ans = (d + off + 7) % 7, opts = r.shuffle([ans, ...r.shuffle(range(0, 6).filter(k => k !== ans && k !== d)).slice(0, 3)]);
    const step = off === 1 ? t('m.nc.y.dayAfter', { d: dayName(d), a: dayName(ans) }) : off === -1 ? t('m.nc.y.dayBefore', { d: dayName(d), a: dayName(ans) }) : t('m.nc.y.twoAfter', { d: dayName(d), b: dayName(d + 1), a: dayName(ans) });
    return { kind: 'choice', prompt: t(off === 1 ? 'm.nc.q.tomorrow' : off === -1 ? 'm.nc.q.yesterday' : 'm.nc.q.afterTomorrow', { d: dayName(d) }), visual: null, choices: opts.map(k => ({ v: k, html: esc(dayName(k)) })), answer: ans, hints: [t('m.nc.h.week')],
      why: { steps: [{ text: t('m.nc.y.weekOrder') }, { text: step }] }, facts: { kind: 'week', d, off } };
  } });

  const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  skill({ id: 'm.calendar', subject: S, topic: 'time', name: 'm.skill.calendar', bands: { young: [1, 2], older: [1, 4] }, gen(l, r) {
    if (l === 1) {
      const kind = r.pick(['after', 'after', 'before', 'before', 'first', 'last']), m = r.int(0, 11), ans = kind === 'after' ? (m + 1) % 12 : kind === 'before' ? (m + 11) % 12 : kind === 'first' ? 0 : 11;
      const opts = r.shuffle([ans, ...r.shuffle(range(0, 11).filter(k => k !== ans && (kind === 'first' || kind === 'last' || k !== m))).slice(0, 3)]), wrap = (kind === 'after' && m === 11) || (kind === 'before' && m === 0);
      return { kind: 'choice', prompt: kind === 'first' ? t('m.nc.q.monFirst') : kind === 'last' ? t('m.nc.q.monLast') : t(kind === 'after' ? 'm.nc.q.monAfter' : 'm.nc.q.monBefore', { m: monName(m) }), visual: null,
        choices: opts.map(k => ({ v: k, html: esc(monName(k)) })), answer: ans, hints: [t('m.nc.h.months')], why: { steps: [{ text: t('m.nc.y.months', { list: range(0, 11).map(monName).join(', ') }) }, ...(wrap ? [{ text: t('m.nc.y.newYear') }] : [])] }, facts: { kind, m } };
    }
    if (l === 2) {
      const kind = r.pick(['month', 'month', 'month', 'week', 'year']);
      if (kind === 'week') return { kind: 'num', unit: t('u.days'), prompt: t('m.nc.q.daysWeek'), visual: null, answer: 7, hints: [t('m.nc.h.week')], why: { steps: [{ text: t('m.nc.y.week') }] }, facts: { kind } };
      if (kind === 'year') return { kind: 'num', prompt: t('m.nc.q.monthsYear'), visual: null, answer: 12, hints: [t('m.nc.h.months')], why: { steps: [{ text: t('m.nc.y.year') }] }, facts: { kind } };
      const m = r.pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), n = DIM[m];   // not February: it changes in a leap year
      return { kind: 'num', unit: t('u.days'), prompt: t('m.nc.q.daysIn', { m: monName(m) }), visual: null, answer: n, hints: [t('m.nc.h.knuckles')], why: { steps: [{ text: t('m.nc.y.daysIn', { m: monName(m), n }) }], rule: t('m.nc.y.monthRule') }, facts: { kind, m } };
    }
    if (l === 3) {
      const y = 2027, m = r.int(0, 11), first = new Date(Date.UTC(y, m, 1)).getUTCDay(), n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), kind = r.pick(['day', 'count', 'nextWeek']);
      if (kind === 'day') { const d = r.int(1, n), w = (first + d - 1) % 7, opts = r.shuffle([w, ...r.shuffle(range(0, 6).filter(k => k !== w)).slice(0, 3)]);
        return { kind: 'choice', prompt: t('m.nc.q.calDay', { d }), visual: calendarSvg(y, m), boardClass: 'light', choices: opts.map(k => ({ v: k, html: esc(dayName(k)) })), answer: w, hints: [t('m.nc.h.calDay', { d })],
          why: { steps: [{ text: t('m.nc.y.calDay', { d, w: dayName(w) }), vis: calendarSvg(y, m, [d]) }] }, facts: { kind, y, m, d } }; }
      if (kind === 'count') { const w = r.int(0, 6), ds = range(1, n).filter(d => (first + d - 1) % 7 === w);
        return { kind: 'num', prompt: t('m.nc.q.calCount', { w: dayName(w) }), visual: calendarSvg(y, m), boardClass: 'light', answer: ds.length, hints: [t('m.nc.h.calCol')],
          why: { steps: [{ text: t('m.nc.y.calCount', { w: dayName(w), list: ds.join(', ') }), vis: calendarSvg(y, m, ds) }] }, facts: { kind, y, m, w } }; }
      const d = r.int(1, n - 7), a = d + 7;
      return { kind: 'num', prompt: t('m.nc.q.calWeek', { d }), visual: calendarSvg(y, m), boardClass: 'light', answer: a, hints: [t('m.nc.h.calWeek')],
        why: { steps: [{ text: t('m.nc.y.calWeek', { d, a }), vis: calendarSvg(y, m, [d, a]) }] }, facts: { kind, y, m, d } };
    }
    const w = r.int(2, 5);
    if (r() < 0.5) return { kind: 'num', unit: t('u.days'), prompt: t('m.nc.q.weeks', { w }), visual: null, answer: w * 7, hints: [t('m.nc.h.week7')], why: { steps: [{ text: t('m.nc.y.weeks', { w, a: w * 7 }) }] }, facts: { kind: 'weeks', w } };
    const d = r.int(1, 6), x = w * 7;
    return { kind: 'num', unit: t('u.days'), prompt: t('m.nc.q.weeksDays', { w, d }), visual: null, answer: x + d, hints: [t('m.nc.h.week7')], why: { steps: [{ text: t('m.nc.y.weeksDays', { w, x, d, a: x + d }) }] }, facts: { kind: 'weeksDays', w, d } };
  } });

  // ======================= DATA HANDLING =======================
  // counts per fruit with a single biggest (or smallest) value when asked
  function counts(r, k, lo, hi) { const fs = r.shuffle(FR).slice(0, k); return { fs, vs: distinct(r, lo, hi, k) }; }
  const listOf = (fs, vs) => fs.map((f, i) => `${fr(f)} ${vs[i]}`).join(', ');
  skill({ id: 'm.sortcount', subject: S, topic: 'data', name: 'm.skill.sortcount', bands: { young: [1, 2], older: [2, 3] }, gen(l, r) {
    const k = l === 1 ? 2 : 3, { fs, vs } = counts(r, k, l === 1 ? 1 : 2, l === 1 ? 5 : 8), pile = r.shuffle(fs.flatMap((f, i) => Array(vs[i]).fill(f)));
    const visual = `<div class="nc-fruits" aria-label="${esc(listOf(fs, vs))}">${pile.map(f => `<img src="${frImg(f)}" alt="" data-f="${f}">`).join('')}</div>`, base = { visual, boardClass: 'light', facts: { pile } };
    const groups = { text: t('m.nc.y.groups', { list: listOf(fs, vs) }) };
    if (l === 1) { const i = r.int(0, k - 1); return { ...base, kind: 'num', prompt: t('m.nc.q.howMany', { fs: frs(fs[i]) }), answer: vs[i], hints: [t('m.nc.h.touch', { f: fr(fs[i]) })], why: { steps: [groups] }, facts: { pile, ask: 'count', f: fs[i] } }; }
    if (l === 2) { const most = r() < 0.6, i = vs.indexOf(most ? Math.max(...vs) : Math.min(...vs));
      return { ...base, kind: 'choice', prompt: t(most ? 'm.nc.q.mostKind' : 'm.nc.q.fewestKind'), choices: r.shuffle(fs).map(fruitChoice), answer: fs[i], hints: [t('m.nc.h.groups')],
        why: { steps: [groups, { text: t(most ? 'm.nc.y.most' : 'm.nc.y.fewest', { f: fr(fs[i]) }) }] }, facts: { pile, ask: most ? 'max' : 'min' } }; }
    if (r() < 0.5) { const [i, j] = vs[0] > vs[1] ? [0, 1] : [1, 0], d = vs[i] - vs[j];
      return { ...base, kind: 'num', prompt: t('m.nc.q.moreThan', { a: frs(fs[i]), b: frs(fs[j]) }), answer: d, hints: [t('m.nc.h.groups')], why: { steps: [groups, { text: t('m.y.so', { e: `${vs[i]} − ${vs[j]}`, r: d }) }] }, facts: { pile, ask: 'diff', a: fs[i], b: fs[j] } }; }
    return { ...base, kind: 'num', prompt: t('m.nc.q.inAll'), answer: sum(vs), hints: [t('m.nc.h.groups')], why: { steps: [groups, { text: t('m.y.so', { e: vs.join(' + '), r: sum(vs) }) }] }, facts: { pile, ask: 'all' } };
  } });

  const tallyWhy = n => { const b = Math.floor(n / 5), rr = n % 5; return !b ? [{ text: t('m.nc.y.tallyN', { n }) }] : [{ text: t('m.nc.y.tallyB', { b, f: b * 5 }) }, ...(rr ? [{ text: t('m.nc.y.tallyR', { f: b * 5, r: rr, n }) }] : [])]; };
  const VOTE = ['mango', 'apple', 'orange', 'banana', 'lemon'];
  skill({ id: 'm.tally', subject: S, topic: 'data', name: 'm.skill.tally', bands: { young: [1, 1], older: [1, 3] }, gen(l, r) {
    if (l === 1) { const n = r.int(3, 18);
      return { kind: 'num', prompt: t('m.nc.q.tallyRead'), visual: tallySvg(n, 56), boardClass: 'light', answer: n, hints: [t('m.nc.h.tally')], why: { steps: tallyWhy(n) }, facts: { kind: 'read' } }; }
    if (l === 2) { const n = r.int(6, 19), opts = r.shuffle([n, ...r.shuffle([n - 1, n + 1, n - 5, n + 5, n + 2].filter(x => x >= 1 && x <= 24)).slice(0, 3)]);
      return { kind: 'choice', prompt: t('m.nc.q.tallyPick', { n }), visual: null, choices: opts.map(v => ({ v, vis: tallySvg(v, 40).replace('<svg ', '<svg style="color:var(--board-ink)" ') })), answer: n, answerText: String(n), hints: [t('m.nc.h.tally')],
        why: { steps: [{ text: t('m.nc.y.tallyIs', { n, b: Math.floor(n / 5), r: n % 5 }), vis: tallySvg(n, 40) }] }, facts: { kind: 'pick', n } }; }
    const fs = r.shuffle(VOTE).slice(0, 4), vs = distinct(r, 2, 14, 4), rows = fs.map((f, i) => ({ f, v: vs[i] })), visual = tallyTable(rows), steps = [{ text: t('m.nc.y.rows', { list: listOf(fs, vs) }) }];
    const kind = r.pick(['how', 'most', 'all']), intro = t('m.nc.q.voteIntro') + ' ';
    if (kind === 'how') { const i = r.int(0, 3); return { kind: 'num', prompt: intro + t('m.nc.q.voteHow', { f: frs(fs[i]) }), visual, boardClass: 'light', answer: vs[i], hints: [t('m.nc.h.tally')], why: { steps: tallyWhy(vs[i]) }, facts: { kind, f: fs[i] } }; }
    if (kind === 'most') { const i = vs.indexOf(Math.max(...vs)); return { kind: 'choice', prompt: intro + t('m.nc.q.voteMost'), visual, boardClass: 'light', choices: r.shuffle(fs).map(fruitChoice), answer: fs[i], hints: [t('m.nc.h.tally')], why: { steps }, facts: { kind } }; }
    return { kind: 'num', prompt: intro + t('m.nc.q.voteAll'), visual, boardClass: 'light', answer: sum(vs), hints: [t('m.nc.h.tally')], why: { steps: [...steps, { text: t('m.y.so', { e: vs.join(' + '), r: sum(vs) }) }] }, facts: { kind } };
  } });

  // picture graph and bar graph share their questions
  function graphQ(r, l, rows, intro, visual, key, readStep, hint) {
    const fs = rows.map(x => x.f), vs = rows.map(x => x.v), kind = l === 1 ? r.pick(['how', 'how', 'most']) : l === 2 ? r.pick(['how', 'most', 'least', 'more']) : r.pick(['how', 'more', 'all', 'most']);
    const base = { visual, boardClass: 'light', hints: [hint], facts: { kind, key } }, p = s => intro + ' ' + s;
    if (kind === 'how') { const i = r.int(0, rows.length - 1); return { ...base, kind: 'num', prompt: p(t('m.nc.q.sold', { fs: frs(fs[i]) })), answer: vs[i], why: { steps: [readStep(rows[i])] }, facts: { ...base.facts, f: fs[i] } }; }
    if (kind === 'most' || kind === 'least') { const i = vs.indexOf(kind === 'most' ? Math.max(...vs) : Math.min(...vs));
      return { ...base, kind: 'choice', prompt: p(t(kind === 'most' ? 'm.nc.q.soldMost' : 'm.nc.q.soldLeast')), choices: r.shuffle(fs).map(fruitChoice), answer: fs[i], why: { steps: rows.map(readStep) } }; }
    if (kind === 'more') { const [i, j] = r.shuffle(range(0, rows.length - 1)).slice(0, 2).sort((x, y) => vs[y] - vs[x]), d = vs[i] - vs[j];
      return { ...base, kind: 'num', prompt: p(t('m.nc.q.soldMore', { a: frs(fs[i]), b: frs(fs[j]) })), answer: d, why: { steps: [readStep(rows[i]), readStep(rows[j]), { text: t('m.y.so', { e: `${vs[i]} − ${vs[j]}`, r: d }) }] }, facts: { ...base.facts, a: fs[i], b: fs[j] } }; }
    return { ...base, kind: 'num', prompt: p(t('m.nc.q.soldAll')), answer: sum(vs), why: { steps: [...rows.map(readStep), { text: t('m.y.so', { e: vs.join(' + '), r: sum(vs) }) }] } };
  }
  skill({ id: 'm.pictograph', subject: S, topic: 'data', name: 'm.skill.pictograph', bands: { young: [1, 1], older: [1, 4] }, gen(l, r) {
    const key = [1, 1, r.pick([2, 5]), 10][l - 1], n = l === 1 ? 3 : 4, fs = r.shuffle(FR).slice(0, n), pics = distinct(r, 1, l === 1 ? 6 : 7, n), rows = fs.map((f, i) => ({ f, v: pics[i] * key }));
    const read = row => ({ text: t('m.nc.y.picto', { n: row.v / key, k: key, v: row.v }) });
    return graphQ(r, l < 3 ? l : l - 1, rows, t('m.nc.q.pictoIntro'), pictoSvg(rows, key), key, read, key === 1 ? t('m.nc.h.rowCount') : t('m.nc.h.key', { k: key }));
  } });
  skill({ id: 'm.bargraph', subject: S, topic: 'data', name: 'm.skill.bargraph', bands: { young: [1, 1], older: [1, 4] }, gen(l, r) {
    const step = [1, 2, 5, 10][l - 1], n = l === 1 ? 3 : 4, fs = r.shuffle(FR).slice(0, n), vs = distinct(r, 1, 8, n).map(v => v * step), rows = fs.map((f, i) => ({ f, v: vs[i] }));
    const read = row => ({ text: t('m.nc.y.bar', { f: fr(row.f), v: row.v }) });
    return graphQ(r, l < 3 ? l : l - 1, rows, t('m.nc.q.barIntro'), barSvg(rows, step), step, read, step === 1 ? t('m.nc.h.bar') : t('m.nc.h.scale', { s: step }));
  } });

  // ======================= LINES, AREA AND PERIMETER =======================
  function lineSvg(kind, r) {
    let el;
    if (kind === 'curved') { const k = r.int(0, 2); el = ['<path class="nc-cv" d="M14 84 C44 6 116 6 146 84" fill="none"/>', '<path class="nc-cv" d="M10 60 C40 10 60 110 90 60 S140 10 150 60" fill="none"/>', '<path class="nc-cv" d="M20 30 C150 20 10 100 140 96" fill="none"/>'][k]; }
    else if (kind === 'standing') { const x = r.int(50, 110); el = `<line class="nc-st" x1="${x}" y1="10" x2="${x}" y2="110"/>`; }
    else if (kind === 'sleeping') { const y = r.int(40, 80); el = `<line class="nc-st" x1="14" y1="${y}" x2="146" y2="${y}"/>`; }
    else { const a = r.int(25, 60) * Math.PI / 180, s = r() < 0.5 ? 1 : -1, dx = Math.cos(a) * 60, dy = Math.sin(a) * 60 * s; el = `<line class="nc-st" x1="${80 - dx}" y1="${60 - dy}" x2="${80 + dx}" y2="${60 + dy}"/>`; }
    return svg('0 0 160 120', `<g stroke="currentColor" stroke-width="7" stroke-linecap="round">${el}</g>`, '', 'nc-line');
  }
  skill({ id: 'm.lines', subject: S, topic: 'shapes', name: 'm.skill.lines', bands: { young: [1, 2], older: [1, 3] }, gen(l, r) {
    if (l === 1) { const curved = r() < 0.5, kind = curved ? 'curved' : r.pick(['standing', 'sleeping', 'slanting']);
      return { kind: 'choice', prompt: t('m.nc.q.lineKind'), visual: lineSvg(kind, r), boardClass: 'light', choices: ['straight', 'curved'].map(v => ({ v, html: esc(t('m.nc.' + v)) })), answer: curved ? 'curved' : 'straight', hints: [t('m.nc.h.bend')],
        why: { steps: [{ text: t('m.nc.y.straight') }] }, facts: { kind: 'kind' } }; }
    if (l === 2) { const kind = r.pick(['standing', 'sleeping', 'slanting']);
      return { kind: 'choice', prompt: t('m.nc.q.lineWhich'), visual: lineSvg(kind, r), boardClass: 'light', choices: ['standing', 'sleeping', 'slanting'].map(v => ({ v, html: esc(t('m.nc.' + v)) })), answer: kind, keepChoices: true, hints: [t('m.nc.h.lineDir')],
        why: { steps: [{ text: t('m.nc.y.' + kind) }] }, facts: { kind: 'dir' } }; }
    const k = r.pick(Object.keys(LETTERS)), st = LETTERS[k].filter(s => typeof s !== 'string').length, cv = LETTERS[k].length - st, askCurved = cv > 0 && (st === 0 || r() < 0.5);
    return { kind: 'num', prompt: t(askCurved ? 'm.nc.q.letterCurved' : 'm.nc.q.letterStraight'), visual: letterSvg(k), boardClass: 'light', answer: askCurved ? cv : st, hints: [t('m.nc.h.trace')],
      why: { steps: [{ text: t('m.nc.y.letter', { l: k, s: st, c: cv }), vis: letterSvg(k, true) }] }, facts: { kind: 'letter', letter: k, ask: askCurved ? 'curved' : 'straight' } };
  } });

  skill({ id: 'm.area', subject: S, topic: 'shapes', name: 'm.skill.area', bands: { young: [1, 1], older: [1, 4] }, gen(l, r) {
    if (l === 4) { const L = r.int(3, 12), W = r.int(2, Math.min(9, L)), area = r() < 0.5;
      return { kind: 'num', unit: area ? t('u.sqcm') : t('u.cm'), prompt: t(area ? 'm.nc.q.rectArea' : 'm.nc.q.rectPerim', { l: L, w: W }), visual: rectSvg(L, W), boardClass: 'light', answer: area ? L * W : 2 * (L + W), hints: [t(area ? 'm.nc.h.areaRule' : 'm.nc.h.perimRule')],
        why: { steps: [{ text: area ? t('m.nc.y.rectArea', { l: L, w: W, a: L * W }) : t('m.nc.y.rectPerim', { l: L, w: W, p: 2 * (L + W) }) }] }, facts: { kind: area ? 'rectArea' : 'rectPerim', L, W } }; }
    const Wd = r.int(l === 3 ? 3 : 2, l === 1 ? 6 : 7), Ht = r.int(l === 3 ? 3 : 2, l === 1 ? 4 : 5), lshape = l === 3, cw = lshape ? r.int(1, Wd - 1) : 0, chh = lshape ? r.int(1, Ht - 1) : 0;
    const cut = (x, y) => lshape && x >= Wd - cw && y < chh, cells = [];
    for (let y = 0; y < Ht; y++) for (let x = 0; x < Wd; x++) if (!cut(x, y)) cells.push([x + 1, y + 1]);
    const askArea = l === 1 || (l === 3 && r() < 0.5), area = cells.length, per = perimOf(cells), vis = gridSvg(cells, Wd + 2, Ht + 2);
    if (askArea) return { kind: 'num', unit: t('u.sq'), prompt: t('m.nc.q.area'), visual: vis, boardClass: 'light', answer: area, hints: [t('m.nc.h.rows')],
      why: { steps: [{ text: lshape ? t('m.nc.y.areaCut', { R: Ht, C: Wd, A: Wd * Ht, x: chh, y: cw, cut: cw * chh, a: area }) : t('m.nc.y.area', { r: Ht, c: Wd, a: area }), vis: gridSvg(cells, Wd + 2, Ht + 2, { labels: true }) }] }, facts: { kind: 'area', W: Wd, H: Ht } };
    const sides = sideList(Wd, Ht, cw, chh);
    return { kind: 'num', unit: t('u.cm'), prompt: t('m.nc.q.perim'), visual: vis, boardClass: 'light', answer: per, hints: [t('m.nc.h.edge')],
      why: { steps: [{ text: t('m.nc.y.perim', { sides: sides.join(' + '), p: per }) }], rule: lshape ? t('m.nc.y.corner') : null }, facts: { kind: 'perim', W: Wd, H: Ht, sides } };
  } });

  // ======================= LARGE NUMBERS =======================
  const PLACE = ['m.w.onesPlace', 'm.w.tensPlace', 'm.w.hundredsPlace', 'm.w.thousandsPlace', 'm.w.tenThousandsPlace'], SHORT = ['m.w.O', 'm.w.T', 'm.w.H', 'm.w.Th', 'm.w.TTh'];
  skill({ id: 'm.lakh', subject: S, topic: 'place', name: 'm.skill.lakh', bands: { young: [1, 1], older: [1, 4] }, gen(l, r) {
    if (l === 1) {
      const n = r.int(10001, 99999), s = String(n); let idx = r.int(0, 1); if (s[idx] === '0') idx = 0;
      const d = +s[idx], place = 4 - idx, v = d * 10 ** place;
      const chart = `<div class="pvchart five">${s.split('').map((c, i) => `<div class="${i === idx ? 'on' : ''}"><span>${t(SHORT[4 - i])}</span><b>${c}</b></div>`).join('')}</div>`;
      return { kind: 'num', prompt: t('m.q.digit', { n: fmtIN(n), d }), visual: `<p class="bignum center">${fmtIN(n)}</p>`, boardClass: 'light', answer: v, hints: [t('m.nc.h.place')],
        why: { steps: [{ text: t('m.y.digit', { d, place: t(PLACE[place]), v: fmtIN(v) }), vis: chart }], rule: t('m.y.digitRule') }, facts: { kind: 'digit', n, idx } };
    }
    if (l === 2) {
      const n = r.int(10001, 99999), parts = String(n).split('').map((c, i) => +c * 10 ** (4 - i)).filter(Boolean), e = parts.map(fmtIN).join(' + ');
      return { kind: 'num', prompt: t('m.q.expanded', { e }), visual: null, answer: n, hints: [t('m.nc.h.place')], why: { steps: [{ text: t('m.y.so', { e, r: fmtIN(n) }) }] }, facts: { kind: 'expanded', parts } };
    }
    if (l === 3) {
      const len = r.pick([5, 6]), i = r.int(1, len - 2), pre = String(r.int(10 ** (i - 1), 10 ** i - 1)), ds = distinct(r, 0, 9, 3);
      const ns = ds.map(d => +(pre + d + String(r.int(0, 10 ** (len - i - 1) - 1)).padStart(len - i - 1, '0'))), big = Math.max(...ns), place = len - 1 - i;
      const names = ['m.w.onesPlace', 'm.w.tensPlace', 'm.w.hundredsPlace', 'm.w.thousandsPlace', 'm.w.tenThousandsPlace', 'm.nc.ui.lakhs'];
      return { kind: 'choice', prompt: t('m.nc.q.biggest'), visual: null, choices: r.shuffle(ns).map(v => ({ v, html: `<span class="bignum">${fmtIN(v)}</span>` })), answer: big, answerText: fmtIN(big), hints: [t('m.nc.h.left')],
        why: { steps: [{ text: t('m.nc.y.sameLen') }, { text: t('m.nc.y.bigPlace', { place: t(names[place]).toLowerCase(), x: Math.max(...ds), n: fmtIN(big) }) }] }, facts: { kind: 'biggest', ns } };
    }
    if (r() < 0.5) { const [u, k] = r.pick([['m.w.thousandsPlace', 100], ['m.w.tenThousandsPlace', 10], ['m.w.hundredsPlace', 1000]]), uv = 100000 / k;
      return { kind: 'num', prompt: t('m.nc.q.inLakh', { u: t(u) }), visual: null, answer: k, hints: [t('m.nc.h.lakh')], why: { steps: [{ text: t('m.nc.y.inLakh', { u: fmtIN(uv), k }) }] }, facts: { kind: 'inLakh', unit: uv } }; }
    const n = r.int(10000, 89999), a = n + 10000;
    return { kind: 'num', prompt: t('m.nc.q.more10k', { n: fmtIN(n) }), visual: null, answer: a, hints: [t('m.nc.h.tenK')], why: { steps: [{ text: t('m.nc.y.tenK', { n: fmtIN(n), a: fmtIN(a) }) }] }, facts: { kind: 'more10k', n } };
  } });

  // ======================= TOPICS AND LESSON WIDGETS =======================
  const stepper = (id, label, val) => `<div class="stepper" data-id="${id}"><span class="st-label">${label}</span><button type="button" class="k-iconbtn" data-d="-1" aria-label="${label} −">−</button><output>${val}</output><button type="button" class="k-iconbtn" data-d="1" aria-label="${label} +">+</button></div>`;
  function steppers(el, st, lim, draw) {
    el.querySelectorAll('.stepper').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => { const id = s.dataset.id; st[id] = Math.max(lim[id][0], Math.min(lim[id][1], st[id] + +b.dataset.d)); s.querySelector('output').textContent = st[id]; draw(); }));
    draw();
  }
  const btn = (a, label, cls = 'k-btn-outline pill') => `<button type="button" class="k-btn ${cls}" data-a="${a}">${label}</button>`;
  const W = {
    sort: [
      el => { const set = [['circle', 'red'], ['square', 'blue'], ['triangle', 'red'], ['circle', 'blue'], ['square', 'red'], ['triangle', 'blue'], ['circle', 'yellow'], ['triangle', 'yellow']].map(([shape, c]) => ({ shape, col: c })); let by = null;
        el.innerHTML = `<div class="board light" data-v></div><div class="controls">${btn('col', t('m.nc.ui.byCol'))}${btn('shape', t('m.nc.ui.byShape'))}${btn('mix', t('m.nc.ui.mix'), 'k-btn-ghost')}</div><p class="caption" aria-live="polite"></p>`;
        const draw = () => { const key = by === 'col' ? 'col' : 'shape', groups = by ? [...new Set(set.map(x => x[key]))].map(g => set.filter(x => x[key] === g)) : [set];
          el.querySelector('[data-v]').innerHTML = `<div class="nc-groups">${groups.map(g => `<div class="nc-group">${g.map(x => shapeSvg(x)).join('')}</div>`).join('')}</div>`;
          el.querySelector('.caption').textContent = by ? t(by === 'col' ? 'm.nc.ui.sortedCol' : 'm.nc.ui.sortedShape', { n: groups.length }) : t('m.nc.ui.mixed'); };
        el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { by = b.dataset.a === 'mix' ? null : b.dataset.a; draw(); }); draw(); },
      el => { const base = [{ v: 6, c: 'red' }, { v: 2, c: 'blue' }, { v: 8, c: 'yellow' }, { v: 4, c: 'green' }]; let sorted = false;
        el.innerHTML = `<div class="board light" data-v></div><div class="controls">${btn('order', t('m.nc.ui.putOrder'))}${btn('mix', t('m.nc.ui.mix'), 'k-btn-ghost')}</div><p class="caption" aria-live="polite"></p>`;
        const draw = () => { const row = sorted ? [...base].sort((a, b) => a.v - b.v) : base; el.querySelector('[data-v]').innerHTML = `<div class="nc-order sm">${row.map(x => towerSvg(x.v, x.c)).join('')}</div>`;
          el.querySelector('.caption').textContent = sorted ? t('m.nc.ui.shortToTall', { list: row.map(x => x.v).join(', ') }) : t('m.nc.ui.mixed'); };
        el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { sorted = b.dataset.a === 'order'; draw(); }); draw(); },
      el => { const st = { a: 6, b: 4 }, ra = t('m.nc.ribbonOf', { c: col('red') }), rb = t('m.nc.ribbonOf', { c: col('blue') });
        el.innerHTML = `<div class="board light" data-v></div><div class="controls">${stepper('a', esc(ra), st.a)}${stepper('b', esc(rb), st.b)}</div><p class="caption bigcap" aria-live="polite"></p>`;
        steppers(el, st, { a: [1, 10], b: [1, 10] }, () => { el.querySelector('[data-v]').innerHTML = ribbons([{ col: 'red', len: st.a }, { col: 'blue', len: st.b }]);
          el.querySelector('.caption').textContent = st.a === st.b ? t('m.nc.ui.sameLen') : t('m.nc.ui.isLonger', { c: col(st.a > st.b ? 'red' : 'blue') }); }); },
    ],
    time: [
      el => { let cur = 'morning'; const fact = { morning: 'rises', afternoon: 'high', evening: 'sets', night: 'dark' };
        el.innerHTML = `<div class="board light" data-v></div><div class="chips" role="group">${PARTS.map(p => `<button type="button" class="k-btn k-btn-outline k-btn-sm pill" data-p="${p}">${esc(part(p))}</button>`).join('')}</div><p class="caption" aria-live="polite"></p>`;
        const draw = () => { el.querySelector('[data-v]').innerHTML = partSvg(cur).replace('class="nc-part"', 'class="nc-part big"'); el.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === cur)); el.querySelector('.caption').textContent = `${part(cur)}: ${t('m.nc.ui.' + fact[cur])}`; };
        el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { cur = b.dataset.p; draw(); }); draw(); },
      el => { let d = 1; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${btn('next', t('m.nc.ui.nextDay'))}</div><p class="caption bigcap" aria-live="polite"></p>`;
        const draw = () => { el.querySelector('[data-v]').innerHTML = `<ol class="nc-week">${range(0, 6).map(k => `<li class="${k === d ? 'on' : k === (d + 1) % 7 ? 'next' : ''}">${esc(I18N.pick(DAY3[k]))}</li>`).join('')}</ol>`; el.querySelector('.caption').textContent = t('m.nc.ui.todayTomorrow', { d: dayName(d), a: dayName(d + 1) }); };
        el.querySelector('[data-a]').onclick = () => { d = (d + 1) % 7; draw(); }; draw(); },
      el => { let m = 0; const y = 2027; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${btn('prev', t('m.nc.ui.prevMonth'))}${btn('next', t('m.nc.ui.nextMonth'))}</div><p class="caption" aria-live="polite"></p>`;
        const draw = () => { el.querySelector('[data-v]').innerHTML = calendarSvg(y, m, [1]); el.querySelector('.caption').textContent = t('m.nc.ui.monthIs', { m: `${monName(m)} ${y}`, n: new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), d: dayName(new Date(Date.UTC(y, m, 1)).getUTCDay()) }); };
        el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { m = (m + (b.dataset.a === 'next' ? 1 : 11)) % 12; draw(); }); draw(); },
    ],
    weigh: [
      el => { const st = { a: 0, b: 2 }; el.innerHTML = `<div class="board" data-v></div><div class="controls">${btn('a', t('m.nc.ui.changeL'))}${btn('b', t('m.nc.ui.changeR'))}</div><p class="caption bigcap" aria-live="polite"></p>`;
        const draw = () => { const a = FR[st.a], b = FR[st.b], d = CUBES[a] - CUBES[b]; el.querySelector('[data-v]').innerHTML = balance({ fruit: a }, { fruit: b }, d === 0 ? 0 : d > 0 ? -1 : 1);
          el.querySelector('.caption').textContent = d === 0 ? t('m.nc.ui.same') : t('m.nc.ui.isHeavier', { f: fr(d > 0 ? a : b) }); };
        el.querySelectorAll('[data-a]').forEach(x => x.onclick = () => { st[x.dataset.a] = (st[x.dataset.a] + 1) % FR.length; draw(); }); draw(); },
      el => { const pan = []; el.innerHTML = `<div class="board" data-v></div><div class="chips">${[1000, 500, 200, 100, 50].map(g => `<button type="button" class="k-btn k-btn-outline k-btn-sm pill" data-g="${g}">${wLabel(g)}</button>`).join('')}<button type="button" class="k-btn k-btn-ghost k-btn-sm" data-g="clr">${t('m.nc.ui.emptyPan')}</button></div><p class="caption bigcap" aria-live="polite"></p>`;
        const draw = () => { const g = sum(pan); el.querySelector('[data-v]').innerHTML = balance({ weights: [...pan].sort((x, y) => y - x) }, { cubes: 0 }, pan.length ? -1 : 0); el.querySelector('.caption').textContent = t('m.nc.ui.gKg', { g, k: Math.floor(g / 1000), r: g % 1000 }); };
        el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { if (b.dataset.g === 'clr') pan.length = 0; else if (pan.length < 6) pan.push(+b.dataset.g); draw(); }); draw(); },
      el => { let ml = 300; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${btn('out', t('m.nc.ui.pourOut'))}${btn('in', t('m.nc.ui.pour'))}</div><p class="caption bigcap" aria-live="polite"></p>`;
        const draw = () => { el.querySelector('[data-v]').innerHTML = jugSvg(ml, 100); el.querySelector('.caption').textContent = ml === 1000 ? t('m.nc.ui.litre') : t('m.nc.ui.ml', { m: ml }); };
        el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { ml = Math.max(0, Math.min(1000, ml + (b.dataset.a === 'in' ? 100 : -100))); draw(); }); draw(); },
    ],
    data: [
      el => { const st = { n: 7 }; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${stepper('n', t('m.nc.ui.count'), st.n)}</div><p class="caption bigcap" aria-live="polite"></p>`;
        steppers(el, st, { n: [0, 20] }, () => { el.querySelector('[data-v]').innerHTML = st.n ? tallySvg(st.n, 56) : ''; el.querySelector('.caption').textContent = String(st.n); }); },
      el => { const rows = [{ f: 'mango', v: 8 }, { f: 'banana', v: 4 }, { f: 'apple', v: 6 }]; el.innerHTML = `<div class="board light">${pictoSvg(rows, 2)}</div><p class="caption">${t('m.nc.y.picto', { n: 4, k: 2, v: 8 })}</p>`; },
      el => { const st = { a: 5, b: 3, c: 7 }, fs = ['mango', 'banana', 'apple'];
        el.innerHTML = `<div class="board light" data-v></div><div class="controls">${['a', 'b', 'c'].map((k, i) => stepper(k, esc(fr(fs[i])), st[k])).join('')}</div>`;
        steppers(el, st, { a: [0, 10], b: [0, 10], c: [0, 10] }, () => { el.querySelector('[data-v]').innerHTML = barSvg(fs.map((f, i) => ({ f, v: st['abc'[i]] })), 1); }); },
    ],
  };
  // lines and area join the Shapes topic; lakhs joins Place value
  MATHS.W.shapes.push(
    el => { let cur = 'standing'; const kinds = ['standing', 'sleeping', 'slanting', 'curved'], fixed = { standing: '<line x1="80" y1="10" x2="80" y2="110"/>', sleeping: '<line x1="14" y1="60" x2="146" y2="60"/>', slanting: '<line x1="30" y1="104" x2="130" y2="16"/>', curved: '<path d="M14 84 C44 6 116 6 146 84" fill="none"/>' };
      el.innerHTML = `<div class="board light" data-v></div><div class="chips" role="group">${kinds.map(k => `<button type="button" class="k-btn k-btn-outline k-btn-sm pill" data-k="${k}">${esc(t('m.nc.' + k))}</button>`).join('')}</div><p class="caption" aria-live="polite"></p>`;
      const draw = () => { el.querySelector('[data-v]').innerHTML = svg('0 0 160 120', `<g stroke="currentColor" stroke-width="7" stroke-linecap="round">${fixed[cur]}</g>`, t('m.nc.' + cur), 'nc-line'); el.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cur)); el.querySelector('.caption').textContent = cur === 'curved' ? t('m.nc.y.straight') : t('m.nc.y.' + cur); };
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { cur = b.dataset.k; draw(); }); draw(); },
    el => { const st = { r: 3, c: 5 }; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${stepper('r', t('m.ui.rows'), st.r)}${stepper('c', t('m.ui.cols'), st.c)}</div><p class="caption bigcap" aria-live="polite"></p>`;
      steppers(el, st, { r: [1, 6], c: [1, 8] }, () => { const cells = []; for (let y = 0; y < st.r; y++) for (let x = 0; x < st.c; x++) cells.push([x + 1, y + 1]); el.querySelector('[data-v]').innerHTML = gridSvg(cells, st.c + 2, st.r + 2); el.querySelector('.caption').textContent = t('m.nc.ui.areaIs', { a: st.r * st.c, p: 2 * (st.r + st.c) }); }); });
  MATHS.W.place.push(el => { const st = { l: 1, t: 2, h: 5 }; el.innerHTML = `<div class="board light" data-v></div><div class="controls">${stepper('l', t('m.nc.ui.lakhs'), st.l)}${stepper('t', t('m.nc.ui.tenThousands'), st.t)}${stepper('h', t('m.nc.ui.thousands'), st.h)}</div>`;
    steppers(el, st, { l: [0, 9], t: [0, 9], h: [0, 9] }, () => { const n = st.l * 100000 + st.t * 10000 + st.h * 1000; el.querySelector('[data-v]').innerHTML = `<p class="bignum center">${fmtIN(n)}</p>`; }); });

  const NEW = [
    { id: 'sort', after: 'count', skills: ['m.sort', 'm.order', 'm.longshort'], icon: 'i-dots' },
    { id: 'time', after: 'measure', skills: ['m.daytime', 'm.calendar'], icon: 'i-sun' },
    { id: 'weigh', after: 'time', skills: ['m.balance', 'm.weigh', 'm.capacity'], icon: 'i-drop' },
    { id: 'data', after: 'weigh', skills: ['m.sortcount', 'm.tally', 'm.pictograph', 'm.bargraph'], icon: 'i-chart' },
  ];
  NEW.forEach(tp => { const T = { ...tp, bands: ['young', 'older'], subject: S, title: `m.topic.${tp.id}.title`, blurb: `m.topic.${tp.id}.blurb`, lesson: () => tx(`m.lesson.${tp.id}`).map((s, i) => ({ title: s.t, body: s.b, widget: W[tp.id][i] })) };
    delete T.after; MATHS.TOPICS.splice(MATHS.TOPICS.findIndex(x => x.id === tp.after) + 1, 0, T); });
  MATHS.TOPICS.find(x => x.id === 'shapes').skills.push('m.lines', 'm.area');
  MATHS.TOPICS.find(x => x.id === 'place').skills.push('m.lakh');
  window.MATHS_NCERT = { fmtIN, perimOf, LETTERS, CUBES, W };
})();
