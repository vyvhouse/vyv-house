import { seoulDotPosition, worldDotCols, worldDotGrid, worldDotRows } from "@/data/worldDots";

const CELL = 10;
const WIDTH = worldDotCols * CELL;
const HEIGHT = worldDotRows * CELL;

// Every dot is a zero-length subpath: with a round linecap each one paints as a
// circle, so the whole map is a single path instead of ~1,600 nodes.
const landPath = worldDotGrid
  .flatMap((row, rowIndex) =>
    [...row].map((cell, colIndex) =>
      cell === "#" ? `M${colIndex * CELL + CELL / 2} ${rowIndex * CELL + CELL / 2}h0` : "",
    ),
  )
  .join("");

const markX = seoulDotPosition.col * CELL + CELL / 2;
const markY = seoulDotPosition.row * CELL + CELL / 2;

export function WorldDotMap({ label }: { label: string }) {
  return (
    <div className="dot-map">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
        <path className="dot-map-land" d={landPath} />
        <g className="dot-map-mark" aria-hidden="true">
          <circle cx={markX} cy={markY} r={2.4} />
          <circle cx={markX} cy={markY} r={9} />
          <path
            d={`M${markX} ${markY - 15}v4M${markX} ${markY + 11}v4M${markX - 15} ${markY}h4M${markX + 11} ${markY}h4`}
          />
        </g>
      </svg>
      <span
        className="dot-map-label meta"
        style={{ left: `${(markX / WIDTH) * 100}%`, top: `${(markY / HEIGHT) * 100}%` }}
        aria-hidden="true"
      >
        {label}
      </span>
    </div>
  );
}
