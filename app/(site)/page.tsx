"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Chatbot } from "@/components/chatbot";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const benefits = [
  {
    number: "01",
    title: "Professional Support",
    description: "Dedicated industry-specific recruitment specialists who understand your operational needs and company culture.",
  },
  {
    number: "02",
    title: "Speed & Efficiency",
    description: "Rapid candidate placement and 24/48-hour turnarounds for urgent staffing requests to minimize operational downtime.",
  },
  {
    number: "03",
    title: "Precision Matching",
    description: "Multi-tier screening process evaluating technical skills, work ethics, certifications, and cultural fit.",
  },
  {
    number: "04",
    title: "Versatile Opportunities",
    description: "Comprehensive coverage ranging from entry-level operational staff to certified technicians and management.",
  },
  {
    number: "05",
    title: "People-First Values",
    description: "Ethical recruitment practices focused on fair treatment, transparent communication, and long-term career growth.",
  },
];

const sectors = [
  {
    title: "Industrial & Manufacturing",
    roles: "Assembly line operators, quality control, machine technicians, warehouse personnel",
    model: "Temporary / Shift Work / Full-Time",
  },
  {
    title: "Logistics & Distribution",
    roles: "Forklift operators, inventory clerks, drivers, order pickers",
    model: "On-demand / Seasonal Peak Staffing",
  },
  {
    title: "Hospitality & Services",
    roles: "Kitchen staff, housekeepers, front-desk personnel, food service assistants",
    model: "Seasonal / Contract / Permanent",
  },
  {
    title: "Administrative & Commercial",
    roles: "Customer support, office administrators, sales reps, accounting assistants",
    model: "Direct Placement / Permanent",
  },
];

const primaryLink = "inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_28px_rgba(214,40,40,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const secondaryLink = "inline-flex items-center justify-center rounded-lg border border-border bg-surface/60 backdrop-blur-sm px-6 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function Home() {
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    void supabase.auth.getUser().then(({ data }) => {
      setIsAuthenticated(Boolean(data.user));
      setIsCheckingSession(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session?.user));
      setIsCheckingSession(false);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (isCheckingSession) {
    return <main className="grid min-h-[calc(100vh-9rem)] place-items-center px-6"><p className="text-sm font-semibold text-text-muted">Loading Trofa Talent...</p></main>;
  }

  if (!isAuthenticated) {
    return <main className="relative isolate overflow-hidden"><section className="relative flex min-h-[calc(100vh-9rem)] items-center border-b border-border py-16 sm:py-24"><div className="pointer-events-none absolute -left-24 top-1/4 -z-10 size-96 rounded-full bg-primary/15 blur-[120px]" /><div className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-full w-1/2 bg-[radial-gradient(circle_at_1px_1px,rgba(214,40,40,0.22)_1px,transparent_0)] bg-[size:28px_28px] opacity-60 md:block" /><Container><div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20"><div><p className="animate-fade-in-up text-sm font-bold uppercase tracking-[0.2em] text-primary">Welcome to Trofa Talent</p><h1 className="animate-fade-in-up delay-100 mt-5 font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">Your next opportunity starts here.</h1><p className="animate-fade-in-up delay-200 mt-7 max-w-2xl text-lg leading-8 text-text-muted">Build your next chapter with a recruitment partner that understands people, industries, and the Portuguese market.</p><div className="animate-fade-in-up delay-300 mt-8 flex items-center gap-4 border-l-2 border-primary pl-4"><div><p className="font-heading text-2xl font-extrabold text-text-primary">Portugal-wide</p><p className="text-sm text-text-muted">Talent and teams connected with care</p></div></div><div className="animate-fade-in-up delay-400 mt-10 grid max-w-2xl gap-5 border-t border-border pt-6 sm:grid-cols-3"><div><p className="font-heading text-lg font-extrabold text-text-primary">For people</p><p className="mt-1 text-sm leading-5 text-text-muted">Find meaningful work and grow with confidence.</p></div><div><p className="font-heading text-lg font-extrabold text-text-primary">For business</p><p className="mt-1 text-sm leading-5 text-text-muted">Meet dependable talent for every stage.</p></div><div><p className="font-heading text-lg font-extrabold text-text-primary">Built on trust</p><p className="mt-1 text-sm leading-5 text-text-muted">Clear communication from first contact to placement.</p></div></div></div><div className="animate-fade-in-up delay-300 relative"><div className="absolute -inset-3 rounded-[1.25rem] border border-primary/20" /><div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_70px_rgba(0,0,0,0.45)]"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85" alt="Professionals collaborating around a table" className="h-full w-full object-cover opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">People first</p><p className="mt-2 max-w-xs font-heading text-xl font-bold text-text-primary">Good work starts with the right connection.</p></div></div></div></div></Container></section><section className="border-b border-border bg-surface/30 py-16 sm:py-20"><Container><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">A clear path forward</p><h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">From first conversation to the right next step.</h2><p className="mt-4 text-base leading-7 text-text-muted">Whether you are building a team or looking for your next role, our approach keeps every part of the journey focused and human.</p></div><div className="mt-10 grid gap-0 border-y border-border sm:grid-cols-3">{[{ number: "01", title: "Discover", text: "We listen to your goals, experience, and ambitions." }, { number: "02", title: "Connect", text: "We create the right match across people and businesses." }, { number: "03", title: "Grow", text: "We support lasting progress beyond the first placement." }].map(({ number, title, text }) => <article key={number} className="border-b border-border py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"><p className="font-heading text-sm font-extrabold text-primary">{number}</p><h3 className="mt-4 font-heading text-xl font-extrabold text-text-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-text-muted">{text}</p></article>)}</div></Container></section><section className="py-16 sm:py-20"><Container><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Why Trofa Talent</p><h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">A better connection for what comes next.</h2></div><p className="max-w-xl text-base leading-7 text-text-muted">We bring local understanding and an international outlook to every conversation, helping people and companies move forward with clarity.</p></div><div className="mt-10 grid gap-4 md:grid-cols-3"><article className="border-t-2 border-primary pt-5"><h3 className="font-heading text-xl font-extrabold text-text-primary">Human support</h3><p className="mt-2 text-sm leading-6 text-text-muted">Real guidance from a team that listens and stays involved.</p></article><article className="border-t-2 border-border pt-5"><h3 className="font-heading text-xl font-extrabold text-text-primary">Wider perspective</h3><p className="mt-2 text-sm leading-6 text-text-muted">A practical bridge between Portugal and international talent.</p></article><article className="border-t-2 border-border pt-5"><h3 className="font-heading text-xl font-extrabold text-text-primary">Clear progress</h3><p className="mt-2 text-sm leading-6 text-text-muted">Straightforward steps that respect your time and goals.</p></article></div></Container></section></main>;
  }

  return <main className="relative overflow-hidden">
    {/* Hero Section */}
    <section className="relative isolate overflow-hidden border-b border-border py-20 sm:py-28 lg:py-36">
      {/* Dynamic Animated Glow Spheres */}
      <div className="pointer-events-none absolute -top-32 -left-20 -z-10 size-[500px] rounded-full bg-primary/15 blur-[120px] animate-float-glow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-pulse-slow" />
      
      {/* Background Geometric Grid */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-[radial-gradient(circle_at_1px_1px,rgba(214,40,40,0.22)_1px,transparent_0)] bg-[size:28px_28px] opacity-60 md:block" />

      <Container>
        <div className="max-w-4xl">
          {/* Animated Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-surface/80 px-4 py-1.5 backdrop-blur-md">
            <span className="size-2 rounded-full bg-primary animate-live-beacon" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-text-primary">Recruitment across Portugal</span>
          </div>

          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-7xl">
            Connecting Talent with Opportunity. <span className="bg-gradient-to-r from-text-primary via-text-primary to-primary bg-clip-text text-transparent">Empowering Business Growth.</span>
          </h1>

          <p className="animate-fade-in-up delay-200 mt-7 max-w-3xl text-lg leading-8 text-text-muted">
            Trofa Talent bridges the gap between ambitious companies and dependable workforce talent across Portugal. Whether you need flexible staffing solutions or your next career breakthrough, we deliver professional, fast, and transparent recruitment services tailored to your goals.
          </p>

        </div>
      </Container>
    </section>

    {/* Why Choose Trofa Talent */}
    <section className="relative py-16 sm:py-24">
      <Container>
        <SectionHeading 
          eyebrow="Why choose Trofa Talent" 
          title="Recruitment that moves at the speed of your business." 
          description="Experienced support, considered matching, and a clear focus on people make every placement more effective." 
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map(({ number, title, description }, index) => (
            <Card key={title} className={`group flex min-h-64 flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_24px_rgba(214,40,40,0.15)]`}>
              <div>
                <p className="font-heading text-sm font-extrabold text-primary transition-transform duration-300 group-hover:scale-110">{number}</p>
                <h3 className="mt-6 font-heading text-xl font-extrabold text-text-primary group-hover:text-primary transition-colors">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-text-muted">{description}</p>
              </div>
              <div className="mt-6 h-1 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-12" />
            </Card>
          ))}
        </div>
      </Container>
    </section>

    {/* Industry Sectors */}
    <section className="relative border-y border-border bg-surface/30 backdrop-blur-sm py-16 sm:py-24">
      <Container>
        <SectionHeading 
          eyebrow="Industry sectors" 
          title="Dependable talent for the sectors that keep Portugal moving." 
          description="Flexible recruitment solutions, from urgent cover to permanent teams." 
        />
        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-background/50 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
          <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-4">
            {sectors.map(({ title, roles, model }) => (
              <article key={title} className="group p-8 transition-colors duration-300 hover:bg-surface/60">
                <h3 className="font-heading text-xl font-extrabold text-text-primary group-hover:text-primary transition-colors">{title}</h3>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Roles we place</p>
                  <p className="mt-2 text-sm leading-6 text-text-muted">{roles}</p>
                </div>
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Engagement</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-text-primary">{model}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>

    {/* CTA Banner */}
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-surface via-surface to-[#1f1717] px-8 py-12 sm:px-12 sm:py-16 shadow-[0_20px_50px_rgba(214,40,40,0.12)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-primary/20 blur-3xl animate-pulse-slow" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Let&apos;s get started</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl lg:text-5xl leading-tight">
              Ready for your next opportunity? Contact Trofa Talent today.
            </h2>
            <p className="mt-4 text-base text-text-muted">
              Whether you are looking for your next career step or seeking top talent for your team, we are here to support your success.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className={primaryLink}>Contact Us</Link>
              <Link href="/apply" className={secondaryLink}>Submit Your CV</Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
    <Chatbot />
  </main>;
}
