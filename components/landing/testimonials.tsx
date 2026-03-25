"use client";

import { Quote } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { Reveal } from "./reveal";

const testimonials = [
  {
    quote:
      "Finally a tool that doesn’t ask for my password. I exported my JSON, uploaded, and had the list in one sitting.",
    name: "Alex M.",
    role: "Content creator",
    initials: "AM",
  },
  {
    quote:
      "The visit tracking is surprisingly useful — I’m actually clearing my ‘not following back’ list instead of guessing.",
    name: "Jordan K.",
    role: "Photographer",
    initials: "JK",
  },
  {
    quote:
      "Clean UI, fast search, and I like that everything stays on my machine. Exactly what I wanted.",
    name: "Sam R.",
    role: "Small business owner",
    initials: "SR",
  },
] as const;

export function LandingTestimonials() {
  return (
    <section className="px-4 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Social proof
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Trusted by people who value privacy
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Placeholder quotes — replace with real testimonials or reviews.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.initials} delay={i * 0.07}>
              <Card className="h-full border-border/80 bg-card/90 p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-4 p-0">
                  <Quote
                    className="size-8 text-primary/40"
                    aria-hidden
                  />
                  <blockquote className="flex-1 text-sm leading-relaxed text-foreground sm:text-[15px]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3 border-t border-border/60 pt-4">
                    <div
                      className="flex size-10 items-center justify-center rounded-full bg-primary/12 text-xs font-semibold text-primary"
                      aria-hidden
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
