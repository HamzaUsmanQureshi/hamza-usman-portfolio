import Link from "next/link";
import { facebookUrl, instagramUrl, linkedinUrl } from "@/lib/site";
import { Icon, LogoMark } from "./Icons";

const socials = [
  {
    name: "Facebook",
    label: "Hamza Usman on Facebook",
    icon: "facebook",
    href: facebookUrl,
  },
  {
    name: "Instagram",
    label: "Hamza Usman on Instagram",
    icon: "instagram",
    href: instagramUrl,
  },
  {
    name: "LinkedIn",
    label: "Hamza Usman on LinkedIn",
    icon: "linkedin",
    href: linkedinUrl,
  },
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" className="footer-brand" aria-label="Hamza Usman — Home">
          <LogoMark className="footer-mark" />
          <span className="footer-name">Hamza Usman</span>
          <span className="footer-divider" aria-hidden="true" />
          <span className="footer-role">
            AI Automation Developer &amp; Web App Developer
          </span>
        </Link>

        <div className="footer-socials" aria-label="Social links">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
            >
              <Icon name={social.icon} />
            </a>
          ))}
        </div>

        <span className="footer-divider footer-divider--2" aria-hidden="true" />
        <p className="footer-tagline">
          Code <span aria-hidden="true">•</span> Automate{" "}
          <span aria-hidden="true">•</span> Grow
        </p>
      </div>
    </footer>
  );
}
