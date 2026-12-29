import type { CSSProperties } from "react";

const heights = [62, 84, 100, 78, 91, 58, 96, 73, 88, 66, 99, 80, 60, 93, 71, 86];

/** The next section reaching up into this one. `color` is the next section's ground. */
export function Fingers({ color }: { color: string }) {
  return (
    <div className="fingers" style={{ color }} aria-hidden="true">
      {heights.map((h, i) => (
        <i key={i} style={{ "--h": `${h}%`, "--d": `${(i * 0.37) % 2.1}s` } as CSSProperties} />
      ))}
    </div>
  );
}

/** Covers the screen on arrival, then lets go. */
export function Curtain() {
  return (
    <div className="curtain" aria-hidden="true">
      {[3, 0, 5, 1, 4, 2, 6].map((order, i) => (
        <i key={i} style={{ "--d": `${0.35 + order * 0.07}s` } as CSSProperties} />
      ))}
    </div>
  );
}
