"use client";

import { useEffect, useState } from "react";
import { journey, rotatingSubjects } from "@/data/content";

/** Rotating subject word: slides out up, next slides in from below. */
export function Rotator() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in-start">("idle");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t2: ReturnType<typeof setTimeout>, t3: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setPhase("out");
      t2 = setTimeout(() => {
        setI((n) => (n + 1) % rotatingSubjects.length);
        setPhase("in-start");
        t3 = setTimeout(() => setPhase("idle"), 30);
      }, 450);
    }, 2600);
    return () => {
      clearInterval(id);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <span className="rotator" aria-live="polite">
      <span className={`rotator-word ${phase === "idle" ? "" : phase}`}>{rotatingSubjects[i]}</span>
    </span>
  );
}

/** Hero journey card: cycles the active stage and fills the progress bar. */
export function JourneyCard() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % journey.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="journey-card">
      <div className="jc-head">
        <div>
          <span className="jc-tag">Your journey</span>
          <span className="jc-title">2 years Dhaka + 1 year top-up</span>
        </div>
        <span className="jc-live">
          <span />
          Live
        </span>
      </div>
      <ol className="jc-steps">
        {journey.map((s, idx) => (
          <li
            key={s.num}
            className={`jc-step ${s.gold ? "jc-gold" : ""} ${idx === active ? "is-active" : ""}`}
            onMouseEnter={() => setActive(idx)}
          >
            <span className="jc-num">{s.num}</span>
            <div className="jc-body">
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </div>
            <em>{s.fee}</em>
          </li>
        ))}
      </ol>
      <div className="jc-progress">
        <span style={{ width: `${((active + 1) / journey.length) * 100}%` }} />
      </div>
      <p className="jc-note">Top-up degree subject to partner university approval.</p>
    </div>
  );
}

const FLIGHT = "M 70 470 C 140 250, 330 140, 490 90";

/** Dhaka → UK flight arc with a looping plane and the three stages as cards. */
export function FlightPath() {
  return (
    <div className="flight">
      <svg viewBox="0 0 560 560" className="flight-svg" aria-hidden="true">
        <defs>
          <linearGradient id="fp-grad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#3D8BFF" />
            <stop offset="100%" stopColor="#FFB938" />
          </linearGradient>
          <radialGradient id="fp-glow">
            <stop offset="0%" stopColor="#3D8BFF" stopOpacity=".55" />
            <stop offset="100%" stopColor="#3D8BFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* orbit rings for depth */}
        <circle cx="280" cy="280" r="250" className="fp-orbit" />
        <circle cx="280" cy="280" r="180" className="fp-orbit o2" />
        <circle cx="280" cy="280" r="200" fill="url(#fp-glow)" opacity=".35" />

        <path d={FLIGHT} className="fp-base" />
        <path d={FLIGHT} className="fp-draw" pathLength={1} />
        <path d={FLIGHT} className="fp-dash" />

        {/* Dhaka node */}
        <g transform="translate(70 470)">
          <circle r="26" className="fp-ring" />
          <circle r="26" className="fp-ring r2" />
          <circle r="9" fill="#3D8BFF" stroke="#fff" strokeWidth="3" />
        </g>
        {/* UK node */}
        <g transform="translate(490 90)">
          <circle r="26" className="fp-ring gold" />
          <circle r="9" fill="#FFB938" stroke="#fff" strokeWidth="3" />
        </g>

        {/* plane */}
        <g className="fp-plane">
          <path d="M16 0 L-6 -5 L-10 -14 L-14 -14 L-11 -4 L-16 -3 L-19 -8 L-21 -8 L-20 0 L-21 8 L-19 8 L-16 3 L-11 4 L-14 14 L-10 14 L-6 5 Z" fill="#fff" />
          <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={FLIGHT} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .25 1" />
        </g>
      </svg>

      <span className="fp-label fp-dhaka">Dhaka</span>
      <span className="fp-label fp-uk">United Kingdom</span>

      <div className="fp-card c1">
        <span className="fp-step">01</span>
        <div><b>Year 1 · Dhaka</b><small>Foundations · £3,000</small></div>
      </div>
      <div className="fp-card c2">
        <span className="fp-step">02</span>
        <div><b>Year 2 · Dhaka</b><small>Progression-ready · £3,000</small></div>
      </div>
      <div className="fp-card c3 gold">
        <span className="fp-step">03</span>
        <div><b>UK top-up degree</b><small>In the UK or Bangladesh · £4,950</small></div>
      </div>
      <div className="fp-total">
        <small>Total tuition</small>
        <b>£10,950</b>
      </div>
    </div>
  );
}
