import Link from "next/link";
import type { Job } from "@/lib/jobs";

const badgeStyles = {
  "Full-time": "border-primary/40 bg-primary/10 text-[#ff7777]",
  "Part-time": "border-[#526b91] bg-[#253044] text-[#b6cdf5]",
  Temporary: "border-[#6c5d3d] bg-[#403822] text-[#f1d28b]",
  Permanent: "border-[#3d7665] bg-[#193d35] text-[#8fdbc4]",
};

export function JobCard({ job }: { job: Job }) {
  return <article className="card-hover-effect group rounded-xl border border-border bg-surface p-6 sm:p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_16px_36px_rgba(0,0,0,0.5),0_0_24px_rgba(214,40,40,0.12)]">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
      <div>
        <p className="text-sm font-bold uppercase tracking-wider text-primary">{job.sector}</p>
        <h2 className="mt-2 font-heading text-2xl font-extrabold text-text-primary transition-colors group-hover:text-primary">{job.title}</h2>
        <div className="mt-2 flex items-center gap-2 text-sm text-text-muted">
          <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 text-primary shrink-0">
            <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.54c.032.014.053.022.062.025l.02.008.004.001Zm0 0a.75.75 0 0 1-.38-.001l-.02-.008a.75.75 0 0 1-.38-.992A5.5 5.5 0 1 1 15.5 9c0 2.827-1.397 4.966-2.88 6.398a12.235 12.235 0 0 1-2.008 1.558 10.354 10.354 0 0 1-.861.477.75.75 0 0 1-.061.025v-.025Z" clipRule="evenodd" />
          </svg>
          <span>{job.location}</span>
        </div>
      </div>
      <span className={`inline-flex h-fit w-fit items-center rounded-full border px-3.5 py-1 text-xs font-bold transition-transform duration-200 group-hover:scale-105 ${badgeStyles[job.employmentType]}`}>
        {job.employmentType}
      </span>
    </div>

    <div className="mt-6 grid gap-4 border-y border-border py-4 sm:grid-cols-[10rem_1fr]">
      <p className="text-sm font-bold text-text-primary">Experience required</p>
      <p className="text-sm leading-6 text-text-muted">{job.experience}</p>
    </div>

    <p className="mt-5 text-sm leading-7 text-text-muted">{job.description}</p>

    <div className="mt-6">
      <h3 className="text-sm font-bold text-text-primary">Key requirements</h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {job.requirements.map((requirement) => (
          <li key={requirement} className="flex items-start gap-2.5 text-sm leading-6 text-text-muted">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{requirement}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-8 pt-4 border-t border-border/60 flex items-center justify-between">
      <Link 
        href={`/apply?job=${encodeURIComponent(job.title)}`} 
        className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-text-primary transition-all duration-300 hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(214,40,40,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Apply for this Position
      </Link>
    </div>
  </article>;
}
