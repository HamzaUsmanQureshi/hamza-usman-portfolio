import { trustPoints } from "@/lib/content";

/**
 * Trust strip — the commitments below are editable in src/lib/content.ts
 * (`trustPoints`). Only list promises Hamza is willing to keep.
 */
export default function TrustStrip() {
  return (
    <div className="chips">
      <div
        className="container chips-in"
        role="list"
        aria-label="Working commitments"
      >
        {trustPoints.map((point) => (
          <span className="chip" role="listitem" key={point}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1BAE5C"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M8.5 12.5l2.5 2.5 4.5-5" />
            </svg>
            {point}
          </span>
        ))}
      </div>
    </div>
  );
}
