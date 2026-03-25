"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ProfileList } from "@/components/profile-list";
import { ProgressTracker } from "@/components/progress-tracker";
import { SortSearchBar } from "@/components/sort-search-bar";
import { Badge } from "@/components/ui/badge";
import { useDebounce } from "@/hooks/use-debounce";
import type { Profile } from "@/lib/instagram";
import {
  countVisitedInList,
  filterProfilesByQuery,
  type SortOption,
  sortProfiles,
} from "@/lib/sort-profiles";
import { useFollowStore } from "@/store/use-follow-store";
import { cn } from "@/lib/utils";

type TabValue = "not-back" | "followers" | "following";

const TABS: { id: TabValue; label: string }[] = [
  { id: "not-back", label: "Don't follow back" },
  { id: "followers", label: "Followers" },
  { id: "following", label: "Following" },
];

export function ResultDashboard() {
  const followers = useFollowStore((s) => s.followers);
  const following = useFollowStore((s) => s.following);
  const notFollowingBack = useFollowStore((s) => s.notFollowingBack);
  const visitedMap = useFollowStore((s) => s.visitedMap);
  const markVisited = useFollowStore((s) => s.markVisited);

  const [tab, setTab] = useState<TabValue>("not-back");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("notVisited");
  const debouncedSearch = useDebounce(search, 200);

  const counts = useMemo(
    () => ({
      "not-back": notFollowingBack.length,
      followers: followers.length,
      following: following.length,
    }),
    [followers.length, following.length, notFollowingBack.length]
  );

  const sourceList: Profile[] = useMemo(() => {
    switch (tab) {
      case "not-back":
        return notFollowingBack;
      case "followers":
        return followers;
      case "following":
        return following;
      default:
        return notFollowingBack;
    }
  }, [tab, followers, following, notFollowingBack]);

  const processed = useMemo(() => {
    const filtered = filterProfilesByQuery(sourceList, debouncedSearch);
    return sortProfiles(filtered, sort, visitedMap);
  }, [sourceList, debouncedSearch, sort, visitedMap]);

  const visitedCount = useMemo(
    () => countVisitedInList(sourceList, visitedMap),
    [sourceList, visitedMap]
  );

  const totalInTab = sourceList.length;
  const allVisited =
    totalInTab > 0 &&
    visitedCount === totalInTab &&
    debouncedSearch.trim() === "";

  let emptyVariant: "allFollowBack" | "noData" | "noMatches" | "allVisited" | null =
    null;
  if (tab === "not-back" && notFollowingBack.length === 0) {
    emptyVariant = "allFollowBack";
  } else if (totalInTab === 0) {
    emptyVariant = "noData";
  } else if (processed.length === 0 && debouncedSearch.trim() !== "") {
    emptyVariant = "noMatches";
  } else if (allVisited) {
    emptyVariant = "allVisited";
  }

  const showList = emptyVariant === null;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 lg:gap-4">
      <div className="sticky top-0 z-30 -mx-1 border-b border-border/80 bg-background/95 px-1 pb-2 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/80 lg:mx-0 lg:rounded-xl lg:border lg:border-border/60 lg:bg-muted/30 lg:p-2 lg:shadow-sm">
        <div className="rounded-xl border border-border bg-muted/50 p-1 lg:border-0 lg:bg-transparent lg:p-0">
          <div
            role="tablist"
            aria-label="Profile lists"
            className="flex gap-1 lg:gap-2"
          >
            {TABS.map((t) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`tab-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => {
                    setTab(t.id);
                    setSearch("");
                  }}
                  className={cn(
                    "relative flex min-h-10 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-xs font-medium transition-colors sm:flex-row sm:text-sm lg:min-h-11 lg:px-3 lg:py-2.5",
                    selected
                      ? "bg-primary/10 text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="leading-tight">{t.label}</span>
                  <Badge variant="secondary" className="tabular-nums">
                    {counts[t.id]}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 lg:gap-4 lg:rounded-2xl lg:border lg:border-border/50 lg:bg-card/40 lg:p-5 lg:shadow-sm">
        <ProgressTracker visited={visitedCount} total={totalInTab} />
        <SortSearchBar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
        />

        {emptyVariant ? (
          <EmptyState variant={emptyVariant} />
        ) : showList ? (
          <ProfileList
            profiles={processed}
            visitedMap={visitedMap}
            onVisit={markVisited}
          />
        ) : null}
      </div>
    </div>
  );
}
