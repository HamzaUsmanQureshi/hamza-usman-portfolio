import Image from "next/image";
import { Fragment } from "react";
import { projects } from "@/lib/content";
import { mailtoLink } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

export default function Work() {
  const [featured, ...cards] = projects;

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <p className="eyebrow">PORTFOLIO</p>
          <h2 id="work-title">What I build</h2>
          <p className="work__intro">
            Three working demos, built end to end by me. Pick the one closest to
            your business — I will build your version.
          </p>
        </div>

        <div className="work__list">
          <article className="case-feature" aria-labelledby="case-lead-title">
            <div className="case-feature__visual">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={featured.image.width}
                height={featured.image.height}
                sizes="(max-width: 900px) 100vw, 700px"
                className="case-feature__img"
              />
            </div>

            <div className="case-feature__body">
              <p className="case-feature__num">{featured.num}</p>
              <h3 className="case-feature__title" id="case-lead-title">
                {featured.title}
              </h3>
              <p className="case-feature__desc">{featured.description}</p>
              <p className="case-feature__meta">
                {featured.tags.map((tag, index) => (
                  <Fragment key={tag}>
                    <span>{tag}</span>
                    {index < featured.tags.length - 1 && (
                      <span aria-hidden="true">·</span>
                    )}
                  </Fragment>
                ))}
              </p>
              <div className="case-feature__cta">
                <a
                  className="btn btn--card"
                  href={mailtoLink(featured.subject)}
                >
                  Build this for my business
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </article>

          <div className="case-grid">
            {cards.map((item) => (
              <article
                className="case-card"
                key={item.id}
                aria-labelledby={`case-${item.id}-title`}
              >
                <div className="case-card__media">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(max-width: 760px) 100vw, (max-width: 1268px) 46vw, 560px"
                    className="case-card__img"
                  />
                </div>
                <div className="case-card__body">
                  <p className="case-card__num">{item.num}</p>
                  <h3
                    className="case-card__title"
                    id={`case-${item.id}-title`}
                  >
                    {item.title}
                  </h3>
                  <p className="case-card__desc">{item.description}</p>
                  <p className="case-card__meta">
                    {item.tags.map((tag, index) => (
                      <Fragment key={tag}>
                        <span>{tag}</span>
                        {index < item.tags.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </Fragment>
                    ))}
                  </p>
                  <div className="case-card__cta">
                    <a
                      className="btn btn--card"
                      href={mailtoLink(item.subject)}
                    >
                      Build this for my business
                      <ArrowUpRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="work__note">
            These are self-initiated demo builds with sample data. Ask me for a
            walkthrough and references for live client work.
          </p>
        </div>
      </div>
    </section>
  );
}
