// Central site configuration.
// Values marked [REPLACE] are read from environment variables so the owner can
// fill them in Vercel (Project → Settings → Environment Variables) or in
// `.env.local` without touching component code.

/** Contact email shown across the site. */
export const email = "hamzausmanqureshi0@gmail.com";

/** Canonical production URL. [REPLACE: custom domain] e.g. https://hamzausman.dev */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://hamza-usman-portfolio.vercel.app";
export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

/** [REPLACE: WhatsApp number, digits only, including country code] e.g. 923001234567 */
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  "",
);

/** [REPLACE: city, Pakistan] e.g. Lahore, Pakistan */
export const location = process.env.NEXT_PUBLIC_LOCATION?.trim() ?? "";

/**
 * City used in structured data (`addressLocality`). Set NEXT_PUBLIC_CITY for
 * an explicit value, otherwise the first part of NEXT_PUBLIC_LOCATION is used.
 */
export const city =
  process.env.NEXT_PUBLIC_CITY?.trim() ||
  location.split(",")[0]?.trim() ||
  "";

/** Real social profiles (exact URLs, no tracking parameters). */
export const facebookUrl = "https://www.facebook.com/share/1c1CxToDrQ/";
export const linkedinUrl = "https://www.linkedin.com/in/hamza-usman0";
export const instagramUrl = "https://www.instagram.com/hamzausmanqureshi0";

/**
 * Native FormSubmit endpoint (no `/ajax/`). Plain form POST works with
 * FormSubmit's Cloudflare challenge; AJAX preflights are blocked.
 */
export const formAction = "https://formsubmit.co/hamzausmanqureshi0@gmail.com";

/** Pre-filled WhatsApp message used by the main WhatsApp CTAs. */
export const defaultWhatsappMessage =
  "Hi Hamza, I found your portfolio and I need help with:";

export function mailtoLink(subject: string, body?: string) {
  let href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  if (body) href += `&body=${encodeURIComponent(body)}`;
  return href;
}

/**
 * WhatsApp chat URL with a pre-filled message.
 * Falls back to `fallback` while the number placeholder is not configured.
 */
export function whatsappLink(
  message: string = defaultWhatsappMessage,
  fallback: string = "#contact",
) {
  if (!whatsappNumber) return fallback;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Pretty-printed international number for visible text. */
export function formatWhatsappNumber(digits: string) {
  if (!digits) return "";
  if (digits.length === 12) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export const siteName = "Hamza Usman";
export const jobTitle = "AI Automation Developer & Web App Development Expert";
export const metaTitle =
  "Hamza Usman — AI Automation Developer & Web App Development Expert";
export const metaDescription =
  "Hamza Usman is an AI Automation Developer and Web & App Development Expert building intelligent automation, modern websites, mobile apps and business dashboards for clients worldwide.";
