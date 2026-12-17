"use client";

import { LETTERS, MODS, type FontChoice } from "@/lib/fonts";

type Props = { value: FontChoice; onChange: (f: FontChoice) => void };

export default function FontPicker({ value, onChange }: Props) {
  return (
    <div className="fontpicker" aria-label="font picker">
      <label>
        font
        <select value={value.letter} onChange={(e) => onChange({ ...value, letter: e.target.value as FontChoice["letter"] })}>
          {LETTERS.map((l) => (
            <option key={l} value={l}>x{l}</option>
          ))}
        </select>
      </label>
      <label>
        mod
        <select value={value.mod} onChange={(e) => onChange({ ...value, mod: e.target.value as FontChoice["mod"] })}>
          {MODS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
