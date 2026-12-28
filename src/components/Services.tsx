import { services } from "@/lib/content";
import { whatsappLink, whatsappNumber } from "@/lib/site";

const serviceIcons = [
  <svg key="automation" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
  </svg>,
  <svg key="websites" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" />
    <path d="M9 21v-6h6v6" />
  </svg>,
  <svg key="apps" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M3 9h18M8 4v14" />
  </svg>,
  <svg key="integrations" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 7v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    <path d="M7 7h10a2 2 0 0 1 2 2v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a2 2 0 0 1 2-2z" />
    <path d="M12 12v4" />
  </svg>,
];

export default function Services() {
  return (
    <section
      id="services"
      className="section alt"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="sec-head reveal">
          <p className="eyebrow">Services</p>
          <h2 id="services-title">What I can build for you</h2>
        </div>

        <div className="svc-grid">
          {services.map((service, index) => (
            <article className="svc reveal" key={service.num}>
              <div className="svc-top">
                <span className="svc-icon" aria-hidden="true">
                  {serviceIcons[index] ?? serviceIcons[0]}
                </span>
                <span className="svc-num">{service.num}</span>
              </div>
              <h3>{service.title}</h3>
              <div className="tags" aria-label="Includes">
                {service.tags.split(", ").map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p>{service.description}</p>
            </article>
          ))}
        </div>

        <div className="svc-band reveal">
          <span className="q">Not sure which one fits?</span>
          <a
            className="wa-link"
            href={whatsappLink()}
            {...(whatsappNumber
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2" />
            </svg>
            Send a WhatsApp message
          </a>
          <a className="btn btn-primary" href="#contact">
            Start a project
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
      </div>
    </section>
  );
}
