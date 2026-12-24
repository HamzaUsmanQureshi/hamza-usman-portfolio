import { services } from "@/lib/content";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="services__title">
          What I can build for you
        </h2>

        <div className="services__list">
          {services.map((service) => (
            <article className="service" key={service.num}>
              <span className="service__num">{service.num}</span>
              <div className="service__main">
                <h3 className="service__title">{service.title}</h3>
                <p className="service__tags">{service.tags}</p>
              </div>
              <div className="service__desc">
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="services__cta">
          <p className="services__cta-text">
            Not sure which one fits?{" "}
            <a
              className="text-link"
              href={whatsappLink()}
              {...(whatsappNumber
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <WhatsAppIcon size={16} />
              Send a WhatsApp message
              <ArrowUpRight />
            </a>
          </p>
          <a className="btn btn--sm" href="#contact">
            Start a project
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
