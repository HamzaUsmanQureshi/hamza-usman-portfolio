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
      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__copy" data-reveal>
            <p className="eyebrow">HAMZA USMAN / INDEPENDENT DEVELOPER</p>
            <h1 id="hero-title">
              Automation, websites and web apps that win you customers.
            </h1>
            <p className="hero__desc">
              I build tools that capture every enquiry, send follow-ups on time
              and keep your records clean — plus the websites and dashboards
              your business actually needs.
            </p>
            <div className="hero__cta">
              <a className="btn btn--md" href="#contact">
                Start a project
                <ArrowUpRight />
              </a>
              <a className="btn btn--md btn--ghost" href="#work">
                See project demos
                <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="hero__visual" data-reveal>
            <figure className="hero__figure">
              <div
                className="automation-card"
                role="img"
                aria-label="Live demo of a lead management dashboard for Flow Operations showing 128 new leads, 42 qualified and a 96 percent response rate, with recent website enquiries, qualified leads and follow-ups. Sample data."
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
                    LIVE DEMO / SAMPLE DATA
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
                A demo of the lead workflows I build — your version would use
                your real data.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
