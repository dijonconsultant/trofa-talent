"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const positions = ["Logistics", "Hospitality", "Industrial", "Admin", "Other"] as const;
const experienceLevels = ["Entry Level", "1-3 Years", "3-5 Years", "Senior"] as const;
const availabilityOptions = ["Immediate", "2 Weeks Notice", "1 Month Notice"] as const;
const languages = ["Portuguese", "English", "Spanish", "French", "Other"] as const;

const applicationSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your full name."),
  phone: z.string().trim().refine((value) => /^\+[1-9]\d{6,14}$/.test(value.replace(/[\s().-]/g, "")), "Use a valid international phone number, e.g. +351 925 152 120."),
  email: z.string().trim().email("Please enter a valid email address."),
  city: z.string().trim().min(1, "Please enter your city or location."),
  preferredPosition: z.enum(positions, { message: "Please select a preferred position." }),
  experience: z.enum(experienceLevels, { message: "Please select your work experience." }),
  languages: z.array(z.enum(languages)).min(1, "Please select at least one language."),
  availability: z.enum(availabilityOptions, { message: "Please select your availability." }),
  skills: z.string().optional(),
  additionalInformation: z.string().optional(),
  cv: z.custom<File>((value) => value instanceof File, "Please upload your CV.")
    .refine((file) => file.size <= 5 * 1024 * 1024, "Your CV must be 5MB or smaller.")
    .refine((file) => ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file.type) || /\.(pdf|docx)$/i.test(file.name), "Upload a PDF or DOCX file."),
  gdprConsent: z.literal(true, { message: "You must consent to personal data processing to submit your application." }),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

const inputClass = "w-full rounded-lg border border-border bg-background/80 px-4 py-3 text-text-primary outline-none transition-all duration-300 placeholder:text-text-muted/70 focus:border-primary focus:shadow-[0_0_0_3px_rgba(214,40,40,0.18)]";

function ErrorMessage({ message }: { message?: string }) {
  return message ? <p className="mt-2 text-sm text-[#ff7777] animate-fade-in" role="alert">{message}</p> : null;
}

export function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [fileName, setFileName] = useState("");
  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { languages: [], gdprConsent: undefined },
  });

  const onSubmit = async (values: ApplicationValues) => {
    setIsSubmitting(true);
    setSubmissionError("");
    const payload = new FormData();
    payload.append("fullName", values.fullName);
    payload.append("phone", values.phone);
    payload.append("email", values.email);
    payload.append("city", values.city);
    payload.append("preferredPosition", values.preferredPosition);
    payload.append("experience", values.experience);
    payload.append("languages", values.languages.join(", "));
    payload.append("availability", values.availability);
    payload.append("skills", values.skills ?? "");
    payload.append("additionalInformation", values.additionalInformation ?? "");
    payload.append("gdprConsent", String(values.gdprConsent));
    payload.append("cv", values.cv);

    try {
      const response = await fetch("/api/apply", { method: "POST", body: payload });
      if (!response.ok) throw new Error("Submission failed");
      reset();
      setFileName("");
      setIsSubmitted(true);
    } catch {
      setSubmissionError("We could not submit your application right now. Please try again shortly.");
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
        <h2 className="mt-6 font-heading text-3xl font-extrabold text-text-primary">Application Received</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-text-muted">
          We&apos;ve received your application and will contact you if a suitable opportunity arises.
        </p>
        <button 
          type="button" 
          onClick={() => setIsSubmitted(false)} 
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-surface border border-border px-5 py-3 text-sm font-bold text-text-primary transition-all duration-300 hover:border-primary hover:text-primary hover:scale-[1.02] active:scale-[0.98]"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-border bg-surface/90 backdrop-blur-sm p-6 sm:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Full Name
          <input className={inputClass} type="text" autoComplete="name" placeholder="Your full name" {...register("fullName")} />
          <ErrorMessage message={errors.fullName?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Phone Number
          <input className={inputClass} type="tel" placeholder="+351 925 152 120" autoComplete="tel" {...register("phone")} />
          <ErrorMessage message={errors.phone?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Email Address
          <input className={inputClass} type="email" placeholder="your.email@example.com" autoComplete="email" {...register("email")} />
          <ErrorMessage message={errors.email?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          City / Location
          <input className={inputClass} type="text" placeholder="e.g. Trofa, Porto, Braga" autoComplete="address-level2" {...register("city")} />
          <ErrorMessage message={errors.city?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Preferred Position
          <select className={inputClass} defaultValue="" {...register("preferredPosition")}>
            <option value="" disabled>Select a position</option>
            {positions.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ErrorMessage message={errors.preferredPosition?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Work Experience
          <select className={inputClass} defaultValue="" {...register("experience")}>
            <option value="" disabled>Select your experience</option>
            {experienceLevels.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ErrorMessage message={errors.experience?.message} />
        </label>
      </div>

      <fieldset className="mt-8 border-t border-border pt-6">
        <legend className="text-sm font-bold text-text-primary">Languages Spoken</legend>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {languages.map((language) => (
            <label key={language} className="flex items-center gap-2.5 text-sm text-text-muted cursor-pointer hover:text-text-primary transition-colors">
              <input type="checkbox" value={language} className="size-4 accent-primary rounded cursor-pointer" {...register("languages")} />
              <span>{language}</span>
            </label>
          ))}
        </div>
        <ErrorMessage message={errors.languages?.message} />
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Availability
          <select className={inputClass} defaultValue="" {...register("availability")}>
            <option value="" disabled>Select availability</option>
            {availabilityOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ErrorMessage message={errors.availability?.message} />
        </label>

        <label className="grid gap-2 text-sm font-bold text-text-primary">
          Skills <span className="font-normal text-text-muted">(optional)</span>
          <input className={inputClass} placeholder="e.g. Forklift certified, CNC machining" type="text" {...register("skills")} />
        </label>
      </div>

      <label className="mt-6 grid gap-2 text-sm font-bold text-text-primary">
        Additional Information <span className="font-normal text-text-muted">(optional)</span>
        <textarea className={`${inputClass} min-h-32 resize-y`} placeholder="Any certifications, shift preferences, or notes..." {...register("additionalInformation")} />
      </label>

      <div className="mt-6">
        <p className="text-sm font-bold text-text-primary">Upload CV</p>
        <label className="group mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background/50 p-6 text-sm text-text-muted transition-all duration-300 hover:border-primary hover:bg-primary/[0.04]">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
          </div>
          <span className="font-semibold text-text-primary group-hover:text-primary transition-colors">Choose a PDF or DOCX file</span>
          <span className="text-xs text-text-muted">Maximum file size: 5MB</span>
          <input 
            type="file" 
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
            className="sr-only" 
            onChange={(event) => { 
              const file = event.target.files?.[0]; 
              setFileName(file?.name ?? ""); 
              setValue("cv", file as File, { shouldValidate: true, shouldDirty: true, shouldTouch: true }); 
            }} 
          />
          {fileName && <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary animate-fade-in">✓ {fileName}</span>}
        </label>
        <ErrorMessage message={errors.cv?.message} />
      </div>

      <label className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-background/50 p-4 text-sm leading-6 text-text-muted">
        <input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary rounded cursor-pointer" {...register("gdprConsent")} />
        <span>
          I consent to Trofa Talent processing my personal data for recruitment purposes in accordance with the{" "}
          <Link href="/faq" className="font-semibold text-text-primary underline decoration-primary underline-offset-4 hover:text-primary transition-colors">
            Privacy Policy
          </Link>.
        </span>
      </label>
      <ErrorMessage message={errors.gdprConsent?.message} />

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
            Submitting…
          </span>
        ) : "Submit Application"}
      </button>
    </form>
  );
}
