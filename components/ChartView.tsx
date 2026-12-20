"use client";

import { useState } from "react";
import Pic from "@/components/Pic";
import type { Chart } from "@/lib/chart-types";

function Barakhadi({ consonants, orbit }: { consonants: string[]; orbit: string[] }) {
  const [sel, setSel] = useState(consonants[0]);
  const N = orbit.length;
  const C = 150; // center
  const R = 104; // orbit radius
  return (
    <div className="barakhadi">
      <div className="chips" role="group" aria-label="consonants">
        {consonants.map((c) => (
          <button key={c} type="button" className={c === sel ? "chip on" : "chip"} onClick={() => setSel(c)}>
            {c}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 300 300" className="orbit-svg" role="img" aria-label={`${sel} with vowels`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="5 5" />
        {orbit.map((o, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / N;
          const x = C + R * Math.cos(a);
          const y = C + R * Math.sin(a);
          return (
            <g key={o}>
              <line x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" strokeWidth="1.5" />
              <circle cx={x} cy={y} r={31} fill="var(--card)" stroke="var(--accent)" strokeWidth="2.5" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="22" fill="var(--fg)">
                {sel + o}
              </text>
            </g>
          );
        })}
        <circle cx={C} cy={C} r={42} fill="var(--accent)" />
        <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize="44" fill="var(--accent-fg)">
          {sel}
        </text>
      </svg>
    </div>
  );
}

export default function ChartView({ chart }: { chart: Chart }) {
  if (chart.kind === "barakhadi") return <Barakhadi consonants={chart.consonants} orbit={chart.orbit} />;
  return (
    <div className="chart">
      {chart.sections.map((s, i) => (
        <section key={s.title ?? i} className="csec">
          {s.title && <h3 className="ctitle">{s.title}</h3>}
          <div className="cgrid">
            {s.cards.map((c) => (
              <div key={c.text + (c.note ?? "")} className="ccard">
                {c.big && <div className="cbig">{c.big}</div>}
                <div className="cpic">
                  <Pic pic={c.pic} />
                </div>
                <div className="ctext">{c.text}</div>
                {c.note && <div className="cnote">{c.note}</div>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
