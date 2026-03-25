"use client";

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  FileArchive,
  FileJson,
  FolderTree,
  Mail,
  Settings,
  Smartphone,
  Sparkles,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Slide = {
  id: string;
  title: string;
  body: React.ReactNode;
  visual: React.ReactNode;
};

function GuideBullet({
  children,
  dotClassName,
}: {
  children: React.ReactNode;
  dotClassName?: string;
}) {
  return (
    <li className="flex gap-3 sm:gap-2">
      <span
        className={cn(
          "mt-2.5 size-2 shrink-0 rounded-full sm:mt-2 sm:size-1.5",
          dotClassName ?? "bg-primary"
        )}
      />
      <span className="min-w-0 flex-1 break-words">{children}</span>
    </li>
  );
}

/** Screen crop — height follows content (no tall empty phone body on mobile). */
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[min(100%,260px)] shrink-0 sm:max-w-[240px] lg:max-w-[228px]">
      <div className="relative rounded-2xl border border-border/80 bg-card p-1 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.3)] ring-1 ring-black/5 dark:ring-white/10">
        <div className="flex justify-center pt-1.5">
          <div
            className="h-1 w-11 rounded-full bg-muted-foreground/35"
            aria-hidden
          />
        </div>
        <div className="mt-1.5 rounded-xl bg-muted/45 p-2 ring-1 ring-border/50 dark:bg-muted/25">
          {children}
        </div>
      </div>
    </div>
  );
}

function VisualWelcome() {
  return (
    <div className="relative flex h-full min-h-0 flex-col items-center justify-center gap-3 py-2 sm:min-h-[160px] sm:gap-4 sm:p-3 sm:py-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,color-mix(in_oklch,var(--primary)_35%,transparent),transparent_60%)]" />
      <div className="relative flex flex-col items-center gap-3">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-primary shadow-inner ring-1 ring-primary/20">
          <Upload className="size-8" strokeWidth={1.75} />
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm ring-1 ring-border/60">
            Private
          </span>
          <span className="rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm ring-1 ring-border/60">
            Browser-only
          </span>
        </div>
      </div>
      <div className="relative mt-2 w-full max-w-[200px] space-y-2">
        <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-primary/40 to-chart-2/40" />
        <div className="h-2 w-full rounded-full bg-muted" />
        <div className="h-2 w-5/6 rounded-full bg-muted" />
      </div>
    </div>
  );
}

function VisualSettingsPath() {
  const rows = [
    "Settings & activity",
    "Accounts Center",
    "Your information and permissions",
    "Export your information",
  ];
  return (
    <PhoneFrame>
      <div className="flex flex-col gap-1">
        <div className="mb-0.5 flex items-center gap-2 text-[10px] font-semibold text-foreground sm:text-[11px]">
          <Settings className="size-3.5 shrink-0 text-primary" />
          <span>Instagram</span>
        </div>
        {rows.map((label, i) => (
          <div
            key={label}
            className={cn(
              "flex items-center justify-between rounded-lg px-2 py-1.5 text-[9px] font-medium sm:rounded-xl sm:px-2.5 sm:py-2 sm:text-[10px]",
              i === rows.length - 1
                ? "bg-primary/15 text-primary ring-1 ring-primary/25"
                : "bg-background/70 text-foreground ring-1 ring-border/50"
            )}
          >
            <span className="line-clamp-2 pr-1">{label}</span>
            <ChevronRight className="size-3 shrink-0 opacity-60" />
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

function VisualCreateExport() {
  return (
    <PhoneFrame>
      <div className="flex flex-col items-stretch gap-2">
        <p className="text-center text-[9px] text-muted-foreground sm:text-[10px]">
          Your information and permissions
        </p>
        <button
          type="button"
          className="mx-auto w-full max-w-[160px] rounded-lg bg-primary py-2 text-[10px] font-semibold text-primary-foreground shadow-md shadow-primary/25 sm:rounded-xl sm:py-2.5 sm:text-[11px]"
        >
          Create export
        </button>
        <p className="text-center text-[8px] leading-relaxed text-muted-foreground sm:text-[9px]">
          Opens export configuration
        </p>
      </div>
    </PhoneFrame>
  );
}

function VisualDeviceAndData() {
  return (
    <div className="flex w-full min-w-0 flex-col items-stretch gap-3 sm:min-h-0 sm:flex-row sm:items-stretch sm:justify-center sm:gap-3">
      <div className="flex w-full min-w-0 justify-center sm:flex-1">
        <PhoneFrame>
          <div className="flex flex-col gap-1.5">
            <p className="text-[9px] font-medium text-foreground sm:text-[10px]">
              Where to export
            </p>
            <div className="rounded-lg bg-primary/15 p-1.5 ring-1 ring-primary/30 sm:rounded-xl sm:p-2">
              <div className="flex items-center gap-1.5 text-[9px] font-semibold text-primary sm:gap-2 sm:text-[10px]">
                <Check className="size-3 shrink-0 sm:size-3.5" />
                Export to device
              </div>
              <p className="mt-0.5 text-[8px] text-muted-foreground sm:mt-1 sm:text-[9px]">
                Recommended for easy download
              </p>
            </div>
            <div className="rounded-lg bg-background/60 px-2 py-1.5 opacity-50 ring-1 ring-border/40 sm:rounded-xl sm:p-2">
              <span className="text-[9px] text-muted-foreground sm:text-[10px]">
                Other options…
              </span>
            </div>
          </div>
        </PhoneFrame>
      </div>
      <div className="flex w-full min-w-0 flex-col justify-center gap-1.5 self-stretch rounded-xl border border-border/80 bg-card/80 p-3 shadow-inner ring-1 ring-black/5 sm:max-w-[min(100%,320px)] sm:gap-2 sm:rounded-2xl sm:p-4 sm:flex-1 dark:ring-white/5">
        <p className="text-[11px] font-semibold text-foreground">Connections</p>
        <div className="rounded-lg bg-muted/80 px-2 py-2 ring-1 ring-border/60">
          <label className="flex items-start gap-2">
            <span className="mt-0.5 flex size-4 items-center justify-center rounded border border-primary bg-primary text-primary-foreground">
              <Check className="size-3" />
            </span>
            <span className="text-[10px] font-medium leading-snug">
              Followers and following
            </span>
          </label>
        </div>
        <p className="text-[9px] text-amber-600 dark:text-amber-400">
          Leave everything else unchecked.
        </p>
      </div>
    </div>
  );
}

function VisualJsonSettings() {
  return (
    <div className="flex min-h-0 flex-col items-center justify-center gap-3 p-1 sm:gap-4 sm:p-2">
      <div className="grid w-full max-w-[min(100%,320px)] gap-2.5 sm:max-w-[280px]">
        <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card px-3 py-2.5 shadow-sm">
          <span className="flex items-center gap-2 text-[11px] font-medium">
            <Calendar className="size-4 text-chart-2" />
            Date range
          </span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold">
            All time
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-primary/40 bg-primary/10 px-3 py-2.5 shadow-sm ring-1 ring-primary/20">
          <span className="flex items-center gap-2 text-[11px] font-semibold text-primary">
            <FileJson className="size-4" />
            Format
          </span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
            JSON
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card/60 px-3 py-2.5 opacity-80">
          <span className="text-[11px] text-muted-foreground">
            Media quality
          </span>
          <span className="text-[10px] text-muted-foreground">Any</span>
        </div>
      </div>
    </div>
  );
}

function VisualEmailZip() {
  return (
    <div className="flex min-h-0 flex-col items-center justify-center gap-3 p-1 sm:gap-5 sm:p-4">
      <div className="flex w-full max-w-[min(100%,280px)] flex-col gap-2 rounded-2xl border border-border/80 bg-gradient-to-b from-card to-muted/30 p-4 shadow-lg ring-1 ring-black/5 dark:ring-white/10 sm:max-w-[260px]">
        <div className="flex items-center gap-2 text-[11px] font-semibold">
          <Mail className="size-4 text-primary" />
          Email from Instagram
        </div>
        <p className="text-[10px] leading-relaxed text-muted-foreground">
          Tap the download link when your export is ready.
        </p>
        <div className="flex items-center gap-3 rounded-xl bg-background/80 px-3 py-2 ring-1 ring-border/60">
          <FileArchive className="size-8 shrink-0 text-chart-4" />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium">instagram-…</p>
            <p className="text-[10px] text-muted-foreground">.zip</p>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[min(100%,280px)] shrink-0 sm:max-w-[240px] lg:max-w-[220px]">
        <PhoneFrame>
          <div className="flex flex-col items-center gap-2 py-0.5">
            <p className="text-[9px] text-muted-foreground sm:text-[10px]">
              Export ready
            </p>
            <button
              type="button"
              className="w-full max-w-[140px] rounded-lg bg-primary py-1.5 text-[10px] font-semibold text-primary-foreground sm:rounded-xl sm:py-2 sm:text-[11px]"
            >
              Start export
            </button>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function VisualUnzip() {
  return (
    <div className="grid min-h-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/80 bg-card/90 p-4 shadow-sm">
        <Smartphone className="size-8 text-primary" />
        <p className="text-center text-[11px] font-semibold">Mobile</p>
        <p className="text-center text-[10px] leading-relaxed text-muted-foreground">
          Files → open the .zip → Extract / Unzip
        </p>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/80 bg-card/90 p-4 shadow-sm">
        <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
          <span className="text-[10px] font-bold">⌘</span>
        </div>
        <p className="text-center text-[11px] font-semibold">Computer</p>
        <p className="text-center text-[10px] leading-relaxed text-muted-foreground">
          Right-click → Extract All (Windows) or Open (Mac)
        </p>
      </div>
    </div>
  );
}

function VisualFilesAndUpload() {
  return (
    <div className="flex min-h-0 flex-col items-center justify-center gap-3 p-1 sm:gap-4 sm:p-2">
      <div className="w-full max-w-[min(100%,340px)] rounded-2xl border border-dashed border-primary/35 bg-primary/5 p-3 ring-1 ring-primary/15 sm:max-w-[300px] sm:p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-foreground">
          <FolderTree className="size-4 shrink-0 text-primary" />
          <span className="break-all font-mono text-[10px] leading-snug tracking-tight">
            connections / followers_and_following /
          </span>
        </div>
        <div className="space-y-2 pl-1">
          <div className="flex items-center gap-2 rounded-lg bg-card px-2 py-1.5 ring-1 ring-border/70">
            <FileJson className="size-4 text-chart-2" />
            <span className="font-mono text-[11px]">followers_1.json</span>
            <Check className="ml-auto size-3.5 text-primary" />
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-card px-2 py-1.5 ring-1 ring-border/70">
            <FileJson className="size-4 text-chart-2" />
            <span className="font-mono text-[11px]">following.json</span>
            <Check className="ml-auto size-3.5 text-primary" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
        <Upload className="size-3.5" />
        Upload only these two files in FollowScope
      </div>
    </div>
  );
}

const SLIDES: Slide[] = [
  {
    id: "intro",
    title: "Export your Instagram connections",
    body: (
      <p className="text-base leading-relaxed text-muted-foreground sm:text-[15px]">
        Request an official data export from Instagram, then upload the two JSON
        files here. Everything stays in your browser — no accounts, no servers.
      </p>
    ),
    visual: <VisualWelcome />,
  },
  {
    id: "step1",
    title: "Open the export section",
    body: (
      <ul className="space-y-3 text-base leading-relaxed text-muted-foreground sm:space-y-2.5 sm:text-[15px]">
        <GuideBullet>Open Instagram</GuideBullet>
        <GuideBullet>
          Tap your <strong className="text-foreground">profile icon</strong>{" "}
          (bottom right)
        </GuideBullet>
        <GuideBullet>
          Tap the <strong className="text-foreground">☰</strong> menu (top right) to open{" "}
          <strong className="text-foreground">Settings &amp; activity</strong>
        </GuideBullet>
        <GuideBullet>
          Tap <strong className="text-foreground">Accounts Center</strong>
        </GuideBullet>
        <GuideBullet>
          <strong className="text-foreground">
            Your information and permissions
          </strong>
        </GuideBullet>
        <GuideBullet>
          Tap <strong className="text-foreground">Export your information</strong>
        </GuideBullet>
      </ul>
    ),
    visual: <VisualSettingsPath />,
  },
  {
    id: "step2",
    title: "Start a new export",
    body: (
      <p className="text-base leading-relaxed text-muted-foreground sm:text-[15px]">
        Tap <strong className="text-foreground">Create export</strong>. This opens
        the export configuration screen where you choose what to download.
      </p>
    ),
    visual: <VisualCreateExport />,
  },
  {
    id: "step3-4",
    title: "Device export & data scope",
    body: (
      <ul className="space-y-3 text-base leading-relaxed text-muted-foreground sm:space-y-2.5 sm:text-[15px]">
        <GuideBullet>
          Choose <strong className="text-foreground">Export to device</strong>{" "}
          (easiest path to get the files).
        </GuideBullet>
        <GuideBullet>
          Select{" "}
          <strong className="text-foreground">Customise information</strong>
          , then under <strong className="text-foreground">Connections</strong>{" "}
          enable only{" "}
          <strong className="text-foreground">Followers and following</strong>.
        </GuideBullet>
        <GuideBullet>
          Hit <strong className="text-foreground">Save</strong>.
        </GuideBullet>
        <GuideBullet dotClassName="bg-amber-500">
          <span className="text-amber-800 dark:text-amber-300">
            Deselect everything else — a smaller export is faster and simpler.
          </span>
        </GuideBullet>
      </ul>
    ),
    visual: <VisualDeviceAndData />,
  },
  {
    id: "step5",
    title: "Configure the export",
    body: (
      <ul className="space-y-3 text-base leading-relaxed text-muted-foreground sm:space-y-2.5 sm:text-[15px]">
        <GuideBullet>
          <strong className="text-foreground">Date range:</strong> All time
        </GuideBullet>
        <GuideBullet>
          <strong className="text-foreground">Format:</strong> JSON (required)
        </GuideBullet>
        <GuideBullet dotClassName="bg-muted-foreground">
          Media quality does not matter for follower lists.
        </GuideBullet>
      </ul>
    ),
    visual: <VisualJsonSettings />,
  },
  {
    id: "step6-7",
    title: "Run the export & download",
    body: (
      <ul className="space-y-3 text-base leading-relaxed text-muted-foreground sm:space-y-2.5 sm:text-[15px]">
        <GuideBullet>
          Tap <strong className="text-foreground">Start export</strong> and wait
          while Instagram prepares your request.
        </GuideBullet>
        <GuideBullet>
          You&apos;ll get an email with a link. Download the{" "}
          <strong className="text-foreground">.zip</strong> archive.
        </GuideBullet>
      </ul>
    ),
    visual: <VisualEmailZip />,
  },
  {
    id: "step8",
    title: "Unzip the archive",
    body: (
      <p className="text-base leading-relaxed text-muted-foreground sm:text-[15px]">
        On your phone, use Files and tap Extract. On a computer, right-click the
        zip and choose Extract All (Windows) or open it on Mac. You&apos;ll get a
        folder with your Instagram data export.
      </p>
    ),
    visual: <VisualUnzip />,
  },
  {
    id: "step9-10",
    title: "Find the files & upload here",
    body: (
      <div className="space-y-4">
        <p className="text-base leading-relaxed text-muted-foreground sm:text-[15px]">
          Inside the export, open{" "}
          <code className="block w-fit max-w-full break-all rounded-md bg-muted px-2 py-1 font-mono text-xs text-foreground sm:inline sm:text-[13px]">
            connections/followers_and_following/
          </code>{" "}
          and locate{" "}
          <strong className="text-foreground">followers_1.json</strong> and{" "}
          <strong className="text-foreground">following.json</strong>.
        </p>
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed text-amber-950 sm:text-[13px] dark:text-amber-100">
          <strong className="font-semibold">Upload only those two files.</strong>{" "}
          They power not-following-back, mutuals, and unfollower insights in
          FollowScope.
        </div>
      </div>
    ),
    visual: <VisualFilesAndUpload />,
  },
];

const SWIPE_PX = 56;

export function HowToUseSlides() {
  const [index, setIndex] = useState(0);
  const total = SLIDES.length;
  const slide = SLIDES[index];
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => {
        const n = i + dir;
        if (n < 0) return 0;
        if (n >= total) return total - 1;
        return n;
      });
    },
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const endX = e.changedTouches[0].clientX;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < SWIPE_PX) return;
    if (dx < 0) go(1);
    else go(-1);
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 sm:gap-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Guided setup
          </p>
          <h2 className="mt-1 text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
            How to export from Instagram
          </h2>
        </div>
        <div className="flex flex-col gap-1.5 sm:items-end">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="size-4 shrink-0 text-primary" />
            <span className="tabular-nums">
              Step {index + 1} of {total}
            </span>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden">
            <ArrowLeft className="size-3.5 opacity-70" />
            Swipe the card to move between steps
            <ArrowRight className="size-3.5 opacity-70" />
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/80 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.45)] ring-1 ring-black/5 backdrop-blur-sm sm:rounded-3xl dark:bg-card/60 dark:ring-white/10">
        <div
          className="grid min-w-0 gap-0 lg:grid-cols-[1fr_minmax(0,340px)] xl:grid-cols-[1fr_minmax(0,400px)]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="order-2 flex min-w-0 flex-col justify-center border-t border-border/70 p-4 pb-4 sm:pb-8 lg:order-1 lg:border-t-0 lg:border-r lg:border-border/70 lg:p-8">
            <div
              key={slide.id}
              className="animate-in fade-in slide-in-from-right-4 duration-300"
            >
              <h3 className="text-[1.2rem] font-semibold leading-snug tracking-tight sm:text-xl lg:text-2xl">
                {slide.title}
              </h3>
              <div className="mt-4 sm:mt-5">{slide.body}</div>
            </div>
          </div>
          <div className="relative order-1 min-h-0 min-w-0 touch-pan-y overflow-x-hidden bg-gradient-to-b from-muted/40 to-muted/10 p-3 pt-4 sm:min-h-[200px] sm:p-6 sm:pt-8 lg:order-2 lg:min-h-0 lg:p-8">
            <div
              key={`v-${slide.id}`}
              className="animate-in fade-in zoom-in-95 duration-300"
            >
              {slide.visual}
            </div>
          </div>
        </div>

        <div className="border-t border-border/70 bg-muted/20 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-4 sm:pb-4">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4">
            <div className="flex max-w-full justify-center gap-2 overflow-x-auto overscroll-x-contain px-1 py-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:col-start-2 lg:row-start-1 lg:max-w-none lg:overflow-visible lg:px-0 lg:py-0 [&::-webkit-scrollbar]:hidden">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "flex min-h-11 min-w-10 shrink-0 touch-manipulation items-center justify-center sm:min-h-9 sm:min-w-0 sm:px-0.5"
                  )}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? "step" : undefined}
                >
                  <span
                    className={cn(
                      "rounded-full transition-all duration-200",
                      i === index
                        ? "h-2 w-7 bg-primary sm:w-8"
                        : "h-2 w-2 bg-muted-foreground/35 hover:bg-muted-foreground/55 active:bg-muted-foreground/55"
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 lg:contents">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="min-h-12 touch-manipulation gap-2 sm:min-h-11 lg:col-start-1 lg:row-start-1 lg:w-auto lg:justify-self-start"
                onClick={() => go(-1)}
                disabled={index === 0}
              >
                <ArrowLeft className="size-4" />
                Back
              </Button>
              {index < total - 1 ? (
                <Button
                  type="button"
                  size="lg"
                  className="min-h-12 touch-manipulation gap-2 sm:min-h-11 lg:col-start-3 lg:row-start-1 lg:w-auto lg:justify-self-end"
                  onClick={() => go(1)}
                >
                  Next
                  <ArrowRight className="size-4" />
                </Button>
              ) : (
                <Link
                  href="/"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 sm:min-h-11 lg:col-start-3 lg:row-start-1 lg:w-auto lg:justify-self-end"
                  )}
                >
                  Open FollowScope
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
