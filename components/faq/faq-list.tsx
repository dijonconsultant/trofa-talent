"use client";

import { useState } from "react";

const faqs = [
  { question: "Who can register with Trofa Talent?", answer: "Job seekers who are looking for suitable employment opportunities can submit their details and CV for consideration across Portugal." },
  { question: "Can companies request staff?", answer: "Yes. Businesses can contact Trofa Talent with their staffing requirements so our recruitment specialists can discuss custom support and candidate sourcing." },
  { question: "Do I need previous experience?", answer: "Requirements vary by vacancy. Some roles are suitable for entry-level candidates, while others require specific certifications or technical experience." },
  { question: "How do I apply?", answer: "Use the online application form on our website or contact Trofa Talent directly via email or phone at +351 925 152 120." },
  { question: "Can I send my CV even when I do not see a suitable vacancy?", answer: "Yes! You may submit your CV anytime for consideration for upcoming opportunities matching your skills and background." },
];

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/90 backdrop-blur-sm shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
      {faqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        return (
          <section key={question} className="transition-colors duration-200">
            <h2>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left font-heading text-lg font-extrabold text-text-primary transition-all duration-300 hover:text-primary"
              >
                <span>{question}</span>
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-surface border border-border text-primary transition-transform duration-300 ${isOpen ? "rotate-180 bg-primary/10 border-primary/30" : ""}`}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-4" aria-hidden="true">
                    <path d="m5 7 5 5 5-5" />
                  </svg>
                </span>
              </button>
            </h2>
            {isOpen && (
              <div className="px-6 pb-6 text-text-muted animate-fade-in">
                <p className="max-w-3xl leading-7 text-sm sm:text-base">{answer}</p>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
