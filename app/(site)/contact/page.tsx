import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";

type ContactPageProps = { searchParams: Promise<{ type?: string }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type } = await searchParams;
  const initialAudience = type === "employer" ? "Employer" : "Job Seeker";
  return <main>
    <section className="border-b border-border py-12 sm:py-20"><Container><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Get in touch</p><h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">Contact Trofa Talent</h1><p className="mt-6 text-lg leading-8 text-text-muted">Whether you are looking for work or need reliable staff for your business, we would be happy to hear from you.</p><a href="tel:+351925152120" className="mt-7 inline-flex items-center gap-3 rounded-xl border border-primary/40 bg-surface px-5 py-4 font-heading text-xl font-extrabold text-text-primary transition-colors hover:border-primary hover:text-primary"><span className="flex size-9 items-center justify-center rounded-full bg-primary text-text-primary"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true"><path d="M5 3h3l1 4-2 1.5a12 12 0 0 0 4.5 4.5L13 11l4 1v3c0 1-1 2-2 2C8.4 17 3 11.6 3 5c0-1 1-2 2-2Z" /></svg></span>+351 925 152 120</a></div></Container></section>
    <section className="py-12 sm:py-20"><Container><div className="mx-auto max-w-4xl"><ContactForm initialAudience={initialAudience} /></div><p className="mt-10 text-center font-heading text-2xl font-extrabold text-text-primary">Let&apos;s connect talent with opportunity.</p></Container></section>
  </main>;
}
