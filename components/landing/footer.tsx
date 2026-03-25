"use client";

import Link from "next/link";
import { GitBranch } from "lucide-react";

import { scrollToSection } from "@/lib/scroll-to-section";

const routeLinks = [
  { href: "/", label: "App" },
  { href: "/how-to-use", label: "Export guide" },
] as const;

const sectionLinks = [
  { sectionId: "features", label: "Features" },
  { sectionId: "faq", label: "FAQ" },
] as const;

export function LandingFooter() {
  return (
    <footer className="border-t border-border/80 bg-muted/25 px-4 py-12 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
        <div className="text-center sm:text-left">
          <p className="text-lg font-semibold tracking-tight">
            Follow<span className="text-primary">Scope</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Instagram follower insights from your official export — processed
            locally in your browser.
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
          aria-label="Footer"
        >
          {routeLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {sectionLinks.map((link) => (
            <button
              key={link.sectionId}
              type="button"
              className="text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => scrollToSection(link.sectionId)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-border/60 pt-8 text-center text-xs text-muted-foreground sm:text-left">
        © {new Date().getFullYear()} FollowScope. All rights reserved.
      </div>
    </footer>
  );
}
