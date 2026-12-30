import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import CtaBand from "@/components/CtaBand";
import TestimonialSlider from "@/components/TestimonialSlider";
import { Icon } from "@/components/Icons";
import {
  portfolioStats,
  projectFilters,
  projects,
  sliderTestimonials,
} from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio — Real Projects. Real Results.",
  description:
    "Explore recent projects by Hamza Usman: institute websites, gym management platforms, student mobile apps and business automation dashboards.",
  alternates: { canonical: "/portfolio" },
};

const badgeMeta: Record<
  string,
  { tone: "green" | "purple"; icon: "globe" | "grid" | "mobile" | "chart" }
> = {
  Website: { tone: "green", icon: "globe" },
  "Web App": { tone: "purple", icon: "grid" },
  "Mobile App": { tone: "green", icon: "mobile" },
  Automation: { tone: "purple", icon: "chart" },
};

export default function PortfolioPage() {
  return (
    <PageShell active="/portfolio">
      <section className="hero hero--portfolio">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-icon" aria-hidden="true">
                <Icon name="briefcase" />
              </span>
              My Portfolio
            </p>
            <h1>
              My <span className="hl">Work</span>
            </h1>
            <p className="hero-sub hero-sub--sm">
              Real Projects. Real Results.
            </p>
            <p className="hero-lede">
              Here are some of my recent projects where I helped clients build
              modern websites, automate workflows and grow their business.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#projects">
                <Icon name="briefcase" />
                View All Projects
                <Icon name="arrowDown" />
              </a>
              <a
                className="btn btn-ghost btn-lg"
                href={whatsappLink(
                  "Hi Hamza, I'd like to watch a demo of your projects.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="play-dot" aria-hidden="true">
                  <Icon name="play" />
                </span>
                Watch Demo
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/hero-portfolio.jpg"
              alt="Laptop showing Build, Automate, Grow with Hamza Usman"
              width={524}
              height={284}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="projects" aria-label="Projects">
        <div className="container">
          <div className="filter-row reveal" role="group" aria-label="Filter projects">
            {projectFilters.map((filter, index) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-pill${index === 0 ? " is-active" : ""}`}
                data-filter={filter.id}
                aria-pressed={index === 0 ? "true" : "false"}
              >
                <Icon name={filter.icon} />
                {filter.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => {
              const badge = badgeMeta[project.badge];
              return (
                <article
                  key={project.slug}
                  id={project.slug}
                  className="project-card reveal"
                  style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                  data-project
                  data-filters={project.filters.join(" ")}
                >
                  <div className="project-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={476}
                      height={175}
                      loading="lazy"
                      decoding="async"
                    />
                    <span
                      className={`project-badge project-badge--${badge.tone}`}
                    >
                      <Icon name={badge.icon} />
                      {project.badge}
                    </span>
                  </div>
                  <div className="project-body">
                    <h3>
                      {project.title}
                      <Icon name="arrowUpRight" />
                    </h3>
                    <p>{project.description}</p>
                    <div className="project-foot">
                      <div className="tags" aria-label="Technologies">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="project-actions">
                        <a
                          className="btn btn-primary btn-sm"
                          href={whatsappLink(
                            `Hi Hamza, I'm interested in a project like ${project.title}.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Project
                          <Icon name="arrowRight" />
                        </a>
                        <a
                          className="btn btn-outline btn-sm"
                          href={whatsappLink(
                            `Hi Hamza, I'd like to see a live demo of ${project.title}.`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="play-ring" aria-hidden="true">
                            <Icon name="play" />
                          </span>
                          Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="Track record">
        <div className="container">
          <div className="stats-band stats-band--dark reveal">
            {portfolioStats.map((stat) => (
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

      <section
        className="testimonials-section"
        aria-labelledby="portfolio-testimonials-title"
      >
        <div className="container">
          <h2 className="lined-title" id="portfolio-testimonials-title">
            What My <span className="hl-text">Clients Say</span>
          </h2>
          <p className="lined-sub">
            Words from my valued clients who trusted my work.
          </p>
          <TestimonialSlider items={sliderTestimonials} variant="light" />
        </div>
      </section>

      <CtaBand
        icon="handshake"
        title="Let's Work Together on Your Next Project!"
        subtitle="Turn your ideas into reality with professional solutions."
      />
    </PageShell>
  );
}
