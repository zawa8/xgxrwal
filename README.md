# xgxrwalschool

xgxrwalschool.vercel.app - website of the online school "xgxrwal onlain widya niketxn".

- next.js (app router) + typescript, no database needed
- all text is in `lib/site.ts` (name, tagline, about, contact) - edit that file
- site text is in xnglo spelling and shown with xnglo asc fonts (from zawa8/xfont); font picker (family + mod) at top right, default xe 52, choice saved in the browser
- picture charts (subject charts): alphabets with pictures, digits, days, months, colors, wowels (consonant + vowel orbit), word formation - data in `lib/charts.ts`
- 3 select boxes (class > subject > chapter) read `lib/curriculum.ts` - currently SAMPLE data, replace with real syllabus (optional `url` per chapter = link to lesson)
- donation: UPI deep link + QR code (works with paytm, phonepe, google pay, any UPI app). no payment gateway, no fees, money goes straight to your bank account via UPI. payments are checked in your own UPI app (no automatic confirmation).

## donation setup

in vercel > project > settings > environment variables add:

| key | value |
| --- | --- |
| `NEXT_PUBLIC_UPI_ID` | your UPI id, for example `name@paytm` |
| `NEXT_PUBLIC_UPI_NAME` | name shown in the UPI app |

then redeploy (NEXT_PUBLIC values are put into the site at build time). without them the site shows "donations will start soon".

## dev

```
npm install
npm run dev
```
