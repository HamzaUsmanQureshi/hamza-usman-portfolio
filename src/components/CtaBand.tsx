import {
  defaultWhatsappMessage,
  email,
  mailtoLink,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";
import { Icon } from "./Icons";

export default function CtaBand({
  variant = "dark",
  icon = "target",
  title,
  subtitle,
}: {
  variant?: "dark" | "blue";
  icon?: "target" | "handshake" | "send";
  title: string;
  subtitle: string;
}) {
  const waProps = whatsappNumber
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <section className={`cta-band cta-band--${variant}`}>
      <div className="container">
        <div className="cta-inner">
          <div className="cta-left">
            <span className="cta-icon" aria-hidden="true">
              <Icon name={icon} />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
          </div>
          <div className="cta-right">
            <a
              className="btn cta-wa-btn"
              href={whatsappLink(defaultWhatsappMessage)}
              {...waProps}
            >
              <Icon name="whatsapp" />
              Contact Me on WhatsApp
              <Icon name="arrowRight" />
            </a>
            <p className="cta-email">
              or Email:{" "}
              <a href={mailtoLink("Project enquiry")}>{email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
