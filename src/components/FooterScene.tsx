"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The 2+1 pathway as a pixel street: a rickshaw in Dhaka, a plane over the water, a red bus in the UK.
 * Windows light up by the real time in each place. It plays by itself and does not react to the mouse.
 * Everything is measured in small squares ("cells"). Colours are the brand tokens, except on two landmarks:
 * the Shaheed Minar (red and green of the Bangladesh flag) and Tower Bridge (its real blue, white and red).
 */
const ROWS = 80;
const ROAD = 6;
const GROUND = ROWS - ROAD;
/** Share of the street covered in one second */
const CRUISE = 0.056;
/** Half the length of the longest traveller, so it starts and ends out of sight */
const HALF = 26;

type Ink = "r" | "l" | "w" | "g" | "k" | "sun" | "leaf" | "sky" | "navy" | "flag";
type Tone = number | Ink;
/** x, height above the road, width, height, tone (strength of white, or a colour) */
type Box = [number, number, number, number, Tone];
type Building = { w: number; rank: number; boxes: Box[]; panes?: [number, number][]; clock?: [number, number] };

/* ---------- Buildings ---------- */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const disc = (cx: number, cy: number, r: number, tone: Tone): Box[] =>
  range(r * 2 + 1).map((i) => {
    const half = Math.round(Math.sqrt((r + 0.35) ** 2 - (i - r) ** 2));
    return [cx - half, cy - r + i, half * 2 + 1, 1, tone];
  });
/** Triangle on its base: `rise` rows for each step in */
const cone = (x: number, y: number, w: number, rise: number, tone: Tone): Box[] =>
  range(Math.ceil(w / 2)).map((i) => [x + i, y + i * rise, w - i * 2, rise, tone]);
const grid = (x: number, y: number, w: number, h: number, dx: number, dy: number) =>
  range(Math.ceil(w / dx)).flatMap((i) => range(Math.ceil(h / dy)).map((j): [number, number] => [x + i * dx, y + j * dy]));

const FACE = 0.24;
const SIDE = 0.15;
const LINE = 0.4;

/** Ordinary building: lit face, shaded side, roof line, water tank */
const block = (w: number, h: number, rank: number): Building => ({
  w, rank,
  boxes: [[0, 0, w, h, 0.12], [w - 3, 0, 3, h, 0.07], [0, h, w, 1, 0.24], [3, h + 1, 5, 3, 0.12], [4, h + 4, 1, 3, 0.12], [6, 0, 4, 4, "k"]],
  panes: grid(2, 7, w - 6, h - 9, 4, 5),
});

/** National Parliament House: concrete drums with pale marble bands and cut circles and triangles */
const parliament: Building = {
  w: 84, rank: 1,
  boxes: [
    [0, 0, 84, 2, 0.12], [3, 2, 78, 2, 0.18],
    [6, 4, 20, 24, FACE], [58, 4, 20, 24, FACE], [23, 4, 3, 24, SIDE], [75, 4, 3, 24, SIDE],
    [27, 4, 30, 34, 0.3], [54, 4, 3, 34, SIDE], [33, 38, 18, 5, 0.26], [48, 38, 3, 5, SIDE], [33, 43, 18, 1, LINE],
    [26, 4, 1, 22, 0.1], [57, 4, 1, 22, 0.1],
    ...[10, 16, 22].flatMap((y): Box[] => [[6, y, 17, 1, LINE], [58, y, 17, 1, LINE]]), ...[10, 16, 22, 28, 34].map((y): Box => [27, y, 27, 1, LINE]),
    [6, 28, 20, 1, LINE], [58, 28, 20, 1, LINE], [27, 38, 30, 1, LINE],
    ...disc(14, 16, 7, "k"), ...cone(59, 8, 15, 2, "k"),
    [30, 8, 4, 24, "k"], [47, 8, 4, 24, "k"], ...cone(36, 9, 9, 4, "k"),
    [38, 4, 5, 4, "k"],
  ],
};

/** Shaheed Minar: white marble frames with bowed heads, the red sun behind, green lawn in front */
const frame = (x: number, w: number, h: number, bars: number[]): Box[] => [
  [x, 5, 2, h, "w"], [x + w - 2, 5, 2, h, "w"], [x, 5 + h, w, 2, "w"], ...bars.map((b): Box => [x + b, 5, 1, h, "w"]),
  // the fold where the head bows forward
  [x, 5 + Math.round(h * 0.7), w, 1, "w"],
];
const minar: Building = {
  w: 60, rank: 2,
  boxes: [
    ...disc(30, 27, 14, "sun"), ...frame(4, 8, 17, [3, 4]), ...frame(13, 8, 24, [3, 4]), ...frame(22, 16, 35, [5, 10]), ...frame(39, 8, 24, [3, 4]), ...frame(48, 8, 17, [3, 4]),
    [0, 0, 60, 2, "leaf"], [2, 2, 56, 1, 0.55], [3, 3, 54, 1, 0.75], [4, 4, 52, 1, 0.95],
  ],
};

/** Coconut palm */
const palm: Building = {
  w: 15, rank: 4,
  boxes: [[7, 0, 1, 8, 0.3], [8, 8, 1, 8, 0.3], [7, 16, 1, 6, 0.3], [3, 23, 9, 1, 0.34], [1, 22, 3, 1, 0.34], [0, 20, 2, 2, 0.34], [11, 22, 3, 1, 0.34], [13, 20, 2, 2, 0.34], [4, 25, 3, 1, 0.34], [2, 24, 3, 1, 0.34], [8, 25, 4, 1, 0.34], [11, 24, 2, 1, 0.34], [6, 21, 1, 1, "l"], [9, 21, 1, 1, "l"]],
};

/** Elizabeth Tower with a wing of the Palace of Westminster. The clock shows the real UK time. */
const bigBen: Building = {
  w: 52, rank: 2, clock: [41, 41],
  boxes: [
    [0, 0, 33, 17, FACE], [0, 17, 33, 1, LINE], [0, 9, 33, 1, 0.34],
    ...range(6).flatMap((i): Box[] => [[i * 6, 0, 1, 20, LINE], [i * 6, 20, 1, 2, LINE]]),
    [33, 0, 16, 33, 0.27], [46, 0, 3, 33, SIDE], ...[36, 39, 42, 45].map((x): Box => [x, 2, 1, 29, 0.42]), [33, 10, 16, 1, 0.42], [33, 21, 16, 1, 0.42],
    [31, 33, 20, 17, 0.33], [31, 33, 20, 1, 0.5], [31, 50, 20, 1, 0.55],
    [33, 51, 16, 5, 0.27], ...range(5).map((i): Box => [35 + i * 3, 51, 1, 4, "k"]), [32, 56, 18, 1, LINE],
    ...cone(33, 57, 16, 1, 0.3), [39, 63, 4, 5, 0.3], [40, 68, 2, 3, 0.36], [41, 71, 1, 3, 0.45],
  ],
  panes: [...grid(3, 3, 30, 4, 6, 9), ...grid(3, 12, 30, 4, 6, 9)],
};

/** The Shard: a tall splinter with a bright edge */
const shard: Building = {
  w: 27, rank: 3,
  boxes: [
    ...range(62).map((y): Box => [Math.round(y * 0.19), y, Math.max(1, 26 - Math.round(y * 0.4)), 1, 0.17]),
    ...range(62).map((y): Box => [Math.round(y * 0.19) + Math.max(1, Math.round((26 - y * 0.4) * 0.62)), y, 1, 1, 0.36]),
    [12, 62, 1, 6, 0.36], [14, 62, 1, 3, 0.3],
  ],
  panes: grid(4, 4, 18, 26, 4, 5).concat(grid(8, 31, 8, 15, 4, 5)),
};

/** Tower Bridge, standing in the river. The plane lands on its deck and the bus drives off down the ramp. */
const DECK = 5;
const RAMP = 20;
const tower = (x: number): Box[] => [
  // pier, stone walls with a shaded side, floor lines
  [x - 2, -4, 18, 6, 0.5], [x - 2, 2, 18, 1, 0.75], [x, 3, 14, 31, 0.88], [x + 11, 3, 3, 31, 0.6], [x, 34, 14, 1, "w"], [x, 24, 14, 1, 0.55], [x, 33, 14, 1, "flag"],
  // corner turrets, blue roof, gold-white tip
  [x, 35, 2, 5, 0.88], [x + 12, 35, 2, 5, 0.6], [x, 40, 2, 2, "navy"], [x + 12, 40, 2, 2, "navy"], ...cone(x + 2, 35, 10, 2, "navy"), [x + 4, 35, 1, 3, "sky"], [x + 6, 45, 2, 3, "w"],
  [x + 5, 13, 4, 7, "k"], [x + 6, 20, 2, 1, "k"], [x + 4, 27, 2, 4, "k"], [x + 8, 27, 2, 4, "k"],
];
const cable = (i: number) => DECK + Math.round((i / 17) ** 2 * 21);
const bridge: Building = {
  w: 84, rank: 1,
  boxes: [
    ...range(18).flatMap((i): Box[] => {
      const y = cable(i);
      const hang: Box[] = i % 3 === 2 ? [[i, DECK, 1, y - DECK, 0.6], [83 - i, DECK, 1, y - DECK, 0.6]] : [];
      return [...hang, [i, y, 1, 2, "sky"], ...(i > 5 ? ([[83 - i, y, 1, 2, "sky"]] as Box[]) : [])];
    }),
    [77, 0, 1, 11, "sky"],
    [32, 27, 20, 1, "sky"], [32, 31, 20, 1, "sky"], [32, 32, 20, 1, "w"], ...range(5).map((i): Box => [34 + i * 4, 28, 1, 3, "w"]),
    ...tower(18), ...tower(52), [0, DECK - 2, 84 - RAMP, 1, "sky"], [0, DECK - 1, 84 - RAMP, 1, "w"], [0, -2, 2, DECK, 0.3],
    ...range(RAMP).map((i): Box => [84 - RAMP + i, 0, 1, Math.max(1, Math.round(DECK * (1 - i / RAMP))), 0.42]),
  ],
};

const dhaka = [block(18, 30, 6), parliament, block(17, 48, 3), palm, minar, block(18, 25, 5), block(16, 38, 7)];
const uk = [bridge, block(18, 28, 5), shard, bigBen, block(16, 25, 6)];

/** Keep the most important buildings that fit */
function fit(list: Building[], room: number) {
  const keep = new Set<Building>();
  let used = 0;
  [...list].sort((a, b) => a.rank - b.rank).forEach((b) => {
    if (used + b.w + 2 <= room) { keep.add(b); used += b.w + 2; }
  });
  return { list: list.filter((b) => keep.has(b)), used };
}

/* ---------- Travellers, drawn from the top left, facing right ---------- */

type Pen = (x: number, y: number, w: number, h: number, ink: Ink) => void;
type Traveller = { w: number; h: number; frames: number; draw: (p: Pen, f: number) => void };

const wheel = (p: Pen, cx: number, cy: number, r: number, f: number, tyre: Ink) => {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d <= r + 0.35 && d > r - 0.75) p(cx + x, cy + y, 1, 1, tyre);
  }
  const a = (f / 8) * Math.PI;
  for (let k = 0; k < 4; k++) for (let i = 1; i < r; i++) p(cx + Math.round(Math.cos(a + (k * Math.PI) / 2) * i), cy + Math.round(Math.sin(a + (k * Math.PI) / 2) * i), 1, 1, "g");
  p(cx, cy, 1, 1, tyre);
};
const line = (p: Pen, x0: number, y0: number, x1: number, y1: number, ink: Ink, t = 1) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) p(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), t, t, ink);
};

const rickshaw: Traveller = {
  w: 42, h: 30, frames: 8,
  draw: (p, f) => {
    // hood with ribs and a fringe
    p(7, 0, 9, 1, "r"); p(5, 1, 13, 1, "r"); p(4, 2, 15, 1, "r"); p(3, 3, 17, 3, "r"); p(3, 6, 5, 9, "r");
    [6, 10, 14].forEach((x) => p(x, 1, 1, 5, "l"));
    for (let x = 8; x < 20; x += 2) p(x, 6, 1, 1, "l");
    // passenger with a bag, on the way to class
    p(11, 8, 4, 1, "g"); p(11, 9, 4, 3, "w"); p(10, 12, 6, 5, "l"); p(15, 14, 3, 2, "w"); p(16, 13, 3, 4, "w");
    // seat and painted panel
    p(4, 15, 6, 2, "r"); p(4, 17, 16, 3, "r"); p(5, 20, 14, 1, "l"); [7, 11, 15].forEach((x) => p(x, 18, 2, 1, "w"));
    // frame, chain, handlebar
    line(p, 19, 19, 27, 22, "w"); line(p, 27, 22, 32, 14, "w"); line(p, 24, 16, 27, 22, "w"); line(p, 24, 16, 32, 15, "w"); line(p, 32, 12, 35, 23, "w"); p(31, 11, 5, 1, "w"); p(22, 15, 5, 1, "g");
    line(p, 11, 24, 27, 23, "g");
    wheel(p, 10, 24, 5, f, "w"); wheel(p, 35, 24, 5, f, "w");
    // driver: head, scarf, back, arm and a pedalling leg
    p(26, 2, 4, 1, "g"); p(26, 3, 4, 3, "w"); p(25, 6, 4, 1, "r"); p(23, 7, 6, 3, "l"); p(22, 10, 6, 4, "l"); p(28, 8, 3, 1, "w"); p(30, 9, 3, 1, "w"); p(32, 10, 2, 1, "w");
    const a = (f / 8) * Math.PI * 2;
    const fx = 27 + Math.round(Math.cos(a) * 2), fy = 22 + Math.round(Math.sin(a) * 2);
    line(p, 25, 14, 29, 17, "l", 2); line(p, 29, 18, fx, fy, "w"); p(fx, fy + 1, 3, 1, "g");
  },
};

const plane: Traveller = {
  w: 52, h: 23, frames: 2,
  draw: (p, f) => {
    p(1, 0, 5, 2, "r"); p(2, 2, 6, 2, "r"); p(3, 4, 7, 2, "r"); p(4, 6, 8, 2, "r");
    p(8, 7, 34, 1, "w"); p(5, 8, 40, 1, "w"); p(4, 9, 43, 1, "w"); p(4, 10, 45, 3, "w"); p(5, 13, 43, 1, "w"); p(8, 14, 37, 1, "r"); p(13, 15, 27, 1, "w");
    for (let x = 13; x < 39; x += 3) p(x, 10, 2, 2, "g");
    p(43, 9, 3, 2, "k"); p(0, 9, 6, 1, "g"); p(1, 10, 4, 1, "g");
    for (let i = 0; i < 7; i++) p(27 - i * 2, 13 + i, 9 - Math.floor(i / 2), 1, "g");
    p(28, 17, 6, 1, "w"); p(27, 18, 7, 2, "w"); p(33, 18, 1, 2, "r");
    p(14, 20, 2, 1, f ? "l" : "g");
  },
};

const letters: Record<string, string[]> = { D: ["##.", "#.#", "#.#", "#.#", "##."], I: ["#", "#", "#", "#", "#"], T: ["###", ".#.", ".#.", ".#.", ".#."] };
const bus: Traveller = {
  w: 46, h: 31, frames: 8,
  draw: (p, f) => {
    p(2, 0, 42, 1, "r"); p(1, 1, 44, 1, "r"); p(0, 2, 46, 25, "r"); p(2, 1, 42, 1, "l");
    // upper deck, name band, lower deck
    for (let i = 0; i < 6; i++) p(2 + i * 7, 4, 6, 6, "w");
    p(44, 4, 2, 6, "w");
    [4, 18, 32].forEach((x) => { p(x, 6, 2, 2, "g"); p(x - 1, 8, 4, 2, "g"); });
    let x = 0;
    [..."DITI"].forEach((c) => { letters[c].forEach((row, y) => [...row].forEach((b, i) => b === "#" && p(5 + x + i, 12 + y, 1, 1, "w"))); x += letters[c][0].length + 1; });
    p(27, 12, 16, 5, "k"); for (let i = 0; i < 6; i++) p(29 + i * 2, 14, 1, 1, "l");
    for (let i = 0; i < 4; i++) p(2 + i * 7, 18, 6, 6, "w");
    p(31, 18, 5, 9, "g"); p(33, 18, 1, 9, "r"); p(38, 18, 8, 5, "w"); p(40, 19, 2, 2, "g"); p(39, 21, 4, 2, "g");
    p(44, 24, 2, 2, "l"); p(0, 23, 1, 2, "l"); p(0, 26, 46, 1, "l");
    [10, 35].forEach((c) => { p(c - 5, 23, 11, 4, "k"); p(c - 3, 22, 7, 1, "k"); wheel(p, c, 26, 4, f, "w"); });
  },
};
const travellers = { rickshaw, plane, bus };
type Name = keyof typeof travellers;

/* ---------- Time ---------- */

const DHAKA = "Asia/Dhaka";
const UK = "Europe/London";
const time = (zone: string) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
const hourIn = (zone: string) => Number(time(zone).slice(0, 2));
const part = (h: number) => (h < 5 ? "Night" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 21 ? "Evening" : "Night");
/** Share of windows with a light on */
const lights = (h: number) => (h >= 18 && h < 23 ? 0.65 : h >= 23 || h < 6 ? 0.25 : 0.16);

const noise = (x: number, y: number) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function FooterScene() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [clock, setClock] = useState<{ d: string; u: string; dp: string; up: string } | null>(null);
  const [year, setYear] = useState(0);

  useEffect(() => {
    const tick = () => setClock({ d: time(DHAKA), u: time(UK), dp: part(hourIn(DHAKA)), up: part(hourIn(UK)) });
    tick();
    const t = setInterval(tick, 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const wrap = box.current;
    const ctx = el?.getContext("2d");
    if (!el || !wrap || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const token = (n: string) => css.getPropertyValue(n).trim();
    const ink: Record<Ink, string> = { r: token("--brand"), l: token("--brand-light"), w: token("--white"), g: token("--on-dark-3"), k: token("--charcoal-deep"), sun: "#F42A41", leaf: "#006A4E", sky: "#4A9BD6", navy: "#24599C", flag: "#C8102E" };

    let u = 4, cols = 0, raf = 0, last = 0, clockTime = 0, seen = false;
    let p = 0.1;
    let shore = 0, coast = 0, bank = 0; // where Dhaka ends, the bridge starts and the UK bank starts
    let panes: { x: number; y: number; on: boolean; ink: Ink }[] = [];
    let near = document.createElement("canvas"), far = document.createElement("canvas");
    let sheets = {} as Record<Name, { img: HTMLCanvasElement; edge: HTMLCanvasElement; cells: [number, number, Ink][] }[]>;

    const sheet = (w: number, h: number) => {
      const c = document.createElement("canvas");
      c.width = w * u;
      c.height = h * u;
      return [c, c.getContext("2d")!] as const;
    };

    /** Draw every traveller frame once, plus a dark edge that keeps it clear of the buildings behind */
    const paintTravellers = () => {
      sheets = {} as typeof sheets;
      (Object.keys(travellers) as Name[]).forEach((name) => {
        const t = travellers[name];
        sheets[name] = range(t.frames).map((f) => {
          const map = new Map<string, [number, number, Ink]>();
          t.draw((x, y, w, h, c) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) map.set(`${x + i},${y + j}`, [x + i, y + j, c]); }, f);
          const cells = [...map.values()].filter(([x, y]) => x >= 0 && y >= 0 && x < t.w && y < t.h);
          const [img, a] = sheet(t.w, t.h);
          const [edge, b] = sheet(t.w + 4, t.h + 2);
          b.fillStyle = ink.k;
          cells.forEach(([x, y, c]) => {
            a.fillStyle = ink[c];
            a.fillRect(x * u, y * u, u, u);
            b.fillRect(x * u, y * u, u * 5, u * 5);
          });
          return { img, edge, cells };
        });
      });
    };

    const paintCity = () => {
      const [c, g] = sheet(cols, ROWS);
      const [fc, fg] = sheet(cols + 24, ROWS);
      near = c;
      far = fc;
      panes = [];
      const put = (x: number, y: number, w: number, h: number, tone: Tone) => {
        const r = [x * u, (GROUND - y - h) * u, w * u, h * u] as const;
        g.globalAlpha = 1;
        g.fillStyle = ink.k;
        g.fillRect(...r);
        if (tone === "k") return;
        if (typeof tone === "number") { g.globalAlpha = tone; g.fillStyle = ink.w; } else g.fillStyle = ink[tone];
        g.fillRect(...r);
        g.globalAlpha = 1;
      };
      const side = (list: Building[], start: number, level: number, key: number) => {
        let x = start;
        list.forEach((b) => {
          b.boxes.forEach(([bx, by, w, h, tone]) => put(x + bx, by, w, h, tone));
          b.panes?.forEach(([wx, wy]) => {
            const seed = noise(wx + key + b.w * 3, wy + b.rank);
            panes.push({ x: x + wx, y: wy, on: seed < level, ink: seed < level * 0.25 ? "l" : "w" });
          });
          if (b.clock) {
            const [cx, cy] = [x + b.clock[0], b.clock[1]];
            disc(cx, cy, 6, 0.6).concat(disc(cx, cy, 5, 0.96)).forEach((d) => put(...d));
            const [h, m] = time(UK).split(":").map(Number);
            const hand = (turn: number, len: number, c: Ink) => range(len * 2).forEach((i) => put(cx + Math.round((Math.sin(turn * Math.PI * 2) * i) / 2), cy + Math.round((Math.cos(turn * Math.PI * 2) * i) / 2), 1, 1, c));
            hand(m / 60, 4, "k");
            hand((h % 12) / 12 + m / 720, 3, "r");
          }
          x += b.w + 2;
        });
      };
      const room = Math.floor(cols / 2) - 8;
      const left = fit(dhaka, room);
      const right = fit(uk, room);
      shore = left.used + 5;
      coast = cols - right.used;
      bank = coast + bridge.w - RAMP;
      side(left.list, 2, lights(hourIn(DHAKA)), 1);
      side(right.list, cols - right.used, lights(hourIn(UK)), 9);
      put(0, -1, shore, 1, 0.4);
      put(bank, -1, cols - bank, 1, 0.4);
      // a faint second row of roofs, for depth
      fg.fillStyle = ink.w;
      for (let x = 0, i = 0; x < cols + 24; i++) {
        const w = 9 + Math.floor(noise(i, 3) * 12);
        const h = 12 + Math.floor(noise(i, 8) * 26);
        if (x + w < shore + 6 || x > bank + 24) { fg.globalAlpha = 0.045; fg.fillRect(x * u, (GROUND - h) * u, w * u, h * u); }
        x += w + 1;
      }
    };

    /** Where the traveller is for a given share of the street */
    const place = (q: number) => {
      const x = q * (cols + HALF * 2) - HALF;
      // take-off, touchdown on the bridge, then a short roll before it becomes the bus
      const from = Math.max(shore - 34, cols * 0.2), touch = coast + 27, to = coast + 47;
      const t = clamp((x - from) / (touch - from));
      const deck = (at: number) => DECK * (1 - clamp((at - bank) / RAMP));
      const front = deck(x + 12), back = deck(x - 13);
      return {
        x, from, to, flying: x > from && x < to,
        y: x < to ? Math.sin(t * Math.PI) ** 1.3 * 44 + DECK * smooth(t) : (front + back) / 2,
        lean: x < to ? 0 : -Math.atan((front - back) / 25),
      };
    };

    const traveller = (name: Name, frame: number, x: number, y: number, size: number, tilt: number) => {
      const t = travellers[name];
      const s = sheets[name][frame];
      ctx.save();
      ctx.translate(x * u, (GROUND - y - t.h / 2) * u);
      ctx.rotate(tilt);
      ctx.translate((-t.w / 2) * u, (-t.h / 2) * u);
      if (size > 0.98) {
        ctx.drawImage(s.edge, -2 * u, -2 * u);
        ctx.drawImage(s.img, 0, 0);
      } else {
        // changing shape: the squares shrink and grow like the ones in the logo
        const k = u * size;
        s.cells.forEach(([cx, cy, c]) => { ctx.fillStyle = ink[c]; ctx.fillRect(cx * u + (u - k) / 2, cy * u + (u - k) / 2, k, k); });
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      const now = place(p);
      const drift = calm ? 12 : 12 + (now.x / cols - 0.5) * 16;
      ctx.drawImage(far, -drift * u, 0);

      // clouds
      ctx.fillStyle = ink.w;
      ctx.globalAlpha = 0.09;
      for (let i = 0; i < 4; i++) {
        const span = cols + 40;
        const x = ((((i * 0.27 + 0.13) * span + clockTime * (1.6 + i * 0.5)) % span) - 34) * u;
        const y = (5 + ((i * 7) % 13)) * u;
        ctx.fillRect(x, y + 3 * u, 26 * u, 2 * u);
        ctx.fillRect(x + 4 * u, y + u, 15 * u, 2 * u);
        ctx.fillRect(x + 8 * u, y, 7 * u, u);
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(near, 0, 0);

      panes.forEach((q) => {
        ctx.globalAlpha = q.on ? 0.8 : 0.07;
        ctx.fillStyle = ink[q.ink];
        ctx.fillRect(q.x * u, (GROUND - q.y - 2) * u, 2 * u, 2 * u);
      });

      // water
      ctx.fillStyle = ink.w;
      for (let y = 0; y < 4; y++) for (let x = shore; x < bank; x += 6) {
        const wave = Math.sin(clockTime * 1.3 + x * 0.35 + y * 2);
        ctx.globalAlpha = 0.1 + (wave + 1) * 0.11;
        const w = 3 + wave * 1.6, sx = clamp(x + (y % 2) * 3 + Math.sin(clockTime * 0.7 + y) * 1.5, shore, bank - w);
        ctx.fillRect(sx * u, (GROUND + y * 1.5) * u, w * u, Math.max(1, u * 0.6));
      }
      ctx.globalAlpha = 1;

      if (calm) {
        traveller("rickshaw", 1, cols * 0.2, 0, 1, 0);
        traveller("plane", 0, (shore + coast) / 2, 46, 1, 0);
        traveller("bus", 1, cols * 0.86, 0, 1, 0);
        return;
      }
      if (now.flying) {
        // vapour trail
        ctx.fillStyle = ink.w;
        for (let i = 1; i < 12; i++) {
          const b = place(p - 0.028 - i * 0.0085);
          if (b.y < 6) continue;
          const k = u * (1.8 - i * 0.12);
          ctx.globalAlpha = 0.4 * (1 - i / 12);
          ctx.fillRect(b.x * u, (GROUND - b.y - 11) * u, k, k);
        }
        ctx.globalAlpha = 1;
      }
      // near take-off and landing one traveller shrinks away and the next grows
      const change = Math.min(Math.abs(now.x - now.from), Math.abs(now.x - now.to)) / 9;
      const size = smooth(clamp(change, 0.36));
      const name: Name = now.flying ? "plane" : now.x <= now.from ? "rickshaw" : "bus";
      const roll = Math.floor((((now.x / (name === "rickshaw" ? 2.1 : 1.7)) % 8) + 8) % 8);
      const slope = now.flying ? (place(p + 0.004).y - place(p - 0.004).y) / (place(p + 0.004).x - place(p - 0.004).x) : 0;
      const bob = name === "plane" ? Math.sin(clockTime * 1.8) * 0.8 * clamp((now.y - DECK) / 12) : 0;
      traveller(name, name === "plane" ? Math.floor(clockTime * 1.6) % 2 : roll, now.x, now.y + bob, size, now.lean - Math.atan(slope) * 0.32);
      setYear(now.x < cols * 0.22 ? 0 : now.x < now.to ? 1 : 2);
    };

    const loop = (t: number) => {
      raf = seen ? requestAnimationFrame(loop) : 0;
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      clockTime += dt;
      p = (p + CRUISE * dt) % 1;
      draw();
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(wrap.clientWidth * dpr);
      u = Math.max(Math.round(2 * dpr), Math.round(w / 380));
      cols = Math.ceil(w / u);
      el.width = w;
      el.height = ROWS * u;
      paintTravellers();
      paintCity();
      draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(wrap);
    const lamps = setInterval(() => { paintCity(); draw(); }, 30000);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf && !calm) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      seen = false;
      ro.disconnect();
      io.disconnect();
      clearInterval(lamps);
    };
  }, []);

  const years = [["Year 1", "Dhaka"], ["Year 2", "Dhaka"], ["Final year", "UK top-up"]];
  return (
    <div className="footer-scene">
      <div className="site-wrap fs-clocks">
        <p className="fs-clock"><b>{clock?.d ?? "--:--"}</b>{clock ? `${clock.dp} in Dhaka` : "Dhaka"}</p>
        <p className="fs-clock"><b>{clock?.u ?? "--:--"}</b>{clock ? `${clock.up} in the UK` : "UK"}</p>
      </div>
      <div ref={box}><canvas ref={canvas} aria-hidden="true" /></div>
      <ol className="site-wrap fs-years">
        {years.map(([a, b], i) => (
          <li key={a} className={year === i ? "on" : ""}><b>{a}</b>{b}</li>
        ))}
      </ol>
    </div>
  );
}
