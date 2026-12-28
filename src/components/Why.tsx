import { whyPoints } from "@/lib/content";
import { location } from "@/lib/site";

export default function Why() {
  return (
    <section id="about" className="section alt" aria-labelledby="why-title">
      <div className="container about-grid">
        <div className="about-left reveal">
          <p className="eyebrow">About</p>
          <h2 id="why-title">Why work with me</h2>
          <p>
            I am an independent developer in Karachi. I build automations,
            websites and dashboards for small businesses — with clear scopes,
            weekly updates and fixed quotes.
          </p>
          <div className="about-card">
            <span className="pin" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span>
              <b>{location || "Karachi, Pakistan"}</b>
              <span>
                Working with clients worldwide — replies within 24 hours.
              </span>
            </span>
          </div>
        </div>

        <div className="checks">
          {whyPoints.map((point) => (
            <div className="check reveal" key={point}>
              <span className="ck" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
