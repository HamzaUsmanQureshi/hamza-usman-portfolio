"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/content";
import {
  email,
  formatWhatsappNumber,
  location,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const waProps = whatsappNumber
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`} id="hdr">
        <div className="container header-in">
          <a
            className="brand"
            href="#top"
            aria-label="Hamza Usman — back to top"
          >
            <span className="brand-logo">
              HU<span className="dot">.</span>
            </span>
            <span>
              <span className="brand-name">HAMZA USMAN</span>
              <br />
              <span className="brand-role">
                Automation / Web &amp; App Development
              </span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-right">
            <span className="avail">
              <span className="pulse" aria-hidden="true" />
              Available for new projects
            </span>

            <a
              className="icon-btn"
              href={whatsappLink()}
              aria-label="Chat with Hamza on WhatsApp"
              {...waProps}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67c2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m-4.52 2.7c-.17 0-.44.06-.67.31-.23.25-.89.87-.89 2.12 0 1.25.91 2.46 1.03 2.63.13.17 1.79 2.73 4.33 3.73 2.14.84 2.57.67 3.04.63.46-.04 1.5-.61 1.71-1.21.21-.59.21-1.1.15-1.21-.07-.1-.23-.17-.48-.29-.25-.13-1.5-.74-1.73-.83-.23-.08-.4-.12-.56.13-.17.25-.65.83-.8 1-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43z" />
              </svg>
            </a>

            <a className="btn btn-primary" href="#contact">
              Start a project
              <svg
                className="arr"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>

            <button
              type="button"
              className="burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mmenu"
              onClick={() => setMenuOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mmenu"
        className={`mmenu${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal={menuOpen ? true : undefined}
        aria-label="Menu"
      >
        <div className="mmenu-top">
          <span className="brand-logo" aria-hidden="true">
            HU<span className="dot">.</span>
          </span>
          <button
            type="button"
            className="mmenu-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav aria-label="Mobile">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label} <span aria-hidden="true">→</span>
            </a>
          ))}
        </nav>

        <div className="mmenu-cta">
          <a
            className="btn btn-wa"
            href={whatsappLink()}
            onClick={() => setMenuOpen(false)}
            {...waProps}
          >
            WhatsApp me
          </a>
          <a
            className="btn btn-primary"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Start a project
          </a>
        </div>

        <div className="mmenu-contact">
          <span>
            <b>Email:</b> {email}
          </span>
          {whatsappNumber ? (
            <span>
              <b>WhatsApp:</b> {formatWhatsappNumber(whatsappNumber)}
            </span>
          ) : null}
          {location ? (
            <span>
              <b>Location:</b> {location}
            </span>
          ) : null}
        </div>
      </div>
    </>
  );
}
