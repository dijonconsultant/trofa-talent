import { Container } from "@/components/ui/container";
import { createSupabaseAdminClient, createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

function AccessMessage({ children }: { children: React.ReactNode }) { return <main><section className="py-12 sm:py-20"><Container><div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-8 text-text-muted">{children}</div></Container></section></main>; }

export default async function AdminPage() {
  if (!isSupabaseConfigured()) return <AccessMessage>Supabase is not configured yet. Add your rotated credentials to <code>.env.local</code> and run the migration first.</AccessMessage>;
  const { data: { user } } = await (await createSupabaseServerClient()).auth.getUser();
  if (!user) return <AccessMessage><h1 className="font-heading text-2xl font-extrabold text-text-primary">Admin access required</h1><p className="mt-3">Sign in through Supabase Auth with an approved administrator account to review recruitment records.</p></AccessMessage>;
  const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
  if (!user.email || !adminEmails.includes(user.email.toLowerCase())) return <AccessMessage><h1 className="font-heading text-2xl font-extrabold text-text-primary">Access denied</h1><p className="mt-3">This account is not listed in <code>ADMIN_EMAILS</code>.</p></AccessMessage>;

  const admin = createSupabaseAdminClient();
  const [{ data: applications }, { data: messages }] = await Promise.all([
    admin.from("applications").select("id,full_name,email,phone,preferred_position,status,created_at").order("created_at", { ascending: false }).limit(50),
    admin.from("contact_messages").select("id,name,email,audience,message,created_at").order("created_at", { ascending: false }).limit(50),
  ]);

  return <main><section className="py-12 sm:py-20"><Container><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Administrator</p><h1 className="mt-4 font-heading text-4xl font-extrabold text-text-primary">Recruitment inbox</h1><div className="mt-10 grid gap-8 lg:grid-cols-2"><section><h2 className="font-heading text-2xl font-extrabold text-text-primary">Applications</h2><div className="mt-4 space-y-3">{applications?.map((item) => <article key={item.id} className="rounded-xl border border-border bg-surface p-5"><p className="font-bold text-text-primary">{item.full_name}</p><p className="mt-1 text-sm text-text-muted">{item.preferred_position} - {item.email} - {item.phone}</p><p className="mt-3 text-xs font-bold uppercase tracking-wide text-primary">{item.status}</p></article>) ?? <p className="text-text-muted">No applications yet.</p>}</div></section><section><h2 className="font-heading text-2xl font-extrabold text-text-primary">Contact messages</h2><div className="mt-4 space-y-3">{messages?.map((item) => <article key={item.id} className="rounded-xl border border-border bg-surface p-5"><p className="font-bold text-text-primary">{item.name} <span className="font-normal text-text-muted">({item.audience})</span></p><p className="mt-1 text-sm text-text-muted">{item.email}</p><p className="mt-3 text-sm leading-6 text-text-muted">{item.message}</p></article>) ?? <p className="text-text-muted">No messages yet.</p>}</div></section></div></Container></section></main>;
}
