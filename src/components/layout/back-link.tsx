import { createLink } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function BackAnchor({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={cn("inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground", className)}
    >
      <ArrowLeft className="size-4" /> {children}
    </a>
  );
}

/** The link back to a list that heads every detail page, e.g. "← Champions". Takes the router's link props. */
export const BackLink = createLink(BackAnchor);
