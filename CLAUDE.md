# CLAUDE.md - hand-over notes for zawa8/xgxrwalschool (xgxrwalschool.vercel.app)

website of the online school "xgxrwal onlain widya niketxn" (sikar, rajasthan, bharat). free school (fbse = free board of secondary education), education in xnglo medium, 1 language only (xnglohindi), core cbse/rbse syllabus + python & ai. owner: zawa8.

## stack
next.js 15 (app router) + typescript, static site, no database. vercel deploys on every push to `main`.

## where things are
- `lib/site.ts` - all page text (name, location, tagline, about, kuick rule, how fbse is different, free demo class, links, contact).
- `lib/curriculum.ts` - classes > subjects > chapters for the 3 select boxes (`components/ClassPicker.tsx`). classes: nursery, lkg, ukg, class 1-12, then commerce, it, zudicial, pharmacy, nursing (these 5 have no subjects yet). subjects: nursery-4 `charts mxths poems ews xnglohindi`; 5-10 `mxths science social-science`; 11-12 `xccountxncy economics chemistry physics biology mxths python ai computer`. chapters are empty (owner adds them slowly; plan: port cbse/rbse names with zawa8/xnglotr, npm `@hscii/xnglotr`). chapter can have `url` -> "open lesson" button.
- `components/Donate.tsx` - donation by UPI deep link + QR (`qrcode`). no payment gateway, no fees, payments are checked by hand in the owner's UPI app. needs vercel env vars `NEXT_PUBLIC_UPI_ID`, `NEXT_PUBLIC_UPI_NAME` (public, build time -> redeploy after changing). without them it shows "donations will start soon".
- `components/FontShell.tsx` + `FontPicker.tsx` - xnglo asc fonts (from zawa8/xfont) for the whole site, picker top right (font letter + mod 38/52), default xe 52, saved in localStorage `xgxrwalschool:font`.

## text rules (important)
- site text is in xnglo spelling, shown with xnglo asc fonts: lowercase, only e23 letters `x a e i u o h c g w b d f k l m n p r s t y z` (no j, q, v), spelling like `zudicial`, `xccountxncy`, `mxths`, `donxtion`. in english words: j->z, q->k, v->w, `-tion` -> `sn`.
- things that must stay readable in a normal font use class `plain-font` (kuick rule legend with latin letters + indian scripts, UPI id, amounts, phone number, footer links).
- check after text changes: build, fetch the page html, strip script/style, and verify visible text has only e23 letters (font names like `xj` are fine).

## related repos
zawa8/xfont (fonts), zawa8/xks (social app), zawa8/xnglotr (translate/transliterate), zawa8/xnglodiks (dictionary, xnglodiks.vercel.app).

## todo
chapters for all classes, real contact details (`site.contact`), set UPI env vars in vercel, look at the fonts on real phones, custom domain later.

## working in the claude.ai sandbox (gotchas)
- sandbox folder is reset between tasks: commit + push often. vercel api is not reachable - owner changes vercel settings by hand.
- github token: ask owner for a short lived fine-grained token each session; never save it anywhere; remind him to delete it at the end.
- ui tests without a browser: `npm i --no-save jsdom tsx`, render components with react-dom + `act`, run with `TSX_TSCONFIG_PATH` pointing to a tsconfig with `"jsx": "react-jsx"` (do not commit it). `npx tsc --noEmit` and `next build` must pass before push.
