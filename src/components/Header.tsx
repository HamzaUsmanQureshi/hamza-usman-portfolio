import { navItems } from "@/lib/content";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#top" aria-label="Hamza Usman — back to top">
          <span className="brand__mark">HU.</span>
          <span className="brand__text">
            <span className="brand__name">HAMZA USMAN</span>
            <span className="brand__role">
              AUTOMATION&nbsp;&nbsp;/&nbsp;&nbsp;WEB &amp; APP DEVELOPMENT
            </span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <p className="availability">
            <span className="availability__dot" aria-hidden="true" />
            AVAILABLE FOR NEW PROJECTS
          </p>

          <a
            className="header__wa"
            href={whatsappLink()}
            aria-label="Chat with Hamza on WhatsApp"
            {...(whatsappNumber
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <WhatsAppIcon size={17} />
            <span>WhatsApp</span>
          </a>

          <a className="btn btn--sm header__cta" href="#contact">
            Start a project
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  );
}
