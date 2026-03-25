"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { HowToUseSlides } from "@/components/how-to-use-slides";
import { ThemeToggle } from "@/components/theme-toggle";

/** Single client boundary for /how-to-use (avoids nested client-tree issues with the App Router). */
export function HowToUseView() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_8%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-background/75 dark:border-border/60 dark:shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_14%,transparent)] lg:px-8 lg:py-4 lg:pb-4 lg:pt-4">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted active:bg-muted/80 sm:min-h-10"
            >
              <ArrowLeft className="size-4 shrink-0" />
              <span>Home</span>
            </Link>
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                FollowScope
              </p>
              <h1 className="truncate text-[18px] font-semibold tracking-tight lg:text-xl">
                Export guide
              </h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-3 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-4 sm:py-8 sm:pb-16 lg:px-8 lg:py-12">
        <HowToUseSlides />
      </main>
    </div>
  );
}
