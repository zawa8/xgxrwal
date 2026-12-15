# xgxrwalschool

xgxrwalschool.vercel.app - website of the online school "xgxrwal onlain widya niketxn".

- next.js (app router) + typescript, no database needed
- all text is in `lib/site.ts` (name, about, classes, contact) - edit that file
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
