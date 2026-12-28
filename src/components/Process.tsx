import { processSteps } from "@/lib/content";

export default function Process() {
  return (
    <section
      id="process"
      className="section"
      aria-labelledby="process-title"
    >
      <div className="container">
        <div className="sec-head reveal">
          <p className="eyebrow">From first chat to first release</p>
          <h2 id="process-title">How I work</h2>
        </div>

        <div className="steps">
          {processSteps.map((step) => (
            <div className="step reveal" key={step.num}>
              <span className="step-n">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
