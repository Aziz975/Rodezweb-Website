import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { EASE } from "./shopifyFx";

// Fades and slides its children in when they scroll into view
export function Reveal({ children, delay = 0, x = 0, y = 40, scale = 1, as = "div", className = "", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Counts a value such as "+240%", "3.2x" or "-38%" up from zero when it scrolls into view
export function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [, prefix, num, suffix] = /^([^\d]*)([\d.]+)(.*)$/.exec(value) || [];
  const target = Number(num);
  const decimals = num?.includes(".") ? num.split(".")[1].length : 0;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduce || !num) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setShown(target * (1 - Math.pow(1 - t, 3))); // ease-out
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, num, target, duration]);

  if (!num) return value;
  const done = reduce || shown === target;
  return (
    <span ref={ref}>
      {prefix}
      {done ? num : shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}
