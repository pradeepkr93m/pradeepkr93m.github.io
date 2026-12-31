"use client";

import { useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import type { ReactNode } from "react";

const SPRING = { stiffness: 180, damping: 22 };

/** Leans a few degrees toward a mouse pointer. Touch and reduced-motion users get a still card. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [2.5, -2.5]), SPRING);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-2.5, 2.5]), SPRING);
  return (
    <m.article
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </m.article>
  );
}
