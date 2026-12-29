"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { quality } from "@/data/content";

/*
 * One symbol per card, drawn with solid logo squares, in the same order as `quality`.
 * o = always there, 1 to 5 = the part that belongs to that point in the list, . = empty.
 */
const pictures = [
  // A building: each committee is a column holding up the roof
  [
    "......oo......",
    "....oooooo....",
    "..oooooooooo..",
    "oooooooooooooo",
    "..............",
    "11.22.33.44.55",
    "11.22.33.44.55",
    "11.22.33.44.55",
    "11.22.33.44.55",
    "..............",
    "oooooooooooooo",
  ],
  // An umbrella: each safeguard is a panel of the cover
  [
    "......33......",
    "...22233444...",
    "..1222334445..",
    ".112223344455.",
    "11122233444555",
    "11.22.33.44.55",
    "..............",
    "......oo......",
    "......oo......",
    "......oo..oo..",
    "......oooooo..",
  ],
  // A page: each policy is a line
  [
    "ooooooooo.....",
    "o111111ooo....",
    "ooooooooooo...",
    "o222222222o...",
    "ooooooooooo...",
    "o333333333o...",
    "ooooooooooo...",
    "o444444444o...",
    "ooooooooooo...",
    "o555555oooo...",
    "ooooooooooo...",
  ],
];

function Symbol({ rows, on, onPoint }: { rows: string[]; on: number | null; onPoint: (i: number | null) => void }) {
  return (
    <svg className="qc-pic" viewBox="0 0 14 11" aria-hidden="true" onPointerLeave={() => onPoint(null)}>
      {["o", "1", "2", "3", "4", "5"].map((part, p) => (
        <g
          key={part}
          className={p ? "qc-part" : "qc-base"}
          data-on={(p > 0 && on === p - 1) || undefined}
          onPointerEnter={() => onPoint(p ? p - 1 : null)}
        >
          {rows.flatMap((row, y) =>
            [...row].map((c, x) =>
              // the small overlap hides hairlines between neighbouring squares
              c === part ? <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} style={{ "--d": `${(10 - y) * 45}ms` } as CSSProperties} /> : null
            )
          )}
        </g>
      ))}
    </svg>
  );
}

function Card({ index }: { index: number }) {
  const { title, items } = quality[index];
  const ref = useRef<HTMLElement>(null);
  const [built, setBuilt] = useState(false);
  const [on, setOn] = useState<number | null>(null);

  // The symbol builds once when the card arrives; points only light up when pointed at
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setBuilt(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className="qc" data-built={built || undefined} data-active={on !== null || undefined}>
      <span className="qc-loose" aria-hidden="true" />
      <div className="qc-body">
        <Symbol rows={pictures[index]} on={on} onPoint={setOn} />
        <h3>{title}</h3>
        <ul onPointerLeave={() => setOn(null)}>
          {items.map((item, i) => (
            <li key={item} data-on={on === i || undefined} onPointerEnter={() => setOn(i)}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Three content cards. All points are always visible; pointing at one lights its part of the symbol, and the other way round. */
export default function Quality() {
  return (
    <section className="section-dark quality" id="quality">
      <div className="site-wrap q-head">
        <h2 data-anim="fade-up">
          A UK-style quality <br className="h-br" />
          framework <span className="u-line">from day one</span>
        </h2>
        <p data-anim="fade-up" data-delay="100">
          Strong academic governance protects your studies, supports partner university confidence and keeps students at the
          centre of every decision.
        </p>
      </div>
      <div className="site-wrap qc-grid">
        {quality.map((q, i) => (
          <Card key={q.title} index={i} />
        ))}
      </div>
      <p className="site-wrap q-note">
        Aligned with UK higher education quality expectations, partner university regulations and the requirements of relevant
        Bangladesh authorities.
      </p>
    </section>
  );
}
