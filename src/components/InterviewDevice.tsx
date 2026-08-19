import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { evaluationRows } from "../lib/content";

export type DeviceMode = "preparing" | "question" | "listening" | "processing" | "feedback";

interface InterviewDeviceProps {
  mode: DeviceMode;
  question: string;
  meta: [string, string, string];
}

const barCount = 32;

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

const tierWidth: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "20%",
  2: "40%",
  3: "60%",
  4: "80%",
  5: "100%",
};

const tierColor: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "var(--text-faint)",
  2: "var(--text-secondary)",
  3: "var(--accent)",
  4: "var(--accent)",
  5: "var(--accent)",
};

export function InterviewDevice({ mode, question, meta }: InterviewDeviceProps) {
  const [elapsed, setElapsed] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (mode !== "listening") return;
    const start = performance.now() - elapsed * 1000;
    const tick = (t: number) => {
      setElapsed((t - start) / 1000);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    if (mode === "question" || mode === "preparing") setElapsed(0);
  }, [mode]);

  const statusLabel: Record<DeviceMode, string> = {
    preparing:  "Preparing system",
    question:   "Question incoming",
    listening:  "Listening...",
    processing: "Analysing structure",
    feedback:   "Feedback ready",
  };

  return (
    <div
      className="relative flex w-full flex-col overflow-hidden"
      style={{
        backgroundColor: "var(--surface)",
        minHeight: "440px",
        borderRadius: "2px",
        borderTop: "2px solid var(--text)",
        boxShadow: "0 24px 60px -12px rgba(0,0,0,0.06), 0 4px 12px -2px rgba(0,0,0,0.03)",
      }}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between px-8 py-8 sm:px-12 sm:py-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--text)" }}>
            {meta[0] || "Frontend Engineer"}
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-faint)" }}>
            Question 03
          </p>
        </div>
        
        {/* Connection status */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ backgroundColor: "var(--accent)" }} />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
            Connected
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col px-8 pb-10 sm:px-12">
        <AnimatePresence mode="wait">
          {mode === "preparing" && (
            <motion.div
              key="preparing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="m-auto flex items-center gap-4"
            >
              <div className="h-4 w-[2px] animate-pulse" style={{ backgroundColor: "var(--text)" }} />
              <p className="font-mono text-[11px] uppercase tracking-[0.1em]" style={{ color: "var(--text-secondary)" }}>
                Initializing session...
              </p>
            </motion.div>
          )}

          {(mode === "question" || mode === "listening") && (
            <motion.div
              key="question"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="my-auto max-w-2xl"
            >
              <p className="text-balance text-2xl leading-relaxed sm:text-[32px] sm:leading-[1.4]"
                style={{ color: "var(--text)", fontFamily: "var(--font-sans)", fontWeight: 400, letterSpacing: "-0.01em" }}>
                "{question}"
              </p>
            </motion.div>
          )}

          {mode === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="my-auto flex flex-col gap-6 w-full max-w-md"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-secondary)" }}>
                Analyzing response
              </p>
              <div className="space-y-4">
                {[100, 60, 85].map((w, i) => (
                  <motion.div
                    key={i}
                    className="h-px"
                    style={{ width: `${w}%`, backgroundColor: "var(--text)" }}
                    animate={{ opacity: [0.1, 1, 0.1] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {mode === "feedback" && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="my-auto w-full max-w-lg"
            >
              <div className="space-y-6">
                {evaluationRows.map((row, i) => (
                  <div key={row.label}>
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                      <span style={{ color: "var(--text-secondary)" }}>{row.label}</span>
                      <span style={{ color: "var(--text)" }}>{row.rating}</span>
                    </div>
                    <div className="h-px w-full overflow-hidden" style={{ backgroundColor: "var(--border-strong)" }}>
                      <motion.div
                        className="h-full"
                        style={{ backgroundColor: tierColor[row.tier] }}
                        initial={{ width: 0 }}
                        animate={{ width: tierWidth[row.tier] }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-end justify-between px-8 py-8 sm:px-12 sm:py-10">
        <div>
          <p className="font-mono text-[28px] tabular-nums tracking-tighter" style={{ color: "var(--text)" }}>
            {formatClock(elapsed)}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
              style={{ backgroundColor: mode === "listening" ? "var(--accent)" : "var(--border-strong)" }}
            />
            <span
              className="font-mono text-[9px] uppercase tracking-[0.16em] transition-colors duration-500"
              style={{ color: mode === "listening" ? "var(--accent)" : "var(--text-secondary)" }}
            >
              {statusLabel[mode]}
            </span>
          </div>
        </div>

        <Waveform active={mode === "listening"} />
      </div>
    </div>
  );
}

function Waveform({ active }: { active: boolean }) {
  return (
    <div className="flex h-12 items-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: barCount }).map((_, i) => {
        const base = 2 + ((i * 7) % 9);
        return (
          <motion.span
            key={i}
            className="w-[2px]"
            style={{ backgroundColor: active ? "var(--accent)" : "var(--border-strong)" }}
            animate={
              active
                ? { height: [base, base + 28, base * 0.5, base + 14, base] }
                : { height: base }
            }
            transition={
              active
                ? { duration: 1.0 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.04 }
                : { duration: 0.3 }
            }
          />
        );
      })}
    </div>
  );
}
