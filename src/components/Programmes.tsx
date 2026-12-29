"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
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

  // The panel beside the photos: the best match, or the most popular course before anything is picked
  const best = finderOn ? visible[0] : programmes[0];
  // The full list uses a mixed wide / narrow layout; filtered lists stay even
  const showAll = !finderOn && filter === "all";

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
          title={
            <>
              Future-facing <span className="u-line">technology courses</span>
            </>
          }
          text="Every programme is designed for clear progression into UK higher education and employment in a fast-growing digital economy."
        />

        <div className="finder" data-anim="fade-up">
          <div className="finder-main">
            <div className="finder-head">
              <h3>Not sure what to study? Tap what you enjoy.</h3>
              {finderOn && (
                <button type="button" className="finder-clear" onClick={() => setPicked([])}>
                  Clear
                </button>
              )}
            </div>
            <div className="finder-tiles" role="group" aria-label="Your interests">
              {interests.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className="like"
                  aria-pressed={picked.includes(it.id)}
                  onClick={() => toggleInterest(it.id)}
                >
                  <Image src={it.image} alt="" fill sizes="(max-width: 640px) 50vw, 340px" />
                  <span className="like-check" aria-hidden="true">
                    <svg className="i" viewBox="0 0 24 24">
                      <path d={picked.includes(it.id) ? "m5 12 5 5L20 7" : "M12 5v14M5 12h14"} />
                    </svg>
                  </span>
                  <span className="like-label">{it.label}</span>
                </button>
              ))}
            </div>
          </div>

          <aside className="match" aria-label="Your best match">
            <div className="match-photo">
              <Image key={best.finder} src={best.finder} alt="" fill sizes="(max-width: 1000px) 100vw, 360px" />
              <span className="match-flag">{finderOn ? "Your best match" : "Most popular"}</span>
            </div>
            <div className="match-body">
              <h4>{best.title}</h4>
              <p className="match-award">{best.award}</p>
              {finderOn && visible.length > 1 ? (
                <ul className="match-next">
                  {visible.slice(1, 4).map((p) => (
                    <li key={p.title}>
                      <span>{p.title}</span>
                      <i style={{ "--w": scoreOf(p.title) / maxScore } as CSSProperties} aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="match-text">{best.text}</p>
              )}
              <p className="match-status" aria-live="polite">
                {finderOn
                  ? `${visible.length} programme${visible.length === 1 ? " matches" : "s match"} what you enjoy, best first below.`
                  : "Tap a photo to see your own match."}
              </p>
              <a href="#apply" className="btn btn-gold">
                Enquire <Icon name="arrow" />
              </a>
            </div>
          </aside>
        </div>

        <div className="filter-bar" data-dimmed={finderOn || undefined} role="group" aria-label="Filter programmes" data-anim="fade-up">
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

        <div className={`prog-grid ${showAll ? "is-mixed" : ""}`}>
          {visible.map((p, i) => (
            <article
              key={`${filter}-${picked.join(".")}-${p.title}`}
              className={`prog spotlight is-showing cat-${p.cat} ${matchLabel(p.title) === "Top match" ? "is-top" : ""}`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="prog-top">
                <Image className="prog-photo" src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 600px" style={{ objectPosition: p.at }} />
                <span className="prog-shade" aria-hidden="true" />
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
