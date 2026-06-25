export interface PhilosophyItem {
  icon: string;
  num: string;
  title: string;
  asum: string;
  desc: string;
}

export const philosophy: PhilosophyItem[] = [
  {
    icon: "⚖",
    num: "Principle I",
    title: "Prefer Simplicity",
    asum: "Interesting solutions are easy to design. Reliable ones are harder.",
    desc: "We try to keep systems understandable and add complexity only when there's a clear reason for it. The goal is always a system you can reason about under pressure — not one that requires heroics to debug.",
  },
  {
    icon: "◆",
    num: "Principle II",
    title: "Enforce Invariants by Design",
    asum: "Correctness should come from design, not convention.",
    desc: "We lean on the type system and runtime to make wrong states unrepresentable. If a state transition is invalid, the system should refuse it at compile or init time — not log it and hope someone notices.",
  },
  {
    icon: "◇",
    num: "Principle III",
    title: "Treat AI as a Tool",
    asum: "Models advise. Deterministic systems decide. Accountability matters.",
    desc: "LLMs and ML models can assist with analysis and decision support, but critical decisions must remain observable, deterministic, and accountable. AI output is advisory — never directly connected to actuators.",
  },
  {
    icon: "○",
    num: "Principle IV",
    title: "Observability First",
    asum: "If you can't see what a system is doing, you can't trust it.",
    desc: "Logs, traces, and metrics are not afterthoughts — they go in from the start. Every service should expose what it's doing, why it made a decision, and what it's waiting on. Understanding a system is part of making it reliable.",
  },
  {
    icon: "~",
    num: "Principle V",
    title: "Move Carefully",
    asum: "Shipping quickly is useful. Maintaining trust is more important.",
    desc: "We prefer measured, reversible decisions over fast moves that erode confidence. A system that stays up and degrades gracefully is more valuable than one that ships features at the cost of predictability.",
  },
];
