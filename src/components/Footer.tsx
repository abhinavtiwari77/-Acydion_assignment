import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer
      className="relative px-5 py-20 sm:px-12 lg:py-24"
      style={{
        backgroundColor: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-16 lg:grid lg:grid-cols-12 lg:gap-16">

          {/* Left Column (Brand + Statement) */}
          <div className="lg:col-span-6">
            <a
              href="#top"
              className="font-mono text-[14px] font-medium tracking-tight transition-opacity hover:opacity-70"
              style={{ color: "var(--text)" }}
              aria-label="interprep.ai — home"
            >
              interprep.ai
            </a>
            <h3
              className="mt-8 max-w-[14ch] font-display font-light text-4xl leading-[1.05] tracking-[-0.015em]"
              style={{ color: "var(--text)" }}
            >
              Practice the pressure.{" "}
              <span style={{ color: "var(--text-secondary)" }}>Before it counts.</span>
            </h3>
          </div>

          {/* Right Column (Navigation) */}
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <nav className="flex flex-col gap-6" aria-label="Footer navigation">
              {[
                { label: "Experience", href: "#how-it-works" },
                { label: "Practice",   href: "#practice"    },
                { label: "Start practicing ↗", href: "#practice", accent: true },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit font-mono text-[12px] uppercase tracking-[0.1em] transition-colors hover:text-[var(--text)]"
                  style={{ color: link.accent ? "var(--accent)" : "var(--text-secondary)" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="mt-24 flex items-center justify-between pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span
            className="font-mono text-[11px] uppercase tracking-[0.1em]"
            style={{ color: "var(--text-faint)" }}
          >
            © {new Date().getFullYear()} InterPrep.ai
          </span>

          {/* ONE subtle visual signature */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ backgroundColor: "var(--accent)" }} />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.16em]"
              style={{ color: "var(--text-faint)" }}
            >
              System ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
