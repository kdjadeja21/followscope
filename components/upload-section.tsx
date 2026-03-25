"use client";

import { Check, ChevronDown, ChevronUp, FileJson, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { computeNotFollowingBack, parseFollowersJson, parseFollowingJson } from "@/lib/instagram";
import { useFollowStore } from "@/store/use-follow-store";
import { cn } from "@/lib/utils";

type UploadSectionProps = {
  hasSession: boolean;
};

export function UploadSection({ hasSession }: UploadSectionProps) {
  const followersInputRef = useRef<HTMLInputElement>(null);
  const followingInputRef = useRef<HTMLInputElement>(null);
  const [followersFile, setFollowersFile] = useState<File | null>(null);
  const [followingFile, setFollowingFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(hasSession);
  const [submitPulse, setSubmitPulse] = useState(false);

  const setData = useFollowStore((s) => s.setData);

  const onPickFollowers = useCallback(() => followersInputRef.current?.click(), []);
  const onPickFollowing = useCallback(() => followingInputRef.current?.click(), []);

  const clearFollowers = useCallback(() => {
    setFollowersFile(null);
    if (followersInputRef.current) followersInputRef.current.value = "";
    setError(null);
  }, []);

  const clearFollowing = useCallback(() => {
    setFollowingFile(null);
    if (followingInputRef.current) followingInputRef.current.value = "";
    setError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    setError(null);
    if (!followersFile || !followingFile) {
      setError("Upload both Followers and Following JSON files.");
      return;
    }
    try {
      const [followersText, followingText] = await Promise.all([
        followersFile.text(),
        followingFile.text(),
      ]);
      let followersRaw: unknown;
      let followingRaw: unknown;
      try {
        followersRaw = JSON.parse(followersText);
      } catch {
        setError("Followers file is not valid JSON.");
        return;
      }
      try {
        followingRaw = JSON.parse(followingText);
      } catch {
        setError("Following file is not valid JSON.");
        return;
      }
      const followers = parseFollowersJson(followersRaw);
      const following = parseFollowingJson(followingRaw);
      const notBack = computeNotFollowingBack(followers, following);
      setData(followers, following, notBack);
      setCollapsed(true);
      setSubmitPulse(true);
      window.setTimeout(() => setSubmitPulse(false), 600);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not process files.");
    }
  }, [followersFile, followingFile, setData]);

  const canSubmit = Boolean(followersFile && followingFile);

  if (hasSession && collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-left text-sm shadow-sm transition-shadow hover:shadow-md active:scale-[0.99] lg:px-5 lg:py-3.5"
      >
        <span className="text-muted-foreground">
          <span className="lg:hidden">Data loaded — tap to replace JSON files</span>
          <span className="hidden lg:inline">
            Data loaded — click to replace JSON files
          </span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </button>
    );
  }

  return (
    <Card className="overflow-hidden shadow-sm lg:shadow-md">
      <input
        ref={followersInputRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          setFollowersFile(f);
          setError(null);
        }}
      />
      <input
        ref={followingInputRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          setFollowingFile(f);
          setError(null);
        }}
      />
      <CardHeader className="pb-2 lg:pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-[20px] font-semibold lg:text-xl">
              Import
            </CardTitle>
            <CardDescription className="lg:mt-1">
              Use Instagram Data Export JSON (followers / following).{" "}
              <Link
                href="/how-to-use"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Which files to upload
              </Link>
            </CardDescription>
          </div>
          {hasSession ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="shrink-0"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse upload"
            >
              <ChevronUp className="size-4" />
            </Button>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-x-4 lg:gap-y-3">
        <div className="flex flex-col gap-1">
            <div className="flex items-stretch gap-2">
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "h-11 min-h-10 min-w-0 flex-1 justify-start gap-2 border-dashed",
                  followersFile && "border-solid border-primary/50 bg-muted/40"
                )}
                onClick={onPickFollowers}
              >
                <FileJson className="size-4 shrink-0" />
                <span className="truncate">Followers JSON</span>
                {followersFile ? (
                  <Check
                    className={cn(
                      "ml-auto size-4 shrink-0 text-primary",
                      submitPulse && "animate-pulse"
                    )}
                  />
                ) : null}
              </Button>
              {followersFile ? (
                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  className="h-11 min-h-10 min-w-11 shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearFollowers();
                  }}
                  aria-label="Clear followers file"
                >
                  <X className="size-4" />
                </Button>
              ) : null}
            </div>
            <p className="truncate px-1 text-xs text-muted-foreground">
              {followersFile
                ? followersFile.name
                : "No file selected"}
            </p>
        </div>

        <div className="flex flex-col gap-1">
            <div className="flex items-stretch gap-2">
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "h-11 min-h-10 min-w-0 flex-1 justify-start gap-2 border-dashed",
                  followingFile && "border-solid border-primary/50 bg-muted/40"
                )}
                onClick={onPickFollowing}
              >
                <FileJson className="size-4 shrink-0" />
                <span className="truncate">Following JSON</span>
                {followingFile ? (
                  <Check className="ml-auto size-4 shrink-0 text-primary" />
                ) : null}
              </Button>
              {followingFile ? (
                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  className="h-11 min-h-10 min-w-11 shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearFollowing();
                  }}
                  aria-label="Clear following file"
                >
                  <X className="size-4" />
                </Button>
              ) : null}
            </div>
            <p className="truncate px-1 text-xs text-muted-foreground">
              {followingFile
                ? followingFile.name
                : "No file selected"}
            </p>
        </div>

        {error ? (
          <p className="text-sm text-destructive lg:col-span-2" role="alert">
            {error}
          </p>
        ) : null}

        <Button
          type="button"
          className="h-11 min-h-10 w-full active:scale-[0.98] lg:col-span-2"
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          Analyze
        </Button>
      </CardContent>
    </Card>
  );
}
