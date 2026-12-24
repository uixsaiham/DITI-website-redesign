"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { experience } from "@/data/content";

type Tok = [string, "k" | "f" | "s" | "c" | ""];

// Code shown in the typing card, as [text, token-type] pairs.
const CODE: Tok[] = [
  ["class", "k"], [" ", ""], ["DITIStudent", "f"], [":\n    ", ""],
  ["def", "k"], [" ", ""], ["__init__", "f"], ["(self, name):\n        self.name = name\n        self.city = ", ""], ['"Dhaka"', "s"],
  ["\n        self.skills = []\n\n    ", ""],
  ["def", "k"], [" ", ""], ["learn", "f"], ["(self, subject):\n        self.skills.append(subject)\n\n    ", ""],
  ["def", "k"], [" ", ""], ["graduate", "f"], ["(self):\n        ", ""], ["return", "k"], [" ", ""], ['"UK degree ✓"', "s"],
  ["\n\n", ""], ["# Learn • Innovate • Transform", "c"],
];
const TOTAL = CODE.reduce((n, [t]) => n + t.length, 0);

function TypedCode() {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(TOTAL);
      return;
    }
    let timer: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setInterval(() => {
          setN((c) => {
            if (c >= TOTAL) {
              clearInterval(timer);
              return c;
            }
            return c + 2;
          });
        }, 22);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);

  const out: ReactNode[] = [];
  let left = n;
  for (let i = 0; i < CODE.length && left > 0; i++) {
    const [text, type] = CODE[i];
    const slice = text.slice(0, left);
    left -= slice.length;
    out.push(type ? <span key={i} className={`tk-${type}`}>{slice}</span> : slice);
  }

  return (
    <pre ref={ref} aria-label="Code illustration">
      <code>{out}</code>
      <span className="caret" />
    </pre>
  );
}

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="site-wrap split">
        <div className="split-copy">
          <p className="kicker" data-anim="fade-up">
            Learn · Innovate · Transform
          </p>
          <h2 data-anim="fade-up" data-delay="100">
            More than lectures: a <span className="u-line">launchpad</span> for digital careers
          </h2>
          <p data-anim="fade-up" data-delay="150">
            At DITI, employability is part of the course. You&apos;ll build a portfolio, meet employers and practise the skills the
            industry is hiring for.
          </p>
          <ul className="check-list">
            {experience.map((item, i) => (
              <li key={item} data-anim="fade-up" data-delay={String(i * 50)}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="split-visual" data-anim="zoom">
          <div className="code-card" data-tilt data-tilt-max="5">
            <div className="cc-bar">
              <span />
              <span />
              <span />
              <em>diti_student.py</em>
            </div>
            <TypedCode />
          </div>
          <div className="cc-badge cb1">🎓 UK degree route</div>
          <div className="cc-badge cb2">⚡ Live projects</div>
        </div>
      </div>
    </section>
  );
}
