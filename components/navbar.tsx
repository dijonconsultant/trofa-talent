"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";

const navLinks = [
  { label: "For Job Seekers", href: "/job-seekers" },
  { label: "For Employers", href: "/employers" },
  { label: "Services", href: "/services" },
  { label: "Jobs", href: "/jobs" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => {
    setIsOpen(false);
  };

  return <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
    <Container className="flex h-18 items-center justify-between gap-6 py-4">
      <Link className="font-heading text-xl font-extrabold tracking-tight text-text-primary" href="/" aria-label="Trofa Talent home">
        Trofa <span className="text-primary">Talent</span>
      </Link>

      <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
        {navLinks.map(({ label, href }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return <Link key={label} href={href} aria-current={isActive ? "page" : undefined} className={`relative py-2 text-sm font-semibold transition-colors hover:text-primary ${isActive ? "text-text-primary after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-primary" : "text-text-muted"}`}>{label}</Link>;
        })}
      </nav>

      <div className="hidden items-center gap-3 lg:flex">
        <Link href="/jobs" className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-bold text-text-primary transition-colors hover:border-primary hover:bg-primary/10">Find a Job</Link>
        <Link href="/contact?type=employer" className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-text-primary transition-all hover:bg-primary-hover hover:shadow-[0_0_24px_rgba(214,40,40,0.45)]">Request Staff</Link>
      </div>

      <button type="button" className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-text-primary transition-colors hover:border-primary hover:text-primary lg:hidden" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <span className="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true"><path d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} /></svg>
      </button>
    </Container>

    {isOpen && <div className="border-t border-border bg-surface lg:hidden"><Container className="py-5">
      <nav className="flex flex-col" aria-label="Mobile navigation">
        {navLinks.map(({ label, href }) => {
          const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
          return <Link key={label} href={href} onClick={closeMenu} className={`border-b border-border py-4 text-base font-bold transition-colors hover:text-primary ${isActive ? "text-primary" : "text-text-primary"}`}>{label}</Link>;
        })}
      </nav>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Link href="/jobs" onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-bold text-text-primary transition-colors hover:border-primary hover:bg-primary/10">Find a Job</Link>
        <Link href="/contact?type=employer" onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-bold text-text-primary transition-all hover:bg-primary-hover hover:shadow-[0_0_24px_rgba(214,40,40,0.45)]">Request Staff</Link>
      </div>
    </Container></div>}
  </header>;
}





