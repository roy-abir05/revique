// app/careers/page.tsx
"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  ArrowRight,
  Lock,
  X,
  UploadCloud,
  CheckCircle2,
} from "lucide-react";
import { useState, useRef } from "react";

const openRoles = [
  {
    id: "eng-01",
    title: "Founding Backend Engineer",
    department: "Engineering",
    location: "Kolkata",
    type: "Full-time",
  },
  {
    id: "ai-02",
    title: "Senior Applied AI Researcher",
    department: "Artificial Intelligence",
    location: "Kolkata",
    type: "Full-time",
  },
  {
    id: "prod-01",
    title: "Founding Product Designer",
    department: "Design",
    location: "Kolkata",
    type: "Full-time",
  },
];

const closedRoles = [
  {
    id: "int-01",
    title: "Software Development Engineer",
    department: "Engineering",
    type: "6-month Intern",
  },
  {
    id: "int-02",
    title: "AI Developer",
    department: "Artificial Intelligence",
    type: "6-month Intern",
  },
  {
    id: "int-03",
    title: "Data Analyst",
    department: "Data & Analytics",
    type: "6-month Intern",
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<{ title: string } | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");

  const handleApplyClick = (role: { title: string }) => {
    setSelectedRole(role);
    setIsSuccess(false);
    setFileError("");
    setFileName("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        setFileError("Only PDF files are accepted.");
        setFileName(""); // Clear on error
        e.target.value = "";
      } else if (file.size > 5 * 1024 * 1024) {
        setFileError("File size must be under 5MB.");
        setFileName(""); // Clear on error
        e.target.value = "";
      } else {
        setFileError("");
        setFileName(file.name); // Save the file name
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fileError) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setSelectedRole(null), 3000);
    }, 1500);
  };

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground selection:bg-accent selection:text-black">
      <Navbar />

      {/* Careers Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-48 lg:pb-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Build the autonomous <br />
              <span className="text-muted">revenue future.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              We are a lean, technical team replacing legacy SaaS dashboards
              with active AI agents. Join us in Kolkata to build the next
              generation of B2B software.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="flex-1 pb-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="mb-6 text-sm font-mono uppercase tracking-widest text-accent">
              Open Positions
            </h2>
            <div className="flex flex-col gap-4">
              {openRoles.map((role, i) => (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  onClick={() => handleApplyClick(role)}
                  className="group relative flex cursor-pointer flex-col justify-between border border-border bg-surface p-6 transition-all hover:border-accent/50 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                      {role.title}
                    </h3>
                    <div className="flex items-center gap-4 font-mono text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> {role.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {role.type}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-4 sm:mt-0">
                    <span className="hidden rounded-sm border border-border bg-background px-3 py-1 text-xs font-medium text-muted sm:block">
                      {role.department}
                    </span>
                    <ArrowRight className="h-5 w-5 -translate-x-2 text-muted transition-all group-hover:translate-x-0 group-hover:text-accent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-mono uppercase tracking-widest text-muted">
              Past Opportunities
            </h2>
            <div className="flex flex-col gap-4">
              {closedRoles.map((role, i) => (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: openRoles.length * 0.1 + i * 0.1,
                  }}
                  className="flex flex-col justify-between border border-border/50 bg-surface/30 p-6 opacity-50 grayscale sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-foreground line-through decoration-border">
                      {role.title}
                    </h3>
                    <div className="flex items-center gap-4 font-mono text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {role.type}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3 sm:mt-0">
                    <span className="text-xs font-medium text-muted">
                      {role.department}
                    </span>
                    <div className="flex items-center gap-1.5 border border-border bg-background/50 px-3 py-1 text-xs font-bold text-muted">
                      <Lock className="h-3 w-3" /> Closed
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />

      {/* Application Modal Overlay */}
      <AnimatePresence>
        {selectedRole && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg border border-border bg-surface p-6 shadow-2xl sm:p-8"
            >
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute right-4 top-4 text-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="mb-4 h-12 w-12 text-secondary-accent" />
                  <h3 className="text-xl font-bold text-foreground">
                    Application Received
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    We will review your profile for the {selectedRole.title}{" "}
                    role and get back to you.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-foreground">
                      Apply for {selectedRole.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Kolkata Engineering Hub
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted">
                        LinkedIn / GitHub Profile URL
                      </label>
                      <input
                        type="url"
                        required
                        className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent"
                        placeholder="https://..."
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted">
                        Resume (PDF, max 5MB)
                      </label>
                      <div
                        className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-border bg-background py-6 text-sm hover:bg-border/30"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <UploadCloud
                          className={`h-5 w-5 ${fileName ? "text-accent" : "text-muted"}`}
                        />
                        <span
                          className={
                            fileName
                              ? "text-foreground font-medium"
                              : "text-muted"
                          }
                        >
                          {fileName ? fileName : "Upload Document"}
                        </span>
                      </div>
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="application/pdf"
                        required
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      {fileError && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {fileError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-4 flex w-full items-center justify-center bg-accent py-3.5 text-sm font-bold text-background transition-all hover:brightness-110 disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
