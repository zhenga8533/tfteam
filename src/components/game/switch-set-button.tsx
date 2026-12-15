import { ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useActiveSet, useSwitchSet } from "@/lib/data/hooks";

/** Switches the site to `set`; nothing when the selected patch doesn't have it. */
export function SwitchSetButton({ set }: { set: number }) {
  const { sets } = useActiveSet();
  const switchSet = useSwitchSet();
  if (!sets.includes(set)) return null;
  return (
    <Button onClick={() => switchSet(set)}>
      <ArrowLeftRight /> Switch to Set {set}
    </Button>
  );
}
