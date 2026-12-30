import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBand from "@/components/CtaBand";
import { Icon, Stars } from "@/components/Icons";
import {
  clientLogos,
  statsTestimonials,
  testimonials,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Testimonials — What Clients Say",
  description:
    "Read what businesses, institutes and individuals say about working with Hamza Usman on AI automation, websites, mobile apps and business dashboards.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <PageShell active="/testimonials">
      <section className="hero hero--testimonials">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-icon" aria-hidden="true">
                <Icon name="star" />
              </span>
              Testimonials
            </p>
            <h1>
              What <span className="hl">Clients Say</span>
            </h1>
            <p className="hero-sub hero-sub--sm">
              Trusted by Businesses, Institutes
              <br />
              and Individuals Worldwide
            </p>
            <p className="hero-lede">
              Here&rsquo;s what my valued clients have to say about the quality
              of work, professionalism and support they received.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" href="/contact">
                Start Your Project
                <Icon name="arrowRight" />
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/hero-testimonials.jpg"
              alt="Five star review speech bubble with a thumbs up"
              width={524}
              height={325}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="tm-section" aria-label="Client testimonials">
        <div className="container">
          <div className="tm-grid">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="tm-card reveal"
                style={{ transitionDelay: `${(index % 2) * 80}ms` }}
              >
                <span className="tm-quote" aria-hidden="true">
                  <Icon name="quote" />
                </span>
                <div className="tm-head">
                  <img
                    className="tm-avatar"
                    src={item.avatar}
                    alt=""
                    width={78}
                    height={78}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <b>{item.name}</b>
                    <span className="tm-role">{item.role}</span>
                    <Stars />
                  </div>
                </div>
                <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                <span className="tm-badge">
                  <Icon name={item.badgeIcon} />
                  {item.badge}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="clients-section" aria-labelledby="clients-title">
        <div className="container">
          <div className="clients-card reveal">
            <h2 className="lined-title lined-title--sm" id="clients-title">
              Our Happy Clients
            </h2>
            <p className="lined-sub">
              Trusted by Leading Organizations and Businesses
            </p>
            <div className="clients-row">
              {clientLogos.map((client) => (
                <div className="client-logo" key={client.name}>
                  <span className="client-logo-icon" aria-hidden="true">
                    {"icon" in client && client.icon ? (
                      <Icon name={client.icon} />
                    ) : (
                      <span className="client-mono">
                        {"monogram" in client ? client.monogram : "V"}
                      </span>
                    )}
                  </span>
                  <b>{client.name}</b>
                  <span>{client.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section stats-section--roomy" aria-label="Results">
        <div className="container">
          <div className="stats-band stats-band--dark reveal">
            {statsTestimonials.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat-icon" aria-hidden="true">
                  <Icon name={stat.icon} />
                </span>
                <div>
                  <b>{stat.value}</b>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        variant="blue"
        icon="send"
        title="Let's Work Together on Your Next Project!"
        subtitle="Turn your ideas into reality with professional solutions."
      />
    </PageShell>
  );
}
