/** DITI mark in the current brand colours. Approximation: replace with the official artwork when available. */
export default function Logo({ size = 42 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <g fill="var(--charcoal)">
        <path d="M6 14h8v8H6zM22 6h5v5h-5zM20 26h7v7h-7zM32 20h6v6h-6z" />
        <path d="M14 78 28 70V108L14 100ZM54 52 68 44V108L54 114Z" />
        <path d="M54 22H70A44 44 0 0 1 70 110V96A30 30 0 0 0 70 36H54Z" />
      </g>
      <g fill="var(--brand)">
        <path d="M34 34h9v9h-9zM22 40h7v7h-7zM36 52h6v6h-6z" />
        <path d="M34 66 48 58V114L34 106ZM74 60 86 54V98L74 104Z" />
      </g>
    </svg>
  );
}
