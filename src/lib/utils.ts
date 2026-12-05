import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function runViewTransition(update: () => void): void {
  if (
    typeof document === "undefined" ||
    !("startViewTransition" in document) ||
    prefersReducedMotion()
  ) {
    update();
    return;
  }

  const transition = (
    document as Document & { startViewTransition: (cb: () => void) => { finished: Promise<void> } }
  ).startViewTransition(update);

  transition.finished.finally(() => {
    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
  });
}
