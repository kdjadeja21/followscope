"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-20">
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--primary) 45%, transparent) 0%, transparent 65%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 size-[22rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--chart-2) 35%, transparent) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="mb-6 inline-flex items-center gap-1.5 border border-border/80 bg-muted/80 px-3 py-1 font-normal"
            >
              <Sparkles className="size-3.5 text-primary" aria-hidden />
              Private · No login · Runs in your browser
            </Badge>

            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
              Find out who doesn&apos;t{" "}
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                follow you back
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Upload your official Instagram data export — FollowScope compares
              followers and following locally. Your JSON never leaves this device.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "min-h-11 min-w-[11rem] gap-2 shadow-md shadow-primary/15 transition-transform hover:-translate-y-0.5"
                )}
              >
                Get started
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/how-to-use"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-h-11 min-w-[11rem] border-border/80 bg-background/50 backdrop-blur-sm transition-colors hover:bg-muted"
                )}
              >
                How to export data
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
