import { ArrowUpRight } from "./Icons";

const metrics = [
  { value: "128", label: "New leads" },
  { value: "42", label: "Qualified" },
  { value: "96%", label: "Response rate" },
];

const activity = [
  { name: "Website enquiry", time: "Just now", status: "NEW" },
  { name: "Lead qualified", time: "12 min ago", status: "AI" },
  { name: "Follow-up sent", time: "28 min ago", status: "DONE" },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">HAMZA USMAN / INDEPENDENT DEVELOPER</p>
            <h1 id="hero-title">
              I automate workflows
              <br /> and build web apps.
            </h1>
            <p className="hero__desc">
              I build tools for tasks like routing new enquiries, sending
              follow-ups and managing records. I also design and develop
              websites.
            </p>
            <div className="hero__cta">
              <a className="btn btn--md" href="#work">
                See project examples
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <figure className="hero__figure">
              <div
                className="automation-card"
                role="img"
                aria-label="Preview of a lead management dashboard built for Flow Operations, showing 128 new leads, 42 qualified and a 96 percent response rate, with recent website enquiries, qualified leads and follow-ups."
              >
                <div className="chrome">
                  <span className="chrome__dot chrome__dot--red" />
                  <span className="chrome__dot chrome__dot--amber" />
                  <span className="chrome__dot chrome__dot--green" />
                  <span className="chrome__bar" />
                </div>

                <div className="automation-card__body">
                  <p className="automation-card__brand">FLOW / OPERATIONS</p>
                  <p className="automation-card__title">Lead management</p>
                  <p className="automation-card__subtitle">
                    Example dashboard · Sample data
                  </p>

                  <div className="automation-card__metrics">
                    {metrics.map((metric) => (
                      <div className="metric" key={metric.label}>
                        <p className="metric__value">{metric.value}</p>
                        <p className="metric__label">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <p className="automation-card__activity-title">
                    Recent activity
                  </p>

                  <div className="activity">
                    {activity.map((row) => (
                      <div className="activity__row" key={row.name}>
                        <span className="activity__name">{row.name}</span>
                        <span className="activity__time">{row.time}</span>
                        <span className="activity__status">{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <figcaption className="hero__caption">
                LEAD MANAGEMENT / INTERFACE CONCEPT
              </figcaption>
            </figure>
          </div>
        </div>

        <hr className="hero__rule" />
      </div>
    </section>
  );
}
