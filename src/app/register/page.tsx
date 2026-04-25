import Link from "next/link";

type RegisterPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#171717] text-white">
      <section className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 lg:grid-cols-[440px_1fr]">
        <div className="flex items-center bg-[#f6f7f9] px-6 py-10 text-[#171717] shadow-[0_0_80px_rgba(0,0,0,0.22)] sm:px-10">
          <form action="/api/auth/register" method="post" className="w-full space-y-6">
            <div>
              <Link
                href="/"
                className="text-sm font-semibold tracking-[0.18em] text-[#0f766e]"
              >
                ABCD APP
              </Link>
              <h1 className="mt-10 text-3xl font-semibold">Create account</h1>
              <p className="mt-2 text-sm text-[#555f68]">
                Already have access?{" "}
                <Link href="/login" className="font-semibold text-[#0f766e]">
                  Login
                </Link>
              </p>
            </div>

            {params.error ? (
              <p className="border-l-4 border-[#e11d48] bg-[#fff1f2] px-4 py-3 text-sm text-[#9f1239]">
                {params.error}
              </p>
            ) : null}

            <label className="block">
              <span className="text-sm font-medium text-[#2f3a42]">Name</span>
              <input
                className="mt-2 h-12 w-full border border-[#d8dee6] bg-white px-4 text-base outline-none transition focus:border-[#0f766e]"
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-[#2f3a42]">Email</span>
              <input
                className="mt-2 h-12 w-full border border-[#d8dee6] bg-white px-4 text-base outline-none transition focus:border-[#0f766e]"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-[#2f3a42]">Password</span>
              <input
                className="mt-2 h-12 w-full border border-[#d8dee6] bg-white px-4 text-base outline-none transition focus:border-[#0f766e]"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </label>

            <button className="h-12 w-full bg-[#e11d48] px-5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#be123c]">
              Register
            </button>
          </form>
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[#5eead4]">
            Account setup
          </p>
          <h2 className="max-w-2xl text-5xl font-semibold leading-[1.02] sm:text-6xl">
            Start with a local user system, then swap in a real database later.
          </h2>
          <div className="mt-10 grid gap-4 text-sm text-[#d4d4d4] sm:grid-cols-3">
            <div className="border-t border-white/20 pt-4">Password hashing</div>
            <div className="border-t border-white/20 pt-4">Session cookie</div>
            <div className="border-t border-white/20 pt-4">Protected routes</div>
          </div>
        </div>
      </section>
    </main>
  );
}
