"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link 
            href="/" 
            className="font-mono text-xl font-bold tracking-tighter text-foreground"
          >
            REVIQUE.
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#product" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Product
          </Link>
          <Link href="#solutions" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Solutions
          </Link>
          <Link href="#resources" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Resources
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Pricing
          </Link>
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-foreground hover:text-muted transition-colors">
            Sign in
          </Link>
          <button className="bg-accent px-5 py-2.5 text-sm font-bold text-black transition-all hover:brightness-110 active:scale-95">
            Get Early Access
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface px-6 py-4 flex flex-col gap-4">
          <Link href="#product" className="text-sm font-medium text-muted hover:text-foreground">Product</Link>
          <Link href="#solutions" className="text-sm font-medium text-muted hover:text-foreground">Solutions</Link>
          <Link href="#resources" className="text-sm font-medium text-muted hover:text-foreground">Resources</Link>
          <Link href="#pricing" className="text-sm font-medium text-muted hover:text-foreground">Pricing</Link>
          <div className="h-[1px] w-full bg-border my-2" />
          <Link href="/login" className="text-sm font-medium text-foreground">Sign in</Link>
          <button className="bg-accent w-full px-5 py-2.5 text-sm font-bold text-black mt-2">
            Get Early Access
          </button>
        </div>
      )}
    </nav>
  );
}