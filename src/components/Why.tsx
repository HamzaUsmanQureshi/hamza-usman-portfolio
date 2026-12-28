import { whyPoints } from "@/lib/content";
import { CheckIcon } from "./Icons";

export default function Why() {
  return (
    <section id="about" className="why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__grid">
          <div className="why__head" data-reveal>
            <p className="eyebrow">ABOUT</p>
            <h2 id="why-title" className="why__title">
              Why work with me
            </h2>
          </div>

          <ul className="why__list" data-reveal-group>
            {whyPoints.map((point) => (
              <li className="why__item" key={point} data-reveal>
                <span className="why__check" aria-hidden="true">
                  <CheckIcon size={12} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
