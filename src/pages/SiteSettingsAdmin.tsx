import { useEffect, useState } from "react";
import type { SiteSettings } from "../types/siteSettings";
import "../christmas.css";

export function SiteSettingsAdmin() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin/site-settings", { signal: controller.signal, cache: "no-store", credentials: "same-origin" })
      .then(async response => {
        if (!response.ok) throw new Error();
        setSettings(await response.json() as SiteSettings);
      }).catch(() => { if (!controller.signal.aborted) setMessage("Kunne ikke hente nettsideinnstillinger."); });
    return () => controller.abort();
  }, []);
  async function change(key: keyof SiteSettings, value: boolean) {
    if (!settings || busy) return;
    const next = { ...settings, [key]: value };
    setBusy(true); setMessage("Lagrer...");
    try {
      const response = await fetch("/api/admin/site-settings", { method: "PUT", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
      if (!response.ok) throw new Error();
      setSettings(next); setMessage("Innstillingene er lagret.");
    } catch { setMessage("Kunne ikke lagre. Prøv igjen."); }
    finally { setBusy(false); }
  }
  return <section className="admin-product christmas-admin">
    <h2>Nettsideinnstillinger</h2>
    {settings && <>
      <label className="admin-publish-toggle"><input type="checkbox" role="switch" checked={settings.christmas} disabled={busy} onChange={e => void change("christmas", e.target.checked)} /><span><strong>🎄 Julemodus</strong><small>Vis julepynt på nettsiden.</small></span></label>
      {settings.christmas && <>
        {([
          ["snowfall", "Fallende snø"],
          ["photoSnow", "Snø på bilder"],
          ["decorations", "Julegrønt og dekorasjoner"],
          ["garland", "Julelys i toppmenyen"],
          ["greeting", "Julehilsen"],
        ] as const).map(([key, label]) => (
          <label className="admin-publish-toggle" key={key}>
            <input type="checkbox" checked={settings[key]} disabled={busy} onChange={e => void change(key, e.target.checked)} /> {label}
          </label>
        ))}
      </>}
    </>}
    <p role="status">{message || (!settings ? "Laster..." : "Endringer lagres automatisk.")}</p>
  </section>;
}
