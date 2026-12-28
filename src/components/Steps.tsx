/**
 * Stepped edges where a photo meets a flat colour. Both take the colour from --step on a parent.
 */

/** Along the bottom of a photo. `heights`: one digit (0 to 4 squares) per column. */
export function StepEdge({ heights }: { heights: string }) {
  return (
    <svg className="step-edge" viewBox="0 0 40 4" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      {[...heights].map((h, x) => (
        <rect key={x} x={x - 0.02} y={4 - Number(h)} width={1.04} height={Number(h) + 1.2} />
      ))}
    </svg>
  );
}

const SEAM = [4, 3, 3, 2, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 2, 1, 1, 0, 1, 0, 0];

/** Down the right side of a photo. */
export function StepSeam() {
  return (
    <svg className="step-seam" viewBox="0 0 4 24" aria-hidden="true">
      {SEAM.map((w, y) => (
        <rect key={y} x={4 - w} y={y - 0.02} width={w + 0.1} height={1.04} />
      ))}
    </svg>
  );
}
