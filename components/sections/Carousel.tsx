"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import type { SiteConfig } from "@/lib/types";
import { Icon } from "../ui/Icon";
import { Rosette } from "../ui/Rosette";

/** Moves only when asked: no auto-play. Arrow keys and swipes work too. */
export function Carousel({ items }: { items: SiteConfig["testimonials"] }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const go = (d: number) => setState([(index + d + items.length) % items.length, d]);
  const t = items[index];
  const many = items.length > 1;

  return (
    <div
      role="group"
      aria-roledescription={many ? "carousel" : undefined}
      aria-label="Recommendations"
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div aria-live="polite" className="overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <m.figure
            key={index}
            initial={{ opacity: 0, x: 40 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * dir }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            drag={many ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)}
          >
            <blockquote className="max-w-4xl text-[clamp(1.35rem,1rem+1.5vw,2.1rem)] leading-snug font-medium tracking-tight">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="relative grid size-14 place-items-center overflow-hidden rounded-full border border-line" aria-hidden>
                {t.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.photo} alt="" width={56} height={56} loading="lazy" className="size-full object-cover" />
                ) : (
                  <>
                    <Rosette seed={t.name} lines={7} inner={0.5} weight={0.8} className="absolute inset-0 w-full" />
                    <span className="text-sm font-bold">{t.name[0]}</span>
                  </>
                )}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-soft">{t.title}</span>
                <span className="block text-sm text-soft">{t.company}</span>
              </span>
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>
      {many && (
        <div className="mt-8 flex items-center gap-3">
          {([["Previous", -1, "left"], ["Next", 1, "right"]] as const).map(([label, d, icon]) => (
            <button key={label} type="button" onClick={() => go(d)} aria-label={`${label} recommendation`} className="grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-mint hover:text-mint">
              <Icon name={icon} />
            </button>
          ))}
          <span className="ml-2 text-soft tnum">{index + 1} of {items.length}</span>
        </div>
      )}
    </div>
  );
}
