import Lenis from "lenis";

let lenis = null;

/** Inertia (smooth) scrolling + smooth anchor jumps. Returns a cleanup function. */
export function initSmoothScroll() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  const onClick = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || a.getAttribute("href") === "#") return;
    e.preventDefault();
    scrollToId(a.getAttribute("href").slice(1));
  };
  document.addEventListener("click", onClick);
  return () => { cancelAnimationFrame(raf); document.removeEventListener("click", onClick); lenis?.destroy(); lenis = null; };
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: id === "home" ? 0 : -10, duration: 1.5 });
  else el.scrollIntoView({ behavior: "smooth" });
}
