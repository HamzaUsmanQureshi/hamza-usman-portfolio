import { processSteps } from "@/lib/content";
import { ArrowRight } from "./Icons";

export default function Process() {
  return (
    <section id="process" className="process-section" aria-labelledby="process-title">
      <div className="container">
        <p className="process__label">FROM FIRST CHAT TO FIRST RELEASE</p>
        <h2 id="process-title" className="process__title">
          How I work
        </h2>

        <ol className="process">
          {processSteps.map((step, i) => (
            <li className="step" key={step.num}>
              <span className="step__num">{step.num}</span>
              <div className="step__head">
                <h3 className="step__title">{step.title}</h3>
                {i < processSteps.length - 1 && (
                  <ArrowRight className="step__arrow" size={18} />
                )}
              </div>
              <p className="step__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
