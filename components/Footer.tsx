// components/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6 max-w-sm">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                width={160}
                height={40}
                alt="Revique"
                className="h-7 w-auto -ml-2.5 object-contain object-left sm:h-8"
              />
            </Link>
            <p className="text-sm leading-6 text-muted">
              Revenue, reimagined. <br />
              The AI-native operating system for modern sales teams.
            </p>
          </div>

          {/* Minimal Links (Mapping exactly to active page sections) */}
          <div className="flex gap-12 sm:gap-24">
            <div>
              <h3 className="text-sm font-bold text-foreground mb-4">
                Explore
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="#problem"
                    className="hover:text-foreground transition-colors"
                  >
                    The Problem
                  </Link>
                </li>
                <li>
                  <Link
                    href="#product"
                    className="hover:text-foreground transition-colors"
                  >
                    Capabilities
                  </Link>
                </li>
                <li>
                  <Link
                    href="#workflow"
                    className="hover:text-foreground transition-colors"
                  >
                    Workflow
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-foreground transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground mb-4">
                Platform
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="#agents"
                    className="hover:text-foreground transition-colors"
                  >
                    Agents
                  </Link>
                </li>
                <li>
                  <Link
                    href="#workspace"
                    className="hover:text-foreground transition-colors"
                  >
                    Workspace
                  </Link>
                </li>
                <li>
                  <Link
                    href="#early-access"
                    className="text-accent hover:brightness-125 transition-all"
                  >
                    Get Early Access
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            &copy; 2026 Revique Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted">
            <span className="cursor-not-allowed opacity-50">
              Privacy Policy
            </span>
            <span className="cursor-not-allowed opacity-50">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
