import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Find Your Next Career Opportunity | Candidate Support",
};

const steps = [
  "Send us your CV and contact details.",
  "Tell us about your skills and preferred type of work.",
  "We review your profile and requirements.",
  "When a suitable opportunity is available, we contact you.",
  "Prepare for the next step in your career.",
];

const tips = [
  { title: "Update Your CV", description: "Ensure your recent employment dates, clear job roles, and contact details (+351 phone format) are accurate." },
  { title: "Highlight Language & Certification Skills", description: "Mention language proficiencies (Portuguese, English, Spanish) and licenses (e.g., Forklift driving licenses, safety certifications)." },
  { title: "Clarify Availability", description: "Let us know if you can start immediately, work night shifts, or need standard business hours." },
];

const primaryLink = "inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_28px_rgba(214,40,40,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function JobSeekersPage() {
  return <main className="relative overflow-hidden">
    <div className="pointer-events-none absolute -top-24 -left-20 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-float-glow" />

    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            Candidate Support
          </div>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            Find Your Next Opportunity
          </h1>
          <p className="animate-fade-in-up delay-200 mt-7 text-lg leading-8 text-text-muted">
            Looking for a new job? Trofa Talent can help you move forward. Tell us about your experience, skills, availability, and the type of work you are looking for. Our team will review your profile and connect you with suitable opportunities across Portugal.
          </p>
        </div>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="The process" title="How it works" description="A clear, supportive path from your first introduction to the right opportunity." />
        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <div className="absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-border/80 lg:block" />
          {steps.map((step, index) => (
            <li key={step} className="group relative">
              <span className="relative z-10 flex size-12 items-center justify-center rounded-full border-2 border-primary bg-background font-heading text-sm font-extrabold text-primary shadow-[0_0_15px_rgba(214,40,40,0.2)] transition-transform duration-300 group-hover:scale-110">
                0{index + 1}
              </span>
              <p className="mt-5 text-base font-semibold leading-7 text-text-primary group-hover:text-primary transition-colors">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>

    <section className="border-y border-border bg-surface/30 backdrop-blur-sm py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Put your best foot forward" title="How to Stand Out with Trofa Talent" />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {tips.map(({ title, description }) => (
            <li key={title} className="card-hover-effect rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_24px_rgba(214,40,40,0.12)]">
              <div className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-primary">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-4" aria-hidden="true">
                  <path d="m4 10 4 4 8-8" />
                </svg>
              </div>
              <h2 className="mt-6 font-heading text-xl font-extrabold text-text-primary">{title}</h2>
              <p className="mt-3 leading-7 text-sm text-text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <Link href="/apply" className={primaryLink}>Submit Your CV</Link>
          <p className="mt-6 font-heading text-2xl font-extrabold leading-9 text-text-primary sm:text-3xl">
            Your next opportunity could be closer than you think. Start your journey with Trofa Talent.
          </p>
        </div>
      </Container>
    </section>
  </main>;
}
