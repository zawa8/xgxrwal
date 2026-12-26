// classes > subjects > chapters > lessons (the 4 select boxes).
// names are written in xnglo spelling, exactly as they are shown on the site.
// a lesson has text (`lesson`), a picture chart (`chart`), a quiz (`quiz` = mck), links (`links`: widios, albums) or a single `url`.
// content is found by the key "<subject>/<lesson title>" in lib/lessons.generated.ts (text, quiz), lib/charts.ts (charts) and lib/links.ts (urls).
// most subjects are still empty (owner adds them slowly).
import type { Chart } from "./chart-types";
import { charts } from "./charts";
import { lessons, quizzes, titles, type QuizItem } from "./lessons.generated";
import { links, type ChapterLink } from "./links";

export type Lesson = { title: string; url?: string; lesson?: string; chart?: Chart; quiz?: QuizItem[]; links?: ChapterLink[] };
export type Chapter = { title: string; lessons: Lesson[] };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

const lesson = (subj: string, title: string): Lesson => {
  const key = `${subj}/${title}`;
  return { title, lesson: lessons[key], chart: charts[key], quiz: quizzes[key], links: links[key] };
};
const chapter = (subj: string, title: string, lessonTitles: string[]): Chapter => ({
  title,
  lessons: lessonTitles.map((l) => lesson(subj, l)),
});
const subject = (title: string, chapterList: Chapter[] = []): Subject => ({ title, chapters: chapterList });

// one chapter whose lessons are the text files of the folder content/hindi/<subj>/ (title = first line of the file), e.g. the stories
const fromFiles = (subj: string, chapterTitle: string): Chapter => ({
  title: chapterTitle,
  lessons: Object.keys(lessons)
    .filter((k) => k.startsWith(`${subj}/`))
    .sort()
    .map((k) => ({ title: titles[k], lesson: lessons[k].replace(/^[^\n]*\n+/, ""), quiz: quizzes[k], links: links[k] })),
});

// xnglohindi: chapter wyakrn (hindi grammar) with its lessons, class 1-10
const GRAMMAR = ["sngya", "srwnam", "wisheshn", "karxk", "praywaci", "muhawre"];
const hindi = (withGrammar: boolean) => subject("xnglohindi", withGrammar ? [chapter("xnglohindi", "wyakrn", GRAMMAR)] : []);

// class 1-8: puza, prayers, patriotic songs and stories (titles as the owner wrote them; the texts are pasted by the owner into content/hindi/<subject>/<lesson>.txt)
const values = () => [
  subject("puza", [chapter("puza", "calisa", ["hnuman calisa"]), chapter("puza", "arti", ["om zy zgdish hre", "zy Lakshmi mata"])]),
  subject("prarthna", [chapter("prarthna", "prarthna", ["itni shkti hme dena data", "dya kr daan widhya ka"])]),
  subject("patriotic", [chapter("patriotic", "rashtr geet", ["zn gn mn", "wnde ma trxm"])]),
  subject("kvani", [fromFiles("kvani", "pnctntra")]),
];

// subject "charts": the chart lessons of a class are put into 3 chapters (see lib/charts.ts)
const ALPHA = "xnglo xlphabets", DIGITS = "dizits", DAYS = "deys", MONTHS = "mnth nems", COLORS = "color nems";
const VOWELS = "wowels", WORDS = "word formasn", BODY = "shrir ke xng", JOBS = "okyupesxns/rozgar";
const CHART_CHAPTERS = [
  { title: "letters", lessons: [ALPHA, VOWELS, WORDS] },
  { title: "numbers and time", lessons: [DIGITS, DAYS, MONTHS] },
  { title: "my world", lessons: [COLORS, BODY, JOBS] },
];
const chartsSubject = (list: string[]) =>
  subject(
    "charts",
    CHART_CHAPTERS.map((g) => ({ title: g.title, lessons: g.lessons.filter((l) => list.includes(l)) }))
      .filter((g) => g.lessons.length > 0)
      .map((g) => chapter("charts", g.title, g.lessons))
  );

// nursery, lkg, ukg, class 1-4
const little = (grammar: boolean, chartList: string[]) => [
  chartsSubject(chartList),
  subject("mxths"),
  subject("poems"),
  subject("ews"),
  hindi(grammar),
];
// class 5-10 (class 9-10: science is split into physics / kemistry / biology; class 9 kemistry has the xnion kxtion chart)
const middle = (n: number) => [
  subject("mxths5"),
  subject("gnit4"),
  ...(n >= 9
    ? [
        subject("physics"),
        subject("kemistry", n === 9 ? [chapter("kemistry", "xnion kxtion", ["xnion kxtion chart"])] : []),
        subject("biology"),
      ]
    : [subject("science")]),
  subject("social-science"),
  hindi(true),
];
// class 11-12
const senior = () =>
  ["xccountxncy", "economics", "chemistry", "physics", "biology", "mxths5", "gnit4", "python", "ai", "computer"].map((t) => subject(t));

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const curriculum: SchoolClass[] = [
  { title: "nursery", subjects: little(false, [ALPHA, DIGITS, COLORS, BODY]) },
  { title: "lkg", subjects: little(false, [ALPHA, DIGITS, DAYS, COLORS, BODY]) },
  { title: "ukg", subjects: little(false, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, BODY, JOBS]) },
  { title: "class 1", subjects: [...little(true, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, BODY, JOBS]), ...values()] },
  { title: "class 2", subjects: [...little(true, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, WORDS, BODY, JOBS]), ...values()] },
  { title: "class 3", subjects: [...little(true, [DAYS, MONTHS, VOWELS, WORDS, JOBS]), ...values()] },
  { title: "class 4", subjects: [...little(true, [DAYS, MONTHS, VOWELS, WORDS]), ...values()] },
  ...range(5, 10).map((n) => ({ title: `class ${n}`, subjects: [...middle(n), ...(n <= 8 ? values() : [])] })),
  ...range(11, 12).map((n) => ({ title: `class ${n}`, subjects: senior() })),
  // subjects of these are not decided yet
  ...["commerce", "it", "zudicial", "pharmesi", "nursing", "medisin", "bsc-mlt"].map((title) => ({ title, subjects: [] as Subject[] })),
];
