"use client";

import { useEffect, useRef, useState } from "react";
import { voiceNotes, voices } from "@/data/demos";
import { animateCanvas } from "@/lib/canvas";
import { withAlpha } from "@/lib/color";

const colors = ["#7db8ff", "#5ad1ff", "#a9b6ff", "#ffffff", "#4f86f7", "#8de3ff"];
const turns = [0, 2, 1, 4, 3]; // who talks after whom
const CARD_HEIGHT = 188;
const TURN = 6.2832;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/** Where everything stands: from top to bottom on phones, from left to right on wider screens. */
function getLayout(width, height) {
  const last = voices.length - 1;
  if (width < 620) {
    const card = { width: Math.min(300, width - 40), y: height - 28 - CARD_HEIGHT };
    card.x = (width - card.width) / 2;
    return {
      vertical: true,
      radius: 20,
      people: voices.map((_, i) => ({ x: 34 + ((width - 68) * i) / last, y: 108 })),
      core: { x: width / 2, y: Math.max(248, (108 + card.y) / 2), radius: 38 },
      card,
    };
  }
  const side = clamp(width * 0.07, 28, 84);
  const bottom = height - 44;
  const middle = (96 + bottom) / 2;
  const card = { width: clamp(width * 0.27, 210, 320), y: middle - CARD_HEIGHT / 2 };
  card.x = width - side - card.width;
  const start = side + 48;
  return {
    vertical: false,
    radius: 24,
    people: voices.map((_, i) => ({ x: side + 24, y: 96 + ((bottom - 96) * i) / last })),
    core: { x: start + (card.x - start) * 0.6, y: middle, radius: 46 },
    card,
  };
}

/** Point on a curve; t runs from 0 (start) to 1 (end). */
function curvePoint([x1, y1, x2, y2, x3, y3, x4, y4], t) {
  const s = 1 - t;
  const [a, b, c, d] = [s ** 3, 3 * s * s * t, 3 * s * t * t, t ** 3];
  return [a * x1 + b * x2 + c * x3 + d * x4, a * y1 + b * y2 + c * y3 + d * y4];
}

/** Everything that moves on the canvas. It keeps its own state between two pictures. */
function createDrawing({ getSpeaker, onTurn, showNotes }) {
  const stars = Array.from({ length: 80 }, (_, i) => {
    const a = Math.sin(i * 127.1) * 43758.5453;
    const b = Math.sin(i * 311.7) * 12543.123;
    return {
      x: a - Math.floor(a),
      y: b - Math.floor(b),
      size: 0.5 + ((i * 7) % 10) / 10,
      depth: 0.3 + ((i * 13) % 10) / 10,
    };
  });
  // Dots on their way from each person to the middle, and from the middle to the note
  const incoming = voices.map((_, i) =>
    [0.2 + ((i * 0.17) % 0.3), 0.62 + ((i * 0.11) % 0.25)].map((t) => ({ t, speed: 0.5 })),
  );
  const nextDot = voices.map((_, i) => i * 0.13);
  const outgoing = [
    { t: 0.3, color: colors[0] },
    { t: 0.7, color: colors[1] },
  ];
  let energy = 0.3;
  let arrived = 0;
  let written = 0; // how many lines of the note are done
  let rest = 0;
  let turnStart = 3;
  let turn = 0;

  return function draw(context, { width, height, seconds, step, pointer }) {
    const time = 3 + seconds;
    const layout = getLayout(width, height);
    const { core, vertical, radius } = layout;
    const pull = pointer.strength;

    const speaker = getSpeaker();
    energy *= Math.exp(-step * 1.6);
    if (speaker.hovered) turnStart = time;
    else if (time - turnStart > 2.6) {
      turnStart = time;
      onTurn(turns[++turn % turns.length]);
    }
    if (written >= voiceNotes.length && (rest += step) > 2.6) written = rest = 0;

    function circle(x, y, r) {
      context.beginPath();
      context.arc(x, y, r, 0, TURN);
    }
    function glowDot(x, y, r, color, alpha) {
      context.fillStyle = withAlpha(color, alpha * 0.16);
      circle(x, y, r * 3.2);
      context.fill();
      context.fillStyle = withAlpha(color, alpha);
      circle(x, y, r);
      context.fill();
    }
    /** The lines bend towards the mouse. */
    function bend(x, y) {
      const dx = pointer.x - x;
      const dy = pointer.y - y;
      const distance = Math.hypot(dx, dy);
      if (pull < 0.01 || distance > 200 || distance < 1) return [x, y];
      const force = ((1 - distance / 200) ** 2 * 34 * pull) / distance;
      return [x + dx * force, y + dy * force];
    }

    // Stars
    const shiftX = pull * (pointer.x - width / 2) * 0.03;
    const shiftY = pull * (pointer.y - height / 2) * 0.03;
    stars.forEach((star, i) => {
      const alpha = 0.12 + 0.4 * (0.5 + 0.5 * Math.sin(time * (0.6 + star.depth) + i * 1.7));
      context.fillStyle = `rgba(207, 232, 255, ${alpha})`;
      circle(star.x * width - shiftX * star.depth, star.y * height - shiftY * star.depth, star.size);
      context.fill();
    });

    // Glow in the middle
    const reach = core.radius * (3 + energy * 0.8);
    const glow = context.createRadialGradient(core.x, core.y, 0, core.x, core.y, reach);
    glow.addColorStop(0, `rgba(79, 134, 247, ${0.34 + energy * 0.25})`);
    glow.addColorStop(0.5, "rgba(90, 209, 255, 0.08)");
    glow.addColorStop(1, "rgba(90, 209, 255, 0)");
    context.fillStyle = glow;
    circle(core.x, core.y, reach);
    context.fill();

    // A line from every person to the middle
    context.lineCap = "round";
    layout.people.forEach((person, i) => {
      const color = colors[i];
      const talking = i === speaker.index;
      const offset = (i - (voices.length - 1) / 2) * 5;
      const sway = Math.sin(time * 0.8 + i * 1.3);
      let curve;
      if (vertical) {
        const from = person.y + radius + 4;
        const to = core.y - core.radius - 8;
        curve = [
          person.x,
          from,
          ...bend(person.x + sway * 8, from + (to - from) * 0.55),
          ...bend(core.x + offset + Math.cos(time * 0.6 + i) * 6, to - (to - from) * 0.5),
          core.x + offset,
          to,
        ];
      } else {
        const from = person.x + radius + 4;
        const to = core.x - core.radius - 8;
        curve = [
          from,
          person.y,
          ...bend(from + (to - from) * 0.5, person.y + sway * 10),
          ...bend(to - (to - from) * 0.5, core.y + offset + Math.cos(time * 0.6 + i) * 7),
          to,
          core.y + offset,
        ];
      }
      const [x1, y1, x2, y2, x3, y3, x4, y4] = curve;
      const gradient = context.createLinearGradient(x1, y1, x4, y4);
      gradient.addColorStop(0, withAlpha(color, talking ? 0.75 : 0.3));
      gradient.addColorStop(1, withAlpha(color, talking ? 0.35 : 0.08));
      context.strokeStyle = gradient;
      context.lineWidth = talking ? 2.2 : 1.3;
      context.beginPath();
      context.moveTo(x1, y1);
      context.bezierCurveTo(x2, y2, x3, y3, x4, y4);
      context.stroke();
      if (talking) {
        context.strokeStyle = withAlpha(color, 0.12);
        context.lineWidth = 8;
        context.stroke();
      }

      nextDot[i] -= step;
      if (nextDot[i] <= 0 && step > 0) {
        incoming[i].push({ t: 0, speed: talking ? 0.75 : 0.42 });
        nextDot[i] = talking ? 0.17 : 1.1 + ((i * 0.37) % 0.6);
      }
      incoming[i] = incoming[i].filter((dot) => {
        dot.t += step * dot.speed * (0.55 + dot.t * 0.9);
        if (dot.t >= 1) {
          energy = Math.min(1, energy + 0.12);
          if (++arrived % 2 === 0) outgoing.push({ t: 0, color });
          return false;
        }
        for (let tail = 5; tail >= 1; tail--) {
          const t = dot.t - tail * 0.012;
          if (t <= 0) continue;
          context.fillStyle = withAlpha(color, 0.42 * (1 - tail / 6));
          circle(...curvePoint(curve, t), 1.5);
          context.fill();
        }
        glowDot(...curvePoint(curve, dot.t), talking ? 2.4 : 1.8, color, Math.min(1, dot.t * 6));
        return true;
      });
    });

    // The wave from the middle to the note
    const from = (vertical ? core.y : core.x) + core.radius + 8;
    const to = (vertical ? layout.card.y : layout.card.x) - 8;
    const wavePoint = (t) => {
      const wave = Math.sin(t * Math.PI * 3 - time * 2.6) * 7 * Math.sin(t * Math.PI);
      const along = from + (to - from) * t;
      return vertical ? [core.x + wave, along] : [along, core.y + wave];
    };
    const waveColor = context.createLinearGradient(...wavePoint(0), ...wavePoint(1));
    waveColor.addColorStop(0, withAlpha(colors[4], 0.85));
    waveColor.addColorStop(0.5, withAlpha(colors[1], 0.85));
    waveColor.addColorStop(1, withAlpha(colors[3], 0.6));
    context.strokeStyle = waveColor;
    context.lineWidth = 2;
    context.beginPath();
    for (let i = 0; i <= 40; i++) context.lineTo(...wavePoint(i / 40));
    context.stroke();
    context.strokeStyle = withAlpha(colors[1], 0.1);
    context.lineWidth = 9;
    context.stroke();
    for (let i = outgoing.length - 1; i >= 0; i--) {
      const dot = outgoing[i];
      dot.t += step * 0.95;
      if (dot.t >= 1) {
        outgoing.splice(i, 1);
        written = Math.min(voiceNotes.length, written + 0.1);
      } else glowDot(...wavePoint(dot.t), 2.4, dot.color, 1);
    }

    // Three rings around the middle, each with a dot
    for (let i = 0; i < 3; i++) {
      const angle = time * (0.35 + i * 0.08) + (i * Math.PI) / 3;
      const ringWidth = core.radius * (1.32 + energy * 0.06);
      const ringHeight = core.radius * 0.58;
      context.strokeStyle = `rgba(125, 184, 255, ${0.28 + energy * 0.2})`;
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(core.x, core.y, ringWidth, ringHeight, angle, 0, TURN);
      context.stroke();
      const position = time * (1.1 + i * 0.3) + i * 2;
      const x = Math.cos(position) * ringWidth;
      const y = Math.sin(position) * ringHeight;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      glowDot(core.x + x * cos - y * sin, core.y + x * sin + y * cos, 1.8, colors[i], 0.95);
    }

    // The ball with the RS sound bars
    const ball = core.radius * 0.74;
    const ballColor = context.createRadialGradient(core.x, core.y - ball * 0.4, 0, core.x, core.y, ball);
    ballColor.addColorStop(0, "#1b3f96");
    ballColor.addColorStop(1, "#0a1f4d");
    context.fillStyle = ballColor;
    circle(core.x, core.y, ball);
    context.fill();
    context.strokeStyle = "rgba(207, 232, 255, 0.5)";
    context.lineWidth = 1.2;
    context.stroke();
    context.fillStyle = "#ffffff";
    [0.34, 0.72, 1, 0.62, 0.36].forEach((size, i) => {
      const beat = 0.55 + 0.45 * Math.sin(time * 5 + i * 1.1) * (0.4 + energy * 0.6) + energy * 0.25;
      const barHeight = Math.max(4, ball * 0.95 * size * beat);
      context.beginPath();
      context.roundRect(core.x + (i - 2) * 6.5 - 1.5, core.y - barHeight / 2, 3, barHeight, 1.5);
      context.fill();
    });

    showNotes(written);
  };
}

/** Many voices flow into RS and come out as one note. */
export default function VoiceFlow() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const linesRef = useRef([]);
  const hoveredRef = useRef(-1);
  const [layout, setLayout] = useState(() => getLayout(1040, 400));
  const [speaker, setSpeaker] = useState(0);
  const speakerRef = useRef(0);

  function speak(index) {
    speakerRef.current = index;
    setSpeaker(index);
  }

  useEffect(() => {
    const box = boxRef.current;
    const observer = new ResizeObserver(() => setLayout(getLayout(box.clientWidth, box.clientHeight)));
    observer.observe(box);

    /** Uncovers the note line by line. */
    function showNotes(written) {
      linesRef.current.forEach((line, i) => {
        if (!line) return; // the visitor is just leaving the page
        const done = clamp(written - i, 0, 1);
        const [text, placeholder] = line.querySelectorAll("[data-part]");
        text.style.clipPath = `inset(0 ${Math.round(100 - done * 100)}% 0 0)`;
        text.style.opacity = done > 0 ? 1 : 0;
        placeholder.style.opacity = 1 - done;
      });
    }
    const draw = createDrawing({
      getSpeaker: () => ({ index: speakerRef.current, hovered: hoveredRef.current >= 0 }),
      onTurn: speak,
      showNotes,
    });
    const stop = animateCanvas(canvasRef.current, draw, { pointerEase: 6 });
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  const { people, radius, card, vertical } = layout;
  return (
    <div ref={boxRef} className="relative size-full overflow-hidden">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />
      {people.map((person, i) => {
        const active = i === speaker;
        const color = colors[i];
        return (
          <div
            key={voices[i]}
            className={`absolute flex cursor-default items-center justify-center rounded-full border-[1.5px] font-mono tracking-[0.02em] text-white transition-[scale,box-shadow,background-color,border-color] duration-400 ease-out-soft select-none ${active ? "scale-110" : ""}`}
            style={{
              left: person.x - radius,
              top: person.y - radius,
              width: radius * 2,
              height: radius * 2,
              fontSize: vertical ? 11 : 12,
              backgroundColor: active ? withAlpha(color, 0.2) : "rgba(255, 255, 255, 0.06)",
              borderColor: withAlpha(color, active ? 1 : 0.55),
              boxShadow: active
                ? `0 0 0 6px ${withAlpha(color, 0.14)}, 0 0 28px ${withAlpha(color, 0.55)}`
                : "0 0 0 0 transparent, 0 0 0 0 transparent",
            }}
            onPointerEnter={() => {
              hoveredRef.current = i;
              speak(i);
            }}
            onPointerLeave={() => (hoveredRef.current = -1)}
          >
            {voices[i]}
          </div>
        );
      })}
      <div
        className="absolute flex flex-col gap-2.5 rounded-[18px] border border-white/16 bg-white/7 p-4.5 backdrop-blur-[10px]"
        style={{ left: card.x, top: card.y, width: card.width, height: CARD_HEIGHT }}
      >
        <p className="mb-1 flex h-5 items-center gap-2 text-[14px] font-semibold tracking-[-0.01em] text-white">
          <span className="size-2 rounded-full bg-cyan shadow-[0_0_10px_#5ad1ff]" />
          Meeting notes
        </p>
        {voiceNotes.map((note, i) => (
          <div key={note} ref={(line) => void (linesRef.current[i] = line)} className="relative h-5.5">
            <span className="absolute top-2 left-0 size-1.5 rounded-full" style={{ background: colors[i] }} />
            <span
              data-part="text"
              className="absolute top-0 right-0 left-4 truncate text-[14px] leading-[22px] text-frost opacity-0"
            >
              {note}
            </span>
            <span
              data-part="placeholder"
              className={`absolute top-1.75 left-4 h-2 rounded-sm bg-white/10 ${i % 2 ? "right-7" : "right-0"}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
