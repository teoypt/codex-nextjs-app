import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f6f7f9] px-6 py-8 text-[#171717] sm:px-10">
      <section className="mx-auto max-w-5xl">
        <nav className="flex items-center justify-between border-b border-[#d8dee6] pb-5">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#0f766e]">
              ABCD APP
            </p>
            <h1 className="mt-3 text-3xl font-semibold">Dashboard</h1>
          </div>

          <form action="/api/auth/logout" method="post">
            <button className="border border-[#0f766e] px-4 py-2 text-sm font-semibold text-[#0f766e] transition hover:bg-[#0f766e] hover:text-white">
              Logout
            </button>
          </form>
        </nav>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="bg-white p-8 shadow-[0_24px_80px_rgba(15,118,110,0.10)]">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#e11d48]">
              Signed in
            </p>
            <h2 className="mt-5 text-4xl font-semibold">Welcome, {user.name}</h2>
            <p className="mt-4 text-[#555f68]">{user.email}</p>
          </section>

          <section className="border border-[#d8dee6] p-8">
            <h2 className="text-xl font-semibold">Auth status</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#d8dee6] pb-3">
                <dt className="text-[#555f68]">Session</dt>
                <dd className="font-semibold text-[#0f766e]">Active</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#d8dee6] pb-3">
                <dt className="text-[#555f68]">User ID</dt>
                <dd className="max-w-48 truncate font-mono text-xs">{user.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#555f68]">Protected route</dt>
                <dd className="font-semibold">/dashboard</dd>
              </div>
            </dl>
          </section>
        </div>
      </section>
    </main>
  );
}
