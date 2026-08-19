# InterPrep.ai — Homepage

An immersive, narrative-driven homepage for **InterPrep.ai**, an AI-powered
interview simulation platform. Built as a frontend engineering showcase:
the goal was a page that *demonstrates* the product through motion and
interaction rather than describing it with feature cards.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (CSS-first `@theme` tokens, no config file needed)
- Framer Motion
- lucide-react (menu/close icons only)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks then builds to dist/
npm run preview  # serve the production build locally
```

## Design system

Defined once in `src/index.css` under `@theme`, then consumed as ordinary
Tailwind utilities (`bg-panel`, `text-ink-dim`, `border-hairline`, etc.):

- **Surface** — near-black charcoal (`--color-void`) with two slightly
  lighter panel tones for layered depth, never a flat black.
- **Type** — Manrope for display/body, JetBrains Mono for anything
  technical or data-shaped (timers, status labels, metadata, waveform).
- **Accent** — one color only: signal orange (`--color-signal`),
  reserved for state, emphasis, and calls to action.

## Structure

```
src/
  components/
    Navbar.tsx           scroll-aware chrome, mobile menu
    Hero.tsx              staggered entrance + a real interactive demo
    InterviewDevice.tsx    the product visualization — a state machine,
                           reused across the hero and the scroll narrative
    ScrollNarrative.tsx    scroll-pinned story: question → answer →
                           analysis → feedback
    Editorial.tsx          typographic breather section
    InterviewModes.tsx     interactive mode selector (replaces feature cards)
    FinalCTA.tsx
    Footer.tsx
    CustomCursor.tsx       desktop-only, disabled on touch
    EasterEgg.tsx          Konami code surprise
  hooks/
    useReducedMotion.ts
    useKonami.ts
  lib/
    content.ts             all interview copy/data in one place
```

## Notes

- No fabricated metrics, testimonials, logos, or claims — the evaluation
  numbers shown in the product preview are explicitly a demo, not real
  measured statistics.
- Respects `prefers-reduced-motion`: the scroll-pinned narrative falls
  back to a simple stacked, fade-in layout; the custom cursor and heavy
  transforms are skipped.
- Keyboard-navigable throughout, with visible focus states.

## 🎮 Easter Egg

The homepage contains a hidden Easter egg! If you enter the classic **Konami Code** anywhere on the page, the AI Interviewer will intercept you with a special message.

**How to trigger it:**
Press these keys in order: `↑` `↑` `↓` `↓` `←` `→` `←` `→` `B` `A`

![Easter Egg Triggered](./public/easter-egg.png)

*(Note: Save the screenshot you took as `easter-egg.png` inside the `public/` folder so it renders above!)*
