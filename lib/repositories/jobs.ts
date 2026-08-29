import { jobs as mockJobs, type Job } from "@/lib/jobs";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getJobs(): Promise<Job[]> {
  if (!isSupabaseConfigured()) return mockJobs;
  const { data, error } = await createSupabaseAdminClient().from("jobs").select("id,title,location,sector,employment_type,experience,description,requirements").eq("published", true).order("created_at", { ascending: false });
  if (error || !data) return mockJobs;
  return data.map((job) => ({ ...job, employmentType: job.employment_type })) as Job[];
}
