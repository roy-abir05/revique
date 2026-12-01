// components/Footer.tsx
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4 max-w-sm">
            <Link
              href="/"
              className="font-mono text-xl font-bold tracking-tighter text-foreground"
            >
              REVIQUE.
            </Link>
            <p className="text-sm leading-6 text-muted">
              Revenue, reimagined. <br />
              The AI-native operating system for modern sales teams.
            </p>
          </div>

          {/* Minimal Links (Mapping to actual page sections & functionality) */}
          <div className="flex gap-12 sm:gap-24">
            <div>
              <h3 className="text-sm font-bold text-foreground mb-4">
                Platform
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="#product"
                    className="hover:text-foreground transition-colors"
                  >
                    Product
                  </Link>
                </li>
                <li>
                  <Link
                    href="#solutions"
                    className="hover:text-foreground transition-colors"
                  >
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    href="#resources"
                    className="hover:text-foreground transition-colors"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="#pricing"
                    className="hover:text-foreground transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground mb-4">
                Account
              </h3>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <Link
                    href="/login"
                    className="hover:text-foreground transition-colors"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:hello@revique.in"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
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
