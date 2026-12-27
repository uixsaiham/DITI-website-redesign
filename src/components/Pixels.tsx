import { useId } from "react";

/**
 * DITI pixel edge: the squares from the logo, breaking up the edge of a photo.
 * Each map is a small grid: # = page colour (--px-bg), b = brand blue, l = light blue, . = photo.
 */
const maps = {
  /** Staircase climbing out of the bottom-right corner */
  stairs: [
    ".........b",
    ".......l.#",
    "........##",
    ".....#.###",
    "...b..####",
    ".....#####",
    ".#.#######",
  ],
  /** Loose squares scattering in from the top-right corner */
  scatter: [
    "..#.######",
    "....b#####",
    "..l...####",
    ".....#.b##",
    "........##",
    "......l..#",
    ".........b",
  ],
  /** Large skyline blocks along the whole bottom edge (repeats) */
  skyline: [
    "......b.........",
    "#.........l...#.",
    "#.#..#....#..##b",
    "###.###.b.##.###",
  ],
  /** Broken right-hand edge of a solid block, six squares tall (header bar) */
  edge: [
    "####",
    "###b",
    "###.",
    "##..",
    "#.l.",
    "#...",
  ],
} as const;

const fill = { "#": "var(--px-bg)", b: "var(--brand)", l: "var(--brand-light)" } as const;

export default function Pixels({ map, cell = 24, flip = false }: { map: keyof typeof maps; cell?: number; flip?: boolean }) {
  const id = useId();
  const rows = maps[map];
  const w = rows[0].length * cell;
  const h = rows.length * cell;
  const squares = rows.flatMap((row, y) =>
    [...row].map((c, x) =>
      c === "." ? null : (
        // the extra pixel hides hairlines between neighbouring squares
        <rect key={`${x}-${y}`} x={x * cell} y={y * cell} width={cell + 1} height={cell + 1} shapeRendering="crispEdges" style={{ fill: fill[c as keyof typeof fill] }} />
      )
    )
  );

  if (map === "skyline") {
    return (
      <svg className="px px-skyline" width="100%" height={h} aria-hidden="true">
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
          {squares}
        </pattern>
        <rect width="100%" height={h} fill={`url(#${id})`} />
      </svg>
    );
  }
  return (
    <svg className={`px px-${map} ${flip ? "px-flip" : ""}`} width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {squares}
    </svg>
  );
}
