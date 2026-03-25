import { create } from "zustand";

import { normalizeUsername, type Profile } from "@/lib/instagram";
import {
  clearSessionStorage,
  loadSession,
  saveSession,
  type VisitedEntry,
} from "@/lib/storage";

type FollowState = {
  followers: Profile[];
  following: Profile[];
  notFollowingBack: Profile[];
  visitedMap: Record<string, VisitedEntry>;
  lastUpdated: number | null;
  hydrated: boolean;
  setData: (
    followers: Profile[],
    following: Profile[],
    notFollowingBack: Profile[]
  ) => void;
  markVisited: (username: string) => void;
  clearSession: () => void;
  hydrate: () => void;
};

export const useFollowStore = create<FollowState>((set, get) => ({
  followers: [],
  following: [],
  notFollowingBack: [],
  visitedMap: {},
  lastUpdated: null,
  hydrated: false,

  setData: (followers, following, notFollowingBack) => {
    const lastUpdated = Date.now();
    const visitedMap: Record<string, VisitedEntry> = {};
    set({
      followers,
      following,
      notFollowingBack,
      lastUpdated,
      visitedMap,
    });
    saveSession({
      followersList: followers,
      followingList: following,
      notFollowingBackList: notFollowingBack,
      visitedMap,
      lastUpdatedTimestamp: lastUpdated,
    });
  },

  markVisited: (username) => {
    const key = normalizeUsername(username);
    const prev = get().visitedMap[key] ?? { count: 0, lastVisited: 0 };
    const next: VisitedEntry = {
      count: prev.count + 1,
      lastVisited: Date.now(),
    };
    const visitedMap = { ...get().visitedMap, [key]: next };
    set({ visitedMap });
    const {
      followers,
      following,
      notFollowingBack,
      lastUpdated,
    } = get();
    if (lastUpdated === null) return;
    saveSession({
      followersList: followers,
      followingList: following,
      notFollowingBackList: notFollowingBack,
      visitedMap,
      lastUpdatedTimestamp: lastUpdated,
    });
  },

  clearSession: () => {
    clearSessionStorage();
    set({
      followers: [],
      following: [],
      notFollowingBack: [],
      visitedMap: {},
      lastUpdated: null,
    });
  },

  hydrate: () => {
    const s = loadSession();
    if (!s) {
      set({ hydrated: true });
      return;
    }
    set({
      followers: s.followersList,
      following: s.followingList,
      notFollowingBack: s.notFollowingBackList,
      visitedMap: s.visitedMap,
      lastUpdated: s.lastUpdatedTimestamp,
      hydrated: true,
    });
  },
}));
