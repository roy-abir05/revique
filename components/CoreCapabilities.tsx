// components/CoreCapabilities.tsx
"use client";

import { motion } from "framer-motion";
import { Cpu, Users, Network, Waypoints, LineChart } from "lucide-react";

export function CoreCapabilities() {
  return (
    <section
      id="product"
      className="border-t border-border bg-background py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-sm font-mono tracking-widest text-accent uppercase mb-3">
            Core Architecture
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A unified intelligence layer for <br className="hidden sm:block" />
            your entire revenue operation.
          </h3>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* 1. AI Sales Agents (Large Cell) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative flex flex-col justify-between overflow-hidden border border-border bg-surface p-8 md:col-span-2"
          >
            <div className="relative z-10 mb-12">
              <Cpu className="mb-4 h-6 w-6 text-accent" />
              <h4 className="mb-2 text-xl font-bold text-foreground">
                AI Sales Agents
              </h4>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                A coordinated workforce of specialized agents that research
                accounts, qualify leads, and generate hyper-personalized
                outreach autonomously.
              </p>
            </div>
            {/* Abstract UI Preview */}
            <div className="relative z-10 flex flex-col gap-2 rounded-md border border-border/50 bg-background/50 p-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-border/50 pb-2 text-muted">
                <span>Task: Lead Qualification</span>
                <span className="text-secondary-accent">Active</span>
              </div>
              <div className="mt-2 text-foreground/80">
                &gt; Analyzing TechCorp Q3 Earnings... <br />
                &gt; Match Score: 94% <br />
                &gt; Drafting intro payload...
              </div>
            </div>
          </motion.div>

          {/* 2. Intelligent CRM (Small Cell) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative flex flex-col border border-border bg-surface p-8"
          >
            <Users className="mb-4 h-6 w-6 text-muted group-hover:text-foreground transition-colors" />
            <h4 className="mb-2 text-xl font-bold text-foreground">
              Intelligent CRM
            </h4>
            <p className="text-sm leading-relaxed text-muted mb-8">
              Self-updating profiles. The CRM listens to your communications and
              updates records, deal stages, and context without human data
              entry.
            </p>
            <div className="mt-auto flex items-center gap-3">
              <div className="h-8 w-8 rounded-full border border-border bg-background flex items-center justify-center text-xs font-bold text-foreground">
                TC
              </div>
              <div className="flex flex-col gap-1">
                <div className="h-2 w-20 bg-border rounded-full" />
                <div className="h-2 w-12 bg-border/50 rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* 3. Communication Intelligence (Small Cell) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative flex flex-col border border-border bg-surface p-8"
          >
            <Network className="mb-4 h-6 w-6 text-muted group-hover:text-foreground transition-colors" />
            <h4 className="mb-2 text-xl font-bold text-foreground">
              Comm. Intelligence
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Connects to your inbox and calendar to summarize meetings, detect
              buying signals, and extract core objections in real time.
            </p>
          </motion.div>

          {/* 4. Autonomous Workflows (Small Cell) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative flex flex-col border border-border bg-surface p-8"
          >
            <Waypoints className="mb-4 h-6 w-6 text-muted group-hover:text-foreground transition-colors" />
            <h4 className="mb-2 text-xl font-bold text-foreground">
              Auto-Workflows
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Dynamic pipeline progression. Triggers internal alerts and
              auto-schedules follow-ups based on prospect activity and intent
              scoring.
            </p>
          </motion.div>

          {/* 5. Revenue Intelligence (Small Cell) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="group relative flex flex-col border border-border bg-surface p-8"
          >
            <LineChart className="mb-4 h-6 w-6 text-muted group-hover:text-foreground transition-colors" />
            <h4 className="mb-2 text-xl font-bold text-foreground">
              Revenue Intel
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Forecast potential revenue and visualize stalled deals. Query your
              pipeline using natural language instead of building complex
              reports.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
