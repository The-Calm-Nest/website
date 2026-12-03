import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { SiteSettings } from "../types/siteSettings";
import "../christmas.css";

export function ChristmasDecorations() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/site-settings", { signal: controller.signal, cache: "no-store" })
      .then(async response => { if (response.ok) setSettings(await response.json() as SiteSettings); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const classes = { "christmas-decorated": settings?.decorations, "christmas-photo-snow": settings?.photoSnow, "christmas-garland": settings?.garland, "christmas-greeting": settings?.greeting };
    for (const [name, active] of Object.entries(classes)) document.body.classList.toggle(name, Boolean(settings?.christmas && active));
    return () => { for (const name of Object.keys(classes)) document.body.classList.remove(name); };
  }, [settings]);
  if (!settings?.christmas) return null;
  return settings.snowfall ? (
    <>
    <button className="christmas-pause" type="button" onClick={() => setPaused(!paused)}>{paused ? "Vis snø" : "Skjul snø"}</button>
    <div className="christmas-snow" aria-hidden="true" hidden={paused}>
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37 + 3) % 100}%`, fontSize: `${11 + (i * 3) % 13}px`, animationDuration: `${15 + i % 9}s`, animationDelay: `-${i * 2.7}s` } as CSSProperties}>{i % 3 === 0 ? "❄" : i % 3 === 1 ? "❅" : "•"}</span>
      ))}
    </div>
    </>
  ) : null;
}
