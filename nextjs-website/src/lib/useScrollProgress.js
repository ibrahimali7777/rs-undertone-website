import { useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/** Smooth value from 0 to 1 while an element scrolls by. It never goes back when you scroll up again. */
export default function useScrollProgress(ref, offset, spring) {
  const furthest = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const onlyForward = useTransform(scrollYProgress, (value) => (furthest.current = Math.max(furthest.current, value)));
  return useSpring(onlyForward, spring);
}
