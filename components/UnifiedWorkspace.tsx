// components/UnifiedWorkspace.tsx
"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Users,
  Briefcase,
  Inbox,
  Settings,
  Search,
  Bell,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  BarChart,
} from "lucide-react";

export function UnifiedWorkspace() {
  return (
    <section id="workspace" className="border-t border-border bg-background py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            The Unified Revenue Workspace.
          </h2>
          <p className="text-lg text-muted">
            Customer information, agent activities, pipeline metrics, and
            communication history—consolidated into a single, intelligent pane
            of glass.
          </p>
        </div>

        {/* CSS-Driven Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-6xl rounded-xl border border-border bg-surface shadow-2xl flex flex-col md:flex-row overflow-hidden h-[700px] md:h-[600px]"
        >
          {/* App Sidebar */}
          <div className="hidden md:flex w-16 flex-col items-center border-r border-border bg-background/50 py-6 gap-8">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-foreground text-background font-mono font-bold text-xs">
              RQ
            </div>
            <div className="flex flex-col gap-6 text-muted">
              <Layout className="h-5 w-5 hover:text-foreground cursor-pointer transition-colors" />
              <Users className="h-5 w-5 text-foreground cursor-pointer transition-colors" />
              <Briefcase className="h-5 w-5 hover:text-foreground cursor-pointer transition-colors" />
              <Inbox className="h-5 w-5 hover:text-foreground cursor-pointer transition-colors" />
              <BarChart className="h-5 w-5 hover:text-foreground cursor-pointer transition-colors" />
            </div>
            <div className="mt-auto">
              <Settings className="h-5 w-5 text-muted hover:text-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Main App Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Topbar */}
            <div className="flex h-14 items-center justify-between border-b border-border px-6 bg-surface">
              <div className="flex items-center gap-2 text-sm text-muted font-medium">
                <span>Pipeline</span>
                <ChevronRight className="h-4 w-4" />
                <span>Enterprise Q4</span>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground">TechCorp Inc.</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 border border-border bg-background/50 px-3 py-1.5 rounded-sm w-64 text-sm text-muted">
                  <Search className="h-4 w-4" />
                  Ask Revique anything...
                </div>
                <Bell className="h-4 w-4 text-muted" />
                <div className="h-7 w-7 rounded-sm bg-border" />
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              {/* Center Column: CRM Data & Timeline */}
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                {/* Account Header */}
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-md bg-background border border-border flex items-center justify-center text-xl font-bold text-foreground">
                      TC
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-foreground">
                        TechCorp Inc.
                      </h1>
                      <div className="flex items-center gap-3 text-sm text-muted mt-1">
                        <span>B2B SaaS</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>$50M - $100M ARR</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>San Francisco, CA</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Deal Pipeline Visualizer */}
                <div className="mb-8 border border-border bg-background/30 rounded-lg p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-foreground">
                      Enterprise Platform License
                    </h3>
                    <span className="text-sm font-mono text-accent">
                      $120,000
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {[
                      "Discovery",
                      "Qualification",
                      "Demo",
                      "Negotiation",
                      "Closed",
                    ].map((stage, i) => (
                      <div key={stage} className="flex-1 flex flex-col gap-2">
                        <div
                          className={`h-1.5 rounded-full ${i < 3 ? "bg-accent" : i === 3 ? "bg-secondary-accent/50 animate-pulse" : "bg-border"}`}
                        />
                        <span
                          className={`text-[10px] uppercase tracking-wider font-mono ${i <= 3 ? "text-foreground" : "text-muted"}`}
                        >
                          {stage}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activity Timeline */}
                <div className="space-y-6">
                  <h3 className="text-sm font-bold text-foreground border-b border-border/50 pb-2">
                    Interaction History
                  </h3>

                  <div className="flex gap-4">
                    <div className="mt-1 bg-border rounded-full p-1.5 h-fit">
                      <MessageSquare className="h-3 w-3 text-muted" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">
                          Sarah Jenkins (VP Eng)
                        </span>
                        <span className="text-xs text-muted">
                          replied to Outreach Agent
                        </span>
                      </div>
                      <div className="mt-2 text-sm text-muted border border-border/50 bg-background/20 p-3 rounded-md">
                        "Thanks for reaching out. We are currently evaluating
                        solutions for Q4. Can we schedule a technical deep dive
                        next Tuesday?"
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Revique Intelligence Panel */}
              <div className="w-full lg:w-80 border-l border-border bg-background/40 flex flex-col">
                <div className="p-4 border-b border-border flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="text-sm font-bold text-foreground">
                    Revique Intelligence
                  </span>
                </div>

                <div className="p-4 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
                  {/* AI Insight Card */}
                  <div className="border border-accent/20 bg-accent/5 p-4 rounded-md">
                    <h4 className="text-xs font-mono text-accent mb-2 uppercase tracking-wide">
                      Signal Detected
                    </h4>
                    <p className="text-sm text-foreground/90">
                      High buying intent. Multiple stakeholders from TechCorp
                      have visited the enterprise pricing page in the last 48
                      hours.
                    </p>
                  </div>

                  {/* Pending Autonomous Action */}
                  <div className="border border-border bg-surface p-4 rounded-md">
                    <h4 className="text-xs font-mono text-muted mb-3 uppercase tracking-wide">
                      Suggested Action
                    </h4>
                    <p className="text-sm text-foreground mb-4">
                      Drafted technical agenda and meeting invite for Sarah
                      Jenkins.
                    </p>
                    <button className="w-full flex items-center justify-center gap-2 bg-foreground text-background py-2 text-sm font-medium hover:bg-muted transition-colors">
                      <CheckCircle2 className="h-4 w-4" />
                      Approve & Send
                    </button>
                    <button className="w-full text-center mt-2 text-xs text-muted hover:text-foreground">
                      Edit Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
