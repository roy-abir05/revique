// components/StatusQuo.tsx
"use client";

import { motion } from "framer-motion";
import { Database, DatabaseZap, Clock, Layers } from "lucide-react";

const frictionPoints = [
  {
    id: "ERR_01",
    icon: Database,
    title: "The Dead Database",
    description:
      "Traditional CRMs require sales teams to manually enter information and update records. They don't work for you; you work for them as a human data-pipeline.",
  },
  {
    id: "ERR_02",
    icon: Layers,
    title: "Fragmented Context",
    description:
      "Customer interactions are scattered across emails, calendars, and notes. Getting a unified view of a deal's status requires tedious manual compilation.",
  },
  {
    id: "ERR_03",
    icon: Clock,
    title: "Missed Execution",
    description:
      "Relying on human memory and static reminders means high-value opportunities slip through the cracks while reps are bogged down by administrative overhead.",
  },
];

export function StatusQuo() {
  return (
    <section id="problem" className="relative border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left Column: Sticky Context */}
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
              The old way of selling <br />
              <span className="text-muted">is fundamentally broken.</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted mb-8">
              For decades, revenue teams have been forced to act as
              administrators. Instead of building relationships and closing
              deals, your best talent spends hours logging calls, updating
              pipeline stages, and hunting for context.
            </p>
            <div className="inline-flex items-center gap-2 border border-border bg-surface px-4 py-2">
              <DatabaseZap className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-foreground">
                Revique flips the model: AI does the operations, humans do the
                selling.
              </span>
            </div>
          </div>

          {/* Right Column: Friction Logs */}
          <div className="flex flex-col gap-6">
            {frictionPoints.map((point, index) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative border border-border bg-surface p-8 transition-colors hover:bg-border/30"
              >
                {/* Monospace Log ID */}
                <div className="mb-6 flex items-center justify-between border-b border-border/50 pb-4">
                  <span className="font-mono text-xs text-muted group-hover:text-foreground transition-colors">
                    sys.log.{point.id}
                  </span>
                  <point.icon className="h-5 w-5 text-muted" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-foreground">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
