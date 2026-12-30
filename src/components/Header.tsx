import Link from "next/link";
import { navItems } from "@/lib/content";
import {
  email,
  formatWhatsappNumber,
  location,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";
import { Icon, LogoMark } from "./Icons";

export default function Header({ active = "/" }: { active?: string }) {
  const waProps = whatsappNumber
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <>
      <header className="site-header" id="hdr">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="Hamza Usman — Home">
            <LogoMark className="brand-mark" />
            <span className="brand-text">
              <span className="brand-name">Hamza Usman</span>
              <span className="brand-role">AI Automation Developer</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? active === "/"
                  : active.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? "active" : undefined}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link className="btn btn-primary btn-sm header-cta" href="/contact">
              Get a Quote
              <Icon name="arrowRight" />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              id="navToggle"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="mobileMenu"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobileMenu"
        className="mobile-menu"
        aria-hidden="true"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="container mobile-menu-top">
          <Link href="/" className="brand" aria-label="Hamza Usman — Home">
            <LogoMark className="brand-mark" />
            <span className="brand-text">
              <span className="brand-name">Hamza Usman</span>
              <span className="brand-role">AI Automation Developer</span>
            </span>
          </Link>
          <button
            type="button"
            className="mobile-menu-close"
            id="navClose"
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="container mobile-nav" aria-label="Mobile">
          {navItems.map((item) => {
            const isActive =
              item.href === "/" ? active === "/" : active.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                <Icon name="arrowRight" />
              </Link>
            );
          })}
        </nav>

        <div className="container mobile-menu-body">
          <div className="mobile-menu-cta">
            <Link className="btn btn-primary" href="/contact">
              Get a Quote
              <Icon name="arrowRight" />
            </Link>
            <a className="btn btn-whatsapp" href={whatsappLink()} {...waProps}>
              <Icon name="whatsapp" />
              WhatsApp me
            </a>
          </div>
          <div className="mobile-menu-contact">
            <a href={`mailto:${email}`}>
              <Icon name="mail" />
              {email}
            </a>
            {whatsappNumber ? (
              <a href={whatsappLink()} {...waProps}>
                <Icon name="phone" />
                {formatWhatsappNumber(whatsappNumber)}
              </a>
            ) : null}
            <span>
              <Icon name="pin" />
              {location || "Pakistan"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
