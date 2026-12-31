"use client";

import { useMotionValue, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useState } from "react";

const SPRING = { stiffness: 420, damping: 34, mass: 0.6 };

/** A thin ring that trails the normal pointer and opens up over anything clickable. */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);
  const [over, setOver] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(e.pointerType === "mouse");
      setOver(!!(e.target as Element).closest?.("a, button, input, textarea"));
    };
    const leave = () => setShown(false);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <m.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[60]">
      <m.div
        animate={{ scale: over ? 1.7 : 1, opacity: shown ? (over ? 0.9 : 0.5) : 0 }}
        transition={{ duration: 0.2 }}
        className="-mt-4 -ml-4 size-8 rounded-full border border-mint"
      />
    </m.div>
  );
}
