"use client";

import Image from "next/image";

import { Reveal } from "./reveal";

export function LandingScreenshots() {
  return (
    <section className="border-t border-border/60 bg-muted/15 px-4 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Product preview
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              A focused dashboard
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Import your JSON, compare lists, and work through profiles with
              search and visit tracking.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="relative mx-auto max-w-5xl">
            <div
              className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xl shadow-primary/5 ring-1 ring-border/50"
              role="img"
              aria-label="FollowScope dashboard screenshots for desktop and mobile"
            >
              <Image
                src="/dashboard.png"
                alt="FollowScope dashboard on desktop: import panel, stats tabs, progress, and profile list"
                width={1920}
                height={1031}
                className="hidden h-auto w-full md:block"
                sizes="(min-width: 768px) min(896px, 100vw), 0vw"
              />
              <Image
                src="/dashboard_mobile_view.png"
                alt="FollowScope dashboard on mobile: stats, progress, search, and profile rows"
                width={1290}
                height={2799}
                className="h-auto w-full md:hidden"
                sizes="(max-width: 767px) 100vw, 0vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
