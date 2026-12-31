"use client";

import { AnimatePresence, useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useState } from "react";
import { Icon } from "../ui/Icon";

/** Reading progress along the top, plus the floating resume and back-to-top buttons. */
export function ScrollTools({ resume }: { resume: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(scrollY > innerHeight * 0.7);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside aria-label="Quick actions" className="no-print">
      <m.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-linear-to-r from-lilac via-rose to-mint" />
      <AnimatePresence>
        {past && (
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed right-4 bottom-4 z-30 flex gap-2 md:right-6 md:bottom-6"
          >
            <a href={resume} download className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-raised px-5 font-semibold shadow-xl transition-colors hover:border-mint">
              <Icon name="download" className="size-[1.1rem]" /> Resume
            </a>
            <button type="button" onClick={() => scrollTo({ top: 0 })} aria-label="Back to top" className="grid size-12 place-items-center rounded-full border border-line bg-raised shadow-xl transition-colors hover:border-mint">
              <Icon name="up" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
