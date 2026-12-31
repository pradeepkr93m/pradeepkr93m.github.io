"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import Link from "next/link";
import { useState } from "react";
import type { SkillView } from "@/lib/content";

type Group = { category: string; items: SkillView[] };

const hasEvidence = (s: SkillView) => s.roles.length + s.projects.length > 0 || !!s.note;
const ALL = "All";

export function SkillExplorer({ groups }: { groups: Group[] }) {
  const [filter, setFilter] = useState(ALL);
  const [picked, setPicked] = useState<SkillView | null>(groups[0].items.find(hasEvidence) ?? null);
  const shown = filter === ALL ? groups : groups.filter((g) => g.category === filter);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-14">
      <div>
        <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
          {[ALL, ...groups.map((g) => g.category)].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className="min-h-10 rounded-full border border-line px-4 text-sm font-medium text-soft transition-colors hover:border-mint hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-[var(--base)]"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((g) => (
              <m.div
                key={g.category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid gap-x-6 gap-y-2.5 sm:grid-cols-[7.5rem_1fr]"
              >
                <h3 className="pt-1.5 font-semibold tracking-normal">{g.category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s.name}>
                      {hasEvidence(s) ? (
                        <button
                          type="button"
                          aria-pressed={picked?.name === s.name}
                          onClick={() => setPicked(s)}
                          className="min-h-9 rounded-lg border border-line bg-raised px-3 transition duration-200 hover:-translate-y-0.5 hover:border-mint aria-pressed:border-mint aria-pressed:text-mint"
                        >
                          {s.name}
                        </button>
                      ) : (
                        <span className="inline-flex min-h-9 items-center rounded-lg border border-dashed border-line px-3 text-soft">{s.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div
        aria-live="polite"
        className="sticky bottom-[4.75rem] z-20 self-start rounded-2xl border border-line bg-raised p-5 max-lg:max-h-[38svh] max-lg:overflow-y-auto max-lg:shadow-2xl lg:top-28 lg:bottom-auto lg:p-6"
      >
        {picked && (
          <m.div key={picked.name} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
            <p className="wide text-xl font-semibold">{picked.name}</p>
            {picked.note && <p className="mt-1 text-soft">{picked.note}</p>}
            {picked.roles.length > 0 && (
              <>
                <p className="mt-4 text-sm text-soft">Used at work</p>
                <ul>{picked.roles.map((r) => <li key={r}>{r}</li>)}</ul>
              </>
            )}
            {picked.projects.length > 0 && (
              <>
                <p className="mt-4 text-sm text-soft">Used in projects</p>
                <ul className="flex flex-wrap gap-x-4">
                  {picked.projects.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/projects/${p.slug}/`} prefetch={false} className="inline-block py-0.5 underline decoration-line underline-offset-4 hover:decoration-mint">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </m.div>
        )}
      </div>
    </div>
  );
}
