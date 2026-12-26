"use client";

import { useRef, useState } from "react";
import Pic from "@/components/Pic";
import type { Chart } from "@/lib/chart-types";
import { anions, cations, compound, type Ion } from "@/lib/ions";
import { wordsFor } from "@/lib/words";

// consonant in the center circle, vowel combinations in orbit circles (only the vowel x comes before the consonant, all others after it).
// tap a circle -> it speaks its own sound (public/audio/wowels/<label>.mp3): k = the sound k (not the letter name "kay"), ke = the sound ke
function Barakhadi({
  groups,
  vowels,
  caption,
}: {
  groups: { title: string; consonants: string[] }[];
  vowels: string[];
  caption?: string;
}) {
  const [sel, setSel] = useState(groups[0].consonants[0]);
  const [playing, setPlaying] = useState("");
  const audio = useRef<HTMLAudioElement | null>(null);

  const speak = (label: string) => {
    try {
      audio.current?.pause();
      const a = new Audio(`/audio/wowels/${label}.mp3`);
      audio.current = a;
      setPlaying(label);
      a.onended = () => setPlaying("");
      a.onerror = () => setPlaying("");
      a.play().catch(() => setPlaying(""));
    } catch {
      setPlaying("");
    }
  };
  const press = (label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `sound ${label}`,
    onClick: () => speak(label),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        speak(label);
      }
    },
  });

  const labels = vowels.map((v) => (v === "x" ? v + sel : sel + v));
  const N = labels.length;
  const C = 150; // center
  const R = 108; // orbit radius
  const words = wordsFor(sel);
  return (
    <div className="barakhadi">
      {groups.map((g) => (
        <div key={g.title} className="cgroup">
          <div className="cgroup-title">{g.title}</div>
          <div className="chips" role="group" aria-label={g.title}>
            {g.consonants.map((c) => (
              <button
                key={c}
                type="button"
                className={c === sel ? "chip on" : "chip"}
                onClick={() => {
                  setSel(c);
                  speak(c);
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      ))}
      <svg viewBox="0 0 300 300" className="orbit-svg" role="group" aria-label={`${sel} with vowels`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="5 5" />
        {labels.map((label, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / N;
          const x = C + R * Math.cos(a);
          const y = C + R * Math.sin(a);
          const on = playing === label;
          return (
            <g key={label} {...press(label)}>
              <line x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" strokeWidth="1.5" />
              <circle cx={x} cy={y} r={27} fill={on ? "var(--accent)" : "var(--card)"} stroke="var(--accent)" strokeWidth="2.5" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={label.length > 3 ? 16 : 19} fill={on ? "var(--accent-fg)" : "var(--fg)"}>
                {label}
              </text>
            </g>
          );
        })}
        <g {...press(sel)}>
          <circle cx={C} cy={C} r={40} fill="var(--accent)" stroke={playing === sel ? "var(--fg)" : "var(--accent)"} strokeWidth="4" />
          <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize="42" fill="var(--accent-fg)">
            {sel}
          </text>
        </g>
      </svg>
      <p className="muted">wowels: {vowels.join(" ")}</p>
      {caption && <p className="muted">{caption}</p>}

      <section className="csec">
        <h3 className="ctitle">{sel} wrds</h3>
        {words.length === 0 ? (
          <p className="muted">wrds will be added soon.</p>
        ) : (
          <div className="cgrid">
            {words.map((w) => (
              <div key={w.text} className="ccard">
                <div className="cpic">
                  <Pic pic={w.pic} />
                </div>
                <div className="ctext">{w.text}</div>
                {w.note && <div className="cnote">{w.note}</div>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// "ca2+" -> ca + small raised 2+ ; "so4" -> so + small lowered 4
function Formula({ f }: { f: string }) {
  return (
    <>
      {f.split(/(\d+)/).map((p, i) => (/^\d+$/.test(p) ? <sub key={i}>{p}</sub> : p))}
    </>
  );
}
function IonSym({ ion, sign }: { ion: Ion; sign: "+" | "-" }) {
  return (
    <>
      <Formula f={ion.sym} />
      <sup>
        {ion.charge > 1 ? ion.charge : ""}
        {sign}
      </sup>
    </>
  );
}

function Ions() {
  return (
    <div className="chart">
      <section className="csec">
        <h3 className="ctitle">xnion (-)</h3>
        <div className="cgrid">
          {anions.map((a) => (
            <div key={a.sym} className="ccard">
              <div className="cbig plain-font">
                <IonSym ion={a} sign="-" />
              </div>
              <div className="ctext">{a.name}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="csec">
        <h3 className="ctitle">kxtion (+)</h3>
        <div className="cgrid">
          {cations.map((c) => (
            <div key={c.sym} className="ccard">
              <div className="cbig plain-font">
                <IonSym ion={c} sign="+" />
              </div>
              <div className="ctext">{c.name}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="csec">
        <h3 className="ctitle">kompounds</h3>
        <div className="tablewrap">
          <table className="ion-table">
            <thead>
              <tr>
                <th />
                {anions.map((a) => (
                  <th key={a.sym} className="plain-font">
                    <IonSym ion={a} sign="-" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cations.map((c) => (
                <tr key={c.sym}>
                  <th className="plain-font">
                    <IonSym ion={c} sign="+" />
                  </th>
                  {anions.map((a) => {
                    const x = compound(c, a);
                    return (
                      <td key={a.sym}>
                        <div className="formula plain-font">
                          <Formula f={x.formula} />
                        </div>
                        <div className="cname">{x.name}</div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function ChartView({ chart }: { chart: Chart }) {
  if (chart.kind === "barakhadi")
    return <Barakhadi groups={chart.groups} vowels={chart.vowels} caption={chart.caption} />;
  if (chart.kind === "ions") return <Ions />;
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
