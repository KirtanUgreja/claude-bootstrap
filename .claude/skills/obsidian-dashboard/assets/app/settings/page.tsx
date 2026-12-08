"use client";
// Settings: dark mode switch and accent colour, both saved in localStorage by AppFrame.
import type { CSSProperties } from "react";
import { PageHead } from "@/components/bits";
import { ACCENTS, useFrame, type Accent } from "@/components/AppFrame";

export default function SettingsPage() {
  const { accent, setAccent, theme, setTheme } = useFrame();
  return (
    <div className="page-content">
      <PageHead title="Settings" sub="How the app looks." />
      <div className="settings-stack">
        <section className="card pad enter" style={{ "--i": 2 } as CSSProperties} aria-labelledby="h-look">
          <h2 id="h-look" className="card-title">Appearance</h2>
          <div className="setting-row">
            <div><p className="setting-title">Dark mode</p><p className="setting-detail">Easier on the eyes at night.</p></div>
            <button type="button" role="switch" className="switch" aria-checked={theme === "dark"} aria-label="Dark mode"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><span className="switch-thumb" /></button>
          </div>
          <div className="setting-row">
            <div><p className="setting-title">Accent colour</p><p className="setting-detail">Buttons, selections and charts.</p></div>
            <div className="swatches" role="radiogroup" aria-label="Accent colour">
              {(Object.keys(ACCENTS) as Accent[]).map((a) => (
                <button key={a} type="button" role="radio" className="swatch press" aria-checked={accent === a} aria-label={ACCENTS[a].label}
                  style={{ "--swatch": ACCENTS[a].ui } as CSSProperties} onClick={() => setAccent(a)} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
