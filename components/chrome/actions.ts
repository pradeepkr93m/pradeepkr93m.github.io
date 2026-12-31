/** Browser actions shared by the header, command palette and keyboard shortcuts. */

export const OPEN_PALETTE = "palette:open";
export const openPalette = () => dispatchEvent(new Event(OPEN_PALETTE));

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage can be blocked; the change still applies to this page
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f1f6f4" : "#0a2029");
  };
  if (document.startViewTransition) document.startViewTransition(apply);
  else apply();
}

export function downloadResume(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  a.click();
}
