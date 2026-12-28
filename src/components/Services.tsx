import { services } from "@/lib/content";
import { whatsappLink, whatsappNumber } from "@/lib/site";
import {
  ArrowUpRight,
  BoltIcon,
  DashboardIcon,
  PlugIcon,
  StorefrontIcon,
  WhatsAppIcon,
} from "./Icons";

const serviceIcons = [BoltIcon, StorefrontIcon, DashboardIcon, PlugIcon];

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="services__title" data-reveal>
          What I can build for you
        </h2>

        <div className="services__list" data-reveal-group>
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? BoltIcon;
            return (
              <article className="service" key={service.num} data-reveal>
                <div className="service__top">
                  <span className="service__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="service__num">{service.num}</span>
                </div>
                <h3 className="service__title">{service.title}</h3>
                <ul className="tag-list service__tags" aria-label="Includes">
                  {service.tags.split(", ").map((tag) => (
                    <li className="tag-pill" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="service__desc">{service.description}</p>
              </article>
            );
          })}
        </div>

        <div className="services__cta" data-reveal>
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
