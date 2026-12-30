"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { fees, pathwaySteps } from "@/data/content";
import HeroCanvas from "./HeroCanvas";
import PixelWindow, { type WindowPhoto } from "./PixelWindow";

/** One background photo per year of the journey. `place` is where students study that year, not where the photo was taken. `focus` keeps the subject in view on narrow screens. */
const chapterPhotos = [
  { src: "/images/hero-sriti-shoudho-flag.jpg", alt: "National Martyrs' Memorial in Savar with the flag of Bangladesh flying", place: "Dhaka", focus: "93% 50%" },
  { src: "/images/hero-padma-bridge-horizon.jpg", alt: "Padma Bridge stretching across the river to the horizon", place: "Dhaka" },
  { src: "/images/hero-london-skyline.jpg", alt: "City of London skyline from the Thames", place: "UK" },
];
/** The city seen through the pixel mark each year */
const windowPhotos: WindowPhoto[] = [
  { src: "/images/hero-dhaka-footbridge.jpg", x: 0.5, y: 0.3, zoom: 1 },
  { src: "/images/hero-dhaka-golden-hour.jpg", x: 0.5, y: 0.5, zoom: 1 },
  { src: "/images/uk-westminster.jpg", x: 0.5, y: 0.5, zoom: 1 },
];

/**
 * Hero (redesign, 27 Dec 2026): a full-bleed photo story of the 3-year journey.
 * Story tabs advance on their own (CSS progress bar → onAnimationEnd), pause on hover,
 * off-screen and for reduced motion. Pointer position drives a light and photo parallax
 * through CSS variables, so React never re-renders on move.
 */
export default function HeroStory({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const step = pathwaySteps[active];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting), { threshold: 0.15 });
    io.observe(el);

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (x * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (y * 2 - 1).toFixed(3));
        el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  const next = () => setActive((a) => (a + 1) % pathwaySteps.length);

  return (
    <section ref={ref} className={`hero hero-story ${paused || offscreen ? "is-paused" : ""}`} id="hero">
      {/* Photo story backdrop */}
      <div className="hs-photos" aria-hidden="true">
        {chapterPhotos.map((p, i) => (
          <div key={p.src} className={`hs-photo ${i === active ? "on" : ""}`}>
            <Image src={p.src} alt="" fill priority={i === 0} sizes="100vw" style={{ objectPosition: p.focus }} />
          </div>
        ))}
      </div>
      <div className="hs-shade" aria-hidden="true" />
      <div className="hs-light" aria-hidden="true" />
      <HeroCanvas />

      <div className="site-wrap hs-layout">
        <div className="hs-copy">{children}</div>

        {/* The DITI mark as a window on this year's city */}
        <div className="hs-visual">
          <PixelWindow photos={windowPhotos} active={active} />
          <div className="hs-plinth">
            <div className="hs-year" key={active}>
              <p>
                {step.year}
                {chapterPhotos[active].place === "UK" ? ", UK top-up" : " in Dhaka"}
              </p>
              <strong>{step.fee}</strong>
            </div>
            <div className="hs-total">
              <p>Total tuition</p>
              <strong>£{fees.total.toLocaleString("en-GB")}</strong>
            </div>
            <small>UK top-up subject to partner university approval</small>
          </div>
        </div>
      </div>

      {/* Story tabs */}
      <div
        className="site-wrap hs-tabs"
        role="tablist"
        aria-label="The 3-year journey"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {pathwaySteps.map((s, i) => (
          <button
            key={s.year}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`hs-tab ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="hs-bar">
              {i === active && <i key={active} onAnimationEnd={next} />}
            </span>
            <span className="hs-tab-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="hs-tab-t">
              <b>
                {s.year} · {chapterPhotos[i].place}
              </b>
              <small>{s.title}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
