import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { InterviewDevice, type DeviceMode } from "./InterviewDevice";
import { interviewModes } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ease = [0.19, 1, 0.22, 1] as const;
const demoQuestion = interviewModes[0];

const sequence: { mode: DeviceMode; hold: number }[] = [
  { mode: "preparing",  hold: 700  },
  { mode: "question",   hold: 1600 },
  { mode: "listening",  hold: 2800 },
  { mode: "processing", hold: 1800 },
  { mode: "feedback",   hold: 5000 },
];

export function Hero() {
  const [mode, setMode]       = useState<DeviceMode>("preparing");
  const [running, setRunning] = useState(false);
  const reduced               = useReducedMotion();
  const sectionRef            = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const typeOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const typeY       = useTransform(scrollYProgress, [0, 0.6], ["0%", "-30%"]);
  const deviceScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);
  const deviceY     = useTransform(scrollYProgress, [0, 0.5], ["0%", "-5%"]);

  useEffect(() => {
    const t = setTimeout(() => {
      setMode("question");
      setTimeout(() => setMode("listening"), 300);
    }, 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    let i = 0;
    const step = () => {
      if (cancelled) return;
      setMode(sequence[i].mode);
      const hold = sequence[i].hold;
      i += 1;
      if (i < sequence.length) setTimeout(step, hold);
      else setTimeout(() => !cancelled && setRunning(false), hold);
    };
    step();
    return () => { cancelled = true; };
  }, [running]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col overflow-hidden pt-36 sm:pt-44"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 sm:px-12">
        {/* ── Asymmetric Composition ── */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8">
          
          {/* Typography (Cols 1-6) */}
          <motion.div
            style={reduced ? undefined : { opacity: typeOpacity, y: typeY }}
            className="relative z-10 flex flex-col items-start lg:col-span-6 lg:pt-10"
          >
            <h1
              className="font-display font-light leading-[0.9] tracking-[-0.02em]"
              style={{ fontSize: "clamp(64px, 9vw, 150px)", color: "var(--text)" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease }}
                className="block"
              >
                Practice the
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease }}
                className="block italic"
                style={{ color: "var(--accent)" }}
              >
                pressure.
              </motion.span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              className="mt-6 max-w-md font-sans text-lg leading-relaxed sm:text-xl"
              style={{ color: "var(--text-secondary)" }}
            >
              Before it counts. AI-powered interview simulations built to help you think clearly, communicate better, and walk into the real interview prepared.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease }}
              className="mt-10 flex items-center gap-8"
            >
              <a
                href="#practice"
                data-cursor="start"
                className="group relative inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] font-bold transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text)" }}
              >
                Start an interview
                <motion.span
                  className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </motion.span>
              </a>
              <a
                href="#how-it-works"
                className="font-mono text-[12px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text)]"
                style={{ color: "var(--text-secondary)" }}
              >
                Explore
              </a>
            </motion.div>
          </motion.div>

          {/* Product UI (Cols 7-12, overlapping visually on desktop) */}
          <motion.div
            style={reduced ? undefined : { scale: deviceScale, y: deviceY }}
            className="relative z-20 mt-16 w-full lg:col-span-6 lg:-ml-6 lg:mt-0 lg:w-[110%]"
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.7, ease }}
              className="w-full"
            >
              <InterviewDevice mode={mode} question={demoQuestion.question} meta={demoQuestion.meta} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
