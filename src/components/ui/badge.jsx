import * as React from "react";
import { cn } from "../../lib/utils";

function Badge({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "bg-accent-blue/20 text-accent-blue hover:bg-accent-blue/30":
            variant === "default",
          "bg-accent-green/20 text-accent-green hover:bg-accent-green/30":
            variant === "success",
          "bg-accent-yellow/20 text-accent-yellow hover:bg-accent-yellow/30":
            variant === "warning",
          "bg-accent-red/20 text-accent-red hover:bg-accent-red/30":
            variant === "destructive",
          "bg-accent-cyan/20 text-accent-cyan hover:bg-accent-cyan/30":
            variant === "info",
          "bg-background-secondary border-border text-text-secondary hover:bg-background-tertiary":
            variant === "outline",
          "bg-background-secondary text-text-secondary":
            variant === "secondary",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
