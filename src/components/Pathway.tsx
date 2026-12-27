"use client";

import Image from "next/image";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { pathwaySteps, routes } from "@/data/content";
import Icon from "./Icon";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function RouteTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [ink, setInk] = useState({ x: 0, w: 0 });

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (el) setInk({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + routes.length) % routes.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="routes" data-anim="fade-up">
      <h3 className="routes-title">Choose the route that suits you</h3>
      <div className="tabs" role="tablist" aria-label="Delivery routes" onKeyDown={onKey}>
        {routes.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            className={`tab ${i === active ? "is-active" : ""}`}
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={i === active}
            aria-controls={`route-${r.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {r.label} <small>{r.short}</small>
          </button>
        ))}
        <span className="tab-ink" aria-hidden="true" style={{ transform: `translateX(${ink.x}px)`, width: ink.w }} />
      </div>

      <div className="tab-panels">
        {routes.map((r, i) =>
          i === active ? (
            <div key={r.id} className="tab-panel" role="tabpanel" id={`route-${r.id}`} aria-labelledby={`tab-${r.id}`}>
              <div className="rp-copy">
                <h4>{r.title}</h4>
                <p>{r.text}</p>
                <p className="rp-best">
                  <b>Best for:</b> {r.best}
                </p>
              </div>
              <div className={`rp-journey ${r.nodes.length > 3 ? "rp-wide" : ""}`}>
                {r.nodes.map((n, j) => (
                  <Fragment key={j}>
                    {j > 0 && <i />}
                    <span className={`node ${n.gold ? "node-gold" : ""}`}>
                      <b>{n.code}</b>
                      {n.label}
                    </span>
                  </Fragment>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}

/** Horizontal, scroll-driven journey (desktop). Falls back to a vertical stack on small screens. */
function HorizontalJourney() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const planeRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const pin = pinRef.current, track = trackRef.current;
    if (!pin || !track) return;
    const mq = window.matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");
    let distance = 0;
    let raf = 0;

    const layout = () => {
      const on = mq.matches;
      setHorizontal(on);
      if (!on) {
        pin.style.height = "";
        track.style.transform = "";
        return;
      }
      distance = Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      pin.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = pin.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = mq.matches && total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
        if (mq.matches) track.style.transform = `translate3d(${-p * distance}px,0,0)`;
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
        if (planeRef.current) planeRef.current.style.left = `${p * 100}%`;
        setActive(Math.min(pathwaySteps.length - 1, Math.floor(p * pathwaySteps.length * 0.999)));
      });
    };

    layout();
    document.fonts?.ready.then(layout);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", update, { passive: true });
    mq.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", update);
      mq.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div ref={pinRef} className={`hj-pin ${horizontal ? "is-horizontal" : "is-stacked"}`}>
      <div className="hj-sticky">
        <div className="site-wrap hj-head">
          <div>
            <h2 data-anim="fade-up" data-delay="100">
              Your UK Bachelor&apos;s Degree <span className="grad">in 3 years</span>
            </h2>
          </div>
          <div className="hj-counter" aria-hidden="true">
            <b>{String(active + 1).padStart(2, "0")}</b>
            <span>/ {String(pathwaySteps.length).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="hj-viewport">
          <div ref={trackRef} className="hj-track">
            <div className="hj-intro">
              <p>
                Two years building your skills in Dhaka with a UK-style education, then one final year with a UK university.
                Scroll to travel the journey.
              </p>
              <span className="hj-hint" aria-hidden="true">
                Scroll <Icon name="arrow" />
              </span>
            </div>
            {pathwaySteps.map((s, i) => (
              <article key={s.year} className={`hj-card ${s.gold ? "gold" : ""} ${i === active ? "is-active" : ""}`}>
                <div className="hj-photo" aria-hidden="true">
                  <Image src={s.image} alt="" fill sizes="(max-width: 640px) 90vw, 520px" />
                  <span className="hj-photo-tag">{s.location}</span>
                </div>
                <span className="hj-big" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="hj-top">
                  <span className="ps-year">{s.year}</span>
                  <span className="ps-loc">{s.location}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <span className="hj-fee">{s.fee}</span>
              </article>
            ))}
            <div className="hj-end">
              <span className="hj-end-icon">
                <Icon name="cap" />
              </span>
              <h3>Graduate with a UK Bachelor&apos;s degree</h3>
              <p>Top-up award subject to partner university approval.</p>
              <a href="#routes" className="btn btn-gold">
                <span>Choose your route</span>
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>

        <div className="site-wrap">
          <div className="hj-progress" aria-hidden="true">
            <span className="hj-pl">Dhaka</span>
            <div className="hj-bar">
              <span ref={fillRef} className="hj-fill" />
              <span ref={planeRef} className="hj-plane">✈</span>
            </div>
            <span className="hj-pl">UK</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Pathway() {
  return (
    <section className="section-dark hj-section" id="pathway">
      <div className="dark-glow" aria-hidden="true" />
      <HorizontalJourney />
      <div className="site-wrap hj-routes" id="routes">
        <RouteTabs />
      </div>
    </section>
  );
}
