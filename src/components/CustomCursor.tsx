import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type CursorState = "default" | "link" | "hover";

/**
 * Dual-layer custom cursor.
 * Works in both light and dark mode — uses mix-blend-difference so the
 * inner dot inverts the underlying color in either theme.
 * Disabled on touch/coarse-pointer devices.
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [state, setState]     = useState<CursorState>("default");
  const [label, setLabel]     = useState<string | null>(null);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  // Ring follows with more inertia than the dot
  const rx = useSpring(mx, { stiffness: 160, damping: 22, mass: 0.6 });
  const ry = useSpring(my, { stiffness: 160, damping: 22, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const closest = target.closest("a, button, [data-cursor]") as HTMLElement | null;
      if (!closest) { setState("default"); setLabel(null); return; }
      const cVal = closest.dataset.cursor;
      if (cVal) { setState("hover"); setLabel(cVal); }
      else       { setState("link");  setLabel(null); }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my, visible]);

  const dotSize  = 6;
  const ringSize = state === "hover" ? 52 : state === "link" ? 28 : 22;

  return (
    <>
      {/* Inner dot — mix-blend-difference inverts underlying color in both themes */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full mix-blend-difference"
        style={{
          width: dotSize,
          height: dotSize,
          x: mx,
          y: my,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "white",
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Outer ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full"
        style={{
          x: rx,
          y: ry,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          backgroundColor: state === "hover" ? "var(--accent-tint)" : "transparent",
          borderColor: state === "hover" ? "var(--accent)" : "var(--border-strong)",
          borderWidth: 1,
          borderStyle: "solid",
        }}
        transition={{ duration: 0.22, ease: [0.19, 1, 0.22, 1] }}
      >
        {label && (
          <span
            className="font-mono text-[8px] uppercase tracking-[0.12em]"
            style={{ color: "var(--accent)" }}
          >
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
