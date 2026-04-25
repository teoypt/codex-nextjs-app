import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-6 py-8 text-[#171717] sm:px-10">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-between">
        <nav className="flex items-center justify-between">
          <p className="text-sm font-semibold tracking-[0.18em] text-[#315241]">
            ABCD APP
          </p>
          <Link
            href="/login"
            className="border border-[#0f766e] px-4 py-2 text-sm font-semibold text-[#0f766e] transition hover:bg-[#0f766e] hover:text-white"
          >
            Login
          </Link>
        </nav>

        <div className="py-20">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[#b55f3b]">
            Next.js auth starter
          </p>
          <h1 className="max-w-4xl text-6xl font-semibold leading-[0.98] sm:text-7xl">
            Login and register are ready to extend.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#555f68]">
            This starter includes registration, login, logout, password hashing,
            session cookies, and a protected dashboard route.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="bg-[#0f766e] px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#115e59]"
            >
              Register
            </Link>
            <Link
              href="/dashboard"
              className="border border-[#d8dee6] bg-white px-6 py-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#171717] transition hover:border-[#0f766e]"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
