"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { duration, years } from "@/lib/dates";

/* These render at build time, then correct themselves in the browser, so they stay right between deploys. */

function useBrowserValue<T>(compute: () => T) {
  const [value, setValue] = useState(compute);
  useEffect(() => setValue(compute()), []); // eslint-disable-line react-hooks/exhaustive-deps
  return value;
}

export function Years({ since, decimals = 1 }: { since: string; decimals?: 0 | 1 }) {
  return <span suppressHydrationWarning>{useBrowserValue(() => years(since, decimals).toFixed(decimals))}</span>;
}

export function Duration({ start, end }: { start: string; end?: string }) {
  return <span suppressHydrationWarning>{useBrowserValue(() => duration(start, end))}</span>;
}

type FigureProps = { value: number | { yearsSince: string; decimals?: 0 | 1 }; prefix?: string; suffix?: string };

/** A figure that counts up once when scrolled to. The final number is always in the HTML. */
export function Figure({ value, prefix = "", suffix = "" }: FigureProps) {
  const decimals = typeof value === "number" ? 0 : (value.decimals ?? 1);
  const target = useBrowserValue(() => (typeof value === "number" ? value : years(value.yearsSince, decimals as 0 | 1)));
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced) return;
    const run = animate(target * 0.4, target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      },
    });
    return () => run.stop();
  }, [seen, reduced, target, decimals]);
  return (
    <span>
      {prefix}
      <span ref={ref} suppressHydrationWarning>{target.toFixed(decimals)}</span>
      {suffix}
    </span>
  );
}
