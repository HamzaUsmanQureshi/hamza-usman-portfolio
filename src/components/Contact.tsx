import { ArrowUpRight } from "./Icons";

const email = "hamzausmanqureshi0@gmail.com";

export default function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__main">
            <h2 id="contact-title" className="contact__title">
              What would you
              <br />
              like to fix?
            </h2>
            <p className="contact__intro">
              Tell me what you do today and where you get stuck.
            </p>
            <div className="contact__cta">
              <a className="btn btn--lg" href={`mailto:${email}`}>
                Email me
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="contact__email">
            <p className="contact__email-label">EMAIL</p>
            <a className="contact__email-link" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>

        <hr className="contact__rule" />

        <div className="contact__footer">
          <div>
            <p className="contact__brand">HAMZA USMAN</p>
            <p className="contact__descriptor">
              AUTOMATION&nbsp;&nbsp;/&nbsp;&nbsp;WEB &amp; APP DEVELOPMENT
            </p>
          </div>
          <p className="contact__copyright">© 2026 Hamza Usman</p>
        </div>
      </div>
    </footer>
  );
}
