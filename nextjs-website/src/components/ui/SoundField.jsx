"use client";

import { useEffect, useRef } from "react";
import { animateCanvas } from "@/lib/canvas";

const STEP = 15; // distance between two columns of bars

function random(x, y) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** Smooth clouds of values between 0 and 1. */
function noise(x, y) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const dx = x - left;
  const dy = y - top;
  const u = dx * dx * (3 - 2 * dx);
  const v = dy * dy * (3 - 2 * dy);
  const a = random(left, top);
  const b = random(left + 1, top);
  const c = random(left, top + 1);
  const d = random(left + 1, top + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function smoothstep(from, to, value) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/**
 * Field of small sound bars behind the page titles and in the footer. The bars wave slowly and light up near the mouse.
 * `clear` is the part in the middle that stays empty for the text, `flip` turns the field upside down (footer) and
 * below a width of `sidesFrom` the bars sit above the text instead of beside it.
 */
export default function SoundField({ clear = 0.62, flip = false, sidesFrom = 1000, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    return animateCanvas(
      canvasRef.current,
      (context, { width, height, seconds, pointer }) => {
        const time = seconds * 0.8;
        const rowHeight = STEP * 1.55;
        const barWidth = STEP * 0.2;
        const narrow = width < sidesFrom;

        for (let row = 0; row < Math.ceil(height / rowHeight); row++) {
          const y = row * rowHeight + rowHeight / 2;
          const depth = flip ? 1 - y / height : y / height;
          const fadeIn = smoothstep(0.02, 0.2, depth);
          const horizon = smoothstep(0.82, 0.97, depth);

          for (let column = 0; column < Math.ceil(width / STEP); column++) {
            const x = column * STEP + STEP / 2;
            const dx = (x / width - 0.5) / (narrow ? 0.5 : Math.max(0.1, clear * 0.62));
            const dy = (depth - 0.44) / 0.4;
            let sides = smoothstep(0.85, 1.45, Math.hypot(dx, dy));
            if (narrow) sides = flip ? 0 : (1 - smoothstep(0.12, 0.19, depth)) * 0.7;

            const cloud = smoothstep(0.3, 0.6, noise(column * 0.085 + 3.1, row * 0.13 + 7.7) + sides * 0.2 - 0.04);
            let strength = Math.max(sides * (0.3 + 0.7 * cloud), horizon * (0.45 + 0.55 * cloud)) * fadeIn;
            let level =
              (0.3 + 0.7 * noise(column * 0.16 - time * 0.35, row * 0.31 + time * 0.05)) *
              (0.5 + 0.5 * Math.sin(column * 0.42 - time * 1.7 + noise(column * 0.21, row * 0.23) * 6.28));

            if (pointer.strength > 0.01) {
              const distance = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
              const room = Math.max(0.16, Math.min(1, Math.max(sides, horizon) * 1.6));
              const glow = Math.exp(-distance / 22500) * pointer.strength * room;
              strength = Math.min(1, strength + glow * 0.6);
              level = Math.min(1, level + glow * 0.6);
            }
            if (strength < 0.03) continue;

            const barHeight = rowHeight * (0.2 + 0.72 * level);
            context.globalAlpha = Math.min(1, strength * (0.34 + 0.9 * level));
            context.fillStyle = level > 0.62 && strength > 0.5 ? "#ffffff" : "#7fb2ff";
            context.beginPath();
            context.roundRect(x - barWidth / 2, y - barHeight / 2, barWidth, barHeight, barWidth / 2);
            context.fill();
          }
        }
        context.globalAlpha = 1;
      },
      { pointerEase: 5 },
    );
  }, [clear, flip, sidesFrom]);

  return (
    <canvas ref={canvasRef} className={`pointer-events-none absolute size-full ${className}`} aria-hidden="true" />
  );
}
