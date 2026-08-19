import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { InterviewDevice } from "./InterviewDevice";
import { interviewModes } from "../lib/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ease = [0.19, 1, 0.22, 1] as const;

const modeDescriptions: Record<string, string> = {
  technical:       "Data structures, algorithms, React internals, framework concepts.",
  behavioral:      "Situational questions, leadership, conflict resolution, STAR method.",
  "system-design": "Architecture, scalability, trade-offs, distributed systems.",
  frontend:        "Performance, rendering, accessibility, browser APIs.",
  backend:         "APIs, databases, caching, reliability, rate limiting.",
};

/** Subtle mouse-tilt physics on the device */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref     = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mx      = useMotionValue(0);
  const my      = useMotionValue(0);
  const rotX    = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 180, damping: 28 });
  const rotY    = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 180, damping: 28 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="perspective">
      <motion.div
        style={reduced ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function InterviewModes() {
  const [active, setActive] = useState(interviewModes[0].id);
  const current = interviewModes.find((m) => m.id === active) ?? interviewModes[0];

  return (
    <section
      id="practice"
      className="relative py-28 sm:py-36"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ backgroundColor: "var(--border)" }} aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section header — asymmetric, label left, copy right */}
        <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, ease }}
              className="mb-5 flex items-center gap-3"
            >
              <div className="h-px w-8" style={{ backgroundColor: "var(--accent)" }} aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--accent)" }}>
                Choose your format
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: 0.07, ease }}
              className="font-display font-light leading-[1.05] tracking-[-0.015em]"
              style={{ fontSize: "clamp(28px, 4vw, 56px)", color: "var(--text)" }}
            >
              Every interview<br/>is different.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="self-end text-[16px] leading-[1.75] lg:max-w-[42ch]"
            style={{ color: "var(--text-secondary)" }}
          >
            Questions are generated fresh for every session, adapted to your specific role.
            Practice the exact type of interview you're preparing for.
          </motion.p>
        </div>

        {/* Main grid: mode list left, device right */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:gap-16">

          {/* Mode list — accordion-style tabs */}
          <div role="tablist" aria-label="Interview modes">
            {interviewModes.map((m, i) => {
              const isActive = m.id === active;
              return (
                <motion.button
                  key={m.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(m.id)}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease }}
                  className="relative w-full overflow-hidden text-left"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  {/* Active left accent bar */}
                  {isActive && (
                    <motion.div
                      layoutId="mode-accent"
                      className="absolute left-0 top-0 bottom-0 w-[2px]"
                      style={{ backgroundColor: "var(--accent)" }}
                      transition={{ duration: 0.3, ease }}
                    />
                  )}

                  <div
                    className="flex items-start justify-between py-5"
                    style={{ paddingLeft: isActive ? 16 : 0, transition: "padding 0.25s ease" }}
                  >
                    <div>
                      <span
                        className="block text-[15px] font-medium transition-colors duration-200"
                        style={{ color: isActive ? "var(--text)" : "var(--text-secondary)" }}
                      >
                        {m.label}
                      </span>

                      <AnimatePresence>
                        {isActive && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease }}
                            className="block overflow-hidden font-mono text-[11px] leading-relaxed"
                            style={{ color: "var(--text-faint)", marginTop: 4 }}
                          >
                            {modeDescriptions[m.id]}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    <span
                      className="ml-4 mt-[2px] shrink-0 text-[13px] transition-opacity duration-200"
                      style={{
                        color: "var(--accent)",
                        opacity: isActive ? 1 : 0,
                      }}
                    >
                      →
                    </span>
                  </div>
                </motion.button>
              );
            })}

            {/* CTA below mode list */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
              className="mt-8 flex items-center gap-5"
            >
              <a
                href="#practice"
                data-cursor="start"
                className="group flex items-center gap-2 text-[14px] font-medium transition-opacity hover:opacity-70"
                style={{ color: "var(--text)" }}
              >
                <span
                  style={{
                    display: "inline-block",
                    height: 1,
                    width: 24,
                    backgroundColor: "var(--text)",
                    marginRight: 4,
                  }}
                />
                Start this type
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </a>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--text-faint)" }}>
                ~15 min
              </span>
            </motion.div>
          </div>

          {/* Device with tilt */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.975 }}
              transition={{ duration: 0.38, ease }}
            >
              <TiltCard>
                <InterviewDevice mode="question" question={current.question} meta={current.meta} />
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
