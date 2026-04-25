import { NextResponse, type NextRequest } from "next/server";
import { authCookie } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url), {
    status: 303,
  });

  response.cookies.delete(authCookie.name);

  return response;
}
