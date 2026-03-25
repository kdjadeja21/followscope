"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { scrollToSection } from "@/lib/scroll-to-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { sectionId: "features", label: "Features" },
  { sectionId: "how-it-works", label: "How it works" },
  { sectionId: "faq", label: "FAQ" },
] as const;

export function LandingNavbar() {
  const [open, setOpen] = useState(false);

  function goToSection(sectionId: string) {
    scrollToSection(sectionId);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_8%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-background/70 dark:border-border/60 dark:shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_14%,transparent)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/landing-page"
          className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-90"
        >
          Follow<span className="text-primary">Scope</span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => scrollToSection(item.sectionId)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden min-h-9 sm:inline-flex"
            )}
          >
            Get started
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-background md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="landing-mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? (
              <X className="size-5 shrink-0" />
            ) : (
              <Menu className="size-5 shrink-0" />
            )}
          </button>
        </div>
      </div>

      <div
        id="landing-mobile-nav"
        className={cn(
          "border-t border-border/80 bg-background/95 md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3"
          aria-label="Mobile primary"
        >
          {navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              className="rounded-lg px-3 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted"
              onClick={() => goToSection(item.sectionId)}
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/"
            className="mt-1 rounded-lg bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            onClick={() => setOpen(false)}
          >
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}
