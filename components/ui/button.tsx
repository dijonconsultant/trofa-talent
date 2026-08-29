import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: ButtonVariant };

const styles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-text-primary hover:bg-primary-hover hover:shadow-[0_0_24px_rgba(214,40,40,0.45)]",
  secondary: "bg-surface text-text-primary hover:bg-[#202124]",
  outline: "border border-border bg-transparent text-text-primary hover:border-primary hover:bg-primary/10",
};

export function Button({ children, className = "", type = "button", variant = "primary", ...props }: ButtonProps) {
  return <button className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 ${styles[variant]} ${className}`} type={type} {...props}>{children}</button>;
}
