"use client";

import { useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/canvas";
import { withAlpha } from "@/lib/color";

const GAP = 14;
const masks = {
  left: "linear-gradient(to left, #000 25%, transparent)",
  top: "linear-gradient(to top, #000 25%, transparent)",
};

/** Moving sound levels made of short bars. `fade` is the side where the drawing disappears. */
export default function PatternField({ color, highlight, fade }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    return animateCanvas(canvasRef.current, (context, { width, height, seconds, pointer }) => {
      const time = 4 + seconds * 0.6;
      const rows = Math.max(1, Math.ceil(height / GAP));

      for (let column = 0; column < Math.ceil(width / GAP); column++) {
        const x = column * GAP + GAP / 2;
        let level =
          0.42 +
          0.26 * Math.sin(column * 0.37 + time * 0.9) +
          0.2 * Math.sin(column * 0.11 - time * 0.55 + 1.7) +
          0.1 * Math.sin(column * 1.3 + time * 1.6);
        const near = 1 - Math.abs(x - pointer.x) / 170;
        if (near > 0) level += near * near * 0.45 * pointer.strength;
        level = Math.max(0.06, Math.min(1, level));

        for (let row = 0; row < rows; row++) {
          const y = height - (row + 0.5) * GAP;
          const position = (row + 0.5) / rows;
          const on = position <= level;
          let shade = color;
          let alpha = on ? 0.16 + (position / level) * 0.42 : 0.07;
          if (on && position > level - 1.1 / rows) {
            shade = highlight;
            alpha = 0.95;
          }
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          if (pointer.strength > 0.01 && distance < 120) {
            alpha = Math.min(1, alpha + (1 - distance / 120) * 0.45 * pointer.strength);
            if (on) shade = highlight;
          }
          context.fillStyle = withAlpha(shade, alpha);
          context.beginPath();
          context.roundRect(x - 1, y - 3.5, 2, 7, 1);
          context.fill();
        }
      }
    });
  }, [color, highlight]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none block size-full"
      style={{ maskImage: masks[fade] }}
      aria-hidden="true"
    />
  );
}
