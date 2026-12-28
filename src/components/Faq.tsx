import { faqItems } from "@/lib/content";
import { ArrowUpRight } from "./Icons";

export default function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq__head" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="faq__title">
            Questions clients ask before ordering
          </h2>
        </div>

        <div className="faq__list" data-reveal-group>
          {faqItems.map((item) => (
            <details className="faq__item" key={item.question} data-reveal>
              <summary className="faq__summary">
                <h3 className="faq__q">{item.question}</h3>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="faq__cta" data-reveal>
          <p className="faq__cta-text">Have a different question?</p>
          <a className="btn btn--sm" href="#contact">
            Start a project
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
