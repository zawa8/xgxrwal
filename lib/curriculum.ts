// classes > subjects > chapters shown in the 3 select boxes.
// names are written in xnglo spelling, exactly as they are shown on the site.
// most chapters are still empty (owner adds them slowly; plan: port cbse/rbse names with xnglotr). `url` is optional (link to the lesson).
export type Chapter = { title: string; url?: string; lesson?: string };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

import { lessons } from "./lessons.generated";

// lesson text (xnglo spelling) comes from lib/lessons.generated.ts (made by `npm run content`)
const subject = (title: string, chapters: string[] = []): Subject => ({
  title,
  chapters: chapters.map((c) => ({ title: c, lesson: lessons[`${title}/${c}`] })),
});

// xnglohindi (grammar) chapters of class 1-10
const GRAMMAR = ["sngya", "srwnam", "wisheshn", "karxk", "praywaci", "muhawre"];

// nursery, lkg, ukg, class 1-4
const little = (hindi: string[] = []) => [
  subject("charts"),
  subject("mxths"),
  subject("poems"),
  subject("ews"),
  subject("xnglohindi", hindi),
];
// class 5-10
const middle = () => [subject("mxths"), subject("science"), subject("social-science"), subject("xnglohindi", GRAMMAR)];
// class 11-12
const senior = () =>
  ["xccountxncy", "economics", "chemistry", "physics", "biology", "mxths", "python", "ai", "computer"].map((t) => subject(t));

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const curriculum: SchoolClass[] = [
  ...["nursery", "lkg", "ukg"].map((title) => ({ title, subjects: little() })),
  ...range(1, 4).map((n) => ({ title: `class ${n}`, subjects: little(GRAMMAR) })),
  ...range(5, 10).map((n) => ({ title: `class ${n}`, subjects: middle() })),
  ...range(11, 12).map((n) => ({ title: `class ${n}`, subjects: senior() })),
  // subjects of these are not decided yet
  ...["commerce", "it", "zudicial", "pharmacy", "nursing"].map((title) => ({ title, subjects: [] as Subject[] })),
];
