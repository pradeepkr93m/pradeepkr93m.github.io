"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "../ui/Icon";
import { openPalette, toggleTheme } from "./actions";

type Props = { initials: string; name: string; resume: string; sections: { id: string; label: string }[] };
const IN_BAR = ["about", "skills", "experience", "projects", "contact"];

export function Header({ initials, name, resume, sections }: Props) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 16);
    onScroll();
    setActive("");
    addEventListener("scroll", onScroll, { passive: true });
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id], header#top").forEach((el) => seen.observe(el));
    return () => {
      removeEventListener("scroll", onScroll);
      seen.disconnect();
    };
  }, [pathname]);

  return (
    <div className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled ? "border-b border-line bg-[var(--base)]/80 backdrop-blur-lg" : ""}`}>
      <nav aria-label="Main" className="shell flex h-16 items-center gap-1">
        <Link href="/" aria-label={`${initials}, ${name}, home`} className="wide mr-auto grid size-11 place-items-center rounded-full border border-line text-sm font-bold hover:border-mint">
          {initials}
        </Link>
        <ul className="mr-2 hidden md:flex">
          {sections.filter((s) => IN_BAR.includes(s.id)).map((s) => (
            <li key={s.id}>
              <Link
                href={`/#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className="inline-flex min-h-11 items-center px-3 text-[0.95rem] text-soft transition-colors hover:text-ink aria-[current]:text-ink"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" onClick={openPalette} aria-label="Open menu and search" aria-keyshortcuts="Meta+K Control+K" className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-soft hover:text-ink">
          <Icon name="search" className="size-5 max-md:hidden" />
          <span className="font-medium md:hidden">Menu</span>
          <Icon name="menu" className="size-5 md:hidden" />
        </button>
        <button type="button" onClick={toggleTheme} aria-label="Switch between dark and light theme" className="grid size-11 place-items-center rounded-full text-soft hover:text-ink">
          <Icon name="sun" className="size-5 light:hidden" />
          <Icon name="moon" className="hidden size-5 light:block" />
        </button>
        <a href={resume} download className="ml-1 hidden min-h-11 items-center rounded-full border border-line px-5 font-semibold transition-colors hover:border-mint sm:inline-flex">
          Resume
        </a>
      </nav>
    </div>
  );
}
