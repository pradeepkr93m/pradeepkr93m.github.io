"use client";

import { useEffect, useRef } from "react";
import { drawRosette, seedFrom } from "@/lib/rosette";

type Props = {
  /** The same text always draws the same pattern. */
  seed: string;
  lines?: number;
  /** Radii as a share of half the canvas size. */
  inner?: number;
  outer?: number;
  weight?: number;
  /** Turns slowly and leans toward the pointer. */
  animated?: boolean;
  className?: string;
};

export function Rosette({ seed, lines = 14, inner = 0.2, outer = 0.98, weight = 1, animated = false, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const s = seedFrom(seed);
    let size = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let lean = 0;
    let leanTarget = 0;
    let stroke: CanvasGradient | string = "";

    const paint = (time: number) => {
      if (!size) return;
      lean += (leanTarget - lean) * 0.06;
      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = stroke;
      drawRosette(ctx, size / 2, size / 2, {
        seed: s, lines, inner: (inner * size) / 2, outer: (outer * size) / 2,
        phase: animated ? time / 5200 + lean : 0,
        steps: size > 400 ? 300 : 180,
      });
    };
    const setup = () => {
      const box = canvas.clientWidth;
      if (!box) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      size = box;
      canvas.width = canvas.height = Math.round(box * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = weight;
      const css = getComputedStyle(document.documentElement);
      const g = ctx.createLinearGradient(0, 0, box, box);
      g.addColorStop(0.1, css.getPropertyValue("--lilac"));
      g.addColorStop(0.5, css.getPropertyValue("--rose"));
      g.addColorStop(0.9, css.getPropertyValue("--mint"));
      stroke = g;
      paint(last);
    };
    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (time - last < 32) return; // about 30 frames a second is enough for slow line work
      last = time;
      paint(time);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (animated && visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const onResize = new ResizeObserver(setup);
    const onTheme = new MutationObserver(setup);
    // Nothing is drawn until the pattern is close to the screen, which keeps page load light.
    const onView = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !size) {
          onResize.observe(canvas);
          onTheme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
          if (!animated) onView.disconnect();
        }
        update();
      },
      { rootMargin: "250px" },
    );
    const onPointer = (e: PointerEvent) => {
      leanTarget = (e.clientX / innerWidth - 0.5) * 1.6;
    };
    onView.observe(canvas);
    if (animated) {
      addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", update);
      reduced.addEventListener("change", update);
    }
    return () => {
      cancelAnimationFrame(frame);
      onResize.disconnect();
      onTheme.disconnect();
      onView.disconnect();
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, [seed, lines, inner, outer, weight, animated]);

  return <canvas ref={ref} aria-hidden className={`aspect-square ${className}`} />;
}
