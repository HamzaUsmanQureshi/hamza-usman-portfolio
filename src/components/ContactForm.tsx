"use client";

import { useState, type FormEvent } from "react";
import { email, formEndpoint, mailtoLink, web3formsKey } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot field — bots fill it, people never see it.
    if (data.get("_gotcha")) return;

    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // No form endpoint configured yet: fall back to opening the visitor's
    // email app with the message pre-filled so no enquiry is lost.
    if (!formEndpoint) {
      const body = `Hi Hamza,\n\n${message}\n\n— ${name}\n${contact}`;
      window.location.href = mailtoLink(
        `Project enquiry — ${name || "Website enquiry"}`,
        body,
      );
      setStatus("sent");
      setStatusMessage(
        `Your email app should open with your message ready to send. If it does not, email ${email} directly.`,
      );
      form.reset();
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

      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Form endpoint returned ${response.status}`);
      }

      setStatus("sent");
      setStatusMessage(
        "Thanks — your message has been sent. I usually reply within 24 hours.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setStatusMessage(
        `Something went wrong. Please email ${email} or use WhatsApp instead.`,
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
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
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button
        className="btn btn--auto contact-form__submit"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <ArrowUpRight />
      </button>

      <p
        className={`contact-form__status${
          status === "error" ? " contact-form__status--error" : ""
        }`}
        role="status"
        aria-live="polite"
      >
        {statusMessage}
      </p>
    </form>
  );
}
