# CLAUDE.md - hand-over for zawa8/xgxrwalschool (xgxrwalschool.vercel.app)

read this file first in every new session. it is written so that xgxrwal school work can go on in its own separate session (xks has its own CLAUDE.md in zawa8/xks).

## what this is
website of the online school "xgxrwal onlain widya niketxn" (sikar, rajasthan, bharat). free school (fbse = free board of secondary education), education online in xnglo medium instead of hindi or english, 1 language only (xnglohindi), core cbse/rbse syllabus + python & ai. donations by UPI. owner/teacher: zawa8. the owner writes to claude in his own romanised hindi scheme (lowercase; j->z, q->k, v->w, x = schwa) and wants answers in the same scheme (see his saved preferences) - repo text, code and commit messages are normal.

## new session checklist
1. read this file, `git log --oneline | head`. the sandbox folder is reset between tasks: clone again, `npm install`, commit + push often.
2. github token: ask the owner for a short lived fine-grained token (repo contents read/write) each session. never save it in a file or memory; remind him to delete it at the end. the sandbox cannot reach the vercel api - vercel settings are changed by the owner by hand; every push to `main` deploys by itself.
3. before push: `npx tsc --noEmit` and `npx next build` must pass. changes to text: re-run the e23 check (below).

## stack
next.js 15 (app router) + typescript, static site, no database. `qrcode` for the donation QR. dev tools only: `@hscii/xnglotr` (transliteration), `jsdom`/`tsx` are installed with `--no-save` for tests.

## where things are
- `lib/site.ts` - all page text: name, location, tagline, about, "kuick rule" (how to read xnglo), "how fbse is different", free demo class (whatsapp button, label `whatsapp`), footer links (xks, xngloai, xnglodiks), contact.
- `lib/curriculum.ts` - classes > subjects > chapters for the 3 select boxes (`components/ClassPicker.tsx`). classes: nursery, lkg, ukg, class 1-12, then commerce, it, zudicial, pharmesi, nursing, medisin, bsc-mlt (these 7 have no subjects yet; owner wrote "pharmesi", it replaced the old "pharmacy"). subjects: nursery-4 `charts mxths poems ews xnglohindi`; 5-8 `mxths5 gnit4 science social-science xnglohindi`; 9-10 `mxths5 gnit4 physics kemistry biology social-science xnglohindi` (science split, owner 2026-12-21); 11-12 `xccountxncy economics chemistry physics biology mxths5 gnit4 python ai computer` (in class 5-12 the owner renamed `mxths` to `mxths5` and added `gnit4`, 2026-12-22 - claude assumes 4 / 5 = 4-finger / 5-finger maths, owner has not explained; no chapters yet). a chapter can have `lesson` (text), `chart` (picture chart) and `url` (link -> "open lesson" button). empty ones show "chapters will be added soon".
- lessons (text): `content/hindi/<subject>/<chapter>.txt` = hindi (unicode) source; `content/xnglohindi/<subject>/<chapter>.txt` = text the owner already wrote in xnglo spelling (copied as it is, e.g. karxk). `npm run content` (`scripts/make-lessons.mjs`, helpers in `scripts/xnglo-lib.mjs`) -> `lib/lessons.generated.ts` (commit it). `node scripts/xnglo-words.mjs "सेब" ...` prints the e23 spelling of single hindi words.
- charts (picture charts of subject `charts`): data in `lib/charts.ts` (types `lib/chart-types.ts`), shown by `components/ChartView.tsx` (+ `Pic.tsx`). pictures = emoji (only unicode <= 12, old phones) plus 5 small drawings in `lib/pics.ts` (pomegranate, guava, sugarcane, plough, lotus).
- `components/Donate.tsx` - UPI deep link + QR. `components/FontShell.tsx` + `FontPicker.tsx` - xnglo asc fonts for the whole site (from zawa8/xfont), picker top right, default xe 52, saved in localStorage `xgxrwalschool:font`.
- media: `public/video/xnar-alu.mp4` (+ `poster.jpg`) animated lesson (python snake teaches rabbit, monkey, bear "x se xnar, a se alu"), section `widio`; `public/flag.png` india tricolor with xnglo letters (xh52asc / xp52asc), in "kuick rule". made by `tools/video/` (see its README); voice is robotic espeak-ng hindi.

## chart chapters and which class gets them
owner gave the content; where he said "you decide" the class assignment is claude's decision (easy to change in `lib/curriculum.ts`). subject `charts`:
- nursery: xnglo xlphabets, dizits, color nems, shrir ke xng
- lkg: + deys
- ukg: + mnth nems, okyupesxns/rozgar
- class 1: + wowels
- class 2: + word formasn
- class 3: deys, mnth nems, wowels, word formasn, okyupesxns/rozgar
- class 4: deys, mnth nems, wowels, word formasn
- class 9: subject `kemistry` > chapter `xnion kxtion chart` (owner wrote "9-kemistry-xnion_kxtion_chart"); class 10 has `kemistry` without chapters. note: 11-12 use the spelling `chemistry`
chapters:
- `xnglo xlphabets` (23 letters x a e i u o h c g w b d f k l m n p r s t y z, each with picture words; owner's words for x a e i u, all other words proposed by claude - owner must review), `dizits` (1wn 2tuu 3three 4four 5faiw 6siks 7sewen 8eet 9nain 10ten), `deys` (sndey mndey tiyusdey wednesday thursday fraidey seterdey), `mnth nems` (owner's spelling; day counts added by claude, frwri 28/29), `color nems` (red(lal) blue(nila) + 8 more).
- `wowels` (barakhadi orbit): consonant in the center circle, vowel combinations in orbit circles. owner: wowels are `x a e i u o ye yi xu`; only the vowel `x` comes before the consonant (xk); all others come after it (ka ke ki ku ko kye kyi kxu - owner corrected `xu` on 2026-12-22, "like in kxua"). consonants are of 3 types shown as 3 button rows: hard `k g c z t d p b s j q`, soft `kh gh ch zh th dh ph bh sh jh qh` (hard + h, made by claude - owner only wrote "kh, gh, ..."), normxl `n m l y r w h v`. data: `groups` / `vowels` in `lib/charts.ts`. (j q v are in this chart on purpose.)
- `word formasn` (class 2-4): 2-chr fl zl hl nl (owner) + wn, 3-chr kml (owner) + more, 4-chr nila (owner) + more.
- `shrir ke xng` (body parts): owner: hath htheli kohni akh nak kan ...; 12 more by claude (munh dant zibh ungli xngutha pair tang ghutna dil dimag hddi bazu).
- `okyupesxns/rozgar` (jobs): owner: teylr(drzi) moci(koblr) dukandar(shopkeeper) doktr ...; 13 more by claude (hindi name + english in brackets).
- `xnion kxtion chart` (class 9 kemistry): owner: anions oh- cl-, cations h+ na+ k+ ca2+, plus a table of their compounds (nacl naoh cacl2 ca(oh)2 ...). claude added anions no3- so42- co32- and cations mg2+ al3+; the table is computed by the valency criss-cross rule in `lib/ions.ts` (`compound()`), with names (h+oh- = h2o water; acids for h+). formulas are lowercase e23 like the owner writes.
pictures: emoji (unicode <= 12, old phones) + 7 small drawings in `lib/pics.ts` (pomegranate, guava, sugarcane, plough, lotus, elbow, knee).

## text rules (important)
- site text is in xnglo spelling, shown with xnglo asc fonts: lowercase, only e23 letters `x a e i u o h c g w b d f k l m n p r s t y z` (no j, q, v), e.g. `zudicial`, `xccountxncy`, `mxths`, `donxtion`. english words: j->z, q->k, v->w, `-tion` -> `sn`.
- hindi -> e23: ह is always `h` (owner: "h is best for the H sound", so bahut = bhut, kahte = khte; never use `v`). pronounced middle schwa is not marked with `x` automatically (owner writes `karxk`, `prinsipxl` by hand; rule unclear). `scripts/xnglo-lib.mjs` rules: v->h, aa->a, T/D/R/N -> t/d/r/n, ष->sh, क्ष->ksh, ै->ai, औ->ou, visarga->h, word-final nasal ->n.
- things that must stay readable in a normal font use class `plain-font` (UPI id, amounts, phone number, footer links). the "kuick rule" section follows the font chosen in the font picker (owner asked); emoji have their own font (`.pic-emoji`).
- e23 check after text changes: build, fetch page html, strip script/style, verify visible letters are only e23 (font names like `xj` in the picker are fine). `lib/charts.ts` texts and `lib/lessons.generated.ts` are checked the same way (the lesson script fails when a letter is not e23).

## env vars (vercel > project > settings > environment variables, then redeploy)
`NEXT_PUBLIC_UPI_ID` (e.g. name@paytm), `NEXT_PUBLIC_UPI_NAME` - public, build time. owner said he will add them; without them the site shows "donations will start soon". no payment gateway: payments are checked by hand in his UPI app.

## status (2026-12-20)
done (2026-12-21): charts shrir ke xng, okyupesxns/rozgar, class 9 xnion kxtion chart, wowels with 10 vowels. earlier: home page (name, location, tagline, about + donate button, widio, kuick rule + flag, how fbse is different, 3 select boxes, free demo class, donate, footer links), classes/subjects, xnglohindi lessons for chapters sngya srwnam wisheshn karxk muhawre (classes 1-10, same text), all chart chapters above.
open / to do:
- ask owner: what are `gnit4` and `mxths5` (chapters / syllabus)? `kemistry` (9-10) vs `chemistry` (11-12) spelling is inconsistent - which one?
- chapter `praywaci` (xnglohindi) has no lesson yet (owner did not list it). other chapters (mxths, science, social-science, poems, ews, 11-12 subjects ...) are empty - owner adds them slowly; hindi lessons written by claude must be checked by the owner (teacher).
- owner must review the picture words claude proposed for the alphabet chart and the pictures (emoji look different on each phone).
- real contact details in `lib/site.ts`, set UPI env vars, look at fonts / video / charts on real phones (nobody has seen them on a phone yet), custom domain later, better voice for the video (owner can send his own recording).
- security: the readme of the npm package `@hscii/xnglotr` shows the owner's npm login details - he was told to remove them and change the password (ask if done).

## xnglohindi syllabus (owner, 2026-12-22)
use the existing cbse/rbse hindi syllabus, written in e23: the words / dictionary part has english + hindi words (zawa8/xnglodiks), the grammar (wyakrn) part is hindi only.

## git (owner sometimes commits to main by mistake)
always `git pull` before working. the owner once committed a rewrite of `lib/site.ts` by mistake (2026-12-22) and said claude need not merge it: pull, then overwrite `lib/site.ts` with claude's version (done).

## how lessons are made now / future plan (owner, 2026-12-20)
- owner is happy with claude's created + transliterated lessons: he sends the syllabus (class > subject > chapter lists, cbse/rbse hindi or english source text) and claude writes the lessons in xnglo spelling (hindi -> `scripts/xnglo-lib.mjs` -> e23); the owner (teacher) checks them. text the owner writes himself (e.g. karxk, 2 examples) is kept exactly as he wrote it, even a `v` in `kva` (the lesson script only warns for such text).
- later the site will have 2 kinds of users (not started): **content editors** (create new classes / subjects / chapters) and **teachers / students** (browse lessons and track progress).
- ideas for that (nothing built yet): login by email otp like xks (`zawa8/xks`: `lib/otp.ts`, `lib/auth.ts`; resend needs a verified domain for other people), a database (neon), users with roles, classes / subjects / chapters in the database instead of git files (`lib/curriculum.ts`, `lib/charts.ts`, `content/`) with editor screens (live e23 check + hindi -> xnglohindi helper with xnglotr on the server), progress table (user, chapter, done, time).

## tests without a browser
`npm i --no-save jsdom tsx`, render components with react-dom + `act`, run `TSX_TSCONFIG_PATH=tsconfig.test.json npx tsx test.tsx` with a temporary tsconfig that has `"jsx": "react-jsx"` (do not commit test files). good checks: class > subject > chapter flow, chart contents, e23 letters.

## related repos
zawa8/xfont (fonts), zawa8/xks (social app, own CLAUDE.md), zawa8/xnglotr (npm `@hscii/xnglotr`), zawa8/xnglodiks (dictionary, xnglodiks.vercel.app), xngloai.vercel.app.
