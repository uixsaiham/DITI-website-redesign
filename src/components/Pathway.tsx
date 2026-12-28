"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pathwaySteps } from "@/data/content";
import Icon from "./Icon";
import Routes from "./Routes";

/* Stepped side of each photo, where the colour of the text half cuts in: squares per row */
const SEAM = [4, 3, 3, 2, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 2, 1, 1, 0, 1, 0, 0];

function Seam() {
  return (
    <svg className="hj-seam" viewBox="0 0 4 24" aria-hidden="true">
      {SEAM.map((w, y) => (
        <rect key={y} x={4 - w} y={y - 0.02} width={w + 0.1} height={1.04} />
      ))}
    </svg>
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
    // The strip only gets its full width after switching to the sideways layout (and once fonts load)
    const ro = new ResizeObserver(layout);
    ro.observe(track);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", update, { passive: true });
    mq.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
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
        </div>

        <div className="hj-viewport">
          <div ref={trackRef} className="hj-track">
            <div className="hj-intro">
              <p>
                Two years building your skills in Dhaka with a UK-style education, then one final year with a UK university.
              </p>
              <span className="hj-hint" aria-hidden="true">
                Scroll to travel the journey <Icon name="arrow" />
              </span>
            </div>
            {pathwaySteps.map((s, i) => (
              <article key={s.year} className={`hj-card hj-${i + 1} ${i === active ? "is-active" : ""}`}>
                <div className="hj-photo" aria-hidden="true">
                  <Image src={s.image} alt="" fill sizes="(max-width: 700px) 100vw, 450px" />
                  <Seam />
                </div>
                <div className="hj-text">
                  <p className="hj-year">
                    {s.year}, {s.location}
                  </p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <p className="hj-fee">
                    <b>{s.fee}</b> tuition for the year
                  </p>
                </div>
              </article>
            ))}
            <div className="hj-end">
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
      <div className="hj-routes" id="routes">
        <Routes />
      </div>
    </section>
  );
}
