/**
 * Runs an animated drawing on a canvas. It only draws while the canvas is on screen, stays sharp on every display and
 * follows size changes. Returns a function that stops everything.
 *
 * draw(context, { width, height, seconds, step, pointer })
 *   seconds: running time · step: time since the last picture · pointer: { x, y, strength } of the mouse
 */
export function animateCanvas(canvas, draw, { pointerEase = 8 } = {}) {
  const context = canvas.getContext("2d");
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const pointer = { x: -999, y: -999, strength: 0, target: 0 };
  let width = 1;
  let height = 1;
  let frame = 0;
  let last = 0;
  let seconds = 0;

  function paint(step) {
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, height);
    draw(context, { width, height, seconds, step, pointer });
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = Math.max(1, canvas.clientWidth || box.width);
    height = Math.max(1, canvas.clientHeight || box.height);
    canvas.width = Math.ceil(width * scale);
    canvas.height = Math.ceil(height * scale);
    paint(0);
  }
  function tick(now) {
    const step = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    seconds += step;
    pointer.strength += (pointer.target - pointer.strength) * Math.min(1, step * pointerEase);
    paint(step);
    frame = requestAnimationFrame(tick);
  }
  function onPointerMove(event) {
    if (!frame || event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height;
    if (inside) Object.assign(pointer, { x, y });
    pointer.target = inside ? 1 : 0;
  }

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  const screenObserver = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  });
  screenObserver.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  return () => {
    sizeObserver.disconnect();
    screenObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    cancelAnimationFrame(frame);
  };
}
