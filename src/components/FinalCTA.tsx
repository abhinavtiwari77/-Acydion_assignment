import { motion } from "framer-motion";
import { useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const ease = [0.19, 1, 0.22, 1] as const;
const barCount = 12;

function SubtleWaveform() {
  return (
    <div className="flex h-6 items-center gap-1 opacity-60" aria-hidden="true">
      {Array.from({ length: barCount }).map((_, i) => {
        const base = 2 + ((i * 3) % 4);
        return (
          <motion.span
            key={i}
            className="w-[2px] rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
            animate={{ height: [base, base + 12, base * 0.5, base + 6, base] }}
            transition={{
              duration: 1.2 + (i % 3) * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 5) * 0.1,
            }}
          />
        );
      })}
    </div>
  );
}

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  return (
    <section
      id="product"
      ref={ref}
      className="relative overflow-hidden py-36 sm:py-52"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ backgroundColor: "var(--border)" }} aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-12">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-10 lg:col-start-2">
            
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, ease }}
              className="mb-12 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="h-px w-8" style={{ backgroundColor: "var(--text-faint)" }} aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--text-secondary)" }}>
                  Ready?
                </span>
              </div>
              <SubtleWaveform />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease }}
              className="font-display font-light leading-[1.06] tracking-[-0.02em]"
              style={{ fontSize: "clamp(48px, 7vw, 110px)", color: "var(--text)" }}
            >
              Your next interview
              <br />
              <span style={{ color: "var(--text-secondary)" }}>
                shouldn't feel
              </span>
              <br />
              <span style={{ color: "var(--text-secondary)" }}>
                like your first.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease }}
              className="mt-10 max-w-lg text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Practice under real pressure. Understand your patterns. Walk into the real thing prepared.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease }}
              className="mt-14 flex items-center gap-10"
            >
              <a
                href="#practice"
                data-cursor="start"
                className="group relative inline-flex items-center gap-2 font-mono text-[13px] uppercase font-bold tracking-[0.1em] transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text)" }}
              >
                Start practicing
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
                Explore format
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
