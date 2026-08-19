import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Experience", href: "#how-it-works" },
  { label: "Practice",   href: "#practice"    },
];

const ease = [0.19, 1, 0.22, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [mounted, setMounted]   = useState(false);
  const { scrollY }             = useScroll();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
        <motion.div
          initial={{ y: -56, opacity: 0 }}
          animate={mounted ? { y: 0, opacity: 1 } : undefined}
          transition={{ duration: 0.8, ease }}
          className="pointer-events-auto"
        >
          <motion.div
            animate={{
              backgroundColor: scrolled ? "rgba(245, 242, 235, 0.96)" : "transparent",
            }}
            transition={{ duration: 0.4, ease }}
            style={{
              borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
            }}
          >
            <nav
              className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-12"
              style={{ height: scrolled ? 64 : 100, transition: "height 0.4s cubic-bezier(0.19,1,0.22,1)" }}
            >
              {/* Wordmark */}
              <a
                href="#top"
                aria-label="InterPrep.ai — home"
                className="font-mono text-[13px] font-medium tracking-tight transition-opacity hover:opacity-70"
                style={{ color: "var(--text)" }}
              >
                interprep.ai
              </a>

              {/* Desktop links */}
              <div className="hidden flex-1 items-center justify-center md:flex">
                <ul className="flex items-center gap-16">
                  {LINKS.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="font-mono text-[12px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text)]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Desktop CTA */}
              <div className="hidden md:flex justify-end">
                <a
                  href="#practice"
                  data-cursor="start"
                  className="group flex items-center gap-2 font-mono text-[12px] uppercase font-bold tracking-[0.1em] transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text)" }}
                >
                  Start practicing
                  <motion.span
                    className="inline-block"
                    transition={{ duration: 0.2 }}
                  >
                    ↗
                  </motion.span>
                </a>
              </div>

              {/* Mobile toggle */}
              <button
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="font-mono text-[12px] uppercase tracking-[0.1em] md:hidden transition-colors hover:text-[var(--text-secondary)]"
                style={{ color: "var(--text)" }}
              >
                {open ? "Close" : "Menu"}
              </button>
            </nav>
          </motion.div>
        </motion.div>
      </header>

      {/* Full-screen Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 flex flex-col md:hidden"
            style={{ backgroundColor: "var(--bg)" }}
          >
            <div className="flex flex-1 flex-col justify-center px-8">
              <motion.div
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
                className="flex flex-col gap-10"
              >
                {LINKS.map((l) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
                    }}
                    className="font-display text-5xl font-light tracking-tight"
                    style={{ color: "var(--text)" }}
                  >
                    {l.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#practice"
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
                  }}
                  className="mt-6 font-display text-5xl font-light tracking-tight transition-colors"
                  style={{ color: "var(--accent)" }}
                >
                  Start practicing ↗
                </motion.a>
              </motion.div>
            </div>
            <div className="p-8 pb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em]" style={{ color: "var(--text-secondary)" }}>
                © 2026 Interprep.ai
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
