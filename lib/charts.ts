import type { Chart } from "./chart-types";

// chart chapters of the "charts" subject. key = "charts/<chapter title>". all text is in xnglo spelling.
// words written by the owner are kept as he wrote them; the other words were made with scripts/xnglo-words.mjs (xnglotr + e23).
export const charts: Record<string, Chart> = {
  "charts/xnglo xlphabets": {
    kind: "cards",
    sections: [
      { title: "x", cards: [{ text: "xnar", pic: { svg: "pomegranate" } }, { text: "xmrud", pic: { svg: "guava" } }, { text: "xpple", pic: { emoji: "\u{1F34E}" } }, { text: "xrzun", pic: { emoji: "\u{1F3F9}" } }, { text: "xgxrbtti", pic: { svg: "incense" } }, { text: "xnda", pic: { emoji: "\u{1F95A}" } }, { text: "xmerika", pic: { emoji: "\u{1F5FD}" } }, { text: "xfrika", pic: { emoji: "\u{1F30D}" } }, { text: "xzgr", pic: { emoji: "\u{1F40D}" } }, { text: "xndr", note: "in", pic: { svg: "inside" } }, { text: "xndroid", pic: { emoji: "\u{1F916}" } } ] },
      { title: "a", cards: [{ text: "alu", pic: { emoji: "\u{1F954}" } }, { text: "aam", pic: { emoji: "\u{1F96D}" } }, { text: "aakh", pic: { emoji: "\u{1F441}\uFE0F" } }, { text: "ata", note: "flour", pic: { svg: "flour" } }, { text: "angxn", note: "floor", pic: { svg: "floor" } }, { text: "aina", note: "mirror", pic: { svg: "mirror" } }, { text: "arti", note: "worship with diya", pic: { emoji: "\u{1FA94}" } } ] },
      { title: "e", cards: [{ text: "enxk", pic: { emoji: "\u{1F453}" } }, { text: "erri", note: "xnkle", pic: { emoji: "\u{1F9B6}" } }, { text: "eet", note: "8", pic: { emoji: "8\uFE0F\u20E3" } }, { text: "eliphent", note: "hathi", pic: { emoji: "\u{1F418}" } } ] },
      { title: "i", cards: [{ text: "iit", note: "brick", pic: { emoji: "\u{1F9F1}" } }, { text: "iikh", note: "sugxrken", pic: { svg: "sugarcane" } }, { text: "inzn", pic: { emoji: "\u{1F682}" } }, { text: "imli", pic: { svg: "tamarind" } }, { text: "idli", pic: { svg: "idli" } } ] },
      { title: "u", cards: [{ text: "ullu", pic: { emoji: "\u{1F989}" } }, { text: "uut", pic: { emoji: "\u{1F42B}" } }] },
      { title: "o", cards: [{ text: "ozar", pic: { emoji: "\u{1F6E0}\uFE0F" } }, { text: "oth", pic: { emoji: "\u{1F444}" } }] },
      { title: "h", cards: [{ text: "hath", pic: { emoji: "\u{270B}" } }, { text: "hl", pic: { svg: "plough" } }, { text: "hathi", pic: { emoji: "\u{1F418}" } }] },
      { title: "c", cards: [{ text: "cand", pic: { emoji: "\u{1F319}" } }, { text: "cmmc", pic: { emoji: "\u{1F944}" } }, { text: "ciriya", pic: { emoji: "\u{1F426}" } }] },
      { title: "g", cards: [{ text: "gay", pic: { emoji: "\u{1F404}" } }, { text: "gazr", pic: { emoji: "\u{1F955}" } }, { text: "gend", pic: { emoji: "\u{26BD}" } }] },
      { title: "w", cards: [{ text: "wn", pic: { emoji: "\u{1F332}" } }, { text: "wrsha", pic: { emoji: "\u{1F327}\uFE0F" } }, { text: "wayuyan", pic: { emoji: "\u{2708}\uFE0F" } }] },
      { title: "b", cards: [{ text: "bkri", pic: { emoji: "\u{1F410}" } }, { text: "btkh", pic: { emoji: "\u{1F986}" } }, { text: "bndr", pic: { emoji: "\u{1F412}" } }] },
      { title: "d", cards: [{ text: "diya", pic: { emoji: "\u{1FA94}" } }, { text: "dant", pic: { emoji: "\u{1F9B7}" } }, { text: "dwar", pic: { emoji: "\u{1F6AA}" } }] },
      { title: "f", cards: [{ text: "ful", pic: { emoji: "\u{1F338}" } }, { text: "fl", pic: { emoji: "\u{1F347}" } }] },
      { title: "k", cards: [{ text: "kml", pic: { svg: "lotus" } }, { text: "klm", pic: { emoji: "\u{1F58A}\uFE0F" } }, { text: "kbutr", pic: { emoji: "\u{1F54A}\uFE0F" } }] },
      { title: "l", cards: [{ text: "lomri", pic: { emoji: "\u{1F98A}" } }, { text: "lal", pic: { color: "#e53935" } }] },
      { title: "m", cards: [{ text: "mchli", pic: { emoji: "\u{1F41F}" } }, { text: "mor", pic: { emoji: "\u{1F99A}" } }, { text: "mkan", pic: { emoji: "\u{1F3E0}" } }] },
      { title: "n", cards: [{ text: "nl", pic: { emoji: "\u{1F6B0}" } }, { text: "naw", pic: { emoji: "\u{26F5}" } }, { text: "ndi", pic: { emoji: "\u{1F3DE}\uFE0F" } }] },
      { title: "p", cards: [{ text: "ptng", pic: { emoji: "\u{1FA81}" } }, { text: "ptr", pic: { emoji: "\u{2709}\uFE0F" } }, { text: "pvarr", note: "mounten", pic: { emoji: "\u26F0\uFE0F" } } ] },
      { title: "r", cards: [{ text: "rel", pic: { emoji: "\u{1F686}" } }, { text: "riksha", pic: { emoji: "\u{1F6FA}" } }] },
      { title: "s", cards: [{ text: "samp", pic: { emoji: "\u{1F40D}" } }, { text: "surz", pic: { emoji: "\u{2600}\uFE0F" } }] },
      { title: "t", cards: [{ text: "tara", pic: { emoji: "\u{2B50}" } }, { text: "tota", pic: { emoji: "\u{1F99C}" } }, { text: "tmatr", pic: { emoji: "\u{1F345}" } }] },
      { title: "y", cards: [{ text: "yog", pic: { emoji: "\u{1F9D8}" } }] },
      { title: "z", cards: [{ text: "zl", pic: { emoji: "\u{1F4A7}" } }, { text: "zvaz", note: "ship", pic: { emoji: "\u{1F6A2}" } }, { text: "zebra", pic: { emoji: "\u{1F993}" } }, { text: "zhag", note: "froth", pic: { svg: "froth" } }, { text: "zhrna", pic: { svg: "waterfall" } } ] }
    ],
  },
  "charts/dizits": {
    kind: "cards",
    sections: [{ cards: [{ text: "wn", big: "1" }, { text: "tuu", big: "2" }, { text: "three", big: "3" }, { text: "four", big: "4" }, { text: "faiw", big: "5" }, { text: "siks", big: "6" }, { text: "sewen", big: "7" }, { text: "eet", big: "8" }, { text: "nain", big: "9" }, { text: "ten", big: "10" }] }],
  },
  "charts/deys": {
    kind: "cards",
    sections: [{ cards: [{ text: "sndey", big: "1" }, { text: "mndey", big: "2" }, { text: "tiyusdey", big: "3" }, { text: "wednesday", big: "4" }, { text: "thursday", big: "5" }, { text: "fraidey", big: "6" }, { text: "seterdey", big: "7" }] }],
  },
  "charts/mnth nems": {
    kind: "cards",
    sections: [{ cards: [{ text: "znwri", note: "31", big: "1" }, { text: "frwri", note: "28/29", big: "2" }, { text: "march", note: "31", big: "3" }, { text: "xpril", note: "30", big: "4" }, { text: "myi", note: "31", big: "5" }, { text: "zuun", note: "30", big: "6" }, { text: "zulai", note: "31", big: "7" }, { text: "xgxst", note: "31", big: "8" }, { text: "september", note: "30", big: "9" }, { text: "xktubr", note: "31", big: "10" }, { text: "nwxmbr", note: "30", big: "11" }, { text: "disxmbr", note: "31", big: "12" }] }],
  },
  "charts/color nems": {
    kind: "cards",
    sections: [{ cards: [{ text: "red", note: "lal", pic: { color: "#e53935" } }, { text: "blue", note: "nila", pic: { color: "#1e88e5" } }, { text: "green", note: "hra", pic: { color: "#43a047" } }, { text: "yellow", note: "pila", pic: { color: "#fdd835" } }, { text: "white", note: "sfed", pic: { color: "#ffffff" } }, { text: "black", note: "kala", pic: { color: "#212121" } }, { text: "orange", note: "narngi", pic: { color: "#fb8c00" } }, { text: "pink", note: "gulabi", pic: { color: "#f48fb1" } }, { text: "brown", note: "bhura", pic: { color: "#795548" } }, { text: "purple", note: "baingni", pic: { color: "#8e24aa" } }] }],
  },
  "charts/wowels": {
    kind: "barakhadi",
    // owner: wowels are x a e i u o ye yi xu; consonants are of 3 types: hard, soft, normxl.
    // only the vowel x comes before the consonant (xk); all others come after it (ka ... kxu). soft = hard + h (claude made the list)
    groups: [
      { title: "hard", consonants: ["k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q"] },
      { title: "soft", consonants: ["kh", "gh", "ch", "zh", "th", "dh", "ph", "bh", "sh", "jh", "qh"] },
      { title: "normxl", consonants: ["n", "m", "l", "y", "r", "w", "h", "v"] },
    ],
    vowels: ["x", "a", "e", "i", "u", "o", "ye", "yi", "xu"],
    caption: "x wowel comes before consonant, rest come after it (kxu)",
  },
  "charts/shrir ke xng": {
    kind: "cards",
    sections: [{ cards: [
      { text: "hath", pic: { emoji: "\u{270B}" } },
      { text: "htheli", pic: { emoji: "\u{1F590}\uFE0F" } },
      { text: "kohni", pic: { svg: "elbow" } },
      { text: "akh", pic: { emoji: "\u{1F441}\uFE0F" } },
      { text: "nak", pic: { emoji: "\u{1F443}" } },
      { text: "kan", pic: { emoji: "\u{1F442}" } },
      { text: "munh", pic: { emoji: "\u{1F444}" } },
      { text: "dant", pic: { emoji: "\u{1F9B7}" } },
      { text: "zibh", pic: { emoji: "\u{1F445}" } },
      { text: "ungli", pic: { emoji: "\u{1F446}" } },
      { text: "xngutha", pic: { emoji: "\u{1F44D}" } },
      { text: "pair", pic: { emoji: "\u{1F9B6}" } },
      { text: "tang", pic: { emoji: "\u{1F9B5}" } },
      { text: "ghutna", pic: { svg: "knee" } },
      { text: "dil", pic: { emoji: "\u{2764}\uFE0F" } },
      { text: "dimag", pic: { emoji: "\u{1F9E0}" } },
      { text: "hddi", pic: { emoji: "\u{1F9B4}" } },
      { text: "bazu", pic: { emoji: "\u{1F4AA}" } },
    ] }],
  },
  "charts/okyupesxns/rozgar": {
    kind: "cards",
    sections: [{ cards: [
      { text: "teylr", note: "drzi", pic: { emoji: "\u{2702}\uFE0F" } },
      { text: "moci", note: "koblr", pic: { emoji: "\u{1F45E}" } },
      { text: "dukandar", note: "shopkeeper", pic: { emoji: "\u{1F3EA}" } },
      { text: "doktr", pic: { emoji: "\u{1FA7A}" } },
      { text: "xdhyapk", note: "teacher", pic: { emoji: "\u{1F4DA}" } },
      { text: "kisan", note: "farmer", pic: { emoji: "\u{1F33E}" } },
      { text: "lohar", note: "blacksmith", pic: { emoji: "\u{1F528}" } },
      { text: "kumhar", note: "potter", pic: { emoji: "\u{1F3FA}" } },
      { text: "nai", note: "barber", pic: { emoji: "\u{1F488}" } },
      { text: "dhobi", note: "washerman", pic: { emoji: "\u{1F9FA}" } },
      { text: "pulis", note: "police", pic: { emoji: "\u{1F46E}" } },
      { text: "sainik", note: "soldier", pic: { emoji: "\u{1F396}\uFE0F" } },
      { text: "rsoyiya", note: "cook", pic: { emoji: "\u{1F373}" } },
      { text: "paylt", note: "pilot", pic: { emoji: "\u{2708}\uFE0F" } },
      { text: "mchuara", note: "fisherman", pic: { emoji: "\u{1F3A3}" } },
      { text: "inziniyr", note: "engineer", pic: { emoji: "\u{2699}\uFE0F" } },
      { text: "nrs", note: "nurse", pic: { emoji: "\u{1F489}" } },
    ] }],
  },
  "kemistry/xnion kxtion chart": { kind: "ions" },
  "charts/word formasn": {
    kind: "cards",
    sections: [
      { title: "2 chr", cards: [{ text: "fl", pic: { emoji: "\u{1F347}" } }, { text: "zl", pic: { emoji: "\u{1F4A7}" } }, { text: "hl", pic: { svg: "plough" } }, { text: "nl", pic: { emoji: "\u{1F6B0}" } }, { text: "wn", pic: { emoji: "\u{1F332}" } }] },
      { title: "3 chr", cards: [{ text: "kml", pic: { svg: "lotus" } }, { text: "klm", pic: { emoji: "\u{1F58A}\uFE0F" } }, { text: "lal", pic: { color: "#e53935" } }, { text: "hra", pic: { color: "#43a047" } }, { text: "ptr", pic: { emoji: "\u{2709}\uFE0F" } }] },
      { title: "4 chr", cards: [{ text: "nila", pic: { color: "#1e88e5" } }, { text: "pila", pic: { color: "#fdd835" } }, { text: "kala", pic: { color: "#212121" } }, { text: "tara", pic: { emoji: "\u{2B50}" } }, { text: "tota", pic: { emoji: "\u{1F99C}" } }, { text: "diya", pic: { emoji: "\u{1FA94}" } }, { text: "badl", pic: { emoji: "\u{2601}\uFE0F" } }] }
    ],
  },
};
