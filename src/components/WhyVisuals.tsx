"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { fees } from "@/data/content";
import Icon from "./Icon";
import Pixels from "./Pixels";

/** Two of the three years are in Dhaka, so the divider rests at two thirds. */
const REST = 66.7;
const MIN = 42;
const MAX = 88;
const clamp = (n: number) => Math.min(MAX, Math.max(MIN, n));
const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

const years = [
  { label: "Year 1", place: "Dhaka", fee: fees.year1, split: MAX },
  { label: "Year 2", place: "Dhaka", fee: fees.year2, split: MAX },
  { label: "Final year", place: "UK university", fee: fees.topUp, split: MIN },
];

/** Dhaka | UK photo stage with a draggable divider, plus the fee ticket that drives it. */
export function JourneyStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(REST);
  const [dragging, setDragging] = useState(false);

  const follow = (e: PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    setSplit(clamp(((e.clientX - r.left) / r.width) * 100));
  };
  const onKey = (e: KeyboardEvent) => {
    const next = {
      ArrowLeft: split - 4,
      ArrowDown: split - 4,
      ArrowRight: split + 4,
      ArrowUp: split + 4,
      Home: MIN,
      End: MAX,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSplit(clamp(next));
  };

  return (
    <div className="wj" data-anim="fade-up">
      <div
        ref={stage}
        className="wj-stage"
        data-dragging={dragging || undefined}
        style={{ "--split": `${split}%` } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          follow(e);
        }}
        onPointerMove={(e) => dragging && follow(e)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="wj-uk">
          <Image
            src="/images/uk-tower-bridge.jpg"
            alt="Tower Bridge in London on a bright day"
            fill
            draggable={false}
            sizes="(max-width: 1240px) 60vw, 720px"
          />
        </div>
        <div className="wj-dhaka">
          <Image
            src="/images/dhaka-skyline.jpg"
            alt="Dhaka skyline above green treetops"
            fill
            draggable={false}
            sizes="(max-width: 1240px) 100vw, 1200px"
          />
        </div>
        <span className="wj-shade" aria-hidden="true" />
        <span className="wj-line" aria-hidden="true" />

        <p className="wj-label wj-label-dhaka">
          <span>Years 1 and 2</span>
          <strong>Dhaka</strong>
        </p>
        <p className="wj-label wj-label-uk" data-hidden={split > 78 || undefined}>
          <span>Final year</span>
          <strong>UK university</strong>
        </p>

        <div
          className="wj-handle"
          role="slider"
          tabIndex={0}
          aria-label="Compare Dhaka and the UK"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={Math.round(split)}
          aria-valuetext={split > REST ? "Showing more of Dhaka" : "Showing more of the UK"}
          onKeyDown={onKey}
        >
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      <div className="wj-ticket">
        <div className="wj-copy">
          <h3>Affordable by design</h3>
          <p>Two years in Dhaka at {gbp(fees.year1)} per year, then your final year with a UK university.</p>
        </div>
        <div className="wj-bar" role="group" aria-label="Tuition by year" onMouseLeave={() => setSplit(REST)}>
          {years.map((y) => (
            <button
              key={y.label}
              type="button"
              className="wj-seg"
              style={{ flexGrow: y.fee }}
              onMouseEnter={() => setSplit(y.split)}
              onClick={() => setSplit(y.split)}
            >
              <b>{gbp(y.fee)}</b>
              <span>{y.label}</span>
              <small>{y.place}</small>
            </button>
          ))}
        </div>
        <p className="wj-total">
          Total tuition
          <strong>
            £
            <span data-count={fees.total} data-format="comma">
              {fees.total.toLocaleString("en-GB")}
            </span>
          </strong>
        </p>
      </div>
    </div>
  );
}

const subjects = [
  { label: "AI", src: "/images/robot-prototype.jpg", pos: "50% 45%", course: "Artificial Intelligence & Data Science" },
  { label: "Data", src: "/images/why-data.jpg", pos: "34% 50%", course: "Artificial Intelligence & Data Science" },
  { label: "Cyber", src: "/images/glasses-code.jpg", pos: "50% 60%", course: "Cyber Security" },
  { label: "Cloud", src: "/images/campus-lab.jpg", pos: "18% 50%", course: "Computing & Information Technology" },
  { label: "Code", src: "/images/code-colour.jpg", pos: "30% 50%", course: "Software Engineering" },
];

/** Technology card: five slanted photo strips with clear dividers, one per subject. The chosen strip opens and names its course. */
export function SubjectStrips() {
  const [on, setOn] = useState(0);
  return (
    <article className="why-tech" data-anim="fade-up">
      <div className="strips" role="group" aria-label="Technology subjects">
        <div className="strips-row">
          {subjects.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className="strip"
              aria-pressed={i === on}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              onClick={() => setOn(i)}
            >
              <span className="strip-pic">
                <Image src={s.src} alt="" fill sizes="480px" style={{ objectPosition: s.pos }} />
              </span>
              <span className="strip-tag">
                <span>{s.label}</span>
              </span>
            </button>
          ))}
        </div>
        <Pixels map="skyline" cell={18} />
      </div>
      <div className="why-tech-copy">
        <div>
          <h3>Technology-focused</h3>
          <p>Not a general business college. A specialist centre for computing, AI, cyber security, data and digital careers.</p>
        </div>
        <a className="why-course" href="#programmes">
          <span>Matching course</span>
          <strong>{subjects[on].course}</strong>
          <Icon name="arrow" />
        </a>
      </div>
    </article>
  );
}
