// prints the e23 spelling of hindi words:  node scripts/xnglo-words.mjs "सेब" "साँप"
import { toE23, notE23 } from "./xnglo-lib.mjs";
for (const w of process.argv.slice(2)) {
  const r = await toE23(w);
  console.log(w, "->", r, notE23(r).length ? "(NOT e23: " + notE23(r).join(" ") + ")" : "");
}
