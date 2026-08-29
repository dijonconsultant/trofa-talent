import Link from "next/link";
import { Container } from "@/components/ui/container";
import { JobsList } from "@/components/jobs/jobs-list";
import { getJobs } from "@/lib/repositories/jobs";

export default async function JobsPage() {
  const jobs = await getJobs();

  return <main className="relative overflow-hidden">
    <div className="pointer-events-none absolute -top-24 -right-20 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-float-glow" />

    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            Open Roles in Portugal
          </div>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            Current Job Opportunities
          </h1>
          <p className="animate-fade-in-up delay-200 mt-6 text-lg leading-8 text-text-muted">
            Discover available positions through Trofa Talent. Apply directly with your CV and start your next career step.
          </p>
        </div>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <JobsList jobs={jobs} />
      </Container>
    </section>

    <section className="border-t border-border bg-surface/30 backdrop-blur-sm py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden max-w-3xl rounded-2xl border border-border bg-surface/80 p-8 sm:p-12 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
          <div className="pointer-events-none absolute -right-20 -bottom-20 size-60 rounded-full bg-primary/15 blur-3xl animate-pulse-slow" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Stay in touch</p>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-text-primary">
            No suitable vacancy right now?
          </h2>
          <p className="mt-4 leading-8 text-text-muted">
            Send us your CV anyway. New opportunities become available regularly, and our recruitment team will keep your profile in mind for matching vacancies.
          </p>
          <Link 
            href="/apply" 
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_28px_rgba(214,40,40,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Submit Your CV
          </Link>
        </div>
      </Container>
    </section>
  </main>;
}
