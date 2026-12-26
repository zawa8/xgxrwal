"use client";

import { useState } from "react";
import ChartView from "@/components/ChartView";
import Quiz from "@/components/Quiz";
import { curriculum } from "@/lib/curriculum";

// 4 select boxes: class > subject > chapter > lesson. a lesson shows its text / chart / links and (when it has one) a quiz tab "mck".
// when a choice has only one option below it, the next box is filled automatically
export default function ClassPicker() {
  const [ci, setCi] = useState("");
  const [si, setSi] = useState("");
  const [hi, setHi] = useState("");
  const [li, setLi] = useState("");
  const [tab, setTab] = useState<"lesson" | "mck">("lesson");

  if (curriculum.length === 0) return <p className="muted">class details will be added soon.</p>;

  const cls = ci === "" ? null : curriculum[Number(ci)];
  const sub = cls && si !== "" ? cls.subjects[Number(si)] : null;
  const chap = sub && hi !== "" ? sub.chapters[Number(hi)] : null;
  const les = chap && li !== "" ? chap.lessons[Number(li)] : null;
  const hasQuiz = !!les?.quiz?.length;
  const showQuiz = hasQuiz && tab === "mck";

  const pickClass = (v: string) => {
    setCi(v); setSi(""); setHi(""); setLi(""); setTab("lesson");
  };
  const pickSubject = (v: string) => {
    setSi(v); setHi(""); setLi(""); setTab("lesson");
    const sb = cls && v !== "" ? cls.subjects[Number(v)] : null;
    if (sb && sb.chapters.length === 1) {
      setHi("0");
      if (sb.chapters[0].lessons.length === 1) setLi("0");
    }
  };
  const pickChapter = (v: string) => {
    setHi(v); setLi(""); setTab("lesson");
    const ch = sub && v !== "" ? sub.chapters[Number(v)] : null;
    if (ch && ch.lessons.length === 1) setLi("0");
  };
  const pickLesson = (v: string) => {
    setLi(v); setTab("lesson");
  };

  return (
    <div className="picker3">
      <label>
        class
        <select value={ci} onChange={(e) => pickClass(e.target.value)}>
          <option value="">select class</option>
          {curriculum.map((c, i) => (
            <option key={c.title} value={i}>{c.title}</option>
          ))}
        </select>
      </label>

      <label>
        subzect
        <select value={si} disabled={!cls || cls.subjects.length === 0} onChange={(e) => pickSubject(e.target.value)}>
          <option value="">{cls && cls.subjects.length === 0 ? "subzects will be added soon" : "select subzect"}</option>
          {cls?.subjects.map((s, i) => (
            <option key={s.title} value={i}>{s.title}</option>
          ))}
        </select>
      </label>

      <label>
        chapter
        <select value={hi} disabled={!sub || sub.chapters.length === 0} onChange={(e) => pickChapter(e.target.value)}>
          <option value="">{sub && sub.chapters.length === 0 ? "chapters will be added soon" : "select chapter"}</option>
          {sub?.chapters.map((c, i) => (
            <option key={c.title} value={i}>{c.title}</option>
          ))}
        </select>
      </label>

      <label>
        lesson
        <select value={li} disabled={!chap || chap.lessons.length === 0} onChange={(e) => pickLesson(e.target.value)}>
          <option value="">{chap && chap.lessons.length === 0 ? "lessons will be added soon" : "select lesson"}</option>
          {chap?.lessons.map((c, i) => (
            <option key={c.title} value={i}>{c.title}</option>
          ))}
        </select>
      </label>

      {cls && sub && sub.chapters.length === 0 && (
        <div className="lesson">
          <strong>{cls.title} › {sub.title}</strong>
          <p className="muted">chapters will be added soon.</p>
        </div>
      )}

      {cls && sub && chap && les && (
        <div className="lesson">
          <strong>{cls.title} › {sub.title} › {chap.title} › {les.title}</strong>

          {hasQuiz && (
            <div className="tabs" role="tablist">
              <button type="button" role="tab" className={tab === "lesson" ? "tab on" : "tab"} onClick={() => setTab("lesson")}>lesson</button>
              <button type="button" role="tab" className={tab === "mck" ? "tab on" : "tab"} onClick={() => setTab("mck")}>mck ({les.quiz!.length})</button>
            </div>
          )}

          {showQuiz && <Quiz key={`${cls.title}/${sub.title}/${chap.title}/${les.title}`} items={les.quiz!} />}

          {!showQuiz && (
            <>
              {les.chart && <ChartView chart={les.chart} />}
              {les.lesson && <div className="lesson-text">{les.lesson}</div>}
              {les.links && les.links.length > 0 && (
                <div className="links">
                  {les.links.map((l) => (
                    <a key={l.url} className="btn" href={l.url} target="_blank" rel="noopener noreferrer">{l.title ?? l.kind}</a>
                  ))}
                </div>
              )}
              {les.url && <a className="btn" href={les.url} target="_blank" rel="noopener noreferrer">open lesson</a>}
              {!les.lesson && !les.chart && !les.url && !(les.links && les.links.length) && (
                <p className="muted">lesson will be added soon.</p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
