import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "a" | "button";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  "data-cursor"?: string;
  id?: string;
}

/** A magnetic button that pulls toward the cursor on hover using spring physics.
 *  Falls back gracefully on touch devices. GPU-friendly: only transforms. */
export function MagneticButton({
  children,
  className,
  strength = 0.35,
  as: Tag = "button",
  href,
  onClick,
  disabled,
  "data-cursor": dataCursor,
  id,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 220, damping: 22, mass: 0.6 });

  // Inner content moves more subtly
  const innerX = useTransform(springX, v => v * 0.5);
  const innerY = useTransform(springY, v => v * 0.5);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const commonProps = {
    className,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    "data-cursor": dataCursor,
    id,
    style: { x: springX, y: springY } as any,
  };

  const inner = (
    <motion.span style={{ x: innerX, y: innerY, display: "flex", alignItems: "center", gap: "inherit" }}>
      {children}
    </motion.span>
  );

  if (Tag === "a") {
    return (
      <motion.a href={href} {...commonProps} ref={ref as any}>
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button onClick={onClick} disabled={disabled} {...commonProps} ref={ref as any}>
      {inner}
    </motion.button>
  );
}
