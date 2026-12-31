# Kalvi (கல்வி)

Calm daily lessons in **Maths, English and Science** for children aged 3 to 10, with the whole app in **nine languages: English, Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi and Gujarati**. Built on the Kolam design system as a static PWA (plain HTML, CSS and JavaScript, no build step).

- **Learning paths:** Maths (counting to fractions and lakhs, shapes, lines, area and perimeter, time and the calendar, ₹ money, weight and capacity, sorting and ordering, data handling with tally marks, picture graphs and bar graphs), English (letter sounds, blending, sight words, vocabulary with real photos and Tamil meanings, spelling, reading, grammar), Science (11 concept pages, each with a demo, try-this chips, a why chain, a try-at-home experiment and the questions children ask).
- **Practice that teaches:** adaptive levels per skill, a three-step hint ladder, and a lesson card after every answer. Misses go into a Leitner review queue (0, 1, 2, 4, 8, 16 days). A daily warm-up mixes all three subjects.
- **Games:** Maths puzzles (number paths, missing numbers, patterns, balance scales, shape fitting, magic squares, KenKen), Science quiz, Spelling Bee, Memory match, Stories, Music, Word puzzles, Drawing, Science lab, Earth & places.
- **Weekly quests:** three small goals each week (practise days, rounds, and one that rotates: a new story, a review round, new stars, all three subjects or two games). Finishing all three earns a quest medal. A family board shows every child on the device. Worked out from on-device data only.
- **Quests and play with friends (online, off by default):** friend challenges (10 seeded questions from one Maths or Science topic and class; every friend gets the same questions in their own language and can play within 7 days; a results board of made-up nicknames and stars, shared by code, QR or link) and class or family groups (a parent or teacher makes one, children join with the code; a weekly group goal such as "together solve 500 questions" with a progress bar and a weekly board). No chat, no free text, no names and no photos: a child is a nickname picked from fixed word lists. A grown-up turns it on (Grown-ups, or the sum gate on `#/friends`), and making or joining anything asks the sum gate again. Uses the Realtime Database of Firebase `gopinath-apps` (`kv_ch`, `kv_grp`) through REST with anonymous sign-in. See *Play with friends: backend* below.
- **Class path:** Pre-KG to Class 5, showing which topics and games open at each class (class is picked from age, as in Tamil Nadu schools). Linked from Today and Progress.
- **Curriculum map (for grown-ups):** every NCERT maths chapter from Pre-KG to Class 5, linked to the Kalvi activities that practise it, with a tick on the ones the child has finished. Every chapter has activities. Open it from Grown-ups or the Class path (`#/curriculum`).
- **Profiles:** several children per device, each with an age band, a rendered avatar, a language and separate progress. The Grown-ups area (behind a sum) shows progress per child and per subject, trouble items and recent sessions, and offers an optional Google backup on the web.

## Run it
```
python3 tools/serve.py 5330     # no-cache local server → http://localhost:5330
node tools/check-i18n.mjs       # every string has English and Tamil, and all 7 other languages for every Tamil string (0 missing)
node tools/test-numwords.mjs    # number words 0–10,000 (and lakhs, crores) in all 9 languages: round trip, known values, ordinals, ₹, time, unit labels
node tools/lang-shots.mjs       # all 9 languages at 360 and 768 px in Chrome: page errors, overflow, review screenshots (needs the server)
node tools/test-curriculum.mjs  # curriculum map: every activity id exists, chapter counts, Hindi has no missing keys vs Tamil
node tools/test-ncert.mjs       # NCERT chapter skills: ~94,000 generated questions, each answer worked out again from its picture
node tools/ncert-shots.mjs      # NCERT screens at 360×640 and 768×1024 in Chrome (needs the server and Playwright; see the file)
node tools/test-store.mjs       # backup merge
node tools/test-friends.mjs     # friend challenges: same questions per seed in all 9 languages, stars, weeks, codes, boards, nicknames, QR
sh tools/rules/test-rules.sh    # Realtime Database rules (kv_ch, kv_grp) on the emulator, plus the rules splicer (Java 21)
sh tools/friends-e2e.sh         # Play with friends in Chrome against the auth + database emulators: group, two children, a challenge, boards
node tools/shots.mjs verify     # screenshots in .work/shots (needs the server)
```
Module contract for contributors: `docs/MODULES.md`.
Architecture: see [ARCHITECTURE.md](ARCHITECTURE.md).

## Languages
Nine languages: English, Tamil (தமிழ்), Hindi (हिंदी), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), Malayalam (മലയാളം), Bengali (বাংলা), Marathi (मराठी) and Gujarati (ગુજરાતી). The globe button in the top bar (and the language button in the Android and iPhone app headers) opens a picker that lists each language in its own script.

- **Strings.** Every string is an `[English, Tamil]` pair in the code. Each other language has one file, `js/i18n-<code>.js` (`hi`, `te`, `kn`, `ml`, `bn`, `mr`, `gu`), that maps the English text to that language (`I18N.addLang`), so every pair gets every language without changing the pairs. A file loads only when its language is picked, and the service worker keeps it for offline use. Each table has all 5,282 strings that have Tamil; `node tools/check-i18n.mjs` fails on any missing string, changed `{placeholder}`, changed HTML tag, untranslated line or wrong-script text.
- **What is translated.** All UI, lesson text, question templates, hints, lesson cards, stories (shown as the translation under the English), parent screens and the curriculum map topic lines. **English lessons stay English**: the words, letters, sounds and sentences a child learns are kept in English, and only the instructions around them are translated. Science and Maths lessons are fully translated.
- **Maths stays correct.** Number words are built by rule in `js/numwords.js`, not translated one by one: full 0–99 tables for Hindi, Marathi, Gujarati and Bengali (irregular in those languages), and sandhi rules joining tens, units, hundreds and thousands for Tamil, Telugu, Kannada and Malayalam, all in the Indian system (thousand, lakh, crore). The same file has ordinals, ₹ rupees and paise, clock times, place-value names (ones to lakhs) and unit labels (cm, g, kg, mL, L) per language; the place-value and unit labels in every language table are forced to match it. `node tools/test-numwords.mjs` checks 0–10,000 in every language (well-formed in its script, no two numbers share a word, words → number round trip), known school-book values, lakhs and crores, ordinals, money, time and the labels.
- **Speech.** Lines are read with the device voice for the language (`<code>-IN` first, then any voice of that language). Marathi falls back to a Hindi voice (same script); any other language with no voice shows a one-time notice and still reads the English lines. Only English and Tamil have recorded clips.
- **Fonts.** Noto Sans for Devanagari, Bengali, Gujarati, Telugu, Kannada, Malayalam and Tamil is bundled in `fonts/` (variable weight, SIL OFL, from Fontsource). Each face has a `unicode-range`, so the browser downloads a script's font only when that script is on screen; the service worker caches it for offline use.
- **Layout.** Tamil-style typography (no capitals, looser lines, smaller display sizes, words may wrap inside) applies to all the long-word scripts; Hindi and Marathi share the Devanagari rules. `node tools/lang-shots.mjs` checks every language at 360 and 768 px for overflow.

> **Everything except English and Tamil was machine-written (December 2026) and needs a review by a native speaker of each language before it is relied on in class.** This includes the number-word rules and word lists in `js/numwords.js`, the spoken maths operators in `js/voice.js` and the weekday heads in `js/maths-ncert.js`. The picker marks these languages as machine-translated. Maths terms aim at each state's school-book usage (for example Malayalam ഒറ്റകൾ/പത്തുകൾ/നൂറുകൾ, Bengali একক/দশক/শতক, Marathi एकक/दशक/शतक); corrections are welcome (keep `{placeholders}` and HTML as they are).

Not translated on purpose: Tamil-learning content stays Tamil in every mode (Tamil meanings beside English words, Tamil letter tracing, Tamil typing, Thirukkural verses), and NCERT chapter titles stay in English as printed. Recorded voice clips exist only for English and Tamil.

## Curriculum map sources
Chapter titles are copied from the contents pages of the current NCERT textbooks (English editions, Reprint 2026-27), checked December 2026:

| Class | Textbook (NCERT) | First published | Chapters | Contents page |
|---|---|---|---|---|
| Pre-KG, LKG, UKG | No maths textbook; numeracy goal CG-8 of the National Curriculum Framework for Foundational Stage (NCF-FS) 2022, Learning Outcome Tables 29-41 (columns read as ages 3-4, 4-5, 5-6) | 2022 | 7, 6, 7 topics | https://ncert.nic.in/pdf/NCF_for_Foundational_Stage_20_October_2022.pdf |
| Class 1 | Joyful Mathematics | 2023 | 13 | https://ncert.nic.in/textbook/pdf/aejm1ps.pdf |
| Class 2 | Joyful Mathematics | 2023 | 11 | https://ncert.nic.in/textbook/pdf/bejm1ps.pdf |
| Class 3 | Maths Mela | 2024 | 14 | https://ncert.nic.in/textbook/pdf/cemm1ps.pdf |
| Class 4 | Maths Mela (Grade 4; replaced Math-Magic) | 2025 | 14 | https://ncert.nic.in/textbook/pdf/demm1ps.pdf |
| Class 5 | Maths Mela (Grade 5; replaced Math-Magic) | 2025 | 15 | https://ncert.nic.in/textbook/pdf/eemm1ps.pdf |

Coverage today: all 87 chapters have Kalvi activities (72 fully, 15 partly). The last 17 (sorting, measuring words, the day and the calendar, ordering by size, lines, data handling, weight and capacity, area, large numbers) are in `js/maths-ncert.js`. The one-line topic under each chapter is Kalvi's own summary, not NCERT wording. Kalvi is not made by or affiliated with NCERT. The map lives in `js/curriculum.js`.

## Sources and credits
Vocabulary photos: Wikipedia and Wikimedia Commons (credited per picture in the app). Body pictures: CC-licensed Sketchfab models via Udambu. Weather: Open-Meteo. Fonts: Lato, and Noto Sans Tamil, Devanagari, Bengali, Gujarati, Telugu, Kannada and Malayalam (SIL OFL), bundled.

## Play with friends: backend
- **Transport:** Firebase Realtime Database REST (`gopinath-apps-default-rtdb`, asia-southeast1) with an anonymous sign-in through the Identity Toolkit REST API, plain `fetch`, no SDK (`js/friends.js`). Firestore is not used, so the shared 50k reads a day are untouched. A challenge page is one GET (meta plus its board), a result one PUT, a group page one GET (meta, members, this week's counts, shared challenges); weekly counts are pushed at most once per finished round. Records are under 3 KB, so even 10,000 plays a month download well under 100 MB.
- **Data:** `kv_ch/{6 letters}` = `meta {by, a, b, s, tp, age, n, q, seed, created, expires}` and `res/{uid}/{slot} {a, b, sc, st, lang, at}`; `kv_grp/{7 letters}` = `meta {owner, k, b, goal, created}`, `mem/{uid}/{slot} {a, b, w, n, at}`, `ch/{code} {a, b, s, tp, age, ex}`. `a`, `b` index the nickname word lists; `slot` is the child (0 to 5) on a device; `w` is the week number (Monday 00:00 UTC).
- **Rules:** `firebase/kv.rules.jsonc`, a `// ── KALVI (begin)` … `(end)` block merged into the shared rules by `node tools/rules/merge-rules.mjs` (reads the live rules with a temporary `.firebaserc`, swaps only this block, checks no other app changed, writes git-ignored files under `firebase/.build/`). Test the merged file with `KALVI_RULES=firebase/.build/database.rules.merged.json sh tools/rules/test-rules.sh`, then deploy with the `database:set` line the script prints. The shared rules file is never committed (this repo is public).
- **Before release:** deploy the rules first (a push to `main` deploys the site on Vercel at once), and check that the gopinath-apps web API key accepts calls from `kalvi-learn.vercel.app` and the Android app.
- Strings for this feature in Tamil and the seven other languages were machine-written (December 2026) and await native review.
