import { NextResponse } from "next/server";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";

const allowedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Application storage is not configured." }, { status: 503 });
  const formData = await request.formData();
  const cv = formData.get("cv");
  if (!(cv instanceof File) || cv.size > 5 * 1024 * 1024 || (!allowedTypes.includes(cv.type) && !/\.(pdf|docx)$/i.test(cv.name))) return NextResponse.json({ error: "Please upload a PDF or DOCX CV no larger than 5MB." }, { status: 400 });

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const preferredPosition = String(formData.get("preferredPosition") ?? "").trim();
  const experience = String(formData.get("experience") ?? "").trim();
  const availability = String(formData.get("availability") ?? "").trim();
  const languages = String(formData.get("languages") ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  if (!fullName || !email || !phone || !city || !preferredPosition || !experience || !availability || languages.length === 0 || formData.get("gdprConsent") !== "true") return NextResponse.json({ error: "Please complete all required application fields." }, { status: 400 });

  const supabase = createSupabaseAdminClient();
  const safeName = cv.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const cvPath = `${crypto.randomUUID()}/${safeName}`;
  const upload = await supabase.storage.from("candidate-cvs").upload(cvPath, cv, { contentType: cv.type, upsert: false });
  if (upload.error) return NextResponse.json({ error: "CV upload failed." }, { status: 500 });
  const insert = await supabase.from("applications").insert({ full_name: fullName, phone, email, city, preferred_position: preferredPosition, experience, languages, availability, skills: String(formData.get("skills") ?? "") || null, additional_information: String(formData.get("additionalInformation") ?? "") || null, cv_path: cvPath, gdpr_consent_at: new Date().toISOString() });
  if (insert.error) { await supabase.storage.from("candidate-cvs").remove([cvPath]); return NextResponse.json({ error: "Application could not be saved." }, { status: 500 }); }
  // Add email/CRM notification here after the database transaction succeeds.
  return NextResponse.json({ received: true }, { status: 201 });
}
