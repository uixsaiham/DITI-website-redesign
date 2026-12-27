/**
 * DITI mark drawn in squares, matching the pixel window in the hero: bars rising into a D,
 * with loose squares breaking off its corner. # = ink, b = accent (see .logo in globals.css).
 * Its height should be a multiple of 12px so every square stays sharp.
 * Proposal: replace with the official artwork when available. Keep public/logo-mark.svg and src/app/icon.svg in step.
 */
const map = [
  "..#...#####..",
  "#...b#######.",
  "..b..##..####",
  ".#.b.##....##",
  ".....##....##",
  "...b.##..b.##",
  "..bb.##.bb.##",
  "..bb.##.bb.##",
  "#.bb.##.bb.##",
  "#.bb.##.bb###",
  "#.bb.#######.",
  "#.bb.######..",
];

/** One path per colour: each run of equal squares becomes a rectangle */
const path = (ink: string) =>
  map.flatMap((row, y) => [...row.matchAll(new RegExp(`${ink}+`, "g"))].map((r) => `M${r.index} ${y}h${r[0].length}v1h-${r[0].length}z`)).join("");
const main = path("#");
const accent = path("b");

export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="0 0 13 12" width={(size / 12) * 13} height={size} shapeRendering="crispEdges" aria-hidden="true">
      <path className="logo-ink" d={main} />
      <path className="logo-accent" d={accent} />
    </svg>
  );
}
