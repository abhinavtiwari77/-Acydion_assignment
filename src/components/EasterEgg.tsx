import { AnimatePresence, motion } from "framer-motion";
import { useKonami } from "../hooks/useKonami";

export function EasterEgg() {
  const [visible, dismiss] = useKonami();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-void/90 backdrop-blur-sm px-6"
          onClick={dismiss}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="max-w-md rounded-2xl border border-hairline bg-panel p-8 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-signal">
              AI Interviewer
            </p>
            <p className="text-balance text-xl leading-snug text-ink">
              "Nice try skipping to the answer. That's not how it works in the real one, either."
            </p>
            <button
              onClick={dismiss}
              className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-ink-faint transition-colors hover:text-ink"
            >
              Back to practicing →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
