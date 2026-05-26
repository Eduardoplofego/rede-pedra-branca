"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type StatProps = {
  to: number;
  suffix?: string;
  label: string;
};

export function Stat({ to, suffix = "", label }: StatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <div ref={ref} className="flex flex-col gap-3">
      <div className="font-display text-[64px] leading-none tracking-tight md:text-[88px]">
        {value}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted">
        {label}
      </div>
    </div>
  );
}
