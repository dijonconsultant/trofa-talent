import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const services = [
  { title: "Candidate Recruitment", description: "We help identify candidates based on experience, skills, availability, and employer requirements." },
  { title: "Staffing Solutions", description: "We support businesses looking for dependable staff for changing workforce needs." },
  { title: "Candidate Matching", description: "We focus on matching candidate profiles with suitable job requirements rather than taking a one-size-fits-all approach." },
  { title: "Recruitment Coordination", description: "We support communication between employers and candidates throughout the recruitment process." },
  { title: "Talent Support", description: "We aim to build professional relationships that benefit both businesses and candidates over the long term." },
];

export default function ServicesPage() {
  return <main className="relative overflow-hidden">
    <div className="pointer-events-none absolute -top-24 -right-20 -z-10 size-[450px] rounded-full bg-primary/10 blur-[130px] animate-float-glow" />

    <section className="border-b border-border py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-md">
            What We Do
          </div>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            Recruitment Services
          </h1>
          <p className="animate-fade-in-up delay-200 mt-6 text-lg leading-8 text-text-muted">
            Practical, people-focused recruitment support for businesses and candidates across Portugal.
          </p>
        </div>
      </Container>
    </section>

    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description }, index) => (
            <Card key={title} className={`group flex min-h-60 flex-col justify-between ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <div>
                <p className="font-heading text-sm font-extrabold text-primary transition-transform duration-300 group-hover:scale-110">0{index + 1}</p>
                <h2 className="mt-6 font-heading text-xl font-extrabold text-text-primary group-hover:text-primary transition-colors">{title}</h2>
                <p className="mt-3 leading-7 text-sm text-text-muted">{description}</p>
              </div>
              <div className="mt-6 h-1 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-10" />
            </Card>
          ))}
        </div>
      </Container>
    </section>
  </main>;
}
