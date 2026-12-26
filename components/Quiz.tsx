"use client";

import { useState } from "react";
import type { QuizItem } from "@/lib/lessons.generated";

// mck: multiple choice questions with the answer shown after tapping (like geeksforgeeks)
export default function Quiz({ items }: { items: QuizItem[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const done = Object.keys(picked).length;
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  return (
    <div className="quiz">
      <div className="qscore">
        score: {score}/{items.length}
        {done > 0 && (
          <button type="button" className="secondary small" onClick={() => setPicked({})}>again</button>
        )}
      </div>
      {items.map((it, i) => {
        const p = picked[i];
        return (
          <div key={i} className="qitem">
            <p className="qq">{i + 1}) {it.q}</p>
            <div className="qopts">
              {it.options.map((o, j) => (
                <button
                  key={j}
                  type="button"
                  disabled={p !== undefined}
                  className={p === undefined ? "qopt" : j === it.answer ? "qopt right" : j === p ? "qopt wrong" : "qopt"}
                  onClick={() => setPicked((old) => ({ ...old, [i]: j }))}
                >
                  {"abcd"[j]}) {o}
                </button>
              ))}
            </div>
            {p !== undefined && (
              <p className="qwhy">
                answer: {"abcd"[it.answer]}) {it.options[it.answer]}
                {it.why ? ` - ${it.why}` : ""}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
