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

/** [REPLACE: url] LinkedIn profile URL. Leave empty to omit the link. */
export const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? "";

/** [REPLACE: url] GitHub profile URL. Leave empty to omit the link. */
export const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ?? "";

/**
 * [REPLACE: form endpoint ID / URL]
 * Accepts either a bare Formspree form ID (e.g. `abcdwxyz`) or a full URL:
 * FormSubmit: https://formsubmit.co/ajax/your@email.com
 * Formspree: https://formspree.io/f/YOUR_ID
 * Web3Forms: https://api.web3forms.com/submit (also set NEXT_PUBLIC_WEB3FORMS_KEY)
 */
const rawFormEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() ?? "";
export const formEndpoint = !rawFormEndpoint
  ? ""
  : /^https?:\/\//i.test(rawFormEndpoint)
    ? rawFormEndpoint
    : `https://formspree.io/f/${rawFormEndpoint
        .replace(/^\/+|\/+$/g, "")
        .replace(/^f\//, "")}`;
export const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";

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
export const jobTitle = "Automation & Web App Developer";
export const metaTitle =
  "Hamza Usman — Automation & Web App Developer | Pakistan";
export const metaDescription =
  "I help businesses automate enquiries, follow-ups and records, and build fast websites, web apps and dashboards. Available for new projects.";
