"use client";

import { useEffect } from "react";

/**
 * Page-wide interaction layer (no visual output except the scroll bar and back-to-top):
 * scroll reveal, count-up numbers, cursor spotlight, 3D tilt,
 * scroll progress, pathway line, active nav link and back-to-top ring.
 * Pointer effects use event delegation so they also work on re-rendered elements.
 */
export default function Effects() {
  useEffect(() => {
    document.body.classList.remove("no-js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    /* ---------- Reveal on scroll ---------- */
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          revealIO.unobserve(e.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-anim], [data-split], .section-head, .steps, .b-afford").forEach((el) => {
      const d = el.dataset.delay;
      if (d) el.style.setProperty("--d", `${d}ms`);
      revealIO.observe(el);
    });
    cleanups.push(() => revealIO.disconnect());

    /* ---------- Count-up ---------- */
    const fmt = (n: number, comma: boolean) => (comma ? n.toLocaleString("en-GB") : String(n));
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          countIO.unobserve(el);
          const target = Number(el.dataset.count);
          const comma = el.dataset.format === "comma";
          if (reduce) {
            el.textContent = fmt(target, comma);
            return;
          }
          const dur = 1600;
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = fmt(Math.round(target * eased), comma);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      if (!reduce) el.textContent = "0";
      countIO.observe(el);
    });
    cleanups.push(() => countIO.disconnect());

    /* ---------- Pointer effects (delegated) ---------- */
    if (fine && !reduce) {
      let tiltEl: HTMLElement | null = null;

      const resetTilt = () => {
        if (tiltEl) tiltEl.style.transform = "";
        tiltEl = null;
      };

      const onMove = (ev: PointerEvent) => {
        const target = ev.target as HTMLElement | null;
        if (!target?.closest) return;

        const spot = target.closest<HTMLElement>(".spotlight");
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty("--sx", `${ev.clientX - r.left}px`);
          spot.style.setProperty("--sy", `${ev.clientY - r.top}px`);
        }

        const tilt = target.closest<HTMLElement>("[data-tilt]");
        if (tilt !== tiltEl) resetTilt();
        if (tilt) {
          tiltEl = tilt;
          const max = Number(tilt.dataset.tiltMax || 10);
          const r = tilt.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          tilt.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
        }
      };
      const onLeave = () => resetTilt();
      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        document.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      });
    }

    /* ---------- Scroll-driven bits ---------- */
    const bar = document.querySelector<HTMLElement>(".scroll-progress span");
    const toTop = document.querySelector<HTMLElement>(".to-top");
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (bar) bar.style.transform = `scaleX(${p})`;
        if (toTop) {
          toTop.classList.toggle("show", window.scrollY > 700);
          toTop.style.setProperty("--off", String(100.5 - 100.5 * p));
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    /* ---------- Active nav item ----------
     * Each top-level menu trigger lists the section ids it covers in data-sections. */
    const triggers = Array.from(document.querySelectorAll<HTMLElement>(".main-nav [data-sections]"));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          triggers.forEach((t) => t.classList.toggle("active", t.dataset.sections!.split(" ").includes(e.target.id)));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const watched = new Set(triggers.flatMap((t) => t.dataset.sections!.split(" ")));
    watched.add("hero");
    watched.forEach((id) => {
      const s = document.getElementById(id);
      if (s) spy.observe(s);
    });
    cleanups.push(() => spy.disconnect());

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <a href="#top" className="to-top" aria-label="Back to top">
        <svg viewBox="0 0 36 36" className="tt-ring" aria-hidden="true">
          <circle cx="18" cy="18" r="16" />
        </svg>
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </a>
    </>
  );
}
