"use client";

import {
  Filter,
  Lock,
  MousePointerClick,
  Search,
  UserRound,
  Zap,
} from "lucide-react";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { Reveal } from "./reveal";

const features = [
  {
    title: "100% private",
    description:
      "Parsing and comparisons run entirely in your browser. Nothing is uploaded to a server.",
    icon: Lock,
  },
  {
    title: "No Instagram login",
    description:
      "Use Meta’s official data download — no passwords, OAuth, or risky third-party access.",
    icon: UserRound,
  },
  {
    title: "Instant insights",
    description:
      "See who you follow that doesn’t follow you back, plus full follower and following lists.",
    icon: Zap,
  },
  {
    title: "Visit tracking",
    description:
      "Open profiles from the app and track visits with progress as you work through your list.",
    icon: MousePointerClick,
  },
  {
    title: "Smart sorting",
    description:
      "Sort by name, visit count, recently visited, or who you haven’t opened yet.",
    icon: Filter,
  },
  {
    title: "Search & filter",
    description:
      "Debounced search across usernames so you can jump to anyone in seconds.",
    icon: Search,
  },
] as const;

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-border/60 bg-muted/20 px-4 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for clarity, not clutter
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Everything you need to understand your audience — without giving
              your credentials to anyone.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <Card className="h-full border-border/80 bg-card/80 p-5 shadow-sm transition-all duration-300 hover:border-primary/25 hover:shadow-md lg:p-6">
                <CardHeader className="gap-4 p-0">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border/80 bg-muted/50 text-primary">
                    <f.icon className="size-5" aria-hidden />
                  </div>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {f.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
