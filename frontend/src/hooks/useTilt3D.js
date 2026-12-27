import { useEffect, useRef, useState } from "react";
import { useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

const DEFAULT_SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

/**
 * Reusable 3D mouse-follow tilt hook powered by framer-motion.
 * Automatically disables on touch/coarse-pointer devices and when
 * `prefers-reduced-motion: reduce` is active.
 */
export function useTilt3D({
  maxTilt = 10,
  hoverScale = 1.02,
  perspective = 1000,
  glareOpacity = 0.14,
  springConfig = DEFAULT_SPRING,
} = {}) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    updateEnabled();
    finePointerQuery.addEventListener("change", updateEnabled);
    reducedMotionQuery.addEventListener("change", updateEnabled);

    return () => {
      finePointerQuery.removeEventListener("change", updateEnabled);
      reducedMotionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rawGlareAlpha = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const scale = useSpring(rawScale, springConfig);
  const glareX = useSpring(rawGlareX, springConfig);
  const glareY = useSpring(rawGlareY, springConfig);
  const glareAlpha = useSpring(rawGlareAlpha, springConfig);

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, ${glareOpacity}), rgba(255, 255, 255, 0.04) 35%, transparent 65%)`;

  const reset = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawScale.set(1);
    rawGlareAlpha.set(0);
  };

  const handlePointerMove = (event) => {
    if (!enabled || !ref.current) return;
    if (event.pointerType && event.pointerType !== "mouse") return;

    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;

    rawRotateX.set(-ny * maxTilt);
    rawRotateY.set(nx * maxTilt);
    rawScale.set(hoverScale);
    rawGlareX.set(px * 100);
    rawGlareY.set(py * 100);
    rawGlareAlpha.set(1);
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    reset();
  };

  return {
    ref,
    enabled,
    cardStyle: enabled
      ? {
          transformPerspective: perspective,
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }
      : undefined,
    glareStyle: enabled
      ? {
          background: glareBackground,
          opacity: glareAlpha,
        }
      : undefined,
    handlers: enabled
      ? {
          onPointerMove: handlePointerMove,
          onPointerLeave: handlePointerLeave,
        }
      : {},
  };
}
