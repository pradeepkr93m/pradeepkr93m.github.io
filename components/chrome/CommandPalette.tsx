"use client";

import * as m from "framer-motion/m";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon, type IconName } from "../ui/Icon";
import { downloadResume, toggleTheme } from "./actions";
import { setSingleKeys, singleKeysOn } from "./Extras";

export type PaletteProps = {
  open: boolean;
  onClose: () => void;
  sections: { id: string; label: string }[];
  projects: { slug: string; name: string; tagline: string }[];
  links: { email: string; linkedin: string; github: string; resume: string };
};
type Command = { group: string; label: string; words?: string; icon: IconName; key?: string; run: () => void };

/** Built on the native dialog, which handles focus, Escape and the backdrop. */
export default function CommandPalette({ open, onClose, sections, projects, links }: PaletteProps) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [keys, setKeys] = useState(singleKeysOn);
  const id = useId();
  // On phones, focusing the search field would cover the menu with the on-screen keyboard.
  const hasKeyboard = matchMedia("(pointer: fine)").matches;

  const commands = useMemo<Command[]>(
    () => [
      { group: "Actions", label: "Download resume", words: "cv pdf", icon: "download", key: "R", run: () => downloadResume(links.resume) },
      { group: "Actions", label: "Switch theme", words: "dark light mode", icon: "moon", key: "T", run: toggleTheme },
      { group: "Actions", label: "Send an email", words: "contact", icon: "mail", run: () => (location.href = `mailto:${links.email}`) },
      ...sections.map((s): Command => ({
        group: "Go to", label: s.label, icon: "section", key: { projects: "P", contact: "C" }[s.id], run: () => router.push(`/#${s.id}`),
      })),
      ...projects.map((p): Command => ({ group: "Case studies", label: p.name, words: p.tagline, icon: "code", run: () => router.push(`/projects/${p.slug}/`) })),
      { group: "Links", label: "LinkedIn", icon: "linkedin", run: () => location.assign(links.linkedin) },
      { group: "Links", label: "GitHub", icon: "github", run: () => location.assign(links.github) },
      {
        group: "Settings", label: keys ? "Turn off single-key shortcuts" : "Turn on single-key shortcuts", words: "keyboard", icon: "keyboard",
        run: () => { setSingleKeys(!keys); setKeys(!keys); },
      },
    ],
    [links, sections, projects, router, keys],
  );
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return commands.filter((c) => words.every((w) => `${c.group} ${c.label} ${c.words ?? ""}`.toLowerCase().includes(w)));
  }, [commands, query]);

  useEffect(() => {
    const d = dialog.current!;
    if (open && !d.open) {
      setQuery("");
      setIndex(0);
      d.showModal();
    } else if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index, found]);

  const run = (c?: Command) => {
    if (!c) return;
    dialog.current?.close();
    c.run();
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Menu and search"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="m-auto mt-[12svh] w-[min(38rem,calc(100%-2rem))] overflow-visible bg-transparent text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {open && (
        <m.div
          initial={{ opacity: 0, scale: 0.97, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl"
        >
          <div className="flex items-center gap-3 border-b border-line px-4">
            <Icon name="search" className="size-5 text-soft" />
            <input
              autoFocus={hasKeyboard}
              role="combobox"
              aria-expanded
              aria-controls={`${id}-list`}
              aria-activedescendant={found[index] ? `${id}-${index}` : undefined}
              aria-label="Search sections, projects and actions"
              placeholder="Search sections, projects and actions"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
              onKeyDown={(e) => {
                const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
                if (step && found.length) {
                  e.preventDefault();
                  setIndex((i) => (i + step + found.length) % found.length);
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  run(found[index]);
                }
              }}
              className="h-14 min-w-0 flex-1 bg-transparent text-[1rem] outline-none placeholder:text-soft"
            />
            <button type="button" autoFocus={!hasKeyboard} onClick={() => dialog.current?.close()} className="min-h-11 px-1 text-sm text-soft hover:text-ink">Close</button>
          </div>
          <div ref={list} id={`${id}-list`} role="listbox" aria-label="Results" className="max-h-[56svh] overflow-y-auto p-2">
            {found.map((c, i) => (
              <div key={c.group + c.label}>
                {c.group !== found[i - 1]?.group && <p role="presentation" className="px-3 pt-3 pb-1 text-sm text-soft">{c.group}</p>}
                <div
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={i === index}
                  onPointerMove={() => setIndex(i)}
                  onClick={() => run(c)}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 aria-selected:bg-line/60"
                >
                  <Icon name={c.icon} className="size-4 text-soft" />
                  <span className="flex-1 truncate">{c.label}</span>
                  {c.key && keys && <kbd className="rounded border border-line px-1.5 font-sans text-xs text-soft max-md:hidden">{c.key}</kbd>}
                </div>
              </div>
            ))}
            {!found.length && <p className="px-3 py-8 text-center text-soft">Nothing matches “{query}”. Try “resume” or “Kafka”.</p>}
          </div>
        </m.div>
      )}
    </dialog>
  );
}
