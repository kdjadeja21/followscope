"use client";

import { Accordion } from "@base-ui/react/accordion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "./reveal";

const faqItems: {
  id: string;
  question: string;
  answer: ReactNode;
}[] = [
  {
    id: "safe",
    question: "Is my data safe?",
    answer:
      "FollowScope processes your JSON files entirely in your browser. Nothing is sent to our servers because there aren’t any — your export stays on your device, and session data is stored in localStorage only in this browser.",
  },
  {
    id: "login",
    question: "Do I need to log in to Instagram?",
    answer: (
      <>
        No. You use Instagram’s official “Download your information” flow to
        get a zip file, then upload the followers and following JSON files here.
        No OAuth, no passwords stored in the app. For screenshots and where to
        find those files in your download, see our{" "}
        <Link
          href="/how-to-use"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          export guide
        </Link>
        .
      </>
    ),
  },
  {
    id: "export",
    question: "How do I export my data from Instagram?",
    answer: (
      <>
        Use Accounts Center → Your information and permissions → Download your
        information. Request JSON, wait for Meta’s email, download the archive,
        and unzip it. The{" "}
        <Link
          href="/how-to-use"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          step-by-step export guide
        </Link>{" "}
        walks through the exact paths to the files FollowScope expects.
      </>
    ),
  },
  {
    id: "mobile",
    question: "Does it work on mobile?",
    answer:
      "The app is responsive and works on modern mobile browsers. Exporting and unzipping files is still easiest on a desktop; you can then use the same session or re-upload on mobile if needed.",
  },
  {
    id: "free",
    question: "Is FollowScope free?",
    answer:
      "Yes — use the analyzer at no cost. Replace this copy if you add paid tiers later.",
  },
];

export function LandingFaq() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border/60 bg-muted/20 px-4 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Common questions
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Straight answers about privacy, exports, and how FollowScope works.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-10">
          <Accordion.Root multiple className="rounded-2xl border border-border/80 bg-card shadow-sm">
            {faqItems.map((item) => (
              <Accordion.Item
                key={item.id}
                value={item.id}
                className="border-b border-border/60 last:border-b-0"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium transition-colors hover:bg-muted/50 sm:px-6 sm:py-5">
                    {item.question}
                    <ChevronDown
                      className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[panel-open]:rotate-180"
                      aria-hidden
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-base">
                  {item.answer}
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}
