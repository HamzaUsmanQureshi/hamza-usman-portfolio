import { faqItems } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <div className="sec-head reveal" style={{ textAlign: "center" }}>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title">Questions clients ask before ordering</h2>
        </div>

        <div className="faq-list reveal">
          {faqItems.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                {item.question}
                <span className="plus" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="faq-a">{item.answer}</p>
            </details>
          ))}
        </div>

        <div className="faq-cta reveal">
          <span>Have a different question?</span>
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
        </div>
      </div>
    </section>
  );
}
