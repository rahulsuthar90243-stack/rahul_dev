import { motion } from "framer-motion";
import { useTilt3D } from "../hooks/useTilt3D";

/**
 * TiltCard
 * Reusable 3D mouse-follow tilt wrapper with soft cursor glare.
 * Falls back to a static element on touch devices and prefers-reduced-motion.
 */
export default function TiltCard({
  as = "div",
  maxTilt = 10,
  hoverScale = 1.02,
  perspective = 1000,
  glareOpacity = 0.14,
  className = "",
  children,
  ...props
}) {
  const { ref, enabled, cardStyle, glareStyle, handlers } = useTilt3D({
    maxTilt,
    hoverScale,
    perspective,
    glareOpacity,
  });

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      style={cardStyle}
      className={`relative overflow-hidden ${className}`}
      {...handlers}
      {...props}
    >
      {children}
      {enabled && (
        <motion.span
          aria-hidden="true"
          style={glareStyle}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </MotionTag>
  );
}
