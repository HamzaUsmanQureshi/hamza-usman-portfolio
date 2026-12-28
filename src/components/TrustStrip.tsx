import { trustPoints } from "@/lib/content";
import { CheckCircleIcon } from "./Icons";

/**
 * Trust strip — the commitments below are editable in src/lib/content.ts
 * (`trustPoints`). Only list promises Hamza is willing to keep.
 */
export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Working commitments">
      <div className="container">
        <ul className="trust-strip__list" data-reveal-group>
          {trustPoints.map((point) => (
            <li className="trust-strip__item" key={point} data-reveal>
              <CheckCircleIcon className="trust-strip__icon" size={18} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
