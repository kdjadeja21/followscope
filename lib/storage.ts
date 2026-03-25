import type { Profile } from "@/lib/instagram";

const STORAGE_KEY = "followscope_session_v1";

export type VisitedEntry = {
  count: number;
  lastVisited: number;
};

export type FollowScopeSession = {
  followersList: Profile[];
  followingList: Profile[];
  notFollowingBackList: Profile[];
  visitedMap: Record<string, VisitedEntry>;
  lastUpdatedTimestamp: number;
};

export function saveSession(data: FollowScopeSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // quota / private mode
  }
}

export function loadSession(): FollowScopeSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const o = parsed as Record<string, unknown>;
    if (
      !Array.isArray(o.followersList) ||
      !Array.isArray(o.followingList) ||
      !Array.isArray(o.notFollowingBackList) ||
      typeof o.visitedMap !== "object" ||
      o.visitedMap === null ||
      typeof o.lastUpdatedTimestamp !== "number"
    ) {
      return null;
    }
    return {
      followersList: o.followersList as Profile[],
      followingList: o.followingList as Profile[],
      notFollowingBackList: o.notFollowingBackList as Profile[],
      visitedMap: o.visitedMap as Record<string, VisitedEntry>,
      lastUpdatedTimestamp: o.lastUpdatedTimestamp,
    };
  } catch {
    return null;
  }
}

export function clearSessionStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
