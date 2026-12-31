"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { downloadResume, OPEN_PALETTE, toggleTheme } from "./actions";
import type { PaletteProps } from "./CommandPalette";

// Neither is needed to read the page, so both load only when used.
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

const KEYS_OFF = "single-keys-off";
export const singleKeysOn = () => {
  try {
    return !localStorage.getItem(KEYS_OFF);
  } catch {
    return true;
  }
};
export const setSingleKeys = (on: boolean) => {
  try {
    if (on) localStorage.removeItem(KEYS_OFF);
    else localStorage.setItem(KEYS_OFF, "1");
  } catch {}
};

type Props = Pick<PaletteProps, "sections" | "projects" | "links">;

export function Extras(props: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [cursor, setCursor] = useState(false);
  const { resume } = props.links;

  useEffect(() => {
    const show = () => {
      setLoaded(true);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
        return;
      }
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, select, [contenteditable], dialog") || !singleKeysOn()) return;
      if (e.key === "/" || e.key === "?") {
        e.preventDefault();
        show();
      } else if (e.key === "t") toggleTheme();
      else if (e.key === "r") downloadResume(resume);
      else if (e.key === "p") router.push("/#projects");
      else if (e.key === "c") router.push("/#contact");
    };
    addEventListener(OPEN_PALETTE, show);
    addEventListener("keydown", onKey);
    // Start the cursor ring on the first mouse movement; phones never download it.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      removeEventListener("pointermove", onMove);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setCursor(true);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener(OPEN_PALETTE, show);
      removeEventListener("keydown", onKey);
      removeEventListener("pointermove", onMove);
    };
  }, [resume, router]);

  return (
    <>
      {loaded && <CommandPalette {...props} open={open} onClose={() => setOpen(false)} />}
      {cursor && <Cursor />}
    </>
  );
}
