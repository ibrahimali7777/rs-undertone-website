"use client";

import { useEffect, useRef } from "react";
import { blues, withAlpha } from "@/lib/color";

const GAP = 5;
const clamp = (value) => Math.min(1, Math.max(0, value));

/** Fills a button with small moving dots while the mouse is on it. The dots start at the mouse and avoid the text. */
export default function DotHover() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const canvas = canvasRef.current;
    const button = canvas.closest("a, button");
    const context = canvas.getContext("2d");
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    let frame = 0;
    let strength = 0;
    let target = 0;
    let started = 0;
    let origin = 0.5;
    let size;
    let label;

    function measure() {
      size = canvas.getBoundingClientRect();
      const text = button.querySelector("[data-label]").getBoundingClientRect();
      label = { left: text.left - size.left, top: text.top - size.top, width: text.width, height: text.height };
      canvas.width = Math.ceil(size.width * scale);
      canvas.height = Math.ceil(size.height * scale);
    }

    function draw(now) {
      const { width, height } = size;
      const time = (now - started) / 1000;
      strength += (target - strength) * 0.16;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      if (!target && strength < 0.01) {
        frame = 0;
        return;
      }

      const shift = (time * 60) % width;
      const gradient = context.createLinearGradient(shift - width, 0, shift + width, 0);
      const stops = blues.length * 2;
      for (let i = 0; i <= stops; i++) gradient.addColorStop(i / stops, withAlpha(blues[i % blues.length], 0.9));
      context.fillStyle = gradient;
      context.globalAlpha = 0.5;
      context.beginPath();

      const columns = Math.ceil(width / GAP) + 1;
      const rows = Math.ceil(height / GAP) + 1;
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const x = (width - (columns - 1) * GAP) / 2 + column * GAP;
          const y = (height - (rows - 1) * GAP) / 2 + row * GAP;
          const spread = clamp((time * 2.6 - Math.abs(x / width - origin)) * 4);
          if (!spread) continue;
          const dx = Math.max(label.left - x, 0, x - (label.left + label.width));
          const dy = Math.max(label.top - y, 0, y - (label.top + label.height));
          const awayFromText = 0.3 + 0.7 * clamp((Math.hypot(dx, dy) - 2) / 10);
          const wave = 0.5 + 0.5 * Math.sin((x / width) * 8 - time * 5 + (y / height) * 3);
          const radius = 1.2 * strength * spread * awayFromText * (0.45 + 0.55 * wave);
          if (radius < 0.2) continue;
          context.moveTo(x + radius, y);
          context.arc(x, y, radius, 0, 6.283);
        }
      }
      context.fill();
      frame = requestAnimationFrame(draw);
    }

    function enter(event) {
      measure();
      origin = clamp((event.clientX - size.left) / size.width);
      target = 1;
      started = performance.now();
      frame ||= requestAnimationFrame(draw);
    }
    function leave() {
      target = 0;
    }
    button.addEventListener("mouseenter", enter);
    button.addEventListener("mouseleave", leave);
    return () => {
      button.removeEventListener("mouseenter", enter);
      button.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />;
}
