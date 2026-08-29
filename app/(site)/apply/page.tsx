import { Container } from "@/components/ui/container";
import { ApplicationForm } from "@/components/forms/application-form";

export default function ApplyPage() {
  return <main>
    <section className="border-b border-border py-12 sm:py-20"><Container><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Candidate application</p><h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">Submit Your CV</h1><p className="mt-6 text-lg leading-8 text-text-muted">Please complete the form below so our recruitment team can understand your profile and contact you regarding suitable opportunities.</p></div></Container></section>
    <section className="py-12 sm:py-20"><Container><div className="mx-auto max-w-4xl"><ApplicationForm /></div></Container></section>
  </main>;
}
