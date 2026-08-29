"use client";

import { useMemo } from "react";

export function DotMatrixWorld() {
  // Generate coordinates for a world map dot matrix
  const dots = useMemo(() => {
    const points: Array<{ x: number; y: number; opacity: number }> = [];
    const rows = 42;
    const cols = 96;

    // Approximate continent boundaries for world projection (normalized 0 to 1)
    const isLand = (u: number, v: number) => {
      // u: 0 (West) to 1 (East), v: 0 (North) to 1 (South)
      
      // North America
      if (u > 0.12 && u < 0.32 && v > 0.18 && v < 0.48) {
        if (u < 0.28 || v > 0.25) return true;
      }
      // Central America
      if (u > 0.18 && u < 0.28 && v >= 0.48 && v < 0.58) return true;
      // South America
      if (u > 0.25 && u < 0.38 && v >= 0.52 && v < 0.86) {
        if (u < 0.35 || v < 0.72) return true;
      }
      // Europe
      if (u > 0.46 && u < 0.58 && v > 0.16 && v < 0.38) return true;
      // Africa
      if (u > 0.44 && u < 0.62 && v >= 0.38 && v < 0.78) {
        if (u > 0.47 || v < 0.6) return true;
      }
      // Asia
      if (u >= 0.58 && u < 0.88 && v > 0.15 && v < 0.58) {
        // India
        if (u > 0.64 && u < 0.72 && v > 0.42 && v < 0.6) return true;
        // East Asia / Korea / Japan
        if (u > 0.75 && u < 0.86 && v > 0.25 && v < 0.48) return true;
        // Russia / Siberia / Central Asia
        if (v <= 0.45) return true;
        return true;
      }
      // Southeast Asia
      if (u > 0.72 && u < 0.86 && v >= 0.5 && v < 0.68) return true;
      // Australia
      if (u > 0.78 && u < 0.92 && v >= 0.65 && v < 0.88) return true;
      // Japan / Korea archipelago boost
      if (u > 0.80 && u < 0.86 && v > 0.30 && v < 0.42) return true;
      // UK / Iceland
      if (u > 0.43 && u < 0.48 && v > 0.18 && v < 0.3) return true;
      // Greenland
      if (u > 0.32 && u < 0.42 && v > 0.10 && v < 0.22) return true;

      return false;
    };

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const v = r / rows;
        const land = isLand(u, v);
        
        // Base grid dots vs land density dots
        if (land) {
          // Highlight Seoul coordinate area (approx u = 0.81, v = 0.37)
          const isSeoul = Math.abs(u - 0.81) < 0.02 && Math.abs(v - 0.37) < 0.025;
          points.push({
            x: (c / (cols - 1)) * 100,
            y: (r / (rows - 1)) * 100,
            opacity: isSeoul ? 1.0 : 0.68,
          });
        } else if ((r + c) % 3 === 0) {
          // Sparse background grid points for technical blueprint atmosphere
          points.push({
            x: (c / (cols - 1)) * 100,
            y: (r / (rows - 1)) * 100,
            opacity: 0.12,
          });
        }
      }
    }
    return points;
  }, []);

  return (
    <div className="relative w-full aspect-[21/9] min-h-[300px] max-h-[460px] flex items-center justify-center p-6 select-none pointer-events-none">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="seoulPulse" cx="81%" cy="37%" r="20%">
            <stop offset="0%" stopColor="#98ff38" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#98ff38" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Seoul signal pulse area */}
        <circle cx="81" cy="37" r="8" fill="url(#seoulPulse)" />

        {/* Lat/Long hairline grid lines */}
        <line x1="0" y1="37" x2="100" y2="37" stroke="#212121" strokeWidth="0.3" strokeDasharray="1,2" />
        <line x1="81" y1="0" x2="81" y2="100" stroke="#212121" strokeWidth="0.3" strokeDasharray="1,2" />

        {dots.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={pt.opacity > 0.8 ? 0.7 : pt.opacity > 0.3 ? 0.45 : 0.25}
            fill={pt.opacity > 0.8 ? "#98ff38" : "#f3f3f3"}
            opacity={pt.opacity}
          />
        ))}

        {/* Technical crosshairs over Seoul marker */}
        <circle cx="81" cy="37" r="1.6" fill="none" stroke="#6f6759" strokeWidth="0.4" />
        <circle cx="81" cy="37" r="0.6" fill="#98ff38" />
      </svg>

      {/* Floating telemetry labels in Input/Mono */}
      <div className="absolute top-4 left-6 font-mono text-[11px] text-[#6f6759] tracking-wider uppercase flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 bg-[#6f6759] rounded-none"></span>
        <span>GRID_REF / 37.5665° N, 126.9780° E (SEOUL)</span>
      </div>
      <div className="absolute bottom-4 right-6 font-mono text-[10px] text-[#9c9c9c] tracking-widest uppercase">
        <span>GLOBAL BUILDER RESIDENCY MATRIX</span>
      </div>
    </div>
  );
}
