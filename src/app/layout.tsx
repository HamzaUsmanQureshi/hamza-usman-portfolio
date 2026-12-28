import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import {
  city,
  email,
  githubUrl,
  jobTitle,
  linkedinUrl,
  metaDescription,
  metaTitle,
  siteName,
  siteUrl,
} from "@/lib/site";
import { faqItems, services } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: metaTitle,
  description: metaDescription,
  keywords: [
    "Hamza Usman",
    "automation developer",
    "workflow automation",
    "AI agents",
    "web app development",
    "website development",
    "e-commerce development",
    "dashboards",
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
        alt: "Hamza Usman â€” Automation & Web App Developer",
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
  themeColor: "#FAFAF7",
};

const sameAs = [linkedinUrl, githubUrl].filter(Boolean);

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle,
  email,
  url: `${siteUrl}/`,
  knowsAbout: [
    "Workflow Automation",
    "AI Agents",
    "Web Development",
    "Dashboards",
    "E-commerce",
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
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        {children}
        <JsonLd data={personSchema} />
        <JsonLd data={professionalServiceSchema} />
        <JsonLd data={faqPageSchema} />
        <Analytics />
      </body>
    </html>
  );
}
