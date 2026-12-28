"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/content";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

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
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="container header__inner">
          <a
            className="brand"
            href="#top"
            aria-label="Hamza Usman — back to top"
          >
            <span className="brand__mark">HU.</span>
            <span className="brand__dot" aria-hidden="true" />
            <span className="brand__text">
              <span className="brand__name">HAMZA USMAN</span>
              <span className="brand__role">
                AUTOMATION&nbsp;&nbsp;/&nbsp;&nbsp;WEB &amp; APP DEVELOPMENT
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

          <div className="header__actions">
            <p className="availability">
              <span className="availability__dot" aria-hidden="true" />
              AVAILABLE FOR NEW PROJECTS
            </p>

            <a
              className="header__wa"
              href={whatsappLink()}
              aria-label="Chat with Hamza on WhatsApp"
              {...waProps}
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>

            <a className="btn btn--sm header__cta" href="#contact">
              Start a project
              <ArrowUpRight />
            </a>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="menu-toggle__bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="container mobile-menu__top">
            <span className="brand" aria-hidden="true">
              <span className="brand__mark">HU.</span>
              <span className="brand__dot" />
            </span>
            <button
              type="button"
              className="mobile-menu__close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              autoFocus
            >
              <span className="mobile-menu__close-icon" aria-hidden="true" />
            </button>
          </div>

          <nav className="container mobile-menu__nav" aria-label="Mobile">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>{item.label}</span>
                <ArrowUpRight className="mobile-menu__arrow" size={18} />
              </a>
            ))}
          </nav>

          <div className="container mobile-menu__foot">
            <p className="availability">
              <span className="availability__dot" aria-hidden="true" />
              AVAILABLE FOR NEW PROJECTS
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
