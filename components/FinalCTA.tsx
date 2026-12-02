"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate submission acknowledgment
    setIsSubmitted(true);
    setEmail("");

    // Hide the success message after 4 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <>
      <section
        id="early-access"
        className="border-t border-border bg-background py-32 lg:py-48"
      >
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
              Let AI handle the busywork while your team focuses on what
              matters. Join the next generation of autonomous revenue
              organizations.
            </p>

            <form
              onSubmit={handleSubmit}
              className="relative mx-auto flex max-w-md flex-col sm:flex-row items-center justify-center gap-3"
            >
              <input
                type="email"
                required
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-border bg-surface px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
              />
              <button
                type="submit"
                className="flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 bg-accent px-8 py-4 text-sm font-bold text-black transition-all hover:brightness-110 active:scale-95"
              >
                Get Early Access
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Success Acknowledgment Popup */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-14 left-0 right-0 flex items-center justify-center gap-2 text-secondary-accent text-sm font-medium"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Access requested. We will be in touch shortly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Careers Banner (Pre-Footer) */}
      <div className="border-t border-border bg-surface py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-8">
          <p className="text-sm text-muted text-center sm:text-left">
            Building the autonomous revenue future?{" "}
            <span className="font-medium text-foreground">
              We are hiring engineers in Kolkata.
            </span>
          </p>
          <Link
            href="/careers"
            className="group flex items-center gap-2 text-sm font-bold text-secondary-accent transition-all hover:brightness-125"
          >
            View Open Roles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </>
  );
}
