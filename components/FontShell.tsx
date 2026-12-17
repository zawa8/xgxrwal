"use client";

import { useEffect, useState } from "react";
import FontPicker from "@/components/FontPicker";
import { DEFAULT_FONT, STORAGE_KEY, fontName, sanitizeFont, type FontChoice } from "@/lib/fonts";

// applies the chosen xnglo font to the whole site; choice is remembered in this browser
export default function FontShell({ children }: { children: React.ReactNode }) {
  const [font, setFont] = useState<FontChoice>(DEFAULT_FONT);

  useEffect(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s) setFont(sanitizeFont(JSON.parse(s)));
    } catch {}
  }, []);

  const change = (f: FontChoice) => {
    setFont(f);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(f));
    } catch {}
  };

  return (
    <div className="app" style={{ fontFamily: `"${fontName(font)}", system-ui, sans-serif` }}>
      <div className="fontbar">
        <FontPicker value={font} onChange={change} />
      </div>
      {children}
    </div>
  );
}
