"use client";

import { useEffect, useState } from "react";
import { interests, programmeFilters, programmes, topUpDegrees } from "@/data/content";
import Icon from "./Icon";
import SectionHead from "./SectionHead";

type Filter = (typeof programmeFilters)[number]["id"];

export default function Programmes() {
  const [filter, setFilter] = useState<Filter>("all");
  const [picked, setPicked] = useState<string[]>([]);

  // The header mega menu and search can preselect a category
  useEffect(() => {
    const onFilter = (e: Event) => {
      const id = (e as CustomEvent<Filter>).detail;
      if (programmeFilters.some((f) => f.id === id)) {
        setPicked([]);
        setFilter(id);
      }
    };
    window.addEventListener("diti:programme-filter", onFilter);
    return () => window.removeEventListener("diti:programme-filter", onFilter);
  }, []);

  // Score programmes against chosen interests (Programme Finder)
  const scoreOf = (title: string) =>
    picked.reduce((sum, id) => sum + (interests.find((x) => x.id === id)?.scores[title] ?? 0), 0);
  const finderOn = picked.length > 0;
  const maxScore = finderOn ? Math.max(...programmes.map((p) => scoreOf(p.title))) : 0;

  const visible = finderOn
    ? [...programmes].filter((p) => scoreOf(p.title) > 0).sort((a, b) => scoreOf(b.title) - scoreOf(a.title))
    : programmes.filter((p) => filter === "all" || p.cat === filter);

  const toggleInterest = (id: string) => {
    setFilter("all");
    setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  };
  const matchLabel = (title: string) => {
    const sc = scoreOf(title);
    if (!finderOn || sc === 0) return null;
    return sc === maxScore ? "Top match" : sc >= maxScore / 2 ? "Strong match" : "Also consider";
  };

  return (
    <section className="section" id="programmes">
      <div className="site-wrap">
        <SectionHead
          kicker="Programmes"
          title={
            <>
              Future-facing <span className="u-line">technology courses</span>
            </>
          }
          text="Every programme is designed for clear progression into UK higher education and employment in a fast-growing digital economy."
        />

        <div className="finder" data-anim="fade-up">
          <div className="finder-head">
            <span className="finder-badge">Programme Finder</span>
            <h3>Not sure what to study? Tap what you enjoy.</h3>
            {finderOn && (
              <button className="finder-clear" onClick={() => setPicked([])}>
                Clear ✕
              </button>
            )}
          </div>
          <div className="finder-options" role="group" aria-label="Your interests">
            {interests.map((it) => (
              <button
                key={it.id}
                className={`interest ${picked.includes(it.id) ? "is-on" : ""}`}
                aria-pressed={picked.includes(it.id)}
                onClick={() => toggleInterest(it.id)}
              >
                <span className="interest-emoji" aria-hidden="true">
                  {it.emoji}
                </span>
                {it.label}
              </button>
            ))}
          </div>
          <p className="finder-result" aria-live="polite">
            {finderOn
              ? `We found ${visible.length} programme${visible.length === 1 ? "" : "s"} that match your interests, best first.`
              : "Or browse every programme by area below."}
          </p>
        </div>

        <div className={`filter-bar ${finderOn ? "is-dimmed" : ""}`} role="group" aria-label="Filter programmes" data-anim="fade-up">
          {programmeFilters.map((f) => {
            const count = f.id === "all" ? programmes.length : programmes.filter((p) => p.cat === f.id).length;
            return (
              <button
                key={f.id}
                className={`chip ${!finderOn && filter === f.id ? "is-active" : ""}`}
                aria-pressed={!finderOn && filter === f.id}
                onClick={() => {
                  setPicked([]);
                  setFilter(f.id);
                }}
              >
                {f.label} <span className="chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="prog-grid" aria-live="polite">
          {visible.map((p, i) => (
            <article
              key={`${filter}-${picked.join(".")}-${p.title}`}
              className={`prog spotlight is-showing cat-${p.cat} ${matchLabel(p.title) === "Top match" ? "is-top" : ""}`}
              data-tilt
              data-tilt-max="6"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="prog-top">
                <span className="prog-art" aria-hidden="true" />
                <span className="prog-icon">
                  <Icon name={p.icon} />
                </span>
                {matchLabel(p.title) ? (
                  <span className={`match-tag ${matchLabel(p.title) === "Top match" ? "top" : ""}`}>{matchLabel(p.title)}</span>
                ) : p.tag && (
                  <span className={`prog-tag ${p.tag.tone === "blue" ? "tag-blue" : p.tag.tone === "gold" ? "tag-gold" : ""}`}>
                    {p.tag.label}
                  </span>
                )}
              </div>
              <h3>{p.title}</h3>
              <p className="prog-award">{p.award}</p>
              <p className="prog-desc">{p.text}</p>
              <a href="#apply" className="prog-more">
                Enquire <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>

        <div className="topup" data-anim="fade-up">
          <div className="topup-head">
            <h3>Top-up degree targets</h3>
            <p>Final-year awards we&apos;re working towards with UK university partners</p>
          </div>
          <div className="pill-marquee">
            <div className="pill-track">
              {[...topUpDegrees, ...topUpDegrees].map((d, i) => (
                <span key={i} aria-hidden={i >= topUpDegrees.length || undefined}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
