/**
 * Instagram data export parsing (followers / following JSON).
 * Usernames are matched case-insensitively; display uses the first seen casing.
 */

export type Profile = {
  username: string;
  href: string;
  timestamp?: number;
};

export function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

function extractUsernameFromHref(href: string): string | null {
  try {
    const u = new URL(href);
    const parts = u.pathname.split("/").filter(Boolean);
    if (parts.length === 0) return null;
    // e.g. /_u/handle or /handle
    if (parts[0] === "_u" || parts[0] === "_n" || parts[0] === "_s") {
      return parts[1] ?? null;
    }
    return parts[parts.length - 1] ?? null;
  } catch {
    return null;
  }
}

function pickUsername(
  value: unknown,
  title: unknown,
  href: string
): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof title === "string" && title.trim()) return title.trim();
  return extractUsernameFromHref(href);
}

type RawStringListItem = {
  href?: string;
  value?: string;
  timestamp?: number;
};

type RawFollowerEntry = {
  title?: string;
  string_list_data?: RawStringListItem[];
};

type RawFollowingEntry = {
  title?: string;
  string_list_data?: RawStringListItem[];
};

function entryToProfile(entry: RawFollowerEntry): Profile | null {
  const first = entry.string_list_data?.[0];
  if (!first?.href || typeof first.href !== "string") return null;
  const username = pickUsername(first.value, entry.title, first.href);
  if (!username) return null;
  return {
    username,
    href: first.href,
    timestamp:
      typeof first.timestamp === "number" ? first.timestamp : undefined,
  };
}

export function parseFollowersJson(raw: unknown): Profile[] {
  if (!Array.isArray(raw)) {
    throw new Error("Followers file must be a JSON array.");
  }
  const byNorm = new Map<string, Profile>();
  for (const item of raw) {
    const p = entryToProfile(item as RawFollowerEntry);
    if (!p) continue;
    const key = normalizeUsername(p.username);
    if (!byNorm.has(key)) byNorm.set(key, p);
  }
  if (byNorm.size === 0) {
    throw new Error("No valid follower entries found.");
  }
  return Array.from(byNorm.values());
}

export function parseFollowingJson(raw: unknown): Profile[] {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error("Following file must be a JSON object.");
  }
  const rel = (raw as { relationships_following?: unknown })
    .relationships_following;
  if (!Array.isArray(rel)) {
    throw new Error('Following file must contain "relationships_following" array.');
  }
  const byNorm = new Map<string, Profile>();
  for (const item of rel) {
    const p = entryToProfile(item as RawFollowingEntry);
    if (!p) continue;
    const key = normalizeUsername(p.username);
    if (!byNorm.has(key)) byNorm.set(key, p);
  }
  if (byNorm.size === 0) {
    throw new Error("No valid following entries found.");
  }
  return Array.from(byNorm.values());
}

/**
 * People you follow who do not follow you back (by normalized username).
 */
export function computeNotFollowingBack(
  followers: Profile[],
  following: Profile[]
): Profile[] {
  const followerKeys = new Set(
    followers.map((p) => normalizeUsername(p.username))
  );
  return following.filter(
    (p) => !followerKeys.has(normalizeUsername(p.username))
  );
}
