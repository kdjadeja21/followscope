"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

import { ResultDashboard } from "@/components/result-dashboard";
import { ThemeToggle } from "@/components/theme-toggle";
import { UploadSection } from "@/components/upload-section";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useFollowStore } from "@/store/use-follow-store";
import { cn } from "@/lib/utils";

function formatRelativeTime(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d === 1 ? "" : "s"} ago`;
}

export default function Home() {
  const hydrate = useFollowStore((s) => s.hydrate);
  const hydrated = useFollowStore((s) => s.hydrated);
  const followers = useFollowStore((s) => s.followers);
  const following = useFollowStore((s) => s.following);
  const lastUpdated = useFollowStore((s) => s.lastUpdated);
  const clearSession = useFollowStore((s) => s.clearSession);

  const [clearOpen, setClearOpen] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const hasSession = followers.length > 0 && following.length > 0;

  const lastUpdatedLabel = useMemo(() => {
    if (!lastUpdated) return null;
    return formatRelativeTime(lastUpdated);
  }, [lastUpdated]);

  return (
    <TooltipProvider>
      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 px-4 py-3 shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_8%,transparent)] backdrop-blur-md supports-[backdrop-filter]:bg-background/75 dark:border-border/60 dark:shadow-[0_1px_0_0_color-mix(in_oklch,var(--primary)_14%,transparent)] lg:px-8 lg:py-4">
          <div className="mx-auto flex w-full max-w-[420px] flex-col gap-1 md:max-w-2xl lg:max-w-6xl">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-[20px] font-semibold tracking-tight lg:text-2xl">
                  Follow
                  <span className="text-primary">Scope</span>
                </h1>
                {lastUpdatedLabel ? (
                  <p className="mt-0.5 text-xs text-muted-foreground lg:text-[13px]">
                    Last updated {lastUpdatedLabel}
                  </p>
                ) : null}
              </div>
              <div className="flex shrink-0 items-center gap-2 pt-0.5">
                <Link
                  href="/how-to-use"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "inline-flex min-h-11 shrink-0 touch-manipulation gap-1.5 sm:min-h-10"
                  )}
                >
                  <BookOpen className="size-4 shrink-0" />
                  <span className="sm:hidden">Guide</span>
                  <span className="hidden sm:inline">How to export</span>
                </Link>
                {hasSession ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-10 shrink-0"
                    onClick={() => setClearOpen(true)}
                  >
                    Clear data
                  </Button>
                ) : null}
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col gap-4 px-4 py-4 pb-10 md:max-w-2xl lg:max-w-6xl lg:gap-8 lg:px-8 lg:pb-12 lg:pt-6">
          {hydrated ? (
            <>
              {hasSession ? (
                <div className="flex min-h-0 w-full flex-1 flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,24rem)_1fr] xl:gap-12">
                  <div className="w-full shrink-0 lg:sticky lg:top-[4.75rem] lg:z-20 lg:self-start">
                    <UploadSection
                      key={String(lastUpdated ?? "none")}
                      hasSession={hasSession}
                    />
                  </div>
                  <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                    <ResultDashboard />
                  </div>
                </div>
              ) : (
                <div className="mx-auto w-full max-w-[420px] md:max-w-xl">
                  <UploadSection
                    key={String(lastUpdated ?? "none")}
                    hasSession={hasSession}
                  />
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-sm text-muted-foreground">
              Loading…
            </p>
          )}
        </main>

        <Dialog open={clearOpen} onOpenChange={setClearOpen}>
          <DialogPortal>
            <DialogBackdrop />
            <DialogPopup>
              <DialogTitle>Clear all data?</DialogTitle>
              <DialogDescription>
                This removes saved followers, following, and visit counts from
                this browser.
              </DialogDescription>
              <div className="mt-6 flex justify-end gap-2">
                <DialogClose className="inline-flex h-10 min-h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium hover:bg-muted">
                  Cancel
                </DialogClose>
                <DialogClose
                  className="inline-flex h-10 min-h-10 items-center justify-center rounded-lg bg-destructive/10 px-4 text-sm font-medium text-destructive hover:bg-destructive/20"
                  onClick={() => clearSession()}
                >
                  Clear
                </DialogClose>
              </div>
            </DialogPopup>
          </DialogPortal>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}
