"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive enhancement for every page: header shadow, mobile menu, scroll
 * reveal, testimonial sliders, project filters and service pre-selection on
 * the contact form. Lives in the root layout and re-initialises whenever the
 * route changes so client-side navigation behaves the same as a fresh page
 * load.
 */
export default function SiteScripts() {
  const pathname = usePathname();

  useEffect(() => {
    let started = false;
    let cleanups: Array<() => void> = [];
    let timer: number | null = null;
    let observer: MutationObserver | null = null;
    let revealTimer: number | null = null;
    let revealObserver: IntersectionObserver | null = null;
    let initializedMain: HTMLElement | null = null;
    let initializedPath = "";
    let initializedHeading = "";
    let revealDeferred = document.readyState !== "complete";
    let onWindowLoad: (() => void) | null = null;

    const visibleMain = () =>
      Array.from(document.querySelectorAll<HTMLElement>("main")).find(
        (el) => el.getClientRects().length > 0,
      ) ?? null;

    let cleanupReveal = () => {};
    // Reveal classes are added only after hydration has settled, so React can
    // hydrate the server-rendered markup without attribute mismatches.
    const applyReveal = () => {
      if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
      }
      const main = visibleMain();
      if (!main) return;
      document.documentElement.classList.add("js");
      const reveals = Array.from(main.querySelectorAll<HTMLElement>(".reveal"));
      const reducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || !("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("in"));
        return;
      }
      const observerInstance = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            observerInstance.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
      );
      revealObserver = observerInstance;
      cleanupReveal = () => observerInstance.disconnect();
      const inViewport = (el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
      };
      reveals.forEach((el) => {
        if (inViewport(el)) {
          el.classList.add("in");
        } else {
          observerInstance.observe(el);
        }
      });
    };
    const scheduleReveal = (delay: number) => {
      if (revealTimer !== null) window.clearTimeout(revealTimer);
      revealTimer = window.setTimeout(() => {
        revealTimer = null;
        applyReveal();
      }, delay);
    };
    const queueReveal = () => {
      if (revealDeferred) return;
      scheduleReveal(30);
    };

    if (revealDeferred) {
      onWindowLoad = () => {
        revealDeferred = false;
        onWindowLoad = null;
        // Small buffer after `load` so hydration is fully finished.
        scheduleReveal(250);
      };
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const start = () => {
    if (started) {
      cleanups.forEach((cleanup) => cleanup());
      cleanups = [];
      if (revealTimer !== null) {
        window.clearTimeout(revealTimer);
        revealTimer = null;
      }
      cleanupReveal();
    }
    const main = visibleMain();
    if (!main) return;
    started = true;
    initializedMain = main;
    initializedPath = window.location.pathname;
    initializedHeading = main.querySelector("h1")?.textContent ?? "";
    cleanups = [];
    const listen = (
      target: EventTarget,
      type: string,
      handler: EventListener,
      options?: boolean | AddEventListenerOptions,
    ) => {
      target.addEventListener(type, handler, options);
      cleanups.push(() => target.removeEventListener(type, handler, options));
    };
    // Next keeps the outgoing route hidden in the DOM while transitioning, so
    // always target elements that belong to the visible route only.
    const allVisible = <T extends Element>(selector: string): T[] =>
      Array.from(document.querySelectorAll<T>(selector)).filter(
        (el) => el.getClientRects().length > 0,
      );
    const firstVisible = <T extends Element>(selector: string): T | null =>
      allVisible<T>(selector)[0] ?? null;
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Header shadow */
    const hdr = firstVisible<HTMLElement>("#hdr");
    if (hdr) {
      const onScroll = () => {
        hdr.classList.toggle("scrolled", window.scrollY > 8);
      };
      listen(window, "scroll", onScroll, { passive: true });
      onScroll();
    }

    /* Mobile menu */
    const navToggle = firstVisible<HTMLButtonElement>("#navToggle");
    const mobileMenu = firstVisible<HTMLElement>("#mobileMenu");
    // The close button lives inside the off-canvas menu, so it has no client
    // rects until the menu opens — query it within the menu itself.
    const navClose = mobileMenu?.querySelector<HTMLButtonElement>("#navClose") ?? null;
    if (navToggle && mobileMenu) {
      let lastFocus: HTMLElement | null = null;
      const setMenu = (open: boolean) => {
        mobileMenu.classList.toggle("open", open);
        mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        document.body.style.overflow = open ? "hidden" : "";
        if (open) {
          lastFocus =
            document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
          // Wait briefly so the menu's visibility transition is running before
          // moving focus into it (focus on a still-hidden element is ignored).
          const focusClose = () => {
            if (mobileMenu.classList.contains("open")) navClose?.focus();
          };
          const focusTimer = window.setTimeout(focusClose, 50);
          cleanups.push(() => window.clearTimeout(focusTimer));
        } else if (lastFocus && typeof lastFocus.focus === "function") {
          lastFocus.focus();
          lastFocus = null;
        }
      };
      listen(navToggle, "click", () => setMenu(true));
      if (navClose) {
        listen(navClose, "click", () => setMenu(false));
      }
      mobileMenu.querySelectorAll("a").forEach((link) => {
        listen(link, "click", () => setMenu(false));
      });
      listen(document, "keydown", (event) => {
        const keyEvent = event as KeyboardEvent;
        if (!mobileMenu.classList.contains("open")) return;
        if (keyEvent.key === "Escape") {
          setMenu(false);
          return;
        }
        if (keyEvent.key === "Tab") {
          const focusable = Array.from(
            mobileMenu.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          );
          if (!focusable.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (keyEvent.shiftKey && document.activeElement === first) {
            keyEvent.preventDefault();
            last.focus();
          } else if (!keyEvent.shiftKey && document.activeElement === last) {
            keyEvent.preventDefault();
            first.focus();
          }
        }
      });
      cleanups.push(() => {
        document.body.style.overflow = "";
      });
    }

    /* Testimonial sliders */
    allVisible<HTMLElement>("[data-slider]").forEach((slider) => {
      const slides = Array.from(
        slider.querySelectorAll<HTMLElement>("[data-slide]"),
      );
      const dots = Array.from(
        slider.querySelectorAll<HTMLButtonElement>("[data-slider-dot]"),
      );
      const prev = slider.querySelector<HTMLButtonElement>("[data-slider-prev]");
      const next = slider.querySelector<HTMLButtonElement>("[data-slider-next]");
      if (!slides.length) return;
      let current = 0;
      let timer: ReturnType<typeof setInterval> | null = null;
      const show = (index: number) => {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
          const active = i === current;
          slide.hidden = !active;
          slide.classList.toggle("is-active", active);
        });
        dots.forEach((dot, i) => {
          const active = i === current;
          dot.classList.toggle("is-active", active);
          dot.setAttribute("aria-pressed", active ? "true" : "false");
        });
      };
      const stopAuto = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };
      const startAuto = () => {
        if (reducedMotion || slides.length < 2) return;
        stopAuto();
        timer = setInterval(() => {
          show(current + 1);
        }, 7000);
      };
      if (prev) {
        listen(prev, "click", () => {
          show(current - 1);
          startAuto();
        });
      }
      if (next) {
        listen(next, "click", () => {
          show(current + 1);
          startAuto();
        });
      }
      dots.forEach((dot, i) => {
        listen(dot, "click", () => {
          show(i);
          startAuto();
        });
      });
      listen(slider, "mouseenter", stopAuto);
      listen(slider, "mouseleave", startAuto);
      listen(slider, "focusin", stopAuto);
      listen(slider, "focusout", startAuto);
      let touchX: number | null = null;
      listen(
        slider,
        "touchstart",
        (event) => {
          const touchEvent = event as TouchEvent;
          touchX = touchEvent.touches[0].clientX;
        },
        { passive: true },
      );
      listen(
        slider,
        "touchend",
        (event) => {
          const touchEvent = event as TouchEvent;
          if (touchX === null || slides.length < 2) return;
          const delta = touchEvent.changedTouches[0].clientX - touchX;
          touchX = null;
          if (Math.abs(delta) < 40) return;
          show(delta < 0 ? current + 1 : current - 1);
          startAuto();
        },
        { passive: true },
      );
      show(0);
      startAuto();
      cleanups.push(stopAuto);
    });

    /* Project filters */
    const filterButtons = allVisible<HTMLButtonElement>("[data-filter]");
    const projectCards = allVisible<HTMLElement>("[data-project]");
    if (filterButtons.length && projectCards.length) {
      filterButtons.forEach((button) => {
        listen(button, "click", () => {
          const filter = button.getAttribute("data-filter") || "all";
          filterButtons.forEach((other) => {
            const active = other === button;
            other.classList.toggle("is-active", active);
            other.setAttribute("aria-pressed", active ? "true" : "false");
          });
          projectCards.forEach((card) => {
            const filters = (card.getAttribute("data-filters") || "").split(" ");
            const visible =
              filter === "all" || filters.indexOf(filter) !== -1;
            card.hidden = !visible;
          });
        });
      });
    }

    /* Contact form — pre-select service from ?service= links */
    const form = firstVisible<HTMLFormElement>("#contactForm");
    if (form) {
      try {
        const requested = new URLSearchParams(window.location.search).get(
          "service",
        );
        if (requested) {
          const select = form.querySelector<HTMLSelectElement>("#f-service");
          if (select) {
            let target = requested.toLowerCase();
            if (target === "web development") target = "website development";
            Array.from(select.options).forEach((option) => {
              if (option.value.toLowerCase() === target) {
                select.value = option.value;
              }
            });
          }
        }
      } catch {
        // Ignore malformed query strings.
      }
    }

    queueReveal();

      return () => {
        cleanups.forEach((cleanup) => cleanup());
      };
    };

    const schedule = (delay: number) => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        start();
      }, delay);
    };

    const checkForRouteChange = () => {
      const main = visibleMain();
      const heading = main?.querySelector("h1")?.textContent ?? "";
      if (
        main !== initializedMain ||
        window.location.pathname !== initializedPath ||
        heading !== initializedHeading
      ) {
        schedule(30);
      }
    };

    // Next may keep the old route visible briefly while the new page streams
    // in, so watch for the new main element and initialise it as soon as it
    // actually appears.
    observer = new MutationObserver(checkForRouteChange);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["style", "hidden"],
    });

    schedule(60);

    return () => {
      if (timer !== null) window.clearTimeout(timer);
      if (revealTimer !== null) window.clearTimeout(revealTimer);
      if (onWindowLoad) window.removeEventListener("load", onWindowLoad);
      observer?.disconnect();
      revealObserver?.disconnect();
      if (started) cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
