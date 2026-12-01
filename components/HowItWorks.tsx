// components/HowItWorks.tsx
"use client";

import { motion } from "framer-motion";

const pipelineSteps = [
  {
    phase: "PHASE 01",
    title: "Discover",
    description:
      "Continuously scan for potential customers and high-intent opportunities across your total addressable market.",
  },
  {
    phase: "PHASE 02",
    title: "Understand",
    description:
      "Ingest customer interactions, historical context, and buying signals to build a complete, real-time relationship graph.",
  },
  {
    phase: "PHASE 03",
    title: "Execute",
    description:
      "Deploy specialized AI agents to handle personalized outreach, follow-ups, and CRM updates autonomously.",
  },
  {
    phase: "PHASE 04",
    title: "Optimize",
    description:
      "Refine your sales motions and forecast accuracy through compounding machine intelligence.",
  },
];

export function HowItWorks() {
  return (
    <section id="workflow" className="border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 md:mb-24 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            The Autonomous Lifecycle
          </h2>
          <p className="text-lg text-muted">
            A continuous loop of intelligence that learns your market, engages
            your buyers, and closes the operational gaps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop: Horizontal, Mobile: Vertical) */}
          <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-border md:left-0 md:right-0 md:top-6 md:bottom-auto md:h-[1px] md:w-full" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {pipelineSteps.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-14 md:pl-0 md:pt-14"
              >
                {/* Node Point */}
                <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border border-border bg-background md:left-auto md:-top-0 md:h-12 md:w-12 z-10 transition-colors hover:border-accent">
                  <div className="h-2 w-2 rounded-sm bg-accent" />
                </div>

                {/* Content */}
                <div className="flex flex-col">
                  <span className="mb-2 font-mono text-xs font-bold text-accent tracking-widest">
                    {step.phase}
                  </span>
                  <h3 className="mb-3 text-xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
