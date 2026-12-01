// components/FinalCTA.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="early-access" className="border-t border-border bg-background py-32 lg:py-48">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Stop Managing Your CRM. <br />
            <span className="text-muted">Start Growing Your Revenue.</span>
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted sm:text-xl">
            Let AI handle the busywork while your team focuses on what matters.
            Join the next generation of autonomous revenue organizations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="flex w-full sm:w-auto items-center justify-center gap-2 bg-accent px-8 py-4 text-sm font-bold text-black transition-all hover:brightness-110 active:scale-95">
              Get Early Access
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
