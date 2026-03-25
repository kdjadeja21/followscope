"use client";

import { Progress } from "@/components/ui/progress";

type ProgressTrackerProps = {
  visited: number;
  total: number;
};

export function ProgressTracker({ visited, total }: ProgressTrackerProps) {
  const pct = total === 0 ? 0 : Math.round((visited / total) * 100);
  return (
    <div className="space-y-2 rounded-xl border border-border bg-muted/30 px-4 py-3 lg:px-5 lg:py-3.5">
      <p className="text-sm font-medium">
        Visited {visited} / {total} profiles
      </p>
      <Progress value={total === 0 ? 0 : (visited / total) * 100} max={100} />
      <p className="text-xs text-muted-foreground">{pct}% complete</p>
    </div>
  );
}
