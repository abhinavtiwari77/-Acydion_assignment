export type InterviewMode = {
  id: string;
  label: string;
  question: string;
  meta: [string, string, string];
};

export const interviewModes: InterviewMode[] = [
  {
    id: "technical",
    label: "Technical",
    question: "Explain how React reconciliation works, and why keys matter.",
    meta: ["Frontend Engineer", "Technical", "Intermediate"],
  },
  {
    id: "behavioral",
    label: "Behavioral",
    question: "Tell me about a time you disagreed with a technical decision.",
    meta: ["Any Role", "Behavioral", "All levels"],
  },
  {
    id: "system-design",
    label: "System Design",
    question: "How would you design a URL shortener that handles millions of requests?",
    meta: ["Backend Engineer", "System Design", "Advanced"],
  },
  {
    id: "frontend",
    label: "Frontend",
    question: "Walk me through how you'd optimize a slow-rendering list of 10,000 items.",
    meta: ["Frontend Engineer", "Applied", "Intermediate"],
  },
  {
    id: "backend",
    label: "Backend",
    question: "Design a rate limiter for a public API. What trade-offs matter?",
    meta: ["Backend Engineer", "Applied", "Advanced"],
  },
];

/** Qualitative evaluation — no fabricated percentages or scores */
export const evaluationRows: { label: string; tier: 1 | 2 | 3 | 4 | 5; rating: string }[] = [
  { label: "Technical depth",  tier: 3, rating: "Good"       },
  { label: "Communication",    tier: 4, rating: "Strong"      },
  { label: "Problem solving",  tier: 2, rating: "Developing"  },
  { label: "Clarity",          tier: 3, rating: "Good"        },
];

export const improvementPoints = [
  "Explain trade-offs more explicitly",
  "Structure your answer before diving in",
  "Give concrete examples, not just theory",
];
