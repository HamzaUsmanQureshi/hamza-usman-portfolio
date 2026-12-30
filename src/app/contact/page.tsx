import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icons";
import {
  defaultWhatsappMessage,
  email,
  formatWhatsappNumber,
  location,
  mailtoLink,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Let's Discuss Your Project",
  description:
    "Get in touch with Hamza Usman for AI automation, website development, mobile apps and business automation. Email, WhatsApp or send a message through the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const waProps = whatsappNumber
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const phoneText = whatsappNumber
    ? formatWhatsappNumber(whatsappNumber)
    : "+92 310 2526300";
  const placeText = location || "Pakistan";
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    placeText,
  )}`;

  return (
    <PageShell active="/contact">
      <section className="hero hero--contact">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-icon" aria-hidden="true">
                <Icon name="mail" />
              </span>
              Contact Us
            </p>
            <h1>
              Get in <span className="hl">Touch</span>
            </h1>
            <p className="hero-sub hero-sub--sm">
              Let&rsquo;s Start Your Next Project Together
            </p>
            <p className="hero-lede">
              Have a question, need a custom solution, or want to discuss your
              project? I&rsquo;m here to help. Feel free to reach out!
            </p>
            <ul className="hero-perks">
              <li>
                <Icon name="bolt" />
                Quick Response
              </li>
              <li>
                <Icon name="headset" />
                Professional Support
              </li>
              <li>
                <span className="perk-check" aria-hidden="true">
                  <Icon name="check" />
                </span>
                Project Assistance
              </li>
            </ul>
          </div>
          <div className="hero-art">
            <img
              src="/images/contact-hero-mask.jpg"
              alt="Laptop showing Let's Build Something Great Together"
              width={599}
              height={345}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="contact-section" aria-label="Contact information and form">
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <p className="kicker">Contact Information</p>
            <h2>Feel Free to Reach Out</h2>
            <p className="contact-intro">
              You can contact me through any of the following ways or simply
              fill out the form. I&rsquo;ll get back to you as soon as
              possible.
            </p>
            <ul className="contact-cards">
              <li className="contact-card">
                <span
                  className="contact-card-icon contact-card-icon--blue"
                  aria-hidden="true"
                >
                  <Icon name="mail" />
                </span>
                <div className="contact-card-text">
                  <b>Email Address</b>
                  <a href={`mailto:${email}`}>{email}</a>
                </div>
                <a className="contact-pill" href={mailtoLink("Project enquiry")}>
                  Send Email
                  <Icon name="arrowRight" />
                </a>
              </li>
              <li className="contact-card">
                <span
                  className="contact-card-icon contact-card-icon--green"
                  aria-hidden="true"
                >
                  <Icon name="whatsapp" />
                </span>
                <div className="contact-card-text">
                  <b>WhatsApp</b>
                  <a href={whatsappLink(defaultWhatsappMessage)} {...waProps}>
                    {phoneText}
                  </a>
                </div>
                <a
                  className="contact-pill"
                  href={whatsappLink(defaultWhatsappMessage)}
                  {...waProps}
                >
                  Chat Now
                  <Icon name="arrowRight" />
                </a>
              </li>
              <li className="contact-card">
                <span
                  className="contact-card-icon contact-card-icon--blue"
                  aria-hidden="true"
                >
                  <Icon name="pin" />
                </span>
                <div className="contact-card-text">
                  <b>Location</b>
                  <span>{placeText}</span>
                </div>
                <a
                  className="contact-pill"
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Map
                  <Icon name="arrowRight" />
                </a>
              </li>
              <li className="contact-card">
                <span
                  className="contact-card-icon contact-card-icon--navy"
                  aria-hidden="true"
                >
                  <Icon name="clock" />
                </span>
                <div className="contact-card-text">
                  <b>Business Hours</b>
                  <span>Mon – Sat: 9:00 AM – 9:00 PM (PKT)</span>
                </div>
                <span className="contact-pill contact-pill--static">
                  Working Hours
                  <Icon name="arrowRight" />
                </span>
              </li>
            </ul>
          </div>

          <div className="contact-form-wrap reveal">
            <ContactForm />
          </div>
        </div>

        <div className="container contact-bottom">
          <a
            className="contact-map reveal"
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View larger map of ${placeText}`}
          >
            <img
              src="/images/contact-map.jpg"
              alt={`Map showing ${placeText}`}
              width={625}
              height={229}
              loading="lazy"
              decoding="async"
            />
          </a>
          <div className="contact-wa-card reveal">
            <div className="contact-wa-head">
              <span className="contact-wa-icon" aria-hidden="true">
                <Icon name="handshake" />
              </span>
              <div>
                <h2>Let&rsquo;s Work Together!</h2>
                <p>
                  Turn your ideas into reality with professional AI &amp; Web
                  solutions.
                </p>
              </div>
            </div>
            <a
              className="btn btn-white contact-wa-btn"
              href={whatsappLink(defaultWhatsappMessage)}
              {...waProps}
            >
              <span className="wa-dot" aria-hidden="true">
                <Icon name="whatsapp" />
              </span>
              Contact Me on WhatsApp
              <Icon name="arrowRight" />
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
