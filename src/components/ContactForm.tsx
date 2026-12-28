"use client";

import { useState, type FormEvent } from "react";
import { email, formEndpoint, web3formsKey } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const submitArrow = (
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
);

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function clearStatusOnEdit() {
    if (status === "sent" || status === "error") {
      setStatus("idle");
      setErrorMessage("");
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
      setErrorMessage(
        `The form is not connected yet. Please email ${email} or use WhatsApp instead.`,
      );
      return;
    }

    setStatus("sending");
    setErrorMessage("");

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
      setErrorMessage("");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please WhatsApp me instead — it reaches me faster.",
      );
    }
  }

  return (
    <form
      className="form-card reveal"
      id="contactForm"
      onSubmit={handleSubmit}
      onInput={clearStatusOnEdit}
    >
      <h3>Send a message</h3>

      {status === "sent" ? (
        <div className="form-ok" id="formOk" role="status" aria-live="polite">
          Thank you — your message is on its way. I will reply within 24 hours.
        </div>
      ) : null}

      {status === "error" ? (
        <div className="form-err" id="formErr" role="alert" aria-live="assertive">
          {errorMessage}
        </div>
      ) : null}

      <input
        type="text"
        name="_honey"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input
          id="f-name"
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="f-contact">Email or WhatsApp number</label>
        <input
          id="f-contact"
          name="contact"
          type="text"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="f-msg">What do you need?</label>
        <textarea
          id="f-msg"
          name="message"
          required
          placeholder="e.g. We lose enquiries that come on WhatsApp…"
        />
      </div>

      <button
        className="btn btn-primary"
        type="submit"
        id="formBtn"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send message"}
        {submitArrow}
      </button>

      <p className="form-fine">I usually reply within 24 hours.</p>
    </form>
  );
}
