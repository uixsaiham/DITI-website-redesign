"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { fees, instalments } from "@/data/content";
import Icon from "./Icon";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** One square of the picture = £50 */
const UNIT = 50;
const COLS = 20;
const ROWS = 11;

/** Every payment on the route. Year 2 repeats Year 1's four instalments, so it is one step here. */
const steps = [
  ...instalments.map((s) => ({ year: 0, ...s })),
  { year: 1, amount: fees.year2, label: "Same four instalments", msg: "Year 2 complete, paid in the same four stages as Year 1." },
  { year: 2, amount: fees.topUp, label: "Paid for your UK top-up", msg: "Final-year top-up covered. That's your whole UK degree route." },
].map((s, i, all) => ({ ...s, end: all.slice(0, i + 1).reduce((n, x) => n + x.amount, 0) }));

const years = [
  { title: "Year 1", place: "DITI Dhaka", fee: fees.year1 },
  { title: "Year 2", place: "DITI Dhaka", fee: fees.year2 },
  { title: "Final year", place: "UK university", fee: fees.topUp },
];

/** Squares in the order they clear: left to right with a ragged, pixelated front */
const squares = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  return { x, y, key: x * 97 + ((x * 73 + y * 151) % 97) * 5 };
})
  // The spare square (220 on the grid, 219 in the fee) is the top-right one, hidden behind the label
  .sort((a, b) => Number(a.y === 0 && a.x === COLS - 1) - Number(b.y === 0 && b.x === COLS - 1) || a.key - b.key)
  .slice(0, fees.total / UNIT);

export default function FeeReveal() {
  const [paid, setPaid] = useState(fees.total);
  const root = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const now = useRef(fees.total);
  const touched = useRef(false);

  const set = useCallback((n: number) => {
    now.current = Math.round(n / UNIT) * UNIT;
    setPaid(now.current);
  }, []);

  const glide = useCallback(
    (to: number, ms: number) => {
      cancelAnimationFrame(raf.current);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return set(to);
      const from = now.current;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(Math.max((t - t0) / ms, 0), 1);
        set(from + (to - from) * (1 - (1 - p) ** 3));
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [set]
  );

  // Plays once when it scrolls into view, unless the visitor has already used it
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    set(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (!touched.current) glide(fees.total, 4200);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [glide, set]);

  const cleared = paid / UNIT;
  const done = steps.filter((s) => s.end <= paid).length;
  const message = done ? steps[done - 1].msg : "Drag the slider or choose a payment to start.";

  return (
    <div className="fr" data-anim="fade-up">
      <div className="fr-main">
        <div className="fr-stage" ref={root}>
          <Image src="/images/life-graduate.jpg" alt="Graduates throwing their caps in the air" fill sizes="(max-width: 1000px) 100vw, 760px" />
          <svg viewBox={`0 0 ${COLS} ${ROWS}`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
            {squares.map((s, i) => {
              const front = i - cleared;
              const state = front < 0 ? "off" : cleared > 0 && front < 9 ? (front % 3 === 1 ? "light" : "brand") : undefined;
              return <rect key={i} x={s.x} y={s.y} width={1.02} height={1.02} data-s={state} />;
            })}
          </svg>
          <p className="fr-key">
            <i aria-hidden="true" /> 1 square = {gbp(UNIT)}
          </p>
        </div>

        <div className="fr-panel">
          <div className="fr-slider" style={{ "--p": paid / fees.total } as CSSProperties}>
            <input
              type="range"
              min={0}
              max={fees.total}
              step={UNIT}
              value={paid}
              aria-label="Tuition paid so far"
              aria-valuetext={`${gbp(paid)} of ${gbp(fees.total)}. ${message}`}
              onChange={(e) => {
                touched.current = true;
                cancelAnimationFrame(raf.current);
                set(Number(e.target.value));
              }}
            />
            <div className="fr-track" aria-hidden="true">
              {steps.map((s, i) => (
                <span key={i} style={{ flexGrow: s.amount }}>
                  <b style={{ width: `${Math.min(Math.max((paid - (s.end - s.amount)) / s.amount, 0), 1) * 100}%` }} />
                </span>
              ))}
            </div>
            <span className="fr-thumb" aria-hidden="true" />
          </div>
          <div className="fr-years" aria-hidden="true">
            {years.map((y) => (
              <span key={y.title} style={{ flexGrow: y.fee }}>
                {y.title}
              </span>
            ))}
          </div>
          <div className="fr-read">
            <p className="fr-sum">
              <strong>{gbp(paid)}</strong>
              <span>paid of {gbp(fees.total)}</span>
            </p>
            <p className="fr-msg">{message}</p>
          </div>
        </div>
      </div>

      <div className="fr-plan">
        {years.map((y, yi) => (
          <div className="fr-year" key={y.title}>
            <h3>
              <span>
                {y.title} <small>{y.place}</small>
              </span>
              <strong>{gbp(y.fee)}</strong>
            </h3>
            {steps.map(
              (s, i) =>
                s.year === yi && (
                  <button
                    key={i}
                    type="button"
                    data-paid={i < done || undefined}
                    aria-pressed={i < done}
                    onClick={() => {
                      touched.current = true;
                      glide(s.end, 900);
                    }}
                  >
                    <i aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </i>
                    <span>{s.label}</span>
                    <b>{gbp(s.amount)}</b>
                  </button>
                )
            )}
          </div>
        ))}
        <p className="fr-note">
          <Icon name="help" />
          <span>
            {gbp(fees.enrolmentMinimum)} is the minimum for full enrolment. The top-up fee is set by the partner university and may
            change. UK living costs (Route A) are not included.
          </span>
        </p>
      </div>
    </div>
  );
}
