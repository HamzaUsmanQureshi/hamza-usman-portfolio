import Image from "next/image";
import { projects } from "@/lib/content";

const arrow = (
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
);

function visualClass(id: string) {
  if (id === "commerce") return "case-visual v-commerce";
  if (id === "institute") return "case-visual v-institute";
  return "case-visual";
}

export default function Work() {
  const [featured, ...cards] = projects;

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className="sec-head reveal">
          <p className="eyebrow">Portfolio</p>
          <h2 id="work-title">What I build</h2>
          <p className="lede">
            Three working demos, built end to end by me. Pick the one closest
            to your business — I will build your version.
          </p>
        </div>

        <article className="case reveal" aria-labelledby="case-lead-title">
          <div className="case-hero">
            <div className={visualClass(featured.id)}>
              <div className="ratio">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  width={featured.image.width}
                  height={featured.image.height}
                  sizes="(max-width: 920px) 100vw, 600px"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="case-body">
              <p className="case-num">{featured.num}</p>
              <h3 id="case-lead-title">{featured.title}</h3>
              <p>{featured.description}</p>
              <div className="tags" aria-label="Project focus">
                {featured.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a className="btn btn-primary" href="#contact">
                Build this for my business
                {arrow}
              </a>
            </div>
          </div>
        </article>

        <div className="case-split">
          {cards.map((item) => (
            <article
              className="case reveal"
              key={item.id}
              aria-labelledby={`case-${item.id}-title`}
            >
              <div className={visualClass(item.id)}>
                <div className="ratio">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(max-width: 920px) 100vw, 560px"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="case-body">
                <p className="case-num">{item.num}</p>
                <h3 id={`case-${item.id}-title`}>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tags" aria-label="Project focus">
                  {item.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="btn btn-primary" href="#contact">
                  Build this for my business
                  {arrow}
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="work-note reveal">
          These are self-initiated demo builds with sample data. Ask me for a
          walkthrough and references for live client work.
        </p>
      </div>
    </section>
  );
}
