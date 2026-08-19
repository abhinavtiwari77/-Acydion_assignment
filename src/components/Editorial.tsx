import { motion, useTransform, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ease = [0.19, 1, 0.22, 1] as const;

function ScrollFadeText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 30%"] });
  const words = text.split(" ");

  return (
    <div ref={ref} aria-label={text} className={className}>
      {words.map((word, i) => {
        const start = (i / words.length) * 0.7;
        const end   = start + 0.35;
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.12, 1]);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const op = useSpring(opacity, { stiffness: 80, damping: 18 });
        return (
          <motion.span key={i} style={{ opacity: op }} aria-hidden="true" className="inline">
            {word}{i < words.length - 1 ? " " : ""}
          </motion.span>
        );
      })}
    </div>
  );
}

const marqueeItems = [
  "Technical", "Behavioral", "System Design",
  "Frontend", "Backend", "Problem Solving",
  "Communication", "Leadership",
];

export function Editorial() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-32 sm:py-48" style={{ backgroundColor: "var(--bg)" }}>
      {/* Borders */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ backgroundColor: "var(--border)" }} aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ backgroundColor: "var(--border)" }} aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-12">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-10 lg:col-start-2">
            
            <div className="mb-12 flex items-center gap-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease }}
                style={{ transformOrigin: "left", backgroundColor: "var(--accent)", height: 1, width: 32 }}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-faint)" }}>
                The core philosophy
              </span>
            </div>

            <div
              className="font-display font-light leading-[1.05] tracking-[-0.015em]"
              style={{ fontSize: "clamp(36px, 5vw, 84px)", color: "var(--text)" }}
            >
              {reduced ? (
                <p>
                  Good interviews aren't about having every answer.{" "}
                  <span style={{ color: "var(--text-secondary)" }}>
                    They're about knowing how to think.
                  </span>
                </p>
              ) : (
                <ScrollFadeText text="Good interviews aren't about having every answer. They're about knowing how to think." />
              )}
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, delay: 0.2, ease }}
              style={{ transformOrigin: "left", backgroundColor: "var(--border-strong)", height: 1, width: 80, marginTop: 48 }}
              aria-hidden="true"
            />

            <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:gap-20">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, ease }}
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Most interview prep is comfortable. You read a guide, you memorize an answer, you feel ready. Then the real question lands — and the pressure changes everything.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: 0.1, ease }}
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                InterPrep simulates that exact pressure. We expose you to real technical and behavioral scenarios, analyzing not just what you say, but how you construct your thoughts in real time.
              </motion.p>
            </div>

          </div>
        </div>
      </div>

      <div className="mt-24 overflow-hidden" aria-hidden="true">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="font-display font-light text-[13px] uppercase tracking-[0.18em]"
              style={{ color: "var(--text-faint)" }}
            >
              {item}
              {i < marqueeItems.length * 2 - 1 && (
                <span className="mx-6" style={{ color: "var(--border-strong)" }}>·</span>
              )}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
