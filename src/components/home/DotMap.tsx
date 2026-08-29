const LANDMASSES = [
  [20, 30, 14, 11],
  [18, 48, 7, 12],
  [47, 28, 11, 8],
  [50, 50, 13, 16],
  [70, 32, 20, 13],
  [82, 62, 8, 6],
  [18, 72, 5, 4],
] as const;

function isLand(x: number, y: number) {
  return LANDMASSES.some(([cx, cy, rx, ry]) => {
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    return dx * dx + dy * dy <= 1;
  });
}

const COLS = 72;
const ROWS = 36;

const dots = Array.from({ length: ROWS }, (_, row) => {
  const y = ((row + 0.5) / ROWS) * 100;
  return Array.from({ length: COLS }, (_, col) => {
    const x = ((col + 0.5) / COLS) * 100;
    return isLand(x, y) ? { x, y, r: row % 2 === 0 ? 0.55 : 0.48 } : null;
  }).filter((dot): dot is { x: number; y: number; r: number } => dot !== null);
}).flat();

export function DotMap() {
  return (
    <svg className="dot-map" viewBox="0 0 100 50" role="img" aria-label="Dot map of the world">
      {dots.map((dot) => (
        <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y * 0.5} r={dot.r} />
      ))}
    </svg>
  );
}
