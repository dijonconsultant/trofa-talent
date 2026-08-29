import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Strategic Staffing & Talent Acquisition for Employers",
};

const support = [
  "Recruitment assistance",
  "Candidate sourcing",
  "Profile screening and matching",
  "Communication and coordination",
  "Flexible staffing support",
  "Professional service focused on your requirements",
];

const icons = [
  <path key="1" d="M4 18v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  <path key="2" d="M3 17v-1a4 4 0 0 1 4-4h3M14 3.5a3 3 0 1 1 0 6M17 13a4 4 0 0 1 4 4v1M3 6h5M3 9h3" />,
  <path key="3" d="m4 10 4 4 8-8M4 4h11M4 16h5" />,
  <path key="4" d="M20 11.5a8.38 8.38 0 0 1-1.6 4.9L20 21l-4.6-1.7A8.5 8.5 0 1 1 20 11.5Z" />,
  <path key="5" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />,
  <path key="6" d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Zm-3.5-9 2.2 2.2 4.8-4.8" />,
];

const primaryLink = "inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_28px_rgba(214,40,40,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function EmployersPage() {
  return <main className="relative overflow-hidden">
    <div className="pointer-events-none absolute -top-24 -left-20 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-float-glow" />

    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            Employer Solutions
          </div>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            Find the Right People for Your Business
          </h1>
          <p className="animate-fade-in-up delay-200 mt-7 text-lg leading-8 text-text-muted">
            Recruitment can take time. Trofa Talent helps businesses identify and connect with candidates who fit their staffing requirements. Whether you need temporary, permanent, full-time, part-time, entry-level, skilled, or experienced staff, tell us what you need and we will work with you to identify suitable talent.
          </p>
        </div>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading 
          eyebrow="Partnership that delivers" 
          title="Our Employer Support" 
          description="A professional process, designed around the way your organisation needs to work." 
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {support.map((item, index) => (
            <article key={item} className="card-hover-effect group rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_24px_rgba(214,40,40,0.12)]">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-text-primary group-hover:scale-110">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-6" aria-hidden="true">
                  {icons[index]}
                </svg>
              </div>
              <h2 className="mt-6 font-heading text-xl font-extrabold text-text-primary group-hover:text-primary transition-colors">{item}</h2>
            </article>
          ))}
        </div>
      </Container>
    </section>

    <section className="border-t border-border bg-surface/30 backdrop-blur-sm py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <Link href="/contact?type=employer" className={primaryLink}>Request Staff</Link>
          <p className="mt-6 font-heading text-2xl font-extrabold leading-9 text-text-primary sm:text-3xl">
            Tell us what your business needs. Trofa Talent will help you build the team you need to move forward.
          </p>
        </div>
      </Container>
    </section>
  </main>;
}
