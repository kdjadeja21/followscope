import type { Profile } from "@/lib/instagram";
import { normalizeUsername } from "@/lib/instagram";
import type { VisitedEntry } from "@/lib/storage";

export type SortOption =
  | "default"
  | "az"
  | "mostVisited"
  | "leastVisited"
  | "recentlyVisited"
  | "notVisited";

export function sortProfiles(
  profiles: Profile[],
  sort: SortOption,
  visitedMap: Record<string, VisitedEntry>
): Profile[] {
  const copy = [...profiles];
  const key = (u: string) => normalizeUsername(u);
  switch (sort) {
    case "default":
      return copy;
    case "az":
      return copy.sort((a, b) =>
        a.username.localeCompare(b.username, undefined, { sensitivity: "base" })
      );
    case "mostVisited":
      return copy.sort((a, b) => {
        const va = visitedMap[key(a.username)]?.count ?? 0;
        const vb = visitedMap[key(b.username)]?.count ?? 0;
        return vb - va;
      });
    case "leastVisited":
      return copy.sort((a, b) => {
        const va = visitedMap[key(a.username)]?.count ?? 0;
        const vb = visitedMap[key(b.username)]?.count ?? 0;
        return va - vb;
      });
    case "recentlyVisited":
      return copy.sort((a, b) => {
        const ta = visitedMap[key(a.username)]?.lastVisited ?? 0;
        const tb = visitedMap[key(b.username)]?.lastVisited ?? 0;
        return tb - ta;
      });
    case "notVisited":
      return copy.sort((a, b) => {
        const va = visitedMap[key(a.username)]?.count ? 1 : 0;
        const vb = visitedMap[key(b.username)]?.count ? 1 : 0;
        return va - vb;
      });
    default:
      return copy;
  }
}

export function filterProfilesByQuery(
  profiles: Profile[],
  query: string
): Profile[] {
  const q = query.trim().toLowerCase();
  if (!q) return profiles;
  return profiles.filter((p) => p.username.toLowerCase().includes(q));
}

export function countVisitedInList(
  profiles: Profile[],
  visitedMap: Record<string, VisitedEntry>
): number {
  return profiles.filter(
    (p) => (visitedMap[normalizeUsername(p.username)]?.count ?? 0) > 0
  ).length;
}
