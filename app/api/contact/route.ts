import { NextResponse } from "next/server";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Contact storage is not configured." }, { status: 503 });
  const payload = await request.json();
  const name = String(payload.name ?? "").trim(); const phone = String(payload.phone ?? "").trim(); const email = String(payload.email ?? "").trim(); const audience = payload.audience; const message = String(payload.message ?? "").trim();
  if (!name || !phone || !/^\S+@\S+\.\S+$/.test(email) || !["Job Seeker", "Employer"].includes(audience) || !message) return NextResponse.json({ error: "Please complete all required contact fields." }, { status: 400 });
  const { error } = await createSupabaseAdminClient().from("contact_messages").insert({ name, phone, email, audience, message });
  if (error) return NextResponse.json({ error: "Message could not be saved." }, { status: 500 });
  // Add email/CRM notification here after the database write succeeds.
  return NextResponse.json({ received: true }, { status: 201 });
}
