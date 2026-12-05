import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The admin console is a local demonstration workspace with no
 * authentication. It must never be reachable from a deployed build.
 * Production (including Vercel previews) returns a hard 404; `next dev`
 * keeps the local-only console available.
 */
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const { pathname } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/") || pathname === "/api/admin" || pathname.startsWith("/api/admin/");
  if (!isAdmin) return NextResponse.next();

  return new NextResponse("Not Found", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
      "cache-control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin", "/api/admin/:path*"],
};
