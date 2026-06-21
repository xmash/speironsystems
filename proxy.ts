import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This is a Next.js site — no PHP, no WordPress. The old WP install was heavily
// SEO-spam-injected (casino content), so bots constantly probe WP paths. Drop them
// with a cheap 404 before any page/route function runs.
const BLOCKED = new RegExp(
  [
    "\\.php$",
    "\\.php/",
    "\\.aspx?$",
    "^/wp-",
    "^/xmlrpc",
    "^/(?:vendor|\\.env|\\.git)",
  ].join("|"),
  "i"
);

export function proxy(req: NextRequest) {
  if (BLOCKED.test(req.nextUrl.pathname)) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: { "x-blocked": "scanner", "cache-control": "no-store" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
