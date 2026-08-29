import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`card-hover-effect rounded-xl border border-border bg-surface p-6 shadow-[0_12px_32px_rgba(0,0,0,0.16)] ${className}`} {...props} />;
}
