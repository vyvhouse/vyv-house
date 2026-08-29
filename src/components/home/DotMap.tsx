const CONTINENTS: number[][][] = [
  // North America
  [[7, 20], [16, 14], [24, 16], [30, 22], [31, 30], [26, 38], [20, 42], [15, 38], [11, 42], [7, 34], [5, 26]],
  // Greenland
  [[32, 10], [38, 8], [40, 14], [36, 18], [32, 16]],
  // South America
  [[20, 46], [28, 44], [32, 50], [30, 64], [27, 78], [23, 82], [19, 70], [18, 54]],
  // Europe
  [[44, 18], [52, 16], [56, 20], [54, 30], [48, 32], [44, 26]],
  // Africa
  [[45, 36], [56, 34], [60, 44], [57, 64], [51, 74], [46, 70], [43, 52]],
  // Asia
  [[56, 16], [70, 12], [84, 14], [90, 22], [88, 34], [80, 40], [70, 44], [62, 42], [56, 34], [54, 24]],
  // Southeast Asia
  [[72, 46], [80, 44], [84, 50], [78, 52]],
  // Australia
  [[74, 58], [86, 56], [90, 62], [86, 70], [76, 68]],
  // Japan
  [[86, 30], [89, 28], [90, 34], [87, 36]],
];

function pointInPoly(x: number, y: number, poly: number[][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

const COLS = 84;
const ROWS = 40;

const dots = Array.from({ length: ROWS }, (_, row) => {
  const y = ((row + 0.5) / ROWS) * 88;
  return Array.from({ length: COLS }, (_, col) => {
    const x = ((col + 0.5) / COLS) * 100;
    return CONTINENTS.some((poly) => pointInPoly(x, y, poly))
      ? { x, y: y * (50 / 88), r: 0.42 }
      : null;
  }).filter((dot): dot is { x: number; y: number; r: number } => dot !== null);
}).flat();

export function DotMap() {
  return (
    <svg className="dot-map" viewBox="0 0 100 50" role="img" aria-label="Dot map of the world">
      {dots.map((dot) => (
        <circle key={`${dot.x.toFixed(2)}-${dot.y.toFixed(2)}`} cx={dot.x} cy={dot.y} r={dot.r} />
      ))}
      <circle className="dot-map-seoul" cx="85.3" cy="14.6" r="0.85" />
    </svg>
  );
}
