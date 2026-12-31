"use client";

import * as m from "framer-motion/m";
import { useEffect, useState, type ReactNode } from "react";

let visited = false;

/** Fades between pages. The first page appears at once so nothing delays it. */
export default function Template({ children }: { children: ReactNode }) {
  const [animateIn] = useState(visited);
  useEffect(() => {
    visited = true;
  }, []);
  return (
    <m.div initial={animateIn ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
      {children}
    </m.div>
  );
}
