import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/", "/vehicles", "/auth/login", "/auth/register", "/auth/forgot-password"];
const PROTECTED_PATHS = ["/bookings", "/wallet", "/messages", "/profile"];
const PRO_PATHS = ["/pro"];
const ADMIN_PATHS = ["/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const userRole = request.cookies.get("userRole")?.value;

  // Allow public paths
  if (PUBLIC_PATHS.some(path => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check auth for protected paths
  if (PROTECTED_PATHS.some(path => pathname.startsWith(path))) {
    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Check pro role
  if (PRO_PATHS.some(path => pathname.startsWith(path))) {
    if (!token || userRole !== "PRO") {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Check admin role
  if (ADMIN_PATHS.some(path => pathname.startsWith(path))) {
    if (!token || userRole !== "ADMIN") {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};