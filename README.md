# Kalvi (கல்வி)

Calm daily lessons in **Maths, English and Science** for children aged 3 to 10, with the whole app in **English, Tamil or Hindi**. Built on the Kolam design system as a static PWA (plain HTML, CSS and JavaScript, no build step).

- **Learning paths:** Maths (counting to fractions and lakhs, shapes, lines, area and perimeter, time and the calendar, ₹ money, weight and capacity, sorting and ordering, data handling with tally marks, picture graphs and bar graphs), English (letter sounds, blending, sight words, vocabulary with real photos and Tamil meanings, spelling, reading, grammar), Science (11 concept pages, each with a demo, try-this chips, a why chain, a try-at-home experiment and the questions children ask).
- **Practice that teaches:** adaptive levels per skill, a three-step hint ladder, and a lesson card after every answer. Misses go into a Leitner review queue (0, 1, 2, 4, 8, 16 days). A daily warm-up mixes all three subjects.
- **Games:** Maths puzzles (number paths, missing numbers, patterns, balance scales, shape fitting, magic squares, KenKen), Science quiz, Spelling Bee, Memory match, Stories, Music, Word puzzles, Drawing, Science lab, Earth & places.
- **Weekly quests:** three small goals each week (practise days, rounds, and one that rotates: a new story, a review round, new stars, all three subjects or two games). Finishing all three earns a quest medal. A family board shows every child on the device. Worked out from on-device data only.
- **Class path:** Pre-KG to Class 5, showing which topics and games open at each class (class is picked from age, as in Tamil Nadu schools). Linked from Today and Progress.
- **Curriculum map (for grown-ups):** every NCERT maths chapter from Pre-KG to Class 5, linked to the Kalvi activities that practise it, with a tick on the ones the child has finished. Every chapter has activities. Open it from Grown-ups or the Class path (`#/curriculum`).
- **Profiles:** several children per device, each with an age band, a rendered avatar, a language and separate progress. The Grown-ups area (behind a sum) shows progress per child and per subject, trouble items and recent sessions, and offers an optional Google backup on the web.

## Run it
```
python3 tools/serve.py 5330     # no-cache local server → http://localhost:5330
node tools/check-i18n.mjs       # every string has English and Tamil, and Hindi for every Tamil string
node tools/test-curriculum.mjs  # curriculum map: every activity id exists, chapter counts, Hindi has no missing keys vs Tamil
node tools/test-ncert.mjs       # NCERT chapter skills: ~94,000 generated questions, each answer worked out again from its picture
node tools/ncert-shots.mjs      # NCERT screens at 360×640 and 768×1024 in Chrome (needs the server and Playwright; see the file)
node tools/test-store.mjs       # backup merge
node tools/shots.mjs verify     # screenshots in .work/shots (needs the server)
```
Module contract for contributors: `docs/MODULES.md`.
Architecture: see [ARCHITECTURE.md](ARCHITECTURE.md).

## Hindi
Hindi is the third language, next to English and Tamil (language buttons in the top bar; in the Android and iPhone apps the language button cycles EN → த → हि).
`js/i18n-hi.js` maps each English string to Hindi, so every `[English, Tamil]` pair in the app gets Hindi without changing the pairs; it loads only when Hindi is picked. All UI strings and question text that have Tamil have Hindi (4,914 strings; `node tools/check-i18n.mjs` fails if one is missing). Stories show a Hindi translation where they showed Tamil. Hindi is read aloud with the device's Hindi voice (no recorded Hindi clips yet).

> **The Hindi was machine-written (December 2026) and needs a review by a native Hindi speaker before it is relied on.** Maths terms follow NCERT Hindi usage (जोड़, घटाव, गुणा, भाग, भिन्न, स्थानीय मान). The Tamil topic lines of the curriculum map were also machine-written.

Not translated on purpose: Tamil-learning content stays Tamil in every mode (Tamil meanings beside English words, Tamil letter tracing, Tamil typing, Thirukkural verses), and NCERT chapter titles stay in English as printed.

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
Vocabulary photos: Wikipedia and Wikimedia Commons (credited per picture in the app). Body pictures: CC-licensed Sketchfab models via Udambu. Weather: Open-Meteo. Fonts: Lato and Noto Sans Tamil (SIL OFL), bundled.
