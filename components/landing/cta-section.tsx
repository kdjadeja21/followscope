"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

export function LandingCtaSection() {
  return (
    <section className="px-4 py-16 sm:py-20 lg:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card px-6 py-14 text-center shadow-lg sm:px-10 sm:py-16 lg:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, color-mix(in oklch, var(--primary) 28%, transparent), transparent 55%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to see who isn&apos;t following you back?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Open the app, upload your export, and explore your lists in a few
              clicks — privately, in your browser.
            </p>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "mt-8 inline-flex min-h-11 gap-2 shadow-md shadow-primary/20 transition-transform hover:-translate-y-0.5"
              )}
            >
              Analyze now
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
