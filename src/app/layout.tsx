import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import {
  city,
  email,
  facebookUrl,
  instagramUrl,
  jobTitle,
  linkedinUrl,
  metaDescription,
  metaTitle,
  siteName,
  siteUrl,
} from "@/lib/site";
import { servicesDetail } from "@/lib/content";
import SiteScripts from "@/components/SiteScripts";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: metaTitle,
    template: `%s | ${siteName}`,
  },
  description: metaDescription,
  keywords: [
    "Hamza Usman",
    "AI automation developer",
    "workflow automation",
    "AI agents",
    "web development",
    "app development",
    "business automation",
    "n8n",
    "Laravel",
    "Flutter",
    "Pakistan",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: `${siteUrl}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    url: `${siteUrl}/`,
    siteName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Hamza Usman — AI Automation Developer & Web App Development Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#001638",
};

const sameAs = [facebookUrl, linkedinUrl, instagramUrl];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle,
  email,
  url: `${siteUrl}/`,
  knowsAbout: [
    "AI Automation",
    "Workflow Automation",
    "Web Development",
    "App Development",
    "Business Automation",
    "n8n",
    "Laravel",
    "Flutter",
  ],
  areaServed: "Worldwide",
  ...(city
    ? {
        address: {
          "@type": "PostalAddress",
          addressLocality: city,
          addressCountry: "PK",
        },
      }
    : {}),
  ...(sameAs.length > 0 ? { sameAs } : {}),
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteName,
  description: metaDescription,
  url: `${siteUrl}/`,
  image: `${siteUrl}/og.png`,
  email,
  areaServed: "Worldwide",
  priceRange: "$$",
  ...(city
    ? {
        address: {
          "@type": "PostalAddress",
          addressLocality: city,
          addressCountry: "PK",
        },
      }
    : {}),
  ...(sameAs.length > 0 ? { sameAs } : {}),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: servicesDetail.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.eyebrow,
        description: service.description,
      },
    })),
  },
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={poppins.variable}>
      <body>
        {children}
        <JsonLd data={personSchema} />
        <JsonLd data={professionalServiceSchema} />
        <SiteScripts />
        <Analytics />
      </body>
    </html>
  );
}
