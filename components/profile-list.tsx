"use client";

import type { CSSProperties } from "react";
import { List } from "react-window";

import { ProfileRow } from "@/components/profile-row";
import type { Profile } from "@/lib/instagram";
import { normalizeUsername } from "@/lib/instagram";
import type { VisitedEntry } from "@/lib/storage";

const ROW_HEIGHT = 64;
/** Viewport height targets ~5–7 visible rows (64px per row). */
const VISIBLE_ROWS = 7;
const LIST_HEIGHT = ROW_HEIGHT * VISIBLE_ROWS;

type RowProps = {
  profiles: Profile[];
  visitedMap: Record<string, VisitedEntry>;
  onVisit: (username: string) => void;
};

function Row({
  index,
  style,
  ariaAttributes,
  profiles,
  visitedMap,
  onVisit,
}: {
  index: number;
  style: CSSProperties;
  ariaAttributes: {
    "aria-posinset": number;
    "aria-setsize": number;
    role: "listitem";
  };
} & RowProps) {
  const profile = profiles[index];
  if (!profile) return null;
  const key = normalizeUsername(profile.username);
  return (
    <div style={style} {...ariaAttributes}>
      <ProfileRow
        profile={profile}
        visited={visitedMap[key]}
        onVisit={onVisit}
      />
    </div>
  );
}

type ProfileListProps = {
  profiles: Profile[];
  visitedMap: Record<string, VisitedEntry>;
  onVisit: (username: string) => void;
};

export function ProfileList({
  profiles,
  visitedMap,
  onVisit,
}: ProfileListProps) {
  const rowProps: RowProps = { profiles, visitedMap, onVisit };

  return (
    <div
      className="w-full shrink-0 overflow-hidden"
      style={{ height: LIST_HEIGHT }}
    >
      <List
        className="h-full w-full rounded-xl border border-border bg-card lg:rounded-lg lg:border-0 lg:bg-transparent lg:shadow-none"
        style={{ height: LIST_HEIGHT }}
        defaultHeight={LIST_HEIGHT}
        rowCount={profiles.length}
        rowHeight={ROW_HEIGHT}
        rowProps={rowProps}
        rowComponent={Row}
        overscanCount={6}
      />
    </div>
  );
}
