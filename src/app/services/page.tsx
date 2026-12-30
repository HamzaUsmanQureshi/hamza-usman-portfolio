import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import CtaBand from "@/components/CtaBand";
import { CheckDot, Icon } from "@/components/Icons";
import { serviceFeatures, servicesDetail } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — AI Automation, Web, App & Business Automation",
  description:
    "Professional services by Hamza Usman: AI automation and agents, modern websites, mobile app development and business automation that saves time and boosts efficiency.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell active="/services">
      <section className="hero hero--services">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">My Services</p>
            <h1>
              Professional <span className="hl">Services</span>
            </h1>
            <p className="hero-sub hero-sub--sm">
              Smart Solutions for a Smarter Future
            </p>
            <p className="hero-lede">
              I offer modern and reliable services in AI, automation, web and
              app development to help businesses grow and work more efficiently.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#service-list">
                Explore My Services
                <Icon name="arrowDown" />
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/hero-services.jpg"
              alt="Futuristic robot presenting Innovate, Automate, Grow"
              width={504}
              height={294}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="services-list" id="service-list" aria-label="Services">
        <div className="container">
          {servicesDetail.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              className={`service-row reveal${
                index % 2 === 1 ? " service-row--media-first" : ""
              }`}
            >
              <div className="service-copy">
                <p className="kicker">{service.eyebrow}</p>
                <h2>{service.title}</h2>
                <p className="service-desc">{service.description}</p>
                <ul className={`checks${service.twoCol ? " checks--2" : ""}`}>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>
                      <CheckDot />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <a
                  className="btn btn-primary"
                  href={`/contact?service=${encodeURIComponent(service.eyebrow)}`}
                >
                  Get Started
                  <Icon name="arrowRight" />
                </a>
              </div>
              <div className="service-art">
                <img
                  src={service.art}
                  alt={service.artAlt}
                  width={service.artSide === "right" ? 540 : 482}
                  height={205}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="benefits-strip-section" aria-label="Why work with me">
        <div className="container">
          <div className="benefits-strip reveal">
            {serviceFeatures.map((feature) => (
              <div className="benefit" key={feature.title}>
                <span className="benefit-icon" aria-hidden="true">
                  <Icon name={feature.icon} />
                </span>
                <b>{feature.title}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        icon="target"
        title="Ready to Start Your Project?"
        subtitle="Let's discuss your idea and turn it into a successful project together."
      />
    </PageShell>
  );
}
