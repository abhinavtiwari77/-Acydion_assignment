import { Navbar }          from "./components/Navbar";
import { Hero }            from "./components/Hero";
import { ScrollNarrative } from "./components/ScrollNarrative";
import { Editorial }       from "./components/Editorial";
import { InterviewModes }  from "./components/InterviewModes";
import { FinalCTA }        from "./components/FinalCTA";
import { Footer }          from "./components/Footer";
import { CustomCursor }    from "./components/CustomCursor";
import { EasterEgg }       from "./components/EasterEgg";

export default function App() {
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
      {/* Skip-to-content for keyboard users */}
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        style={{ backgroundColor: "var(--accent)", color: "var(--bg)" }}
      >
        Skip to content
      </a>

      {/* Film grain — subtle texture layer */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Custom cursor — auto-disabled on touch via CSS hover media query */}
      <CustomCursor />

      <Navbar />

      <main id="content">
        <Hero />
        <ScrollNarrative />
        <Editorial />
        <InterviewModes />
        <FinalCTA />
      </main>

      <Footer />
      <EasterEgg />
    </div>
  );
}
