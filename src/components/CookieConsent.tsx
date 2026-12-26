"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

/**
 * Cookie consent banner.
 * The choice is stored in localStorage under STORAGE_KEY as
 * { essential: true, analytics: boolean, marketing: boolean, date: ISO string }.
 * Before adding analytics or marketing scripts, read the stored choice with
 * getCookieConsent() and only load them when that category is true.
 * Anything can reopen the banner with: window.dispatchEvent(new Event("diti:cookie-settings")).
 */

const STORAGE_KEY = "diti-cookie-consent";
const VERSION = 1;

type Prefs = { analytics: boolean; marketing: boolean };
type Stored = Prefs & { essential: true; version: number; date: string };

export function getCookieConsent(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const v = raw ? (JSON.parse(raw) as Stored) : null;
    return v && v.version === VERSION ? v : null;
  } catch {
    return null;
  }
}

const categories: { key: "essential" | keyof Prefs; title: string; text: string }[] = [
  { key: "essential", title: "Essential", text: "Needed for the site to work, such as remembering this choice. Always on." },
  { key: "analytics", title: "Analytics", text: "Help us see which pages are useful so we can improve the site." },
  { key: "marketing", title: "Marketing", text: "Let us show relevant DITI information on other sites and measure our campaigns." },
];

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choose, setChoose] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ analytics: false, marketing: false });

  useEffect(() => {
    const saved = getCookieConsent();
    if (saved) setPrefs({ analytics: saved.analytics, marketing: saved.marketing });
    else setOpen(true);

    const reopen = () => {
      const s = getCookieConsent();
      if (s) setPrefs({ analytics: s.analytics, marketing: s.marketing });
      setChoose(true);
      setOpen(true);
    };
    window.addEventListener("diti:cookie-settings", reopen);
    return () => window.removeEventListener("diti:cookie-settings", reopen);
  }, []);

  const save = (p: Prefs) => {
    const value: Stored = { essential: true, ...p, version: VERSION, date: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      /* storage blocked: the banner simply shows again next visit */
    }
    window.dispatchEvent(new CustomEvent("diti:cookie-consent", { detail: value }));
    setPrefs(p);
    setOpen(false);
    setChoose(false);
  };

  if (!open) return null;

  return (
    <section className={`cookie ${choose ? "is-choosing" : ""}`} role="region" aria-label="Cookie preferences">
      <div className="cookie-card">
        <div className="cookie-main">
          <span className="cookie-ico" aria-hidden="true">
            <Icon name="cookie" />
          </span>
          <div className="cookie-copy">
            <p className="cookie-title">We use cookies to make DITI better</p>
            <p className="cookie-text">
              Essential cookies keep the site working. With your permission we&apos;d also like to use analytics and
              marketing cookies to understand what&apos;s useful and improve how we reach future students. You can change
              this at any time from &ldquo;Cookie settings&rdquo; in the footer.
            </p>
          </div>
          <div className="cookie-actions">
            {choose ? (
              <button type="button" className="btn btn-navy" onClick={() => save(prefs)}>
                Save my choices
              </button>
            ) : (
              <button type="button" className="btn btn-navy" onClick={() => setChoose(true)} aria-expanded={choose} aria-controls="cookie-prefs">
                Let me choose
              </button>
            )}
            <button type="button" className="btn btn-gold" onClick={() => save({ analytics: true, marketing: true })}>
              Accept all cookies
            </button>
            <button type="button" className="cookie-reject" onClick={() => save({ analytics: false, marketing: false })}>
              Essential only
            </button>
          </div>
        </div>

        {choose && (
          <ul className="cookie-prefs" id="cookie-prefs">
            {categories.map((c) => {
              const locked = c.key === "essential";
              const on = locked ? true : prefs[c.key as keyof Prefs];
              return (
                <li key={c.key} className="cookie-pref">
                  <span className="cookie-pref-text">
                    <strong id={`ck-${c.key}`}>{c.title}</strong>
                    <small>{c.text}</small>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-labelledby={`ck-${c.key}`}
                    disabled={locked}
                    className="cookie-switch"
                    onClick={() => !locked && setPrefs((p) => ({ ...p, [c.key]: !p[c.key as keyof Prefs] }))}
                  >
                    <span />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Footer link that reopens the banner with the preference switches showing. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="cookie-settings-link" onClick={() => window.dispatchEvent(new Event("diti:cookie-settings"))}>
      Cookie settings
    </button>
  );
}
