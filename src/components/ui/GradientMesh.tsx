import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

interface GradientMeshProps {
  variant?: "hero" | "cta" | "subtle";
  className?: string;
}

/** Ambient atmospheric background with subtle animated radial gradients.
 *  Responds gently to cursor position. GPU-friendly: no layout reflows. */
export function GradientMesh({ variant = "subtle", className }: GradientMeshProps) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const update = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, [mouseX, mouseY]);

  // Move the glow slightly with cursor
  const glowX = useTransform(springX, [0, 1], ["40%", "60%"]);
  const glowY = useTransform(springY, [0, 1], ["30%", "70%"]);

  if (variant === "hero") {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`} aria-hidden="true">
        {/* Base ambient */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 100% 60% at 50% -10%, rgba(255,90,46,0.06) 0%, transparent 70%)",
          }}
        />
        {/* Cursor-responsive glow — on right (device side) */}
        <motion.div
          className="absolute"
          style={{
            width: "800px",
            height: "800px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,90,46,0.08) 0%, transparent 60%)",
            x: glowX,
            y: glowY,
            translateX: "-50%",
            translateY: "-50%",
            right: "-10%",
            top: "10%",
          }}
        />
        {/* Subtle blue-offset counter-glow */}
        <div
          className="absolute"
          style={{
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(80,80,120,0.05) 0%, transparent 70%)",
            left: "5%",
            bottom: "10%",
          }}
        />
      </div>
    );
  }

  if (variant === "cta") {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`} aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(255,90,46,0.10) 0%, transparent 70%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255,90,46,0.07) 0%, transparent 60%)",
          }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }

  // subtle — minimal ambient glow
  return (
    <div className={`pointer-events-none absolute inset-0 ${className ?? ""}`} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,90,46,0.04) 0%, transparent 60%)",
        }}
      />
    </div>
  );
}
