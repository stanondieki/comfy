import { NextRequest, NextResponse } from "next/server";

// Optimistic gate: real verification happens again in the admin layout (server-side).
export function proxy(req: NextRequest) {
  const p = req.nextUrl.pathname;
  if ((p.startsWith("/admin") && p !== "/admin/login") || p.startsWith("/api/admin")) {
    if (!req.cookies.get("cc_admin")) {
      return p.startsWith("/api") ? new NextResponse("Unauthorized", { status: 401 }) : NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
