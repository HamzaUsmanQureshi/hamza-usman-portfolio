import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamza Usman — Automation & Web App Developer",
  description:
    "I automate workflows and build web apps. I build tools for tasks like routing new enquiries, sending follow-ups and managing records. I also design and develop websites.",
  keywords: [
    "Hamza Usman",
    "automation",
    "workflow automation",
    "AI agents",
    "web app development",
    "website development",
    "portfolio",
  ],
  authors: [{ name: "Hamza Usman" }],
  openGraph: {
    title: "Hamza Usman — Automation & Web App Developer",
    description:
      "I automate workflows and build web apps. Automation, websites and apps for the way your business actually works.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Usman — Automation & Web App Developer",
    description:
      "I automate workflows and build web apps. Automation, websites and apps for the way your business actually works.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f9f9f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
