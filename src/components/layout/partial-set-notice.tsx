import { Info } from "lucide-react";
import { useGameData } from "@/lib/data/hooks";

/**
 * Says so when the active set's game data is partial (see `SetData.partial`): pieced together before the full data is
 * published, so pages show what's missing as empty rather than wrong.
 */
export function PartialSetNotice() {
  const { partial, number } = useGameData();
  if (!partial) return null;
  return (
    <p className="mb-6 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm text-muted-foreground">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>
        Set {number}'s full game data isn't published yet, so this is an early version: champions' traits and trait
        breakpoints are worked out from ranked games, and abilities, champion stats, trait descriptions, emblem recipes
        and roll odds are missing for now.
      </span>
    </p>
  );
}
