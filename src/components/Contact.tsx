import {
  defaultWhatsappMessage,
  email,
  formatWhatsappNumber,
  location,
  mailtoLink,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";
import ContactForm from "./ContactForm";
import { LockIcon, ShieldIcon } from "./Icons";

const waHref = whatsappLink(defaultWhatsappMessage);

const footerNav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="contact-bg" aria-hidden="true" />
        <div className="container contact-in">
          <div className="reveal">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Tell me what is slowing you down.</h2>
            <p>
              Describe your work as it is today and where it gets stuck. You
              will get a reply within 24 hours with next steps and a rough
              quote.
            </p>
            <div className="contact-ctas">
              <a
                className="btn btn-wa"
                href={waHref}
                {...(whatsappNumber
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2" />
                </svg>
                WhatsApp me
              </a>
              <a
                className="btn btn-dark-ghost"
                href={mailtoLink("Project enquiry")}
              >
                Email me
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
            </div>
            <p className="fine">
              <LockIcon size={14} />
              Usually replies within 24 hours.
            </p>
            <p className="fine">
              <ShieldIcon size={14} />
              Your details stay private — used only to reply to you.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-in">
          <div className="f-top">
            <div className="f-brand">
              <b>Hamza Usman — Automation / Web &amp; App Development</b>
              <span>{location || "Karachi, Pakistan"}</span>
            </div>
            <div className="f-contact">
              <div className="c">
                <b>Email</b>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              {whatsappNumber ? (
                <div className="c">
                  <b>WhatsApp</b>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {formatWhatsappNumber(whatsappNumber)}
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          <nav className="f-nav" aria-label="Footer">
            {footerNav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a
              href={waHref}
              {...(whatsappNumber
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              WhatsApp
            </a>
          </nav>

          <div className="f-bottom">
            <span className="cp">
              © 2026 Hamza Usman. All rights reserved.
            </span>
            <a className="f-top-btn" href="#top">
              Back to top
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
