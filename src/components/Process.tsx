import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section
      id="process"
      className="process-section"
      aria-labelledby="process-title"
    >
      <div className="container">
        <p className="process__label" data-reveal>
          FROM FIRST CHAT TO FIRST RELEASE
        </p>
        <h2 id="process-title" className="process__title" data-reveal>
          How I work
        </h2>

        <ol className="process" data-reveal-group>
          {processSteps.map((step) => (
            <li className="step" key={step.num} data-reveal>
              <span className="step__num">{step.num}</span>
              <div className="step__head">
                <h3 className="step__title">{step.title}</h3>
              </div>
              <p className="step__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
