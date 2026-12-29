"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";

/** The DITI mark on a grid: two rising bars, a solid D and loose squares drifting off its top-left corner. */
const COLS = 24;
const ROWS = 22;
type Paint = "photo" | "brand" | "light" | "white";
type Cell = { x: number; y: number; paint: Paint; dx: number; dy: number };

const loose: [number, number, Paint][] = [
  [1, 1, "white"], [4, 0, "photo"], [6, 2, "brand"], [2, 4, "photo"], [3, 5, "photo"], [5, 5, "light"], [0, 7, "brand"],
  [6, 7, "photo"], [7, 4, "photo"], [7, 6, "photo"], [7, 1, "photo"], [2, 9, "white"], [5, 8, "photo"],
];
/** Squares missing from the D, so its corner breaks up */
const gaps = new Set(["8,0", "9,0", "8,2", "10,1", "8,5", "11,0", "9,3"]);
const tinted: Record<string, Paint> = { "9,1": "brand", "8,3": "light", "10,2": "white", "22,5": "brand", "20,2": "light", "23,12": "brand" };

const cells: Cell[] = [];
for (let y = 0; y < ROWS; y++) {
  for (let x = 0; x < COLS; x++) {
    const px = x + 0.5;
    const py = y + 0.5;
    const inBar = (x <= 2 && y >= 13) || (x >= 4 && x <= 6 && y >= 10);
    const inD = x >= 8 && (px < 12 || ((px - 12) / 12) ** 2 + ((py - 11) / 11) ** 2 <= 1);
    const key = `${x},${y}`;
    if ((inBar || inD) && !gaps.has(key)) cells.push({ x, y, paint: tinted[key] ?? "photo", dx: 0, dy: 0 });
  }
}
loose.forEach(([x, y, paint]) => cells.push({ x, y, paint, dx: 0, dy: 0 }));

/** x and y: which part of the photo to show, 0 to 1. zoom: 1 fits the photo to the mark. */
export type WindowPhoto = { src: string; x: number; y: number; zoom: number };

/**
 * One fixed file per photo, with no srcset: browsers scale the reported size of a srcset photo,
 * which would make the canvas crop it differently on each screen.
 */
const file = (src: string) => getImageProps({ src, alt: "", width: 600, height: 400 }).props.src;

const FLIP = 420; // one square turning over
const SWEEP = 620; // the wave crossing the whole mark

/**
 * Photo seen through the pixelated DITI mark. Changing `active` turns the squares over in a
 * wave to the next photo; the squares also part around the cursor. It only draws while moving.
 */
export default function PixelWindow({ photos, active }: { photos: WindowPhoto[]; active: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<(HTMLImageElement | null)[]>([]);
  const show = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const flat = {
      brand: css.getPropertyValue("--brand"),
      light: css.getPropertyValue("--brand-light"),
      white: "#fff",
    };
    let size = 0, raf = 0, from = 0, to = 0, start = -1e9;
    const mouse = { x: -1e4, y: -1e4 };

    const paint = (c: Cell, photo: number, grow: number) => {
      // Full-size squares overlap by a pixel so no seams show between them
      const s = grow > 0.99 ? size + 1 : size * grow;
      const x = c.x * size + c.dx + (grow > 0.99 ? 0 : (size - s) / 2);
      const y = c.y * size + c.dy + (grow > 0.99 ? 0 : (size - s) / 2);
      const img = imgs.current[photo];
      if (c.paint !== "photo") {
        ctx.fillStyle = flat[c.paint];
        ctx.fillRect(x, y, s, s);
      } else if (img?.naturalWidth) {
        // cover fit, then zoomed in on the focus point
        const f = photos[photo];
        const k = Math.min(img.naturalWidth / COLS, img.naturalHeight / ROWS) / f.zoom;
        const ox = (img.naturalWidth - k * COLS) * f.x;
        const oy = (img.naturalHeight - k * ROWS) * f.y;
        ctx.drawImage(img, ox + c.x * k, oy + c.y * k, k, k, x, y, s, s);
      }
    };

    const draw = (now: number) => {
      raf = 0;
      let moving = now - start < SWEEP + FLIP;
      ctx.clearRect(0, 0, el.width, el.height);
      const reach = size * 3.6;
      for (const c of cells) {
        const vx = (c.x + 0.5) * size - mouse.x;
        const vy = (c.y + 0.5) * size - mouse.y;
        const d = Math.hypot(vx, vy) || 1;
        const push = d < reach ? (1 - d / reach) * size * 1.5 : 0;
        c.dx += ((vx / d) * push - c.dx) * 0.16;
        c.dy += ((vy / d) * push - c.dy) * 0.16;
        if (Math.abs(c.dx) + Math.abs(c.dy) < 0.2 && !push) c.dx = c.dy = 0;
        else moving = true;

        const wait = ((c.x + (ROWS - c.y) * 0.6) / (COLS + ROWS * 0.6)) * SWEEP;
        const t = Math.min(Math.max((now - start - wait) / FLIP, 0), 1);
        const away = Math.hypot(c.dx, c.dy) / size;
        const grow = Math.abs(1 - 2 * t) * (1 - Math.min(away * 0.6, 0.7));
        paint(c, t < 0.5 ? from : to, grow);
      }
      if (moving) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    show.current = (i) => {
      if (i === to) return;
      from = to;
      to = i;
      start = calm ? -1e9 : performance.now();
      wake();
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = Math.round((el.clientWidth * dpr) / COLS);
      el.width = size * COLS + 1;
      el.height = size * ROWS + 1;
      wake();
    });
    resize.observe(el);

    const zone = el.closest<HTMLElement>(".hero") ?? el;
    const move = (e: PointerEvent) => {
      if (calm || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const k = el.width / r.width;
      mouse.x = (e.clientX - r.left) * k;
      mouse.y = (e.clientY - r.top) * k;
      wake();
    };
    const leave = () => {
      mouse.x = mouse.y = -1e4;
      wake();
    };
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", leave);
    const loaded = imgs.current;
    loaded.forEach((img) => img?.addEventListener("load", wake));

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", leave);
      loaded.forEach((img) => img?.removeEventListener("load", wake));
    };
  }, [photos]);

  useEffect(() => show.current(active), [active]);

  return (
    <div className="pw" aria-hidden="true">
      {photos.map((p, i) => (
        <img
          key={p.src}
          ref={(n) => {
            imgs.current[i] = n;
          }}
          src={file(p.src)}
          alt=""
        />
      ))}
      <canvas ref={canvas} />
    </div>
  );
}
