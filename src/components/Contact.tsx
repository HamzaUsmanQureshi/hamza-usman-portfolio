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
  ArrowUpIcon,
  ArrowUpRight,
  GitHubIcon,
  LinkedInIcon,
  LockIcon,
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
        <div className="contact__grid" data-reveal-group>
          <div className="contact__main" data-reveal>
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
                <WhatsAppIcon size={18} />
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
            <p className="contact__reassure">
              <LockIcon size={14} />
              Your details stay private — used only to reply to you.
            </p>
          </div>

          <div className="contact__form-wrap" data-reveal>
            <p className="contact__form-title">SEND A MESSAGE</p>
            <ContactForm />
          </div>
        </div>

        <ul className="contact__details" aria-label="Contact details" data-reveal>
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
      </div>

      <div className="contact__footer-band">
        <div className="container">
          <div className="contact__footer-grid" data-reveal>
            <div className="contact__footer-brand">
              <p className="contact__brand">
                HAMZA USMAN — AUTOMATION&nbsp;/&nbsp;WEB &amp; APP DEVELOPMENT
              </p>
              {location ? (
                <p className="contact__descriptor">{location}</p>
              ) : null}
              <a className="back-to-top" href="#top">
                Back to top
                <ArrowUpIcon size={14} />
              </a>
            </div>

            <nav
              className="contact__footer-col"
              aria-label="Contact links"
            >
              <ul className="contact__footer-nav">
                <li>
                  <a href={`mailto:${email}`}>Email</a>
                </li>
                {whatsappNumber ? (
                  <li>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message Hamza on WhatsApp"
                    >
                      WhatsApp
                    </a>
                  </li>
                ) : null}
                {linkedinUrl ? (
                  <li>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Hamza Usman on LinkedIn"
                    >
                      <LinkedInIcon size={13} />
                      LinkedIn
                    </a>
                  </li>
                ) : null}
                {githubUrl ? (
                  <li>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Hamza Usman on GitHub"
                    >
                      <GitHubIcon size={13} />
                      GitHub
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>

            <nav className="contact__footer-col" aria-label="Footer">
              <ul className="contact__footer-nav">
                <li>
                  <a href="#work">Work</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#process">Process</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="contact__footer-bottom">
            <p className="contact__copyright">© 2026 Hamza Usman</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
