"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const MISSION =
  "We deliver affordable, career-focused and internationally aligned technology education in Bangladesh, with strong academic support, digital learning, industry engagement and progression routes to UK university degrees.";
const HIGHLIGHT = new Set(["affordable,", "technology", "UK", "university", "degrees."]);

/** Big mission statement whose words fill in as you scroll through it. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>(".sw"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add("on"));
      return;
    }
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when the paragraph top hits 85% of the viewport, 1 when its bottom reaches 45%
        const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.4), 0), 1);
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < lit));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="statement" aria-label="Our mission">
      <div className="site-wrap statement-grid">
        <div className="statement-block">
          <span className="st-ring" aria-hidden="true" />
          <span className="st-dots" aria-hidden="true" />
          <p ref={ref} className="statement-text">
            {MISSION.split(" ").map((w, i) => (
              <span key={i} className={`sw ${HIGHLIGHT.has(w) ? "hl" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <aside className="statement-side" data-anim="fade-up">
          <span className="st-half" aria-hidden="true" />
          <div className="st-fan" aria-hidden="true">
            {["/images/life-together.jpg", "/images/campus-lab.jpg", "/images/life-graduate.jpg"].map((src, i) => (
              <span key={src} className={`st-fan-card f${i}`}>
                <Image src={src} alt="" fill sizes="180px" />
              </span>
            ))}
          </div>
          <span className="statement-label">Our vision</span>
          <p className="st-vision">
            To become a leading international technology education institute in Bangladesh, connecting students to UK higher
            education, digital careers, innovation and global employability.
          </p>
          <p className="st-motto">
            <span>Learn</span>
            <span>Innovate</span>
            <span>Transform</span>
          </p>
        </aside>
      </div>
    </section>
  );
}
