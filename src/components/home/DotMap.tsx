function globeDots() {
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];
  const rows = 26;
  const width = 1200;
  const height = 420;
  const cx = width / 2;
  const cy = height / 2 + 10;
  const radius = 188;

  for (let i = 0; i < rows; i += 1) {
    const lat = (i / (rows - 1) - 0.5) * Math.PI;
    const count = Math.max(8, Math.round(Math.cos(lat) * 44));
    for (let j = 0; j < count; j += 1) {
      const lon = (j / count) * Math.PI * 2 - 0.55;
      const x = Math.cos(lat) * Math.sin(lon);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon);
      if (z < -0.08) continue;
      dots.push({
        cx: cx + x * radius,
        cy: cy + y * radius,
        r: z > 0.55 ? 1.35 : 1.05,
        o: 0.22 + z * 0.62,
      });
    }
  }

  return dots;
}

const dots = globeDots();

export function DotMap() {
  return (
    <div className="dot-map" aria-hidden="true">
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid meet">
        {dots.map((dot, index) => (
          <circle
            key={`${dot.cx}-${dot.cy}-${index}`}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="#f3f3f3"
            opacity={dot.o}
          />
        ))}
      </svg>
    </div>
  );
}
