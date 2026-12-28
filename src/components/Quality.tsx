"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { quality } from "@/data/content";

/* One photo per group, in the same order as `quality` */
const photos = [
  { src: "/images/why-library.jpg", alt: "Long aisle between library shelves", at: "50% 50%" },
  { src: "/images/who-school.jpg", alt: "Smiling student with a backpack and notebook", at: "50% 22%" },
  { src: "/images/like-foundation.jpg", alt: "Hand writing notes on paper at a desk", at: "45% 50%" },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** The photo stays still while the three groups scroll past. Each new photo rises with the scroll. */
export default function Quality() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const groups = [...el.querySelectorAll<HTMLElement>(".q-group")];
    const layers = [...el.querySelectorAll<HTMLElement>(".q-layer")];
    const phone = matchMedia("(max-width: 900px)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const H = innerHeight;
      // the photo rises while the top of its group moves between these two heights
      const [from, to] = phone.matches ? [0.95, 0.62] : [0.9, 0.35];
      let now = 0;
      groups.forEach((g, i) => {
        if (!i) return;
        let p = clamp((from - g.getBoundingClientRect().top / H) / (from - to));
        if (p > 0.5) now = i;
        if (calm.matches) p = Math.round(p);
        layers[i].style.setProperty("--p", p.toFixed(4));
      });
      const box = el.getBoundingClientRect();
      el.style.setProperty("--done", clamp(-box.top / Math.max(1, box.height - H)).toFixed(4));
      setActive(now);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        addEventListener("scroll", ask, { passive: true });
        addEventListener("resize", ask);
      } else {
        removeEventListener("scroll", ask);
        removeEventListener("resize", ask);
      }
      ask();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section ref={root} className="section-dark quality" id="quality">
      <div className="q-head">
        <h2 data-anim="fade-up">
          A UK-style quality <br className="h-br" />
          framework <span className="u-line">from day one</span>
        </h2>
        <p data-anim="fade-up" data-delay="100">
          Strong academic governance protects your studies, supports partner university confidence and keeps students at the
          centre of every decision.
        </p>
      </div>
      <div className="q-view">
        <div className="q-pin">
          {photos.map((p, i) => (
            <div key={p.src} className="q-layer" aria-hidden={i !== active}>
              <div className="q-hold">
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectPosition: p.at }} />
              </div>
            </div>
          ))}
          <span className="q-bar" aria-hidden="true" />
        </div>
      </div>
      <div className="q-groups">
        {quality.map((q, i) => (
          <div key={q.title} className={`q-group ${i === active ? "on" : ""}`}>
            <h3>{q.title}</h3>
            <ul>
              {q.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="q-note">
          Aligned with UK higher education quality expectations, partner university regulations and the requirements of
          relevant Bangladesh authorities.
        </p>
      </div>
    </section>
  );
}
