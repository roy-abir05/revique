// components/Hero.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Subtle background glow to frame the hero text */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 bg-secondary-accent/5 blur-[120px] rounded-full" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl"
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 border border-border bg-surface/50 px-3 py-1 text-sm text-muted">
            <span className="flex h-2 w-2 rounded-full bg-accent"></span>
            Revique Beta v1.0
          </div>

          {/* Headline */}
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl mb-8">
            Your Revenue Engine. <br className="hidden sm:block" />
            <span className="text-muted">Now Autonomous.</span>
          </h1>

          {/* Subtext */}
          <p className="mb-10 text-lg leading-8 text-muted sm:text-xl">
            Meet Revique — the AI-native operating system that discovers
            opportunities, understands customers, automates sales workflows, and
            helps your business close more deals.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#early-access">
              <button className="flex w-full sm:w-auto items-center justify-center gap-2 bg-accent px-8 py-3.5 text-sm font-bold text-black transition-all hover:brightness-110 active:scale-95">
                Get Early Access
                <ArrowDown className="h-4 w-4" />
              </button>
            </Link>
            <Link href="#problem">
              <button className="flex w-full sm:w-auto items-center justify-center gap-2 border border-border bg-surface px-8 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-border/50">
                Explore the Platform
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard/Product Mockup Abstraction */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-20 max-w-5xl"
        >
          <div className="relative rounded-lg border border-border bg-surface shadow-2xl overflow-hidden">
            {/* Window Header */}
            <div className="flex items-center border-b border-border bg-background/50 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-border" />
                <div className="h-3 w-3 rounded-full bg-border" />
                <div className="h-3 w-3 rounded-full bg-border" />
              </div>
              <div className="mx-auto flex items-center gap-2 text-xs font-mono text-muted">
                <Terminal className="h-3 w-3" />
                agent-workspace.rq
              </div>
            </div>

            {/* Window Content - Abstract Representation of AI Agents at work */}
            <div className="grid grid-cols-1 md:grid-cols-3 h-[400px]">
              {/* Sidebar */}
              <div className="hidden md:block border-r border-border bg-background/20 p-4">
                <div className="space-y-4">
                  <div className="h-2 w-16 bg-border/50 rounded" />
                  <div className="space-y-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-2 rounded bg-background/40 border border-border/50"
                      >
                        <div className="h-2 w-2 rounded-full bg-secondary-accent" />
                        <div className="h-2 w-full bg-border/30 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Feed */}
              <div className="col-span-1 md:col-span-2 p-6 bg-surface/50 font-mono text-sm">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2 w-2 rounded-sm bg-accent shrink-0" />
                    <div>
                      <p className="text-foreground">
                        Outreach Agent{" "}
                        <span className="text-muted">
                          initialized analysis on Target Account: TechCorp.
                        </span>
                      </p>
                      <p className="text-muted mt-2 text-xs">
                        Identified 3 key decision makers. Crafting personalized
                        value propositions based on recent Q3 earnings report.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 opacity-70">
                    <div className="mt-1 h-2 w-2 rounded-sm bg-secondary-accent shrink-0" />
                    <div>
                      <p className="text-foreground">
                        Pipeline Intelligence{" "}
                        <span className="text-muted">updated Deal Stage.</span>
                      </p>
                      <p className="text-muted mt-2 text-xs">
                        Moved "Acme Corp Enterprise License" to Procurement
                        Phase. Risk: Low.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom fading overlay for mystery */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
