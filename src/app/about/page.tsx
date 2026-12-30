import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import CtaBand from "@/components/CtaBand";
import TestimonialSlider from "@/components/TestimonialSlider";
import { CheckDot, Icon } from "@/components/Icons";
import {
  aboutStats,
  aboutTimeline,
  approachSteps,
  sliderTestimonials,
  techStack,
  whyChoose,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Hamza Usman, AI Automation & Web App Developer",
  description:
    "Learn about Hamza Usman: Islamic scholar and developer with 5+ years of experience building AI automation, websites, mobile apps and business solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell active="/about">
      <section className="hero hero--about">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-icon" aria-hidden="true">
                <Icon name="user" />
              </span>
              About Me
            </p>
            <h1>
              Hi, I&rsquo;m <span className="hl">Hamza Usman</span>
            </h1>
            <p className="hero-sub hero-sub--sm">
              AI Automation Developer &amp;
              <br />
              Web App Development Expert
            </p>
            <p className="hero-lede">
              I am a passionate developer and Islamic scholar, dedicated to
              using modern technology to solve real-world problems and help
              businesses grow through smart automation and innovative web
              solutions.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" href="/contact">
                <Icon name="send" />
                Let&rsquo;s Work Together
                <Icon name="arrowRight" />
              </Link>
              <a
                className="btn btn-ghost btn-lg"
                href="/Hamza-Usman-CV.pdf"
                download="Hamza-Usman-CV.pdf"
              >
                <Icon name="download" />
                Download CV
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/hero-about.jpg"
              alt="Portrait of Hamza Usman with his signature"
              width={504}
              height={354}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="about-main" aria-label="Journey, skills and approach">
        <div className="container">
          <div className="about-panel reveal">
            <div className="about-col about-col--journey">
              <p className="bar-title">My Professional Journey</p>
              <h2>From Passion to Professional Excellence</h2>
              <p className="about-text">
                My journey started with a passion for technology and Islamic
                knowledge. Over the years, I have developed skills in AI, web
                development, and automation, helping clients achieve their goals
                with modern solutions.
              </p>
              <div className="timeline">
                {aboutTimeline.map((item) => (
                  <div className="timeline-item" key={item.title}>
                    <span className="timeline-marker" aria-hidden="true">
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <b>{item.title}</b>
                      <span>{item.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-col about-col--skills">
              <p className="bar-title">My Skills</p>
              <p className="bar-sub">Tools &amp; Technologies I Work With</p>
              <div className="tech-grid">
                {techStack.map((tech) => (
                  <div className="tech-tile" key={tech.name}>
                    <img
                      src={tech.icon}
                      alt=""
                      width={30}
                      height={30}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>

              <p className="bar-title bar-title--mt">My Experience</p>
              <p className="bar-sub">
                Years of Experience in Development &amp; Automation
              </p>
              <div className="about-stats">
                {aboutStats.map((stat) => (
                  <div className="about-stat" key={stat.label}>
                    <span className="about-stat-icon" aria-hidden="true">
                      <Icon name={stat.icon} />
                    </span>
                    <b>{stat.value}</b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="approach-panel reveal">
            <div className="approach-main">
              <p className="bar-title">My Approach</p>
              <h2>How I Work</h2>
              <p className="about-text">
                I believe in clear communication, quality work, and on-time
                delivery.
              </p>
              <div className="approach-steps">
                {approachSteps.map((step, index) => (
                  <div className="approach-step" key={step.title}>
                    <span className="approach-icon" aria-hidden="true">
                      <Icon name={step.icon} />
                    </span>
                    <b>{step.title}</b>
                    {index < approachSteps.length - 1 ? (
                      <span className="approach-arrow" aria-hidden="true">
                        <Icon name="arrowRight" />
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
            <div className="approach-why">
              <h3>Why Choose Me?</h3>
              <ul className="checks">
                {whyChoose.map((item) => (
                  <li key={item}>
                    <CheckDot />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-testimonials"
        aria-labelledby="about-testimonials-title"
      >
        <div className="about-testimonials-art" aria-hidden="true">
          <img
            src="/images/about-slider-art.jpg"
            alt=""
            width={250}
            height={214}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="container about-testimonials-inner">
          <div className="about-testimonials-main">
            <h2
              className="lined-title lined-title--light"
              id="about-testimonials-title"
            >
              What Clients Say
            </h2>
            <p className="about-testimonials-sub">
              Trusted by Businesses, Institutes and Individuals
            </p>
            <TestimonialSlider items={sliderTestimonials} variant="dark" />
          </div>
        </div>
      </section>

      <CtaBand
        variant="blue"
        icon="handshake"
        title="Let's Build Something Great Together"
        subtitle="Get in touch for your project, quotation or any query."
      />
    </PageShell>
  );
}
