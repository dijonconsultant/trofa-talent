"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/jobs/job-card";
import type { EmploymentType, Job, Sector } from "@/lib/jobs";

const sectors: Sector[] = ["Industrial & Manufacturing", "Logistics & Distribution", "Hospitality & Services", "Administrative & Commercial"];
const employmentTypes: EmploymentType[] = ["Full-time", "Part-time", "Temporary", "Permanent"];

export function JobsList({ jobs }: { jobs: Job[] }) {
  const [sector, setSector] = useState("All sectors");
  const [employmentType, setEmploymentType] = useState("All employment types");
  const filteredJobs = useMemo(() => jobs.filter((job) => (sector === "All sectors" || job.sector === sector) && (employmentType === "All employment types" || job.employmentType === employmentType)), [jobs, sector, employmentType]);

  return <>
    <div className="grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-bold text-text-primary">Sector<select value={sector} onChange={(event) => setSector(event.target.value)} className="rounded-lg border border-border bg-background px-3 py-3 font-normal text-text-primary outline-none transition-colors focus:border-primary"><option>All sectors</option>{sectors.map((option) => <option key={option}>{option}</option>)}</select></label>
      <label className="grid gap-2 text-sm font-bold text-text-primary">Employment type<select value={employmentType} onChange={(event) => setEmploymentType(event.target.value)} className="rounded-lg border border-border bg-background px-3 py-3 font-normal text-text-primary outline-none transition-colors focus:border-primary"><option>All employment types</option>{employmentTypes.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>
    <p className="mt-6 text-sm text-text-muted">{filteredJobs.length} {filteredJobs.length === 1 ? "opportunity" : "opportunities"} available</p>
    <div className="mt-5 grid gap-5">{filteredJobs.map((job) => <JobCard key={job.id} job={job} />)}</div>
    {filteredJobs.length === 0 && <div className="mt-5 rounded-xl border border-border bg-surface p-8 text-center text-text-muted">No roles match those filters right now. Try another sector or employment type.</div>}
  </>;
}
