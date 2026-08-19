import { useEffect } from "react";
import { useMotionValue } from "framer-motion";

/** Tracks mouse position as Framer Motion motion values.
 *  Returns normalized values (-0.5 to 0.5) for use in parallax/tilt effects. */
export function useMousePosition() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const normalX = useMotionValue(0);
  const normalY = useMotionValue(0);

  useEffect(() => {
    const update = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      normalX.set((e.clientX / window.innerWidth) - 0.5);
      normalY.set((e.clientY / window.innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, [x, y, normalX, normalY]);

  return { x, y, normalX, normalY };
}
