import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { InterviewDevice, type DeviceMode } from "./InterviewDevice";
import { interviewModes } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ease = [0.19, 1, 0.22, 1] as const;

const stages: {
  mode: DeviceMode;
  num: string;
  label: string;
  headline: string;
  body: string;
}[] = [
  {
    mode: "question",
    num: "01",
    label: "The question",
    headline: "A real question.\nNot a practice prompt.",
    body: "Your AI interviewer asks the kinds of questions that come up in actual interviews — adapted to your target role.",
  },
  {
    mode: "listening",
    num: "02",
    label: "Your answer",
    headline: "You answer.\nOut loud. Under pressure.",
    body: "Speak naturally. InterPrep captures your response — the words, the pace, the structure — as you speak.",
  },
  {
    mode: "processing",
    num: "03",
    label: "The analysis",
    headline: "Every response\ngoes deeper than transcript.",
    body: "Structure, depth, clarity, pacing — evaluated in real time. Not just what you said, but how you said it.",
  },
  {
    mode: "feedback",
    num: "04",
    label: "The feedback",
    headline: "Know exactly\nwhat to work on.",
    body: "Specific feedback across every dimension, so you can practice what actually matters next.",
  },
];

const demoQuestion = interviewModes[2];

function StageProgress({ current }: { current: number }) {
  return (
    <div
      className="flex gap-1.5 mt-8"
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={stages.length}
    >
      {stages.map((s, i) => (
        <div
          key={s.num}
          className="relative h-px flex-1 overflow-hidden"
          style={{ backgroundColor: "var(--border-strong)" }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "left", backgroundColor: "var(--accent)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: i <= current ? 1 : 0 }}
            transition={{ duration: 0.45, ease }}
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

export function ScrollNarrative() {
  const containerRef  = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const reduced       = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(stages.length - 1, Math.floor(v * stages.length));
    setStageIndex(idx);
  });

  // Background numeral — drifts horizontally with scroll
  const numeralX = useSpring(
    useTransform(scrollYProgress, [0, 1], ["0%", "30%"]),
    { stiffness: 50, damping: 18 }
  );

  const stage = stages[stageIndex];

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative"
      style={{
        height: reduced ? "auto" : `${stages.length * 100}vh`,
        backgroundColor: "var(--bg)", // match main bg for seamless flow
      }}
    >
      <div
        className={
          reduced
            ? "px-5 py-24 sm:px-12"
            : "sticky top-0 flex min-h-svh items-center overflow-hidden px-5 py-24 sm:px-12"
        }
      >
        {reduced ? (
          <div className="mx-auto max-w-7xl space-y-28">
            {stages.map((s) => (
              <div key={s.num} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div className="lg:col-span-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono text-[11px] tabular-nums" style={{ color: "var(--accent)" }}>{s.num}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--text-faint)" }}>{s.label}</span>
                  </div>
                  <h2
                    className="mb-4 font-display font-light leading-[1.05] tracking-[-0.015em] whitespace-pre-line"
                    style={{ fontSize: "clamp(32px,4vw,56px)", color: "var(--text)" }}
                  >
                    {s.headline}
                  </h2>
                  <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.body}</p>
                </div>
                <div className="lg:col-span-7">
                  <InterviewDevice mode={s.mode} question={demoQuestion.question} meta={demoQuestion.meta} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative mx-auto flex w-full max-w-7xl flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-16">
            
            {/* Ghost numeral */}
            <motion.div
              aria-hidden="true"
              style={{
                x: numeralX,
                fontSize: "24vw",
                color: "var(--border)",
                opacity: 0.35,
                transformOrigin: "left center",
              }}
              className="pointer-events-none absolute -left-12 top-1/2 -z-10 -translate-y-1/2 select-none font-display font-light tabular-nums leading-none"
            >
              {stage.num}
            </motion.div>

            {/* LEFT: Typography (Cols 1-5) */}
            <div className="relative lg:col-span-5" style={{ minHeight: "280px" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.num}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <div className="mb-6 flex items-center gap-3">
                    <span className="font-mono text-[11px] tabular-nums" style={{ color: "var(--accent)" }}>
                      {stage.num}
                    </span>
                    <div className="h-px w-8" style={{ backgroundColor: "var(--accent)", opacity: 0.4 }} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--text-faint)" }}>
                      {stage.label}
                    </span>
                  </div>

                  <h2
                    className="mb-6 font-display font-light leading-[1.05] tracking-[-0.015em] whitespace-pre-line"
                    style={{ fontSize: "clamp(32px, 4vw, 56px)", color: "var(--text)" }}
                  >
                    {stage.headline}
                  </h2>

                  <p className="max-w-[34ch] text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {stage.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: Transforming Device (Cols 6-12) */}
            <div className="lg:col-span-7">
              {/* Removed the key= to allow internal AnimatePresence to morph naturally */}
              <InterviewDevice
                mode={stage.mode}
                question={demoQuestion.question}
                meta={demoQuestion.meta}
              />

              <StageProgress current={stageIndex} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
