export interface WorkArea {
  icon: string;
  color: string;
  name: string;
  desc: string;
}

export const workAreas: WorkArea[] = [
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    color: "g",
    name: "Security & Kernel Engineering",
    desc: "eBPF-based threat detection (CO-RE / BTF), Linux security engines, autonomous response orchestration, Purple Team SOC workflows, identity enforcement.",
  },
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>',
    color: "b",
    name: "AI & LLM Tooling",
    desc: "Local inference, multi-provider routing, AI-assisted workflows, document intelligence, RAG systems, and on-device inference with deterministic safety constraints.",
  },
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    color: "g",
    name: "Systems Programming",
    desc: "Rust, eBPF, Linux internals, observability, and performance engineering. Building at the boundary between kernel and userspace.",
  },
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    color: "b",
    name: "Cloud-native Infrastructure",
    desc: "Kubernetes operators, GitOps, CRD-driven policy engines, platform engineering, and hardened deployment pipelines at scale.",
  },
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    color: "a",
    name: "Data Platforms",
    desc: "Streaming pipelines, analytical storage (ClickHouse, Iceberg), observability backends, and real-time telemetry processing built to stay up under load.",
  },
  {
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    color: "g",
    name: "Developer Tools",
    desc: "CLIs, TUI applications (Ratatui), native desktop apps (GPUI, Tauri), and backend systems — internal tooling built because off-the-shelf doesn't fit well enough to trust.",
  },
];
