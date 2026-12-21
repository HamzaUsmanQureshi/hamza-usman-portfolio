import { Fragment, type ReactNode } from "react";
import ConceptLink, { type ConceptBrief } from "./ConceptLink";
import { ArrowRight } from "./Icons";

const workflowSteps = [
  { index: "01", name: "Capture", status: "ENQUIRY" },
  { index: "02", name: "Qualify", status: "CHECK FIT" },
  { index: "03", name: "Route", status: "ASSIGN OWNER" },
  { index: "04", name: "Follow up", status: "SEND REPLY" },
];

function BrowserChrome() {
  return (
    <div className="chrome">
      <span className="chrome__dot chrome__dot--red" />
      <span className="chrome__dot chrome__dot--amber" />
      <span className="chrome__dot chrome__dot--green" />
      <span className="chrome__bar" />
    </div>
  );
}

function StorePreview() {
  return (
    <div
      className="preview preview--store"
      role="img"
      aria-label="Storefront concept preview for Form Goods with the headline Objects for everyday living and two product tiles."
    >
      <BrowserChrome />
      <p className="store-label">FORM / GOODS</p>
      <p className="store-title">
        Objects for
        <br />
        everyday living.
      </p>
      <div className="store-products">
        <span className="store-product store-product--one" />
        <span className="store-product store-product--two" />
      </div>
    </div>
  );
}

const chartBars = [14, 23, 32, 41, 14, 23, 32, 41];

function DashboardPreview() {
  return (
    <div
      className="preview preview--dash"
      role="img"
      aria-label="Institute management dashboard preview for Campus showing 1,248 students, 42 teachers, 92 percent attendance and a monthly overview bar chart."
    >
      <BrowserChrome />
      <div className="dash-sidebar">
        <span className="dash-sidebar__logo">CAMPUS</span>
        <span className="dash-sidebar__item dash-sidebar__item--active" />
        <span className="dash-sidebar__item" />
        <span className="dash-sidebar__item" />
        <span className="dash-sidebar__item" />
        <span className="dash-sidebar__item" />
      </div>
      <div className="dash-main">
        <p className="dash-main__title">Institute overview</p>
        <div className="dash-metrics">
          <div className="dash-metric">
            <p className="dash-metric__value">1,248</p>
            <p className="dash-metric__label">Students</p>
          </div>
          <div className="dash-metric">
            <p className="dash-metric__value">42</p>
            <p className="dash-metric__label">Teachers</p>
          </div>
          <div className="dash-metric">
            <p className="dash-metric__value">92%</p>
            <p className="dash-metric__label">Attendance</p>
          </div>
        </div>
        <div className="dash-chart">
          <p className="dash-chart__title">Monthly overview</p>
          <div className="dash-chart__bars">
            {chartBars.map((height, i) => (
              <span
                key={i}
                className={
                  i === chartBars.length - 1
                    ? "dash-chart__bar dash-chart__bar--active"
                    : "dash-chart__bar"
                }
                style={{ height }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const leadWorkflowBrief: ConceptBrief = {
  num: "01 / Automation concept",
  title: "Lead workflow automation",
  summary:
    "New enquiries get checked, assigned to the right person and followed up without anyone copying details between tools.",
  stepsTitle: "How an enquiry moves",
  steps: [
    {
      name: "Capture",
      detail:
        "A form, inbox or message creates a lead and records where it came from.",
    },
    {
      name: "Qualify",
      detail:
        "Rules or an AI check sort real enquiries from noise before anyone replies.",
    },
    {
      name: "Route",
      detail:
        "The lead goes to the right person with the context they need to respond.",
    },
    {
      name: "Follow up",
      detail:
        "A reply and a reminder go out on time, and the next step is logged.",
    },
  ],
  tools: [
    "Enquiry forms and shared inboxes",
    "CRM integration",
    "Automation workflow",
    "AI qualification checks",
  ],
  subject: "Lead workflow automation concept",
};

type CaseCard = {
  num: string;
  title: string;
  description: string;
  meta: string[];
  preview: ReactNode;
  brief: ConceptBrief;
};

const cases: CaseCard[] = [
  {
    num: "02 / STOREFRONT CONCEPT",
    title: "Commerce website",
    description:
      "A storefront designed around two tasks: comparing products and placing an order.",
    meta: ["UI design", "Responsive development"],
    preview: <StorePreview />,
    brief: {
      num: "02 / Storefront concept",
      title: "Commerce website",
      summary:
        "A small online store built so people can compare products quickly and place an order without extra steps.",
      stepsTitle: "What the storefront does",
      steps: [
        {
          name: "Browse",
          detail:
            "Products sit in a short catalogue grouped the way customers shop.",
        },
        {
          name: "Compare",
          detail:
            "Each card shows the details that matter: size, price and materials.",
        },
        {
          name: "Choose",
          detail:
            "A product page answers common questions and leads straight to the cart.",
        },
        {
          name: "Order",
          detail:
            "Checkout covers delivery details, payment and a confirmation email.",
        },
      ],
      tools: [
        "Responsive front-end",
        "Product catalogue",
        "Cart and checkout",
        "Order confirmation emails",
      ],
      subject: "Commerce website concept",
    },
  },
  {
    num: "03 / DASHBOARD CONCEPT",
    title: "Institute management",
    description:
      "One dashboard for student and teacher records, exams and fee tracking.",
    meta: ["Product thinking", "Dashboard", "UX"],
    preview: <DashboardPreview />,
    brief: {
      num: "03 / Dashboard concept",
      title: "Institute management",
      summary:
        "One dashboard for a school or institute to keep student, teacher, exam and fee records in order.",
      stepsTitle: "What the dashboard covers",
      steps: [
        {
          name: "Records",
          detail:
            "Student and teacher profiles live in one searchable place.",
        },
        {
          name: "Attendance",
          detail:
            "Daily attendance rolls up into a month-by-month view.",
        },
        {
          name: "Exams",
          detail:
            "Marks are entered once and turned into results for the right classes.",
        },
        {
          name: "Fees",
          detail:
            "Invoices, payments and reminders are tracked in the same place.",
        },
      ],
      tools: [
        "Role-based web app",
        "Records database",
        "Attendance and exams",
        "Fee tracking and reports",
      ],
      subject: "Institute management dashboard concept",
    },
  },
];

export default function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__head">
          <p className="eyebrow">PORTFOLIO</p>
          <h2 id="work-title">Project examples</h2>
          <p className="work__intro">
            Three concepts: a lead workflow, an online store and a school admin
            dashboard.
          </p>
        </div>

        <div className="work__list">
          <article className="case-feature" aria-labelledby="case-lead-title">
            <div className="case-feature__visual">
              <p className="case-feature__visual-label">HOW AN ENQUIRY MOVES</p>
              <div className="workflow">
                {workflowSteps.map((step, i) => (
                  <Fragment key={step.index}>
                    <div className="wf-node">
                      <span className="wf-node__index">{step.index}</span>
                      <span className="wf-node__name">{step.name}</span>
                      <span className="wf-node__status">{step.status}</span>
                    </div>
                    {i < workflowSteps.length - 1 && (
                      <span className="workflow__arrow" aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            <div className="case-feature__body">
              <p className="case-feature__num">01 / AUTOMATION CONCEPT</p>
              <h3 className="case-feature__title" id="case-lead-title">
                Lead workflow
                <br />
                automation
              </h3>
              <p className="case-feature__desc">
                Capture new enquiries, check which are a fit, assign them to the
                right person and trigger a follow-up.
              </p>
              <p className="case-feature__meta">
                <span>Process design</span>
                <span aria-hidden="true">·</span>
                <span>Integrations</span>
                <span aria-hidden="true">·</span>
                <span>AI</span>
              </p>
              <ConceptLink
                brief={leadWorkflowBrief}
                className="case-feature__link"
              />
            </div>
          </article>

          <div className="case-grid">
            {cases.map((item) => (
              <article
                className="case-card"
                key={item.num}
                aria-label={item.title}
              >
                {item.preview}
                <div className="case-card__body">
                  <p className="case-card__num">{item.num}</p>
                  <h3 className="case-card__title">{item.title}</h3>
                  <p className="case-card__desc">{item.description}</p>
                  <p className="case-card__meta">
                    {item.meta.map((tag, index) => (
                      <Fragment key={tag}>
                        <span>{tag}</span>
                        {index < item.meta.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </Fragment>
                    ))}
                  </p>
                  <ConceptLink brief={item.brief} className="case-card__link" />
                </div>
              </article>
            ))}
          </div>

          <p className="work__note">
            These previews use sample data; they do not report client results.
          </p>
        </div>
      </div>
    </section>
  );
}
