import Link from "next/link";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "For Job Seekers",
    links: [
      { label: "Find a Job", href: "/jobs" },
      { label: "Apply with CV", href: "/apply" },
      { label: "Job Seekers Info", href: "/job-seekers" },
    ],
  },
  {
    title: "For Employers",
    links: [
      { label: "Request Staff", href: "/contact?type=employer" },
      { label: "Hire Talent", href: "/employers" },
      { label: "Our Services", href: "/services" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Browse Jobs", href: "/jobs" },
      { label: "About Us", href: "/about" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Get in Touch", href: "/contact" },
      { label: "General Inquiries", href: "/contact" },
    ],
  },
];

export function Footer() {
  return <footer className="border-t border-border bg-[#080809]">
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_3fr]">
        <div>
          <Link className="font-heading text-xl font-extrabold tracking-tight text-text-primary" href="/">
            Trofa <span className="text-primary">Talent</span>
          </Link>
          <p className="mt-4 max-w-xs text-base leading-7 text-text-muted">Connecting Talent with Opportunity.</p>
          <a href="tel:+351925152120" className="mt-5 inline-block font-semibold text-text-primary transition-colors hover:text-primary">+351 925 152 120</a>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {columns.map(({ title, links }) => <div key={title}><h2 className="font-heading text-sm font-extrabold text-text-primary">{title}</h2><ul className="mt-4 space-y-3">{links.map((link) => <li key={link.label}><Link href={link.href} className="text-sm text-text-muted transition-colors hover:text-primary">{link.label}</Link></li>)}</ul></div>)}
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Trofa Talent. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/about" className="transition-colors hover:text-primary">About Us</Link>
          <Link href="/contact" className="transition-colors hover:text-primary">Contact</Link>
          <Link href="/faq" className="transition-colors hover:text-primary">FAQ & Privacy</Link>
        </div>
      </div>
    </Container>
  </footer>;
}
