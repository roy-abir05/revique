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

          {/* Minimal Links */}
          <div className="flex flex-wrap gap-12 sm:gap-24">
            <div>
              <h3 className="mb-4 text-sm font-bold text-foreground">
                Explore
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="#problem"
                    className="transition-colors hover:text-foreground"
                  >
                    The Problem
                  </Link>
                </li>
                <li>
                  <Link
                    href="#product"
                    className="transition-colors hover:text-foreground"
                  >
                    Capabilities
                  </Link>
                </li>
                <li>
                  <Link
                    href="#workflow"
                    className="transition-colors hover:text-foreground"
                  >
                    Workflow
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold text-foreground">
                Platform
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="#agents"
                    className="transition-colors hover:text-foreground"
                  >
                    Agents
                  </Link>
                </li>
                <li>
                  <Link
                    href="#workspace"
                    className="transition-colors hover:text-foreground"
                  >
                    Workspace
                  </Link>
                </li>
                <li>
                  <Link
                    href="#early-access"
                    className="text-accent transition-all hover:brightness-125"
                  >
                    Get Early Access
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-bold text-foreground">
                Connect
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <a
                    href="mailto:sagar.panigrahi@revique.in"
                    className="transition-colors hover:text-foreground"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Revique Inc. All rights reserved.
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
