import { FaqList } from "@/components/faq/faq-list";
import { Container } from "@/components/ui/container";

export default function FaqPage() {
  return <main><section className="border-b border-border py-12 sm:py-20"><Container><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Helpful answers</p><h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">Frequently Asked Questions</h1><p className="mt-6 text-lg leading-8 text-text-muted">Everything you need to know about working with Trofa Talent.</p></div></Container></section><section className="py-12 sm:py-20"><Container><div className="mx-auto max-w-4xl"><FaqList /></div></Container></section></main>;
}
