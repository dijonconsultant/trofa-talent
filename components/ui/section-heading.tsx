import type { HTMLAttributes, ReactNode } from "react";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & { eyebrow?: ReactNode; title: ReactNode; description?: ReactNode };

export function SectionHeading({ className = "", eyebrow, title, description, ...props }: SectionHeadingProps) {
  return <div className={`max-w-2xl ${className}`} {...props}>
    {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>}
    <h2 className="font-heading text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 text-base leading-7 text-text-muted">{description}</p>}
  </div>;
}
