"use client";

import { useState, type FormEvent } from "react";
import { email, formEndpoint, web3formsKey } from "@/lib/site";
import { ArrowUpRight, CheckCircleIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function clearStatusOnEdit() {
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot field — bots fill it, people never see it.
    if (data.get("_honey")) return;

    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!formEndpoint) {
      setStatus("error");
      setStatusMessage(
        `The form is not connected yet. Please email ${email} or use WhatsApp instead.`,
      );
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const payload: Record<string, string> = {
        name,
        contact,
        message,
        _subject: `New project enquiry from ${name || "portfolio visitor"}`,
      };

      if (contact.includes("@")) {
        payload.email = contact;
      }

      if (formEndpoint.includes("web3forms") && web3formsKey) {
        payload.access_key = web3formsKey;
      }

      const controller = new AbortController();
      // FormSubmit can take up to ~80s while degraded; abort only after 90s.
      const timeout = setTimeout(() => controller.abort(), 90000);

      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Form endpoint returned ${response.status}`);
        }

        const result = (await response.json().catch(() => null)) as
          | { success?: boolean | string }
          | null;
        if (result && (result.success === false || result.success === "false")) {
          throw new Error("Form endpoint rejected the submission");
        }
      } finally {
        clearTimeout(timeout);
      }

      setStatus("sent");
      setStatusMessage("");
      form.reset();
    } catch {
      setStatus("error");
      setStatusMessage(
        `Something went wrong. Please email ${email} or use WhatsApp instead.`,
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onInput={clearStatusOnEdit}>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="cf-contact">Email or WhatsApp number</label>
        <input
          id="cf-contact"
          name="contact"
          type="text"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="cf-message">What do you need?</label>
        <textarea id="cf-message" name="message" rows={4} required />
      </div>

      <input
        className="contact-form__hp"
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button
        className="btn btn--auto contact-form__submit"
        type="submit"
        disabled={status === "sending"}
      >
        <span>{status === "sending" ? "Sending…" : "Send message"}</span>
        <ArrowUpRight />
      </button>

      <p className="contact-form__helper">I usually reply within 24 hours.</p>

      {status === "sent" ? (
        <p
          className="contact-form__status contact-form__status--success"
          role="status"
          aria-live="polite"
        >
          <CheckCircleIcon size={16} />
          <span>Message sent — I will reply within 24 hours</span>
        </p>
      ) : null}

      {status === "error" ? (
        <p
          className="contact-form__status contact-form__status--error"
          role="alert"
          aria-live="assertive"
        >
          <span>{statusMessage}</span>
        </p>
      ) : null}
    </form>
  );
}
