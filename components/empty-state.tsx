"use client";

import { PartyPopper, SearchX, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

type EmptyVariant = "noData" | "noMatches" | "allFollowBack" | "allVisited";

type EmptyStateProps = {
  variant: EmptyVariant;
  className?: string;
};

const copy: Record<
  EmptyVariant,
  { title: string; description: string; icon: typeof Sparkles }
> = {
  noData: {
    title: "No data yet",
    description: "Upload your Followers and Following JSON to see insights.",
    icon: Sparkles,
  },
  noMatches: {
    title: "No matches",
    description: "Try a different search term.",
    icon: SearchX,
  },
  allFollowBack: {
    title: "Everyone follows you back!",
    description: "No accounts to review in this list.",
    icon: PartyPopper,
  },
  allVisited: {
    title: "All caught up",
    description: "You’ve opened every profile in this tab.",
    icon: PartyPopper,
  },
};

export function EmptyState({ variant, className }: EmptyStateProps) {
  const { title, description, icon: Icon } = copy[variant];
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/20 px-6 py-12 text-center lg:py-16",
        className
      )}
    >
      <Icon
        className="size-10 text-muted-foreground"
        strokeWidth={1.5}
        aria-hidden
      />
      <p className="text-[20px] font-semibold">{title}</p>
      <p className="max-w-xs text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
