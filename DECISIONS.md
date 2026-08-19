# Decisions & Trade-offs

## 1. Why this ingestion strategy over the obvious alternative you rejected?
We chose a static, typed data configuration approach (via `content.ts`) for the mock interview questions and states rather than setting up a dynamic CMS or a mock JSON server backend. The obvious alternative—a dedicated backend service for fetching questions—would introduce unnecessary latency and deployment complexity for a frontend-focused assignment. Storing the mock data directly in the application bundle guarantees zero-latency state transitions for the scroll narrative and ensures the complex Framer Motion choreography can execute synchronously without race conditions.

## 2. One trade-off you made under the time limit, and what you’d do with a real week.
**Trade-off:** The "active listening" states and waveforms in the UI are entirely simulated using CSS/Framer Motion timing functions rather than reacting to real audio input streams.
**With a real week:** I would implement a WebRTC or `MediaRecorder` pipeline to capture microphone input, pipe it into a lightweight Web Audio API analyzer node, and drive the waveform visualizer using real-time frequency data to make the interaction genuinely reactive.

## 3. Where did you use AI tools, and what did you personally verify or change afterward?
I used AI tools to rapidly scaffold the boilerplate for the Framer Motion choreography (specifically the complex scroll-driven timeline in the narrative section) and to generate the base Tailwind grids.
**Verification/Changes:** The AI-generated animations were initially too floaty and disjointed. I manually intervened to rewrite the easing curves (enforcing a strict `[0.19, 1, 0.22, 1]` cubic-bezier across the app), fixed CSS Grid overflow issues on the asymmetric Hero layout, and painstakingly adjusted the typography scale (Fraunces + JetBrains Mono) to achieve the editorial "Awwwards" feel rather than a generic SaaS look.
