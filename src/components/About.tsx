import { ArrowRight } from "./Icons";

const processSteps = [
  { num: "01", title: "Map the work" },
  { num: "02", title: "Agree on scope" },
  { num: "03", title: "Build and test" },
  { num: "04", title: "Refine" },
];

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__top">
          <h2 id="about-title" className="about__title">
            How I work
          </h2>
          <div className="about__copy">
            <p className="about__body">
              {
                "I’m Hamza. I build automations, websites and apps. I start by asking where work gets stuck and what people are doing by hand."
              }
            </p>
            <p className="about__body about__body--strong">
              Then I map the steps, build a version to test and refine it based
              on what people find.
            </p>
          </div>
        </div>

        <hr className="about__rule" />

        <div className="about__process">
          <p className="process__label">FROM FIRST CHAT TO FIRST RELEASE</p>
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
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
