"use client";

import Link from "next/link";
import { Download, FileJson, FolderOpen, LineChart } from "lucide-react";

import { Reveal } from "./reveal";

const steps = [
  {
    step: "01",
    title: "Request your export",
    description:
      "In Instagram, open Accounts Center → Your information and permissions → Download your information. Choose JSON format.",
    icon: Download,
  },
  {
    step: "02",
    title: "Unzip the download",
    description:
      "When Meta emails you the archive, download and extract it on your computer.",
    icon: FolderOpen,
  },
  {
    step: "03",
    title: "Upload two JSON files",
    description:
      "Select followers and following JSON from connections/followers_and_following/ — FollowScope validates and loads them.",
    icon: FileJson,
  },
  {
    step: "04",
    title: "Explore results",
    description:
      "Switch tabs, search, sort, and track visits. Data stays in this browser session.",
    icon: LineChart,
  },
] as const;

export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 px-4 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              From export to answers in minutes
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">
              FollowScope is designed around Instagram’s official data download —
              the same flow every time.{" "}
              <Link
                href="/how-to-use"
                className="font-medium text-primary underline-offset-4 transition-colors hover:text-primary/90 hover:underline"
              >
                Open the full export guide
              </Link>{" "}
              for screenshots and exact file paths.
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.06}>
              <li className="relative flex gap-5">
                <div
                  className="flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-border bg-card text-sm font-bold tabular-nums text-primary shadow-sm"
                  aria-hidden
                >
                  {s.step}
                </div>
                <div className="min-w-0 pt-1">
                  <div className="mb-2 inline-flex items-center gap-2 text-primary">
                    <s.icon className="size-4 shrink-0" aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {s.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
