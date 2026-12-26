"use client";

import { useMemo, useRef, useState } from "react";
import { fees, programmeFilters, programmes } from "@/data/content";
import Icon from "./Icon";

type Cat = (typeof programmeFilters)[number]["id"];

/** Preselect a category in the Programmes grid, then scroll to it. */
function openProgrammes(cat: Cat) {
  window.dispatchEvent(new CustomEvent("diti:programme-filter", { detail: cat }));
  document.querySelector("#programmes")?.scrollIntoView({ behavior: "smooth" });
}

const stats = [
  { prefix: "£", value: fees.year1, format: "comma", label: "per year for Years 1 and 2 in Dhaka" },
  { value: 3, suffix: " yrs", label: "from your first class to a UK Bachelor's award" },
  { value: programmes.length, label: "technology programmes to choose from" },
  { value: 4, label: "instalments to spread the annual fee" },
];

/**
 * "Find your programme" band (SOAS "Our courses" pattern) with a live search,
 * subject pills, and a "Why choose DITI?" row of key figures.
 */
export default function Discover() {
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const hits = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return programmes.filter((p) => terms.every((t) => `${p.title} ${p.award} ${p.text}`.toLowerCase().includes(t)));
  }, [q]);

  const showList = focus && q.trim().length > 0;
  const pick = (cat: Cat) => {
    setQ("");
    setFocus(false);
    openProgrammes(cat);
  };

  return (
    <section className="discover" id="find" aria-labelledby="find-title">
      <div className="site-wrap">
        <h2 className="discover-title" id="find-title" data-anim="fade-up">
          Find your <em>programme</em>
        </h2>

        <div
          className="discover-search"
          ref={boxRef}
          data-anim="fade-up"
          data-delay="100"
          onBlur={(e) => {
            if (!boxRef.current?.contains(e.relatedTarget as Node)) setFocus(false);
          }}
        >
          <label className="ds-field">
            <Icon name="search" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onFocus={() => setFocus(true)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                else if (e.key === "Enter") { e.preventDefault(); pick(hits[active]?.cat ?? "all"); }
                else if (e.key === "Escape") setFocus(false);
              }}
              placeholder="Search by subject or keyword, e.g. cyber security"
              aria-label="Search programmes"
              aria-expanded={showList}
              aria-controls="ds-results"
              role="combobox"
              aria-autocomplete="list"
            />
            <button type="button" className="ds-go" onClick={() => pick(hits[active]?.cat ?? "all")}>
              Search
            </button>
          </label>

          {showList && (
            <ul className="ds-results" id="ds-results" role="listbox">
              {hits.length ? (
                hits.map((p, i) => (
                  <li key={p.title} role="option" aria-selected={i === active}>
                    <button type="button" className={i === active ? "on" : ""} onMouseMove={() => setActive(i)} onClick={() => pick(p.cat)}>
                      <span className="ds-ico">
                        <Icon name={p.icon} />
                      </span>
                      <span className="ds-text">
                        <strong>{p.title}</strong>
                        <small>{p.award}</small>
                      </span>
                      <Icon name="arrow" className="ds-arrow" />
                    </button>
                  </li>
                ))
              ) : (
                <li className="ds-empty">No programme matches “{q}”. Try “AI”, “software” or “business”.</li>
              )}
            </ul>
          )}
        </div>

        <div className="ds-pills" data-anim="fade-up" data-delay="150">
          {programmeFilters
            .filter((f) => f.id !== "all")
            .map((f) => (
              <button key={f.id} type="button" className="ds-pill" onClick={() => pick(f.id)}>
                {f.label}
              </button>
            ))}
          <button type="button" className="ds-pill ds-pill-all" onClick={() => pick("all")}>
            All {programmes.length} programmes <Icon name="arrow" />
          </button>
        </div>

        <div className="why-row">
          <h3 className="why-title" data-anim="fade-up">
            Why choose <em>DITI?</em>
          </h3>
          <ul className="why-stats">
            {stats.map((s, i) => (
              <li key={s.label} data-anim="fade-up" data-delay={String(i * 80)}>
                <strong>
                  {s.prefix}
                  <span data-count={s.value} data-format={s.format}>
                    {s.format ? s.value.toLocaleString("en-GB") : s.value}
                  </span>
                  {s.suffix}
                </strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
