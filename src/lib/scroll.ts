import type Lenis from "lenis";

let instance: Lenis | null = null;

/** Called by the smooth-scroll provider so any component can scroll through Lenis. */
export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Smoothly scroll to an element id, using Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (instance) {
    instance.scrollTo(el, { duration: 1.4 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth" });
}

/** Pause or resume smooth scrolling, e.g. while a full-screen menu is open. */
export function setScrollLocked(locked: boolean) {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}
