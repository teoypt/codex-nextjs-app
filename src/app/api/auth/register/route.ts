import { NextResponse, type NextRequest } from "next/server";
import { authCookie, createSessionToken, createUser } from "@/lib/auth";

export const runtime = "nodejs";

function redirectWithError(request: NextRequest, message: string) {
  const url = new URL("/register", request.url);
  url.searchParams.set("error", message);

  return NextResponse.redirect(url, { status: 303 });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (name.trim().length < 2) {
    return redirectWithError(request, "Please enter your name.");
  }

  if (!email.includes("@")) {
    return redirectWithError(request, "Please enter a valid email.");
  }

  if (password.length < 8) {
    return redirectWithError(request, "Password must be at least 8 characters.");
  }

  const user = await createUser({ email, name, password });

  if (!user) {
    return redirectWithError(request, "This email is already registered.");
  }

  const response = NextResponse.redirect(new URL("/dashboard", request.url), {
    status: 303,
  });

  response.cookies.set(authCookie.name, createSessionToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: authCookie.maxAge,
    path: "/",
  });

  return response;
}
