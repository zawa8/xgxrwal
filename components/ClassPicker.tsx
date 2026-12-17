"use client";

import { useState } from "react";
import { curriculum } from "@/lib/curriculum";

// 3 select boxes: class > subject > chapter
export default function ClassPicker() {
  const [ci, setCi] = useState("");
  const [si, setSi] = useState("");
  const [hi, setHi] = useState("");

  if (curriculum.length === 0) return <p className="muted">class details will be added soon.</p>;

  const cls = ci === "" ? null : curriculum[Number(ci)];
  const sub = cls && si !== "" ? cls.subjects[Number(si)] : null;
  const chap = sub && hi !== "" ? sub.chapters[Number(hi)] : null;

  return (
    <div className="picker3">
      <label>
        class
        <select
          value={ci}
          onChange={(e) => {
            setCi(e.target.value);
            setSi("");
            setHi("");
          }}
        >
          <option value="">select class</option>
          {curriculum.map((c, i) => (
            <option key={c.title} value={i}>{c.title}</option>
          ))}
        </select>
      </label>

      <label>
        subzect
        <select
          value={si}
          disabled={!cls}
          onChange={(e) => {
            setSi(e.target.value);
            setHi("");
          }}
        >
          <option value="">select subzect</option>
          {cls?.subjects.map((s, i) => (
            <option key={s.title} value={i}>{s.title}</option>
          ))}
        </select>
      </label>

      <label>
        chapter
        <select value={hi} disabled={!sub} onChange={(e) => setHi(e.target.value)}>
          <option value="">select chapter</option>
          {sub?.chapters.map((c, i) => (
            <option key={c.title} value={i}>{c.title}</option>
          ))}
        </select>
      </label>

      {cls && sub && chap && (
        <div className="lesson">
          <strong>{cls.title} › {sub.title} › {chap.title}</strong>
          {chap.url ? (
            <a className="btn" href={chap.url} target="_blank" rel="noopener noreferrer">open lesson</a>
          ) : (
            <p className="muted">lesson will be added soon.</p>
          )}
        </div>
      )}
    </div>
  );
}
