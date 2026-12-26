# CLAUDE.md - hand-over for zawa8/xgxrwalschool (site: xgxrwal.vercel.app)

read this file first in every new session; the xgxrwal school work runs in its own separate session (xks has its own CLAUDE.md in zawa8/xks).

## what this is
website of the online school "xgxrwal onlain widya niketxn" (sikar, rajasthan, bharat). free school (fbse = free board of secondary education), education online in xnglo medium instead of hindi or english, 1 language only (xnglohindi), core cbse/rbse (ncert) syllabus + python & ai. donations by UPI. owner/teacher: zawa8. he writes to claude in his own romanised hindi scheme (lowercase; j->z, q->k, v->w, x = schwa) and wants answers in the same scheme (see his saved preferences) - repo text, code and commit messages are normal.
the repo name stays `xgxrwalschool`; the owner added the short domain `xgxrwal.vercel.app` himself in vercel (claude renamed the repo once and renamed it back, 2026-12-22).

## new session checklist
1. `git pull` first (the owner sometimes commits to main by mistake; once he rewrote `lib/site.ts`, then said: pull and overwrite lib/site.ts with claude's version). read this file, `git log --oneline | head`.
2. the sandbox folder is reset between tasks: clone again, `npm install`, commit + push often. postgres etc. is not needed here.
3. github token: ask for a short lived fine-grained token (repo contents read/write) each session; never save it in a file or memory; remind the owner to delete it at the end. the sandbox cannot reach the vercel api - vercel settings are changed by the owner; every push to `main` deploys by itself.
4. before push: `npx tsc --noEmit` and `npx next build` must pass; after text changes run `npm run content` (it checks the letters) and the page check below.
5. the owner's messages sometimes arrive as a bare "hi" (connection problems) - just continue the open work.

## stack
next.js 15 (app router) + typescript, static site, no database. `qrcode` for the donation QR. `@hscii/xnglotr` (dev, transliteration). `jsdom`/`tsx` are installed with `--no-save` only for tests.

## the 4 select boxes: class > subzect > chapter > lesson (`components/ClassPicker.tsx`, data `lib/curriculum.ts`)
- a lesson shows its text (`lesson`), a picture chart (`chart`), links (`links`) and, when it has a quiz, a second tab `mck` (multiple choice questions, answer shown after tapping, score, "again").
- when a box has only one choice below it, the next box is filled automatically.
- content of a lesson is found by the key `<subject>/<lesson title>`: text and quiz in `lib/lessons.generated.ts`, charts in `lib/charts.ts`, urls in `lib/links.ts`.
- classes: nursery, lkg, ukg, class 1-12, then commerce, it, zudicial, pharmesi, nursing, medisin, bsc-mlt (these 7 have no subjects yet).
- subjects: nursery-4 `charts mxths poems ews xnglohindi`; class 1-8 also `puza prarthna patriotic kvani`; 5-8 `mxths5 gnit4 science social-science xnglohindi`; 9-10 `mxths5 gnit4 physics kemistry biology social-science xnglohindi`; 11-12 `xccountxncy economics chemistry physics biology mxths5 gnit4 python ai computer` (owner: classes 5-12 got `gnit4` and `mxths5` instead of `mxths`; science of 9-10 is split; claude guesses 4 / 5 = 4-finger / 5-finger maths, not confirmed; no chapters yet).
- chapters/lessons made so far (claude's own logic, owner asked for it):
  - `charts` (nursery-4) has 3 chapters: `letters` (xnglo xlphabets, wowels, word formasn), `numbers and time` (dizits, deys, mnth nems), `my world` (color nems, shrir ke xng, okyupesxns/rozgar). which class gets which lesson is claude's decision: nursery: xlphabets dizits color body; lkg + deys; ukg + months, jobs; class 1 + wowels; class 2 + word formasn; class 3: deys months wowels words jobs; class 4: deys months wowels words.
  - `xnglohindi`: chapter `wyakrn` (hindi grammar) with lessons sngya srwnam wisheshn karxk praywaci muhawre (class 1-10; same text; praywaci has no text yet). sngya srwnam wisheshn muhawre have a quiz of 10 questions (mck). karxk is the owner's own text with 2 examples (kept exactly as he wrote).
  - `puza`: chapters `calisa` (hnuman calisa), `arti` (om zy zgdish hre, zy Lakshmi mata); `prarthna`: itni shkti hme dena data, dya kr daan widhya ka; `patriotic`: chapter `rashtr geet` (zn gn mn, wnde ma trxm). titles as the owner typed them. TEXTS ARE NOT ADDED: they are songs / poems / prayers - claude does not write them from memory (copyright rules + accuracy). the owner pastes the text into `content/hindi/<subject>/<lesson>.txt` (file name = lesson title) and runs `npm run content`.
  - `kvani`: chapter `pnctntra` with 6 panchatantra stories written by claude in his own words (files `content/hindi/kvani/*.txt`, title = first line). later: ncert stories (only titles; textbook texts are copyrighted).
  - class 9 `kemistry`: chapter `xnion kxtion`, lesson `xnion kxtion chart` (anions, cations, compounds table computed in `lib/ions.ts` by the valency rule). class 10 kemistry is empty.

## content pipeline (hindi -> xh23)
- `content/hindi/<subject>/<lesson>.txt` = hindi (unicode) source; `content/xnglohindi/<subject>/<lesson>.txt` = text the owner already wrote in xnglo spelling (copied as it is); `content/quiz/<subject>/<lesson>.json` = quiz source in hindi `[ { q, options: [4], answer: index, why } ]` (options are turned around by the script so the right answer is not always `a`); `content/glossary.json` = hindi words that stay in a more common form (`वायु -> air`, `और -> or`; whole words only).
- `npm run content` (`scripts/make-lessons.mjs`, helpers `scripts/xnglo-lib.mjs`) writes `lib/lessons.generated.ts` (commit it). it uses `@hscii/xnglotr` (xi38) and a reducer to the owner's spelling; it fails when machine-made text has letters outside the rules. owner's own text only gives a warning. `node scripts/xnglo-words.mjs "सेब" ...` prints the spelling of single hindi words.
- reducer rules: ऐ/ै -> `ye` (kyese), औ/ौ -> `xu` (kxua), ष -> sh, क्ष -> ksh, visarga -> h, word-final nasal -> n, T/D/R/N -> t/d/r/n, aa -> a; ह -> `h`, but after a hard consonant (k g c z t d p b s j q) -> `v` (bvut, kvani, kvte, zvaz) because bh / kh would read as भ / ख. pronounced middle schwa is not marked with `x` (owner writes karxk, prinsipxl by hand; rule not clear, not automated).

## spelling rules of the owner (2026-12-22)
- xe22 = xnglo english words: lowercase, j->z, q->k, v->w, x -> ks / xks / z by sound (so 22 letters: no j q v x). e.g. fraidey, riwer, siks.
- xh23 = hindi words in xnglo: letters `x a e i u o h c g w b d f k l m n p r s t y z` (+ `j q v` in minimum use; xh26 = all 26). त थ द ध ह = mostly `t th d dh h` (j / jh / q / qh only rarely). `x` at the start of a word is good; inside a word use x as little as possible and use y / ey / ye / e instead (bet, bat, byet, kyt, kait). `v` never at the start of a word, only after a hard consonant for the sound ह (if zvaz is a problem, zhaz is fine). a hindi word may stay as a more common english word (air instead of wayu): glossary. grammar (wyakrn) stays hindi grammar.
- site text must follow these rules; things that must stay readable in a normal font use class `plain-font` (UPI id, amounts, phone, footer links). the "kuick rule" section and everything else follow the font chosen in the picker (default xe 52); emoji use their own font (`.pic-emoji`).
- owner's own words may contain j q v on purpose (zvaz, pvarr, kvani, consonant buttons of the wowels chart).

## dictionary plan (diksneri) - not started
- the xnglo dictionary (repo zawa8/xnglodiks, 3005 rows now with columns e26, e23, xh38) will be kept with 3 columns: `e26` (primary, normal english), `xe22`, `xh26` (xh23 + j q v).
- every class / subject gets a chapter `diksneri` with lessons like `k wrds`, `g wrds` ... so vocabulary grows in all classes and subjects ("ai agents keep the deep knowledge, humans need good vocabulary"). targets (cumulative): 1000 words till class 4, 2000 till 6, 4000 till 8, 5000 till "Lth" (10th), 8000 till "Vth" (12th) (owner wrote L and V; read as 10 and 12). needs a level (class) per word: ask the owner whether to add a column or to use the row order.
- the owner keeps adding / deleting redundant / improving words, class-subject-chapters and mck all year (continuous project).

## wowels chart (on the home page and in class 1-4 lesson `wowels`)
- consonant in the center circle, vowel combinations in orbit circles; vowels `x a e i u o ye yi xu`: only `x` comes before the consonant (xk), all others after it (ka ke ki ku ko kye kyi kxu). consonants of 3 types (3 button rows): hard `k g c z t d p b s j q`, soft `kh gh ch zh th dh ph bh sh jh qh` (hard + h, made by claude), normxl `n m l y r w h v`. data: `lib/charts.ts`.
- tap a circle (or a consonant button) -> it speaks: the consonant alone ("k" = kuh, not the letter name "kay") and syllables (ke). files `public/audio/wowels/<label>.mp3` (300 clips, 1.2 MB) made by `tools/audio/make_wowels_audio.py` with espeak-ng (robotic; claude could not listen - the owner must check on a phone). assumptions: yi = ई, v = ह, h = ह, j = त, q = द, jh = थ, qh = ध. to fix a sound edit the script and run it again.
- under the chart: list of words that start with the selected consonant (`lib/words.ts`): owner's k list (kml kro kar kait kela kek kutta kulfi koxt kohni(elbow) kiy(cabi) kyese kyi kxua(krow)) first, then all picture words of the charts that start with it (hard consonants skip the `sh`/`kh` words). add more words in `OWNER` there.

## other media and data
- charts: `lib/charts.ts` (+ `lib/chart-types.ts`), shown by `components/ChartView.tsx` (+ `Pic.tsx`); pictures = emoji (unicode <= 12, old phones) + 16 small drawings in `lib/pics.ts`. the alphabet chart has the owner's words for x a e i u o... (his 2nd list: xgxrbtti xnda xmerika xfrika xzgr xndr(in) xndroid; ata angxn aina arti; eet eliphent; imli idli; pvarr; zhag zvaz zhrna) and words proposed by claude for the other letters (owner must review). other charts: see the list under "chapters".
- videos (home page section `widio`, `lib/site.ts` `videos`): `public/video/xnar-alu.mp4` (python teaches x se xnar, a se alu) and `adhar-sparrow.mp4` (sparrow teaches x se xnar, a se adhar ... punxmsoft.vercel.app; also on punxmsoft.vercel.app). made by `tools/video/` (see its README); the voice is robotic espeak-ng hindi.
- `public/flag.png` india tricolor with xnglo letters (xh52asc / xp52asc), in "kuick rule".
- `lib/links.ts`: urls (youtube widios, pinterest albums) per lesson -> buttons. empty now.
- `components/Donate.tsx` UPI deep link + QR; env vars in vercel (then redeploy): `NEXT_PUBLIC_UPI_ID`, `NEXT_PUBLIC_UPI_NAME` (public, build time; the owner said he will add them; without them: "donations will start soon"). no payment gateway.
- `lib/site.ts`: all home page text (name, tagline, about, kuick rule, how fbse is different, demo class + whatsapp, footer links, contact).

## backlog (owner's wishes, 2026-12-22) - not done yet, in this order
1. ncert hindi-medium syllabus for all classes 1-12 -> "xcert" (xh23): lists of subjects / chapters / lessons per class, hindi source -> xh23 with the pipeline. hindi language books first (rimjhim, vasant, kshitij ...; ask which edition). caution: ncert textbook text, poems and stories are copyrighted - write syllabus structure (titles) and claude's own lessons, quizzes and summaries, not the book text.
2. pharmesi / medisin / nursing / bsc-mlt: find the hindi syllabus (subject lists), convert to xh23, add as subjects (common english medical words may stay english), lessons later.
3. it / computer skills: the owner wants to translate + transliterate geeksforgeeks (gfg) pages. gfg text is copyrighted: do not copy it; write original lessons on the same topics and add the gfg page as a link (`lib/links.ts`). open source / permissive sources are fine (python docs, mdn, wikipedia with credit).
4. a quiz (mck, 10-50 questions) after every lesson (like gfg): add `content/quiz/<subject>/<lesson>.json`.
5. diksneri chapters (see above); youtube channel / pinterest albums -> `lib/links.ts`.
6. praywaci lesson, chapters of gnit4 / mxths5 and the other empty subjects; puza / prarthna / patriotic texts pasted by the owner.
7. later: users (content editors who create class / subject / chapters; teachers and students who browse and track progress): login by email otp like xks, database (neon), roles, progress table.
open questions for the owner: what are gnit4 / mxths5? `kemistry` (9-10) vs `chemistry` (11-12)? how is the dictionary level stored? check voice, fonts, video and charts on a real phone (nobody has seen the site on a phone yet).
security: the readme of the npm package `@hscii/xnglotr` shows the owner's npm login details - he was told to remove them and change the password (ask if done).

## tests without a browser
`npm i --no-save jsdom tsx`; render `ClassPicker` with react-dom + `act` (stub `Audio` to see which sound plays); run `TSX_TSCONFIG_PATH=tsconfig.test.json npx tsx test.tsx` with a temporary tsconfig that has `"jsx": "react-jsx"` (do not commit test files). good checks: the 4 boxes flow, quiz tab, chart contents, voice file exists for every circle, letters of all text. page check: `next start`, fetch `/`, strip script/style, letters of visible text must follow the rules (font names like `xj` in the picker are fine).

## related repos
zawa8/xfont (fonts), zawa8/xks (social app, own CLAUDE.md), zawa8/xnglotr (npm `@hscii/xnglotr`), zawa8/xnglodiks (dictionary, xnglodiks.vercel.app), zawa8/punxmsoft (company site, shows the sparrow widio), xngloai.vercel.app.
