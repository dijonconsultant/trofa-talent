"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  phone: z.string().trim().refine((value) => /^\+[1-9]\d{6,14}$/.test(value.replace(/[\s().-]/g, "")), "Use a valid international phone number, e.g. +351 925 152 120."),
  email: z.string().trim().email("Please enter a valid email address."),
  audience: z.enum(["Job Seeker", "Employer"], { message: "Please choose an option." }),
  message: z.string().trim().min(1, "Please enter your message."),
});

type ContactValues = z.infer<typeof contactSchema>;
const inputClass = "w-full rounded-lg border border-border bg-background/80 px-4 py-3 text-text-primary outline-none transition-all duration-300 placeholder:text-text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_rgba(214,40,40,0.18)]";

function ErrorMessage({ message }: { message?: string }) { 
  return message ? <p className="mt-2 text-sm text-[#ff7777] animate-fade-in" role="alert">{message}</p> : null; 
}

export function ContactForm({ initialAudience = "Job Seeker" }: { initialAudience?: "Job Seeker" | "Employer" }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactValues>({ 
    resolver: zodResolver(contactSchema), 
    defaultValues: { audience: initialAudience } 
  });

  const onSubmit = async (values: ContactValues) => {
    setIsSubmitting(true); 
    setSubmissionError("");
    try {
      const response = await fetch("/api/contact", { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(values) 
      });
      if (!response.ok) throw new Error("Submission failed");
      reset({ audience: initialAudience }); 
      setIsSubmitted(true);
    } catch { 
      setSubmissionError("We could not send your message right now. Please try again shortly."); 
    } finally { 
      setIsSubmitting(false); 
    }
  };

  if (isSubmitted) {
    return (
      <div className="animate-fade-in-up rounded-2xl border border-primary/40 bg-gradient-to-br from-surface via-surface to-[#1f1717] p-8 sm:p-12 shadow-[0_20px_50px_rgba(214,40,40,0.12)]" role="status">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-primary animate-pulse-slow">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-6" aria-hidden="true">
            <path d="m4 10 4 4 8-8" />
          </svg>
        </div>
        <h2 className="mt-6 font-heading text-3xl font-extrabold text-text-primary">Message Received</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-text-muted">
          Thank you for contacting Trofa Talent. Our team will review your inquiry and be in touch soon.
        </p>
        <button 
          type="button" 
          onClick={() => setIsSubmitted(false)} 
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-surface border border-border px-5 py-3 text-sm font-bold text-text-primary transition-all duration-300 hover:border-primary hover:text-primary hover:scale-[1.02] active:scale-[0.98]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-border bg-surface/90 backdrop-blur-sm p-6 sm:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Full Name
          <input className={inputClass} type="text" placeholder="Your name" autoComplete="name" {...register("name")} />
          <ErrorMessage message={errors.name?.message} />
        </label>
        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Phone Number
          <input className={inputClass} type="tel" placeholder="+351 925 152 120" autoComplete="tel" {...register("phone")} />
          <ErrorMessage message={errors.phone?.message} />
        </label>
      </div>

      <label className="mt-6 grid gap-2 text-sm font-bold text-text-primary">
        Email Address
        <input className={inputClass} type="email" placeholder="your.email@example.com" autoComplete="email" {...register("email")} />
        <ErrorMessage message={errors.email?.message} />
      </label>

      <fieldset className="mt-6 border-t border-border pt-6">
        <legend className="text-sm font-bold text-text-primary">I am a:</legend>
        <div className="mt-3 flex flex-wrap gap-6">
          {(["Job Seeker", "Employer"] as const).map((option) => (
            <label key={option} className="flex items-center gap-2.5 text-sm text-text-muted cursor-pointer hover:text-text-primary transition-colors">
              <input type="radio" value={option} className="size-4 accent-primary cursor-pointer" {...register("audience")} />
              <span>{option}</span>
            </label>
          ))}
        </div>
        <ErrorMessage message={errors.audience?.message} />
      </fieldset>

      <label className="mt-6 grid gap-2 text-sm font-bold text-text-primary">
        Message
        <textarea className={`${inputClass} min-h-36 resize-y`} placeholder="How can we help you?" {...register("message")} />
        <ErrorMessage message={errors.message?.message} />
      </label>

      {submissionError && <p className="mt-5 text-sm text-[#ff7777] animate-fade-in" role="alert">{submissionError}</p>}

      <button 
        type="submit" 
        disabled={isSubmitting} 
        className="mt-8 inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_28px_rgba(214,40,40,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Sending…
          </span>
        ) : "Send Message"}
      </button>
    </form>
  );
}
