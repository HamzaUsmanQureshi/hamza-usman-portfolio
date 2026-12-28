import { Fragment } from "react";

const metrics = [
  { value: "128", label: "New leads" },
  { value: "42", label: "Qualified" },
  { value: "96%", label: "Response rate" },
];

const activity = [
  { name: "Website enquiry", time: "Just now", status: "New", tone: "blue" },
  { name: "Lead qualified", time: "12 min ago", status: "AI", tone: "blue" },
  { name: "Follow-up sent", time: "28 min ago", status: "Done", tone: "green" },
];

const heroTrust = ["Fixed quotes", "You own the code", "Replies in 24 hours"];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-in">
        <div className="hero-copy">
          <p className="eyebrow">HAMZA USMAN / INDEPENDENT DEVELOPER</p>
          <h1 id="hero-title">
            Automation, websites and web apps that{" "}
            <span className="grad">win you customers.</span>
          </h1>
          <p className="hero-sub">
            I build tools that capture every enquiry, send follow-ups on time
            and keep your records clean — plus the websites and dashboards your
            business actually needs.
          </p>
          <div className="hero-ctas">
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
            <a className="btn btn-ghost" href="#work">
              See project demos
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
          <div className="trust">
            {heroTrust.map((item, index) => (
              <Fragment key={item}>
                {index > 0 ? <span className="trust-sep" /> : null}
                <span className="trust-item">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1BAE5C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {item}
                </span>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="demo-wrap">
          <div className="demo-glow" aria-hidden="true" />
          <div
            className="demo"
            role="img"
            aria-label="Live demo: lead management workflow with sample data"
          >
            <div className="demo-bar">
              <span className="b b1" />
              <span className="b b2" />
              <span className="b b3" />
              <span className="pill" />
            </div>
            <div className="demo-body">
              <div className="demo-kicker">
                <span className="k">Flow / Operations</span>
                <span className="demo-chip">Live demo · Sample data</span>
              </div>
              <h2 className="demo-title">Lead management</h2>
              <div className="demo-stats">
                {metrics.map((metric) => (
                  <div className="stat" key={metric.label}>
                    <b>{metric.value}</b>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="demo-rows">
                {activity.map((row) => (
                  <div className="demo-row" key={row.name}>
                    <span className="t">{row.name}</span>
                    <span className="w">{row.time}</span>
                    <span className={`tagmini ${row.tone}`}>{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="demo-caption">
            A demo of the lead workflows I build — your version would use your
            real data.
          </p>
        </div>
      </div>
    </section>
  );
}
