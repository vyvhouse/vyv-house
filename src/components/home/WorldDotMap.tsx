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
const TICK_REACH = 15;

// Offset in the map's own coordinate space, so the label clears the compass
// tick at every width instead of only at one.
const labelLeft = ((markX + TICK_REACH + 6) / WIDTH) * 100;
const labelTop = (markY / HEIGHT) * 100;

export function WorldDotMap({ label }: { label: string }) {
  return (
    <div className="dot-map">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
        <path className="dot-map-land" d={landPath} />
        <g className="dot-map-mark" aria-hidden="true">
          <circle cx={markX} cy={markY} r={2.4} />
          <circle cx={markX} cy={markY} r={9} />
          <path
            d={`M${markX} ${markY - TICK_REACH}v4M${markX} ${markY + TICK_REACH - 4}v4M${markX - TICK_REACH} ${markY}h4M${markX + TICK_REACH - 4} ${markY}h4`}
          />
        </g>
      </svg>
      <span
        className="dot-map-label meta"
        style={{ left: `${labelLeft}%`, top: `${labelTop}%` }}
        aria-hidden="true"
      >
        {label}
      </span>
    </div>
  );
}
