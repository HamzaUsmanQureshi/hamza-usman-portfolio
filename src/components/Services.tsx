const services = [
  {
    num: "01",
    title: "Automation & AI",
    description:
      "Connect your CRM and other tools so enquiries are captured, routed and followed up without copying records by hand.",
    tags: "AI agents, workflow automation, API integrations, CRM",
  },
  {
    num: "02",
    title: "Web & app development",
    description:
      "Build a website, app or dashboard for the way your customers or team actually work.",
    tags: "Business websites, web apps, mobile apps, dashboards",
  },
];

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
              <p className="service__desc">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
