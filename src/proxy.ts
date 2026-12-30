import { NextResponse, type NextRequest } from "next/server";

const LEGACY_VERCEL_HOST = "hamza-usman-portfolio.vercel.app";

// Read the configured custom domain at build time. Only redirect when it is a
// real custom domain (not the vercel.app host itself, which would loop).
let canonicalOrigin = "";
const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
if (configured) {
  try {
    const url = new URL(configured);
    if (url.host !== LEGACY_VERCEL_HOST) canonicalOrigin = url.origin;
  } catch {
    canonicalOrigin = "";
  }
}

/**
 * Permanently (301) send requests on the vercel.app subdomain to the custom
 * domain once NEXT_PUBLIC_SITE_URL is configured. Passes through otherwise.
 */
export function proxy(request: NextRequest) {
  if (!canonicalOrigin) return NextResponse.next();

  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (host !== LEGACY_VERCEL_HOST) return NextResponse.next();

  const destination = new URL(
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
    canonicalOrigin,
  );
  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|icon.svg|apple-touch-icon.png|og.png|manifest.json|robots.txt|sitemap.xml|demos/|images/|Hamza-Usman-CV.pdf).*)",
  ],
};
