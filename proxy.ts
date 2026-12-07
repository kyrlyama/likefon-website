import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

// Adds the language to URLs without one: "/services" -> "/en/services".
// Order: NEXT_LOCALE cookie, then the Accept-Language header
// (ru -> ru, et -> et, anything else -> en).
export default createMiddleware(routing);

export const config = {
  // Skip Next.js internals, API routes and files with an extension
  // (favicon.ico, images in /public).
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
