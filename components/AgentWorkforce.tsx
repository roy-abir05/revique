// components/AgentWorkforce.tsx
"use client";

import { motion } from "framer-motion";
import { TerminalSquare, Activity } from "lucide-react";

const agents = [
  { name: "Prospect Research Agent", status: "active", color: "bg-accent" },
  { name: "Lead Qualification Agent", status: "standby", color: "bg-muted" },
  { name: "Outreach Agent", status: "active", color: "bg-secondary-accent" },
  { name: "Meeting Intel Agent", status: "standby", color: "bg-muted" },
  { name: "Follow-up Agent", status: "standby", color: "bg-muted" },
  { name: "Pipeline Intel Agent", status: "active", color: "bg-accent" },
];

const executionLogs = [
  {
    time: "09:41:02",
    agent: "Prospect Research",
    action: "Identified trigger event: Series B funding for Acme Corp.",
    type: "info",
  },
  {
    time: "09:41:05",
    agent: "Lead Qualification",
    action: "Scored Acme Corp at 92/100 based on ICP parameters.",
    type: "success",
  },
  {
    time: "09:42:12",
    agent: "Outreach Agent",
    action:
      "Drafted and queued personalized email sequence to VP of Engineering.",
    type: "action",
  },
  {
    time: "14:30:00",
    agent: "Meeting Intel",
    action:
      "Processed Zoom transcript. Extracted 2 key objections (Pricing, Integration).",
    type: "info",
  },
  {
    time: "14:30:05",
    agent: "Pipeline Intel",
    action: "Updated Deal Stage: Negotiation. Probability adjusted to 65%.",
    type: "action",
  },
];

export function AgentWorkforce() {
  return (
    <section id="agents" className="border-t border-border bg-background py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 md:mb-20 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              Your Autonomous <br />
              <span className="text-muted">Revenue Workforce.</span>
            </h2>
            <p className="text-lg text-muted max-w-lg">
              Revique isn't just a copilot. It operates as a coordinated team of
              specialized AI agents that execute complex sales motions in the
              background while you focus on relationship building.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <div className="inline-flex items-center gap-2 border border-border bg-surface px-4 py-2 font-mono text-xs text-foreground">
              <Activity className="h-4 w-4 text-accent" />
              SYSTEM.STATUS: OPERATIONAL
            </div>
          </div>
        </div>

        {/* Execution Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-lg border border-border bg-surface shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/50 px-4 py-3">
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-sm bg-border/80" />
                <div className="h-3 w-3 rounded-sm bg-border/80" />
                <div className="h-3 w-3 rounded-sm bg-border/80" />
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted">
                <TerminalSquare className="h-4 w-4" />
                revique-agent-cluster
              </div>
            </div>
            <div className="text-xs font-mono text-muted hidden sm:block">
              UPTIME: 99.9%
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
            {/* Left Sidebar - Active Agents */}
            <div className="border-r border-border bg-background/30 p-4 md:col-span-1 border-b md:border-b-0">
              <h3 className="mb-4 font-mono text-xs font-bold text-muted uppercase tracking-widest">
                Active Cluster
              </h3>
              <div className="flex flex-col gap-3">
                {agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="flex items-center justify-between group"
                  >
                    <span className="font-mono text-xs text-foreground/80 group-hover:text-foreground transition-colors">
                      {agent.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${agent.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Main Panel - Execution Logs */}
            <div className="p-4 md:col-span-3 bg-surface/50 font-mono">
              <div className="mb-4 border-b border-border/50 pb-2 text-xs text-muted">
                LIVE EXECUTION FEED
              </div>
              <div className="flex flex-col gap-4">
                {executionLogs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.15 }}
                    className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 group"
                  >
                    <div className="text-xs text-muted shrink-0 mt-0.5">
                      [{log.time}]
                    </div>
                    <div>
                      <span
                        className={`text-xs font-bold mr-2 ${
                          log.type === "success"
                            ? "text-accent"
                            : log.type === "action"
                              ? "text-secondary-accent"
                              : "text-foreground"
                        }`}
                      >
                        {log.agent}
                      </span>
                      <span className="text-xs text-muted group-hover:text-foreground/80 transition-colors">
                        {log.action}
                      </span>
                    </div>
                  </motion.div>
                ))}

                {/* Blinking Cursor */}
                <div className="flex items-center gap-6 mt-2 opacity-50">
                  <div className="text-xs text-muted shrink-0">[SYS.WAIT]</div>
                  <motion.div
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="h-3 w-2 bg-accent"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
