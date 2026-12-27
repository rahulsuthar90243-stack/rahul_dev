import { useEffect } from "react";

/**
 * Smooth momentum scrolling for desktop mouse-wheel navigation.
 * - Leaves touch scrolling native.
 * - Respects `prefers-reduced-motion: reduce`.
 * - Preserves browser zoom (Ctrl/Meta + wheel) and inner scrollable containers.
 * - Keeps `window.scrollY` updated so framer-motion `useScroll` stays in sync.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let isAnimating = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const hasScrollableParent = (node) => {
      let el = node instanceof Element ? node : null;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.75) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" });
        isAnimating = false;
        rafId = null;
        return;
      }

      currentY += diff * 0.24;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = window.requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onWheel = (event) => {
      if (event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      if (hasScrollableParent(event.target)) return;

      event.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      targetY = clamp(targetY + event.deltaY, 0, maxScroll());
      startAnimation();
    };

    const onAnchorClick = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      event.preventDefault();
      const scrollPaddingTop = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - scrollPaddingTop;

      if (!isAnimating) {
        currentY = window.scrollY;
      }
      targetY = clamp(top, 0, maxScroll());
      startAnimation();
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onResize = () => {
      targetY = clamp(targetY, 0, maxScroll());
      currentY = clamp(currentY, 0, maxScroll());
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("click", onAnchorClick, true);
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("click", onAnchorClick, true);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [enabled]);
}
