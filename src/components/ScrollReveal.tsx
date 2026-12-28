"use client";

import { useEffect } from "react";

/**
 * Progressive scroll-reveal: content is visible by default; the inline `.js`
 * class gates the 14px rise + fade. Elements reveal once when 12% visible and
 * are then unobserved. Reduced-motion users and no-JS visitors see everything
 * immediately.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
