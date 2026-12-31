"use client";

import * as m from "framer-motion/m";
import { useId, useState } from "react";
import { Icon } from "../ui/Icon";

/** The hidden items stay in the HTML so search engines and resume parsers can read them. */
export function MoreAchievements({ items, role }: { items: string[]; role: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <m.div
        id={id}
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        style={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <ul className="max-w-3xl list-disc space-y-2.5 pt-2.5 pl-5 marker:text-mint">
          {items.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </m.div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-mint"
      >
        <Icon name="plus" className={`size-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
        {open ? "Show fewer" : `Show ${items.length} more`}
        <span className="sr-only">achievements as {role}</span>
      </button>
    </>
  );
}
