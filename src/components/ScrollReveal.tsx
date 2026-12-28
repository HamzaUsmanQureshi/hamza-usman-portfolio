"use client";

import { useEffect } from "react";

/**
 * Progressive scroll-reveal: adds `.reveal-ready` to the document, then reveals
 * `[data-reveal]` elements once via IntersectionObserver. CSS handles the
 * 500ms fade + 16px rise and 60ms stagger; reduced-motion users see everything
 * immediately and no-JS visitors never get hidden content.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    elements.forEach((el) => {
      const group = el.closest<HTMLElement>("[data-reveal-group]");
      if (!group) return;
      const members = Array.from(
        group.querySelectorAll<HTMLElement>("[data-reveal]"),
      );
      const index = members.indexOf(el);
      if (index > 0) el.style.setProperty("--reveal-i", String(index));
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
