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

/** One square per cell. A wave of shrinking squares crosses them from bottom left to top right (.logo rect in globals.css). */
const squares = map.flatMap((row, y) =>
  [...row].flatMap((c, x) => (c === "." ? [] : [{ x, y, accent: c === "b", delay: ((x + (11 - y) * 0.55) * 0.16).toFixed(2) }])),
);

export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="0 0 13 12" width={(size / 12) * 13} height={size} aria-hidden="true">
      {/* Squares are a touch larger than a cell so no seams show between them at rest */}
      {squares.map((q) => (
        <rect
          key={`${q.x},${q.y}`}
          className={q.accent ? "logo-accent" : "logo-ink"}
          x={q.x - 0.05}
          y={q.y - 0.05}
          width={1.1}
          height={1.1}
          style={{ animationDelay: `${q.delay}s` }}
        />
      ))}
    </svg>
  );
}

/** "DITI" lettering drawn to match: stairs climb inside the D to one accent square, repeated as the dot on the last I. */
export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="0 0 33 12" width={77} height={28} aria-hidden="true">
      <path className="logo-accent" d="M7 2.8h2.2v2.4H7zM29.8 0H33v3.2h-3.2z" />
      <path
        className="logo-ink"
        d="M0 0h9v1h2v2h1v6h-1v2H9v1H0zM3 3v6h2V7h2V5h2V3zM13.4 0h3.2v12h-3.2zM18 0h10.4v3.2h-3.6V12h-3.2V3.2H18zM29.8 4.2H33V12h-3.2z"
      />
    </svg>
  );
}
