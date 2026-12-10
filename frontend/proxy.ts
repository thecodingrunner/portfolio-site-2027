// The only per-request code. A path without a locale ("/", "/projects/x")
// is redirected by: NEXT_LOCALE cookie → Accept-Language → "en". Visiting
// a locale with a full page load updates the cookie, so a manual language
// switch is remembered for the session. Pages themselves stay static.
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { PROJECT_SHEET_SLUGS } from "./content";
import { routing } from "./i18n/routing";

const handleLocale = createMiddleware(routing);

const PROJECT_PATH = /^\/(en|ja)\/projects\/([^/]+)\/?$/;

export default function proxy(request: NextRequest) {
  // An unknown project slug would be served from the route's prerendered
  // shell with a 200 already sent, so notFound() in the page can only add
  // noindex. Rewriting to a path with no route gives a real 404 instead.
  const project = PROJECT_PATH.exec(request.nextUrl.pathname);
  if (project && !PROJECT_SHEET_SLUGS.includes(project[2] ?? "")) {
    return NextResponse.rewrite(new URL(`/${project[1]}/404`, request.url));
  }
  return handleLocale(request);
}

export const config = {
  // Skip Next internals and anything with a file extension (CV PDFs, icons)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
