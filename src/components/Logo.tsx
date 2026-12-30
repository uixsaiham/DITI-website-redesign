import { useId } from "react";

/** The squares breaking off the corner of the D */
const squares = [
  { x: 10.8, y: 0, s: 2.2, accent: false },
  { x: 0, y: 3.2, s: 3.3, accent: false },
  { x: 10.7, y: 5.7, s: 4.2, accent: true },
  { x: 5.7, y: 6.7, s: 2.4, accent: false },
  { x: 2.2, y: 10, s: 2.9, accent: false },
  { x: 7.3, y: 11.3, s: 2.7, accent: false },
  { x: 10.8, y: 14.8, s: 4.1, accent: true },
  { x: 4.7, y: 15.6, s: 2.7, accent: true },
  { x: 10.4, y: 21, s: 2.9, accent: true },
];

/**
 * DITI symbol: rising bars, a T and an i standing inside a large D, with squares breaking off its corner.
 * Redrawn from the client's logo in the brand colours. Colours and motion are under .logo in globals.css.
 * Keep public/logo-mark.svg and src/app/icon.svg in step.
 */
export default function Logo({ size = 64 }: { size?: number }) {
  const sweep = useId();
  return (
    <svg className="logo" viewBox="0 0 58 67.2" width={(size / 67.2) * 58} height={size} aria-hidden="true">
      {/* A thick line that follows the curve uncovers the D as it is drawn */}
      <mask id={sweep} maskUnits="userSpaceOnUse" x="0" y="0" width="58" height="67.2">
        <path className="logo-sweep" pathLength={1} d="M16.7 9.95H31.4A23.25 23.25 0 0 1 35.7 56.05" />
      </mask>
      <path className="logo-ink logo-bar" d="M5.5 45.5L12.7 41.1L12.7 61.8L5.5 58.1z" />
      <path className="logo-accent logo-bar" d="M15.1 35.1L22.9 30.1L22.9 67.2L15.1 63.2z" />
      <path className="logo-ink logo-bar" d="M17.9 20L31.6 20L31.6 63.9L25.3 67.2L25.3 26.7L17.9 26.7z" />
      <path className="logo-accent logo-bar" d="M33.8 21.8L40.5 21.8L40.5 25.9L33.8 29.3zM33.8 32.4L40.5 29.1L40.5 59.3L33.8 62.7z" />
      <path className="logo-ink" mask={`url(#${sweep})`} d="M17.9 6.7H31.4A26.5 26.5 0 0 1 43 57V49.5A20 20 0 0 0 31.4 13.2H17.9z" />
      {squares.map((q, n) => (
        <rect key={n} className={q.accent ? "logo-accent" : "logo-ink"} x={q.x} y={q.y} width={q.s} height={q.s} style={{ animationDelay: `${(1.3 + (8 - n) * 0.12).toFixed(2)}s` }} />
      ))}
    </svg>
  );
}

/** "DITI" lettering drawn to match: the D has the same round curve as the symbol, and the last I has a square accent dot. */
export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="0 0 33 12" width={77} height={28} aria-hidden="true">
      <path className="logo-accent" d="M29.8 0H33v3.2h-3.2z" />
      <path
        className="logo-ink"
        d="M0 0h6a6 6 0 0 1 0 12H0zM3.2 3.2v5.6H6a2.8 2.8 0 0 0 0-5.6zM13.4 0h3.2v12h-3.2zM18 0h10.4v3.2h-3.6V12h-3.2V3.2H18zM29.8 4.2H33V12h-3.2z"
      />
    </svg>
  );
}
