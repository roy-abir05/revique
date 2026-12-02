// components/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              width={200}
              height={40}
              priority
              alt="Revique"
              className="h-7 w-auto -ml-2.5 object-contain object-left sm:h-8"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#problem"
            className="text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            The Problem
          </Link>
          <Link
            href="#product"
            className="text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            Capabilities
          </Link>
          <Link
            href="#workflow"
            className="text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            Workflow
          </Link>
          <Link
            href="#agents"
            className="text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            Agents
          </Link>
          <Link
            href="#workspace"
            className="text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            Workspace
          </Link>
        </div>

        {/* CTAs & Hiring Badge */}
        <div className="hidden md:flex items-center gap-5">
          <Link
            href="/careers"
            className="flex items-center gap-2 text-xs font-mono font-bold text-secondary-accent border border-secondary-accent/30 bg-secondary-accent/10 px-3 py-1.5 hover:bg-secondary-accent/20 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-accent"></span>
            </span>
            We're Hiring
          </Link>
          <Link
            href="#early-access"
            className="bg-accent px-5 py-2.5 text-sm font-bold text-background transition-all hover:brightness-110 active:scale-95"
          >
            Get Early Access
          </Link>
        </div>

        {/* Mobile Menu Toggle (Animated Icon) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative h-6 w-6 text-foreground outline-none"
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-border bg-surface origin-top"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <Link
                onClick={closeMenu}
                href="#problem"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                The Problem
              </Link>
              <Link
                onClick={closeMenu}
                href="#product"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Capabilities
              </Link>
              <Link
                onClick={closeMenu}
                href="#workflow"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Workflow
              </Link>
              <Link
                onClick={closeMenu}
                href="#agents"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Agents
              </Link>
              <Link
                onClick={closeMenu}
                href="#workspace"
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                Workspace
              </Link>

              <div className="h-[1px] w-full bg-border my-2" />

              <Link
                onClick={closeMenu}
                href="/careers"
                className="flex items-center justify-center gap-2 text-sm font-bold text-secondary-accent border border-secondary-accent/30 bg-secondary-accent/10 py-2.5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-accent"></span>
                </span>
                We're Hiring in Kolkata
              </Link>
              <Link
                onClick={closeMenu}
                href="#early-access"
                className="bg-accent w-full py-2.5 text-sm font-bold text-background text-center hover:brightness-110 transition-all active:scale-95"
              >
                Get Early Access
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
