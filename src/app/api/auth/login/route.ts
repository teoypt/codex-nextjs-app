import { NextResponse, type NextRequest } from "next/server";
import {
  authCookie,
  createSessionToken,
  findUserByEmail,
  verifyPassword,
} from "@/lib/auth";

export const runtime = "nodejs";

function redirectWithError(request: NextRequest, message: string) {
  const url = new URL("/login", request.url);
  url.searchParams.set("error", message);

  return NextResponse.redirect(url, { status: 303 });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/dashboard");
  const user = await findUserByEmail(email);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return redirectWithError(request, "Email or password is incorrect.");
  }

  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
  const response = NextResponse.redirect(new URL(safeNext, request.url), {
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
