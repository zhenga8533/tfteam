import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { compBoard } from "@/content";
import type { CompUnit } from "@/content/types";
import { EMPTY_TEAM, teamOf, useBuilderStore } from "@/features/builder/store";
import { useActiveSet, useSwitchSet } from "@/lib/data/hooks";

export interface CompLevel {
  level: number;
  units: CompUnit[];
}

/**
 * Loads a comp's boards into the Team Builder for its set, switching the site to that set, and opens the builder. The
 * team it replaces can be restored from the toast.
 */
export function useOpenInBuilder() {
  const navigate = useNavigate();
  const active = useActiveSet();
  const switchSet = useSwitchSet();
  const setTeam = useBuilderStore((state) => state.setTeam);

  return (set: number, levels: CompLevel[], name: string) => {
    const previous = useBuilderStore.getState().teams[set] ?? EMPTY_TEAM;
    setTeam(set, teamOf(levels.map(({ level, units }) => ({ level, board: compBoard(units) }))));
    if (set !== active.set) switchSet(set);
    toast.success(`Loaded ${name} into the Team Builder.`, {
      action: { label: "Undo", onClick: () => setTeam(set, previous) },
    });
    void navigate({ to: "/builder" });
  };
}
