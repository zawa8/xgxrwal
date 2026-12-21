// classes > subjects > chapters shown in the 3 select boxes.
// names are written in xnglo spelling, exactly as they are shown on the site.
// most chapters are still empty (owner adds them slowly; plan: port cbse/rbse names with xnglotr). `url` is optional (link to the lesson).
export type Chapter = { title: string; url?: string; lesson?: string; chart?: Chart };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

import type { Chart } from "./chart-types";
import { charts } from "./charts";
import { lessons } from "./lessons.generated";

// lesson text (xnglo spelling) comes from lib/lessons.generated.ts (made by `npm run content`)
const subject = (title: string, chapters: string[] = []): Subject => ({
  title,
  chapters: chapters.map((c) => ({ title: c, lesson: lessons[`${title}/${c}`], chart: charts[`${title}/${c}`] })),
});

// xnglohindi (grammar) chapters of class 1-10
const GRAMMAR = ["sngya", "srwnam", "wisheshn", "karxk", "praywaci", "muhawre"];

// chart chapters of the "charts" subject (see lib/charts.ts)
const ALPHA = "xnglo xlphabets", DIGITS = "dizits", DAYS = "deys", MONTHS = "mnth nems", COLORS = "color nems";
const VOWELS = "wowels", WORDS = "word formasn", BODY = "shrir ke xng", JOBS = "okyupesxns/rozgar";

// nursery, lkg, ukg, class 1-4
const little = (hindi: string[] = [], chartList: string[] = []) => [
  subject("charts", chartList),
  subject("mxths"),
  subject("poems"),
  subject("ews"),
  subject("xnglohindi", hindi),
];
// class 5-10 (class 9-10: science is split into physics / kemistry / biology; class 9 kemistry has the xnion kxtion chart)
const middle = (n: number) => [
  subject("mxths5"),
  subject("gnit4"),
  ...(n >= 9
    ? [subject("physics"), subject("kemistry", n === 9 ? ["xnion kxtion chart"] : []), subject("biology")]
    : [subject("science")]),
  subject("social-science"),
  subject("xnglohindi", GRAMMAR),
];
// class 11-12
const senior = () =>
  ["xccountxncy", "economics", "chemistry", "physics", "biology", "mxths5", "gnit4", "python", "ai", "computer"].map((t) => subject(t));

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const curriculum: SchoolClass[] = [
  { title: "nursery", subjects: little([], [ALPHA, DIGITS, COLORS, BODY]) },
  { title: "lkg", subjects: little([], [ALPHA, DIGITS, DAYS, COLORS, BODY]) },
  { title: "ukg", subjects: little([], [ALPHA, DIGITS, DAYS, MONTHS, COLORS, BODY, JOBS]) },
  { title: "class 1", subjects: little(GRAMMAR, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, BODY, JOBS]) },
  { title: "class 2", subjects: little(GRAMMAR, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, WORDS, BODY, JOBS]) },
  { title: "class 3", subjects: little(GRAMMAR, [DAYS, MONTHS, VOWELS, WORDS, JOBS]) },
  { title: "class 4", subjects: little(GRAMMAR, [DAYS, MONTHS, VOWELS, WORDS]) },
  ...range(5, 10).map((n) => ({ title: `class ${n}`, subjects: middle(n) })),
  ...range(11, 12).map((n) => ({ title: `class ${n}`, subjects: senior() })),
  // subjects of these are not decided yet
  ...["commerce", "it", "zudicial", "pharmesi", "nursing", "medisin", "bsc-mlt"].map((title) => ({ title, subjects: [] as Subject[] })),
];
