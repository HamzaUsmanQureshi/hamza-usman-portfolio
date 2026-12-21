"use client";

import { useId, useRef, type MouseEvent } from "react";
import { ArrowUpRight, Close } from "./Icons";

export type ConceptBrief = {
  /** Card label, e.g. "01 / Automation concept" */
  num: string;
  /** Card title, e.g. "Lead workflow automation" */
  title: string;
  /** One or two plain sentences describing what the concept covers. */
  summary: string;
  /** Heading for the step list. */
  stepsTitle: string;
  steps: { name: string; detail: string }[];
  tools: string[];
  /** Subject line used when someone emails about this concept. */
  subject: string;
};

const email = "hamzausmanqureshi0@gmail.com";

function lockPageScroll() {
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  if (scrollbar > 0) {
    document.body.style.paddingRight = `${scrollbar}px`;
  }
}

function unlockPageScroll() {
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
}

type ConceptLinkProps = {
  brief: ConceptBrief;
  className?: string;
};

/**
 * "Explore concept" trigger. Opens a native modal dialog with a short brief
 * for the concept so the link does what its label says.
 */
export default function ConceptLink({ brief, className }: ConceptLinkProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    lockPageScroll();
    dialog.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
  };

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        className={`text-link ${className ?? ""}`.trim()}
        aria-haspopup="dialog"
        onClick={open}
      >
        Explore concept
        <ArrowUpRight />
      </button>

      <dialog
        ref={dialogRef}
        className="concept"
        aria-labelledby={titleId}
        onClose={unlockPageScroll}
        onClick={onBackdropClick}
      >
        <div className="concept__panel">
          <header className="concept__head">
            <div>
              <p className="concept__num">{brief.num}</p>
              <h3 id={titleId} className="concept__title">
                {brief.title}
              </h3>
            </div>
            <button
              type="button"
              className="concept__close"
              aria-label="Close concept brief"
              onClick={close}
            >
              <Close />
            </button>
          </header>

          <p className="concept__summary">{brief.summary}</p>

          <div className="concept__cols">
            <section>
              <h4 className="concept__label">{brief.stepsTitle}</h4>
              <ol className="concept__steps">
                {brief.steps.map((step, index) => (
                  <li className="concept__step" key={step.name}>
                    <span className="concept__step-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="concept__step-name">{step.name}</p>
                      <p className="concept__step-detail">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h4 className="concept__label">Built with</h4>
              <ul className="concept__tools">
                {brief.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <p className="concept__note">
                Concept only. Previews use sample data and do not report client
                results.
              </p>
            </section>
          </div>

          <footer className="concept__foot">
            <a
              className="btn btn--auto"
              href={`mailto:${email}?subject=${encodeURIComponent(brief.subject)}`}
            >
              Email me about this concept
              <ArrowUpRight />
            </a>
          </footer>
        </div>
      </dialog>
    </>
  );
}
