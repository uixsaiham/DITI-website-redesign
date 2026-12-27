"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive "pixel field" inspired by the squares in the DITI logo.
 * Squares drift slowly; near the cursor they grow, brighten and link up
 * with lines. Pauses when off-screen; static when reduced motion is on.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Net colour follows the brand palette
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--brand-light").trim().slice(1);
    const tone = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
    const colors = ["rgba(255,255,255,", `rgba(${tone},`, `rgba(${tone},`];
    type P = { x: number; y: number; vx: number; vy: number; s: number; c: number; a: number; n: number };
    let pts: P[] = [];
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 9000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        s: 2 + Math.random() * 3.5,
        c: Math.random() < 0.6 ? 0 : Math.random() < 0.6 ? 1 : 2,
        a: 0.18 + Math.random() * 0.32,
        n: 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = 190;
      const on = mouse.x > -999;
      // soft glow under the cursor so the net reads over photography
      if (on) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R);
        g.addColorStop(0, `rgba(${tone},.16)`);
        g.addColorStop(1, `rgba(${tone},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - R, mouse.y - R, R * 2, R * 2);
      }
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        }
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        const near = d < R ? 1 - d / R : 0;
        p.n = near;
        if (near > 0) {
          // gentle push away from cursor, plus a gold thread to it
          p.x += (dx / (d || 1)) * near * 0.8;
          p.y += (dy / (d || 1)) * near * 0.8;
          ctx.strokeStyle = `rgba(${tone},${near * 0.75})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      // links between close squares: faint everywhere, bright web near the cursor
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          const max = a.n && b.n ? 150 : 100;
          if (d < max) {
            const k = 1 - d / max;
            const boost = Math.min(a.n, b.n);
            ctx.strokeStyle = boost > 0
              ? `rgba(${tone},${k * (0.2 + boost * 0.7)})`
              : `rgba(255,255,255,${k * 0.16})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        const size = p.s * (1 + p.n * 1.8);
        ctx.fillStyle = `${colors[p.c]}${Math.min(1, p.a + p.n * 0.8)})`;
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }
      if (on) {
        ctx.fillStyle = `rgba(${tone},.95)`;
        ctx.fillRect(mouse.x - 3, mouse.y - 3, 6, 6);
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (reduce) draw();
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });

    resize();
    draw();
    io.observe(canvas);
    const host = canvas.parentElement!;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
