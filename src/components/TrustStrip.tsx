import { trustPoints } from "@/lib/content";

/**
 * Trust strip — the commitments below are editable in src/lib/content.ts
 * (`trustPoints`). Only list promises Hamza is willing to keep.
 */
export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Working commitments">
      <div className="container">
        <ul className="trust-strip__list">
          {trustPoints.map((point) => (
            <li className="trust-strip__item" key={point}>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
