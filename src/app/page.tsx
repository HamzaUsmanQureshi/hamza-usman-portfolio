import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import TestimonialSlider from "@/components/TestimonialSlider";
import { CheckDot, Icon } from "@/components/Icons";
import {
  homeProjects,
  processSteps,
  serviceCards,
  sliderTestimonials,
} from "@/lib/content";
import {
  defaultWhatsappMessage,
  email,
  formatWhatsappNumber,
  location,
  mailtoLink,
  metaDescription,
  whatsappLink,
  whatsappNumber,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Automation Developer & Web App Development Expert",
  description: metaDescription,
  alternates: { canonical: "/" },
};

const aboutChecks = [
  "AI & Automation Solutions",
  "Web & App Development",
  "Problem Solving Mindset",
  "On-Time Delivery",
];

export default function HomePage() {
  const waProps = whatsappNumber
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const phoneText = whatsappNumber
    ? formatWhatsappNumber(whatsappNumber)
    : "+92 310 2526300";

  return (
    <PageShell active="/">
      {/* Hero */}
      <section className="hero hero--home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-dot" aria-hidden="true" />
              Innovation <i aria-hidden="true">•</i> Automation{" "}
              <i aria-hidden="true">•</i> Growth
            </p>
            <h1>Hamza Usman</h1>
            <p className="hero-sub">
              <span className="hl">AI Automation</span> Developer &amp;
              <br />
              <span className="hl">Web &amp; App Development Expert</span>
            </p>
            <p className="hero-lede">
              I help businesses and organizations grow with modern technology —
              from intelligent automation to powerful websites and mobile
              applications.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" href="/contact">
                <Icon name="send" />
                Let&rsquo;s Work Together
                <Icon name="arrowRight" />
              </Link>
              <Link className="btn btn-ghost btn-lg" href="/portfolio">
                <span className="play-dot" aria-hidden="true">
                  <Icon name="play" />
                </span>
                View My Work
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/hero-home.jpg"
              alt="Hamza Usman, AI Automation Developer, with his signature"
              width={504}
              height={373}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* What I Offer */}
      <section className="offer-section" aria-labelledby="offer-title">
        <div className="container">
          <div className="sec-head sec-head--center reveal">
            <p className="kicker">My Services</p>
            <h2 id="offer-title">What I Offer</h2>
            <p className="sec-sub">
              Modern solutions to make your business smarter, faster and more
              efficient.
            </p>
          </div>
          <div className="offer-grid">
            {serviceCards.map((service, index) => (
              <Link
                key={service.title}
                href={service.href}
                className="offer-card reveal"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span className="offer-icon" aria-hidden="true">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="text-link">
                  Learn More <Icon name="arrowRight" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="home-about" aria-labelledby="home-about-title">
        <div className="container home-about-grid">
          <div className="home-about-art reveal">
            <img
              src="/images/about-code.jpg"
              alt="Laptop with Python, React, Next.js, n8n, OpenAI and WordPress logos"
              width={532}
              height={225}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="home-about-copy reveal">
            <p className="kicker">About Me</p>
            <h2 id="home-about-title">Hamza Usman</h2>
            <p>
              I am an experienced AI Automation Developer and Web &amp; App
              Developer, passionate about using technology to solve real-world
              problems. With expertise in modern tools and frameworks, I build
              scalable websites, intelligent automation systems and
              user-friendly applications.
            </p>
            <ul className="checks checks--2 about-checks">
              {aboutChecks.map((item) => (
                <li key={item}>
                  <CheckDot />
                  {item}
                </li>
              ))}
            </ul>
            <Link className="btn btn-primary" href="/about">
              Know More About Me
              <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="projects-home" aria-labelledby="home-projects-title">
        <div className="container">
          <div className="projects-head reveal">
            <div>
              <p className="kicker">My Work</p>
              <h2 id="home-projects-title">Featured Projects</h2>
              <p className="sec-sub">
                Some of my recent projects that showcase my skills and
                dedication.
              </p>
            </div>
            <Link className="btn btn-outline" href="/portfolio">
              View All Projects
              <Icon name="arrowRight" />
            </Link>
          </div>
          <div className="home-projects-grid">
            {homeProjects.map((project, index) => (
              <Link
                key={project.title}
                href={project.href}
                className="home-project reveal"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <span className="home-project-thumb">
                  <img
                    src={project.image}
                    alt=""
                    width={222}
                    height={76}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="home-project-meta">
                  <span className="home-project-icon" aria-hidden="true">
                    <Icon name={project.icon} />
                  </span>
                  <span className="home-project-text">
                    <b>{project.title}</b>
                    <small>{project.subtitle}</small>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="process-section" aria-labelledby="process-title">
        <div className="container process-grid">
          <div className="process-intro reveal">
            <p className="kicker">My Process</p>
            <h2 id="process-title">How I Work</h2>
            <p>A simple and effective process to turn your idea into reality.</p>
          </div>
          <ol className="process-steps">
            {processSteps.map((step, index) => (
              <li
                key={step.num}
                className="process-step reveal"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="step-top">
                  <span className="step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <span className="step-icon" aria-hidden="true">
                    <Icon name={step.icon} />
                  </span>
                </div>
                <b>{step.title}</b>
                <small>{step.description}</small>
                {index < processSteps.length - 1 ? (
                  <span className="step-arrow" aria-hidden="true">
                    <Icon name="arrowRight" />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="home-testimonials"
        aria-labelledby="home-testimonials-title"
      >
        <div className="container">
          <div className="home-testimonials-head reveal">
            <p className="kicker kicker--light">Testimonials</p>
            <h2 id="home-testimonials-title">What Clients Say</h2>
            <p className="home-testimonials-sub">
              Trusted by businesses, institutes and individuals worldwide.
            </p>
          </div>
          <div className="home-testimonials-slider reveal">
            <TestimonialSlider items={sliderTestimonials} variant="dark" />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="container home-contact-inner">
          <div className="home-contact-main reveal">
            <span className="home-contact-icon" aria-hidden="true">
              <Icon name="send" />
            </span>
            <div>
              <h2 id="home-contact-title">
                Let&rsquo;s Build Something Great Together
              </h2>
              <p>Get in touch for your project, quotation or any query.</p>
            </div>
            <Link className="btn btn-white" href="/contact">
              Contact Me
              <Icon name="arrowRight" />
            </Link>
          </div>
          <ul className="home-contact-list reveal">
            <li>
              <Icon name="mail" />
              <a href={mailtoLink("Project enquiry")}>{email}</a>
            </li>
            <li>
              <Icon name="phone" />
              <a href={whatsappLink(defaultWhatsappMessage)} {...waProps}>
                {phoneText}
              </a>
            </li>
            <li>
              <Icon name="pin" />
              <span>{location || "Pakistan & Worldwide"}</span>
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
