import Link from "next/link";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    next?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#f6f7f9] text-[#171717]">
      <section className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 lg:grid-cols-[1fr_440px]">
        <div className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:py-12">
          <Link href="/" className="text-sm font-semibold tracking-[0.18em] text-[#0f766e]">
            ABCD APP
          </Link>

          <div className="max-w-2xl py-16">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[#e11d48]">
              Private workspace
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] text-[#171717] sm:text-6xl">
              Sign in before entering the dashboard.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#555f68]">
              Your session is stored in a secure HTTP-only cookie and checked
              before protected pages load.
            </p>
          </div>

          <p className="text-sm text-[#6b7280]">Built with Next.js App Router</p>
        </div>

        <div className="flex items-center border-t border-[#d8dee6] bg-white px-6 py-10 shadow-[0_0_80px_rgba(15,118,110,0.12)] sm:px-10 lg:border-l lg:border-t-0">
          <form action="/api/auth/login" method="post" className="w-full space-y-6">
            <div>
              <h2 className="text-2xl font-semibold">Login</h2>
              <p className="mt-2 text-sm text-[#555f68]">
                New here?{" "}
                <Link href="/register" className="font-semibold text-[#0f766e]">
                  Create an account
                </Link>
              </p>
            </div>

            {params.error ? (
              <p className="border-l-4 border-[#e11d48] bg-[#fff1f2] px-4 py-3 text-sm text-[#9f1239]">
                {params.error}
              </p>
            ) : null}

            <input type="hidden" name="next" value={params.next ?? "/dashboard"} />

            <label className="block">
              <span className="text-sm font-medium text-[#2f3a42]">Email</span>
              <input
                className="mt-2 h-12 w-full border border-[#d8dee6] bg-[#f8fafc] px-4 text-base outline-none transition focus:border-[#0f766e] focus:bg-white"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-[#2f3a42]">Password</span>
              <input
                className="mt-2 h-12 w-full border border-[#d8dee6] bg-[#f8fafc] px-4 text-base outline-none transition focus:border-[#0f766e] focus:bg-white"
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>

            <button className="h-12 w-full bg-[#0f766e] px-5 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#115e59]">
              Sign in
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
