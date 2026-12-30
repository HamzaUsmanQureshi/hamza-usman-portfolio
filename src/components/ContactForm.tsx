"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formAction } from "@/lib/site";
import { Icon } from "./Icons";

const serviceOptions = [
  "AI Automation",
  "Website Development",
  "App Development",
  "Business Automation",
  "Other",
];

const WHATSAPP_URL = "https://wa.me/923102526300";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const honeyRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("sent") !== "1") return;
    url.searchParams.delete("sent");
    window.history.replaceState(
      window.history.state,
      "",
      url.pathname + url.search + url.hash,
    );
    const timer = window.setTimeout(() => setSent(true), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!sent) return;
    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      bannerRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [sent]);

  useEffect(() => {
    const onPageShow = () => setSubmitting(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (honeyRef.current?.value) {
      event.preventDefault();
      return;
    }
    setSubmitting(true);
  };

  return (
    <form
      className="form-card"
      id="contactForm"
      method="POST"
      action={formAction}
      onSubmit={handleSubmit}
    >
      {sent && (
        <div
          className="form-ok"
          id="formOk"
          role="status"
          aria-live="polite"
          ref={bannerRef}
        >
          Thank you! Your message has been sent successfully. I will get back to
          you within 24 hours.
          <a
            className="form-ok-link"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Need urgent help? Chat on WhatsApp
          </a>
        </div>
      )}

      <p className="section-kicker">
        <span className="kicker-line" aria-hidden="true" />
        Send a Message
      </p>
      <h2 className="form-title">Let&rsquo;s Discuss Your Project</h2>
      <p className="form-sub">
        Fill out the form below and I&rsquo;ll get back to you shortly.
      </p>

      <input
        type="hidden"
        name="_subject"
        value="New Project Enquiry — Portfolio Website"
      />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input
        type="hidden"
        name="_next"
        value="https://hamza-usman-portfolio.vercel.app/contact?sent=1"
      />
      <input
        ref={honeyRef}
        type="text"
        name="_honey"
        defaultValue=""
        className="hp"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="form-row">
        <div className="field field--icon">
          <label className="sr-only" htmlFor="f-name">
            Your Name
          </label>
          <Icon name="user" />
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your Name *"
            required
          />
        </div>
        <div className="field field--icon">
          <label className="sr-only" htmlFor="f-email">
            Your Email
          </label>
          <Icon name="mail" />
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your Email *"
            required
          />
        </div>
      </div>

      <div className="field field--icon">
        <label className="sr-only" htmlFor="f-phone">
          Your Phone (Optional)
        </label>
        <Icon name="phone" />
        <input
          id="f-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Your Phone (Optional)"
        />
      </div>

      <div className="field field--icon field--select">
        <label className="sr-only" htmlFor="f-service">
          Select Service
        </label>
        <Icon name="layers" />
        <select id="f-service" name="service" defaultValue="">
          <option value="">Select Service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" className="select-chevron" />
      </div>

      <div className="field field--icon field--textarea">
        <label className="sr-only" htmlFor="f-msg">
          Your Message
        </label>
        <Icon name="message" />
        <textarea
          id="f-msg"
          name="message"
          placeholder="Your Message *"
          required
        />
      </div>

      <button
        className="btn btn-primary form-submit"
        type="submit"
        id="formBtn"
        disabled={submitting}
      >
        <Icon name="send" />
        <span id="formBtnLabel">{submitting ? "Sending..." : "Send Message"}</span>
        <Icon name="arrowRight" />
      </button>
    </form>
  );
}
