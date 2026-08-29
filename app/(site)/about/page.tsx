import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "About Trofa Talent | Building Strategic Human Capital Connections",
};

export default function AboutPage() {
  return <main className="relative overflow-hidden">
    {/* Floating Ambient Glow Orbs */}
    <div className="pointer-events-none absolute -top-24 -left-20 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-float-glow" />

    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            Our Story & Mission
          </div>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            About Trofa Talent
          </h1>
          <p className="animate-fade-in-up delay-200 mt-7 text-lg leading-8 text-text-muted">
            At Trofa Talent, we believe that an organization&apos;s greatest asset is its people, and a candidate&apos;s greatest milestone is finding a role where they truly thrive. Based in Portugal, Trofa Talent is a premier recruitment and talent solutions agency dedicated to bridging the gap between business staffing requirements and skilled job seekers.
          </p>
        </div>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 items-center">
          <div className="animate-fade-in-up delay-200">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">How we work</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-text-primary">
              Clear communication, dependable execution.
            </h2>
            <p className="mt-6 text-base leading-8 text-text-muted">
              Trofa Talent is a staff recruitment and talent solutions company focused on connecting businesses with dependable people and helping candidates find meaningful employment opportunities. Our approach is simple: understand what employers need, understand what candidates can offer, and create professional connections that work for both sides.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/jobs" className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(214,40,40,0.5)]">
                Browse Jobs
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3 text-sm font-bold text-text-primary transition-all duration-300 hover:border-primary hover:text-primary hover:scale-[1.02] active:scale-[0.98]">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="animate-fade-in-up delay-300 grid gap-6">
            <Card className="border-primary/40 p-8">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Mission</p>
              <p className="mt-3 font-heading text-xl font-extrabold leading-8 text-text-primary">
                To make recruitment simpler, more professional, and more accessible for employers and job seekers.
              </p>
            </Card>

            <Card className="p-8">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Vision</p>
              <p className="mt-3 font-heading text-xl font-extrabold leading-8 text-text-primary">
                To become a trusted recruitment partner for businesses and a reliable career partner for talented people across Portugal.
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  </main>;
}
