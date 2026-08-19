import { useEffect, useRef, useState } from "react";

const CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Listens for the Konami code and flips a boolean the caller can use
 * to reveal a one-off, easily-dismissed surprise. */
export function useKonami(): [boolean, () => void] {
  const [triggered, setTriggered] = useState(false);
  const progress = useRef(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const expected = CODE[progress.current];
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === expected) {
        progress.current += 1;
        if (progress.current === CODE.length) {
          setTriggered(true);
          progress.current = 0;
        }
      } else {
        progress.current = key === CODE[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return [triggered, () => setTriggered(false)];
}
