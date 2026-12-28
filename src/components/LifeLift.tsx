"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/** `focus`: the point of the photo to keep in view (0 to 1) and how far to zoom in. */
const stories = [
  {
    img: "/images/life-together.jpg",
    alt: "Three students laughing together around a laptop",
    title: "Learn together",
    text: "Group projects, shared study spaces and a community built around technology.",
    href: "#experience",
    focus: { x: 0.5, y: 0.3, zoom: 1 },
  },
  {
    img: "/images/life-industry.jpg",
    alt: "A speaker giving a talk to a group in a modern workspace",
    title: "Meet the industry",
    text: "Employer talks, career events and live projects with technology companies.",
    href: "#experience",
    focus: { x: 0.5, y: 0.6, zoom: 1 },
  },
  {
    img: "/images/life-support.jpg",
    alt: "Students working together in a library",
    title: "Support at every step",
    text: "Academic guidance from your first class to graduation day.",
    href: "#admissions",
    focus: { x: 0.5, y: 0.75, zoom: 1 },
  },
  {
    img: "/images/uk-london.jpg",
    alt: "The River Thames and Tower Bridge in London from above",
    title: "Graduate with a UK award",
    text: "Top up to a UK Bachelor's in your final year, subject to partner approval.",
    href: "#pathway",
    focus: { x: 0.5, y: 0.8, zoom: 1 },
  },
];

const LAST = stories.length - 1;
const PHONE = "(max-width: 900px)";
const CALM = "(prefers-reduced-motion: reduce)";

export default function LifeLift() {
  const root = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const touched = useRef(false);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0); // the photo under the canvas

  const pick = (i: number) => {
    touched.current = true;
    setActive(i);
  };

  /* The new photo arrives square by square, spreading out from the chosen story. */
  useEffect(() => {
    const cv = canvas.current;
    const box = photo.current;
    const ctx = cv?.getContext("2d");
    const img = box?.querySelectorAll("img")[active];
    if (!cv || !box || !ctx || !img || active === shown) return;
    let raf = 0;
    const W = box.clientWidth;
    const H = box.clientHeight;
    if (!img.complete || !img.naturalWidth || matchMedia(CALM).matches) {
      raf = requestAnimationFrame(() => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        setShown(active);
      });
      return () => cancelAnimationFrame(raf);
    }
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = getComputedStyle(cv).color;

    // same crop as the <img> in CSS
    const { x: fx, y: fy, zoom } = stories[active].focus;
    const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;

    const size = W < 700 ? 26 : 48;
    const from = { x: ((active + 0.5) * W) / stories.length, y: H * 0.75 };
    const reach = Math.hypot(W, H);
    const cells: { x: number; y: number; at: number; step: 0 | 1 | 2 }[] = [];
    for (let y = 0; y < H; y += size)
      for (let x = 0; x < W; x += size)
        cells.push({ x, y, at: (Math.hypot(x - from.x, y - from.y) / reach) * 620 + Math.random() * 170, step: 0 });

    let start = 0;
    const frame = (now: number) => {
      start ||= now;
      const t = now - start;
      let left = 0;
      let any = false;
      ctx.save();
      ctx.beginPath();
      for (const c of cells) {
        if (c.step < 2 && t >= c.at + 110) {
          c.step = 2;
          any = true;
          ctx.rect(c.x, c.y, size, size);
        } else if (c.step < 2) left++;
      }
      if (any) {
        ctx.clip();
        ctx.drawImage(img, (W - dw) * fx, (H - dh) * fy, dw, dh);
      }
      ctx.restore();
      for (const c of cells)
        if (c.step === 0 && t >= c.at) {
          c.step = 1;
          ctx.fillRect(c.x, c.y, size, size);
        }
      if (left) raf = requestAnimationFrame(frame);
      else setShown(active);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, shown]);

  /* Once the real photo is in place, or the size changes, the canvas is not needed. */
  useEffect(() => {
    const cv = canvas.current;
    const box = photo.current;
    if (!cv || !box) return;
    const clear = () => {
      cv.width = cv.width; // eslint-disable-line no-self-assign
    };
    const raf = requestAnimationFrame(clear);
    let width = box.clientWidth;
    const ro = new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      clear();
    });
    ro.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [shown]);

  /* Large screens: ride through once when first seen. Phones: follow the scroll. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>(".lift-step")];
    const phone = matchMedia(PHONE);
    let timer = 0;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || phone.matches || matchMedia(CALM).matches) return;
        seen.disconnect();
        let i = 0;
        timer = window.setInterval(() => {
          if (touched.current || i >= LAST) return window.clearInterval(timer);
          setActive(++i);
        }, 1400);
      },
      { threshold: 0.55 },
    );
    seen.observe(el);
    const line = new IntersectionObserver(
      (entries) => {
        if (!phone.matches) return;
        for (const e of entries)
          if (e.isIntersecting) setActive(steps.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-62% 0px -37% 0px" },
    );
    steps.forEach((s) => line.observe(s));
    return () => {
      window.clearInterval(timer);
      seen.disconnect();
      line.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="lift">
      <div className="lift-view">
        <div ref={photo} className="lift-photo">
          {stories.map((s, i) => (
            <Image
              key={s.img}
              src={s.img}
              alt={s.alt}
              aria-hidden={i !== active}
              fill
              sizes={s.focus.zoom > 1 ? "140vw" : "100vw"}
              className={i === shown ? "on" : ""}
              style={{
                objectPosition: `${s.focus.x * 100}% ${s.focus.y * 100}%`,
                transformOrigin: `${s.focus.x * 100}% ${s.focus.y * 100}%`,
                transform: s.focus.zoom > 1 ? `scale(${s.focus.zoom})` : undefined,
              }}
            />
          ))}
          <canvas ref={canvas} aria-hidden="true" />
        </div>
      </div>
      <div className="lift-steps">
        {stories.map((s, i) => (
          <a
            key={s.title}
            href={s.href}
            className={`lift-step ${i === active ? "on" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
            onFocus={() => pick(i)}
          >
            <strong className="life-title">{s.title}</strong>
            <span className="life-text">{s.text}</span>
            <span className="life-more">
              Find out more <Icon name="arrow" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
