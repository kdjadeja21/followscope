"use client";

import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { Profile } from "@/lib/instagram";
import type { VisitedEntry } from "@/lib/storage";
import { cn } from "@/lib/utils";

export type ProfileRowProps = {
  profile: Profile;
  visited?: VisitedEntry;
  onVisit: (username: string) => void;
};

function initials(username: string) {
  const u = username.replace(/^@/, "");
  if (u.length <= 2) return u.toUpperCase();
  return u.slice(0, 2).toUpperCase();
}

function profileUrl(username: string) {
  const u = encodeURIComponent(username.replace(/^@/, ""));
  return `https://www.instagram.com/${u}/`;
}

function formatRelativeTime(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export function ProfileRow({ profile, visited, onVisit }: ProfileRowProps) {
  const count = visited?.count ?? 0;
  const isVisited = count > 0;

  const badge = (
    <Badge
      variant={isVisited ? "muted" : "secondary"}
      className={cn(
        "min-w-8 tabular-nums transition-transform",
        isVisited && "animate-in zoom-in-50 duration-150"
      )}
      key={count}
    >
      {count}
    </Badge>
  );

  return (
    <div
      className={cn(
        "flex h-16 min-h-16 items-center gap-3 border-b border-border px-1 py-1 last:border-b-0 lg:gap-4 lg:px-4"
      )}
    >
      <div
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground"
        aria-hidden
      >
        {initials(profile.username)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium leading-tight">
          @{profile.username}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {profile.timestamp
            ? `Export ${new Date(profile.timestamp * 1000).toLocaleDateString()}`
            : "Instagram profile"}
        </p>
      </div>
      {isVisited ? (
        <Tooltip>
          <TooltipTrigger className="inline-flex border-0 bg-transparent p-0">
            {badge}
          </TooltipTrigger>
          <TooltipContent>
            <p className="font-medium">Visits: {count}</p>
            <p className="text-muted-foreground">
              Last:{" "}
              {visited?.lastVisited
                ? formatRelativeTime(visited.lastVisited)
                : "—"}
            </p>
          </TooltipContent>
        </Tooltip>
      ) : (
        badge
      )}
      <Button
        type="button"
        variant={isVisited ? "outline" : "default"}
        size="sm"
        className="h-10 min-h-10 shrink-0 gap-1.5 px-3 active:scale-[0.97]"
        onClick={() => {
          window.open(profileUrl(profile.username), "_blank", "noopener,noreferrer");
          onVisit(profile.username);
        }}
      >
        <ExternalLink className="size-3.5" />
        View
      </Button>
    </div>
  );
}
