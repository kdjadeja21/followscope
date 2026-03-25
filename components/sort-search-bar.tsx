"use client";

import { Input } from "@/components/ui/input";
import type { SortOption } from "@/lib/sort-profiles";
import { cn } from "@/lib/utils";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default order" },
  { value: "az", label: "A → Z" },
  { value: "mostVisited", label: "Most visited" },
  { value: "leastVisited", label: "Least visited" },
  { value: "recentlyVisited", label: "Recently visited" },
  { value: "notVisited", label: "Not visited yet" },
];

type SortSearchBarProps = {
  search: string;
  onSearchChange: (v: string) => void;
  sort: SortOption;
  onSortChange: (v: SortOption) => void;
};

export function SortSearchBar({
  search,
  onSearchChange,
  sort,
  onSortChange,
}: SortSearchBarProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row lg:items-center lg:gap-3">
      <Input
        type="search"
        placeholder="Search username…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="min-h-10 flex-1"
        autoComplete="off"
        aria-label="Filter by username"
      />
      <label className="sr-only" htmlFor="followscope-sort">
        Sort list
      </label>
      <select
        id="followscope-sort"
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className={cn(
          "h-10 min-h-10 w-full shrink-0 rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 sm:max-w-[200px] lg:max-w-[220px]"
        )}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
