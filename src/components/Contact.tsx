import {
  defaultWhatsappMessage,
  email,
  formatWhatsappNumber,
  githubUrl,
  linkedinUrl,
  location,
  mailtoLink,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";
import ContactForm from "./ContactForm";
import {
  ArrowUpRight,
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "./Icons";

const waHref = whatsappLink(
  defaultWhatsappMessage,
  mailtoLink("Project enquiry", defaultWhatsappMessage),
);

export default function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__main">
            <p className="eyebrow contact__eyebrow">CONTACT</p>
            <h2 id="contact-title" className="contact__title">
              Tell me what is slowing you down.
            </h2>
            <p className="contact__intro">
              Describe your work as it is today and where it gets stuck. You
              will get a reply within 24 hours with next steps and a rough
              quote.
            </p>
            <div className="contact__cta">
              <a
                className="btn btn--lg contact__wa"
                href={waHref}
                {...(whatsappNumber
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <WhatsAppIcon size={17} />
                WhatsApp me
              </a>
              <a
                className="btn btn--lg btn--ghost-dark"
                href={mailtoLink("Project enquiry")}
              >
                Email me
                <ArrowUpRight />
              </a>
            </div>
            <p className="contact__promise">Usually replies within 24 hours.</p>
          </div>

          <div className="contact__form-wrap">
            <p className="contact__form-title">SEND A MESSAGE</p>
            <ContactForm />
          </div>
        </div>

        <ul className="contact__details" aria-label="Contact details">
          <li className="contact__detail">
            <span className="contact__detail-label">EMAIL</span>
            <a
              className="contact__detail-link"
              href={`mailto:${email}`}
              aria-label="Email Hamza Usman"
            >
              {email}
            </a>
          </li>
          {whatsappNumber ? (
            <li className="contact__detail">
              <span className="contact__detail-label">WHATSAPP</span>
              <a
                className="contact__detail-link"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Hamza on WhatsApp"
              >
                {formatWhatsappNumber(whatsappNumber)}
              </a>
            </li>
          ) : null}
          {location ? (
            <li className="contact__detail">
              <span className="contact__detail-label">LOCATION</span>
              <span className="contact__detail-text">{location}</span>
            </li>
          ) : null}
          {linkedinUrl ? (
            <li className="contact__detail">
              <span className="contact__detail-label">LINKEDIN</span>
              <a
                className="contact__detail-link"
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hamza Usman on LinkedIn"
              >
                LinkedIn
              </a>
            </li>
          ) : null}
          {githubUrl ? (
            <li className="contact__detail">
              <span className="contact__detail-label">GITHUB</span>
              <a
                className="contact__detail-link"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hamza Usman on GitHub"
              >
                GitHub
              </a>
            </li>
          ) : null}
        </ul>

        <hr className="contact__rule" />

        <div className="contact__footer">
          <div className="contact__footer-brand">
            <p className="contact__brand">
              HAMZA USMAN — AUTOMATION&nbsp;/&nbsp;WEB &amp; APP DEVELOPMENT
            </p>
            {location ? (
              <p className="contact__descriptor">{location}</p>
            ) : null}
          </div>

          <nav className="contact__footer-nav" aria-label="Footer">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href={`mailto:${email}`}>Email</a>
            {whatsappNumber ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Hamza on WhatsApp"
              >
                WhatsApp
              </a>
            ) : null}
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hamza Usman on LinkedIn"
              >
                <LinkedInIcon size={13} />
                LinkedIn
              </a>
            ) : null}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hamza Usman on GitHub"
              >
                <GitHubIcon size={13} />
                GitHub
              </a>
            ) : null}
          </nav>

          <p className="contact__copyright">© 2026 Hamza Usman</p>
        </div>
      </div>
    </footer>
  );
}
