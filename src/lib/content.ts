// Shared page content — used by the sections and by the JSON-LD structured data.

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
] as const;

// Editable commitments. Only list promises Hamza is willing to keep.
export const trustPoints = [
  "Clear fixed quotes",
  "Weekly progress updates",
  "You own the code",
  "Replies within 24 hours",
] as const;

export const projects = [
  {
    id: "lead-workflow",
    num: "01 / AUTOMATION DEMO",
    title: "Lead workflow automation",
    description:
      "Never lose an enquiry again. Enquiries from your form, inbox or WhatsApp are captured, qualified, routed to the right person and followed up automatically.",
    tags: ["Process design", "Integrations", "AI"],
    subject: "Lead workflow automation",
    image: {
      src: "/demos/lead-workflow-automation.png",
      width: 1400,
      height: 778,
      alt: "Lead workflow automation dashboard demo — capture, qualify, route, follow up",
    },
  },
  {
    id: "commerce",
    num: "02 / STOREFRONT DEMO",
    title: "Commerce website",
    description:
      "An online store that makes ordering easy: a clean catalogue, product pages that answer real questions, and a checkout with no extra steps — so more visitors become orders.",
    tags: ["UI design", "Responsive development"],
    subject: "Commerce website",
    image: {
      src: "/demos/commerce-website.png",
      width: 1112,
      height: 560,
      alt: "Commerce website demo — Form Goods storefront with a clean catalogue and product tiles",
    },
  },
  {
    id: "institute",
    num: "03 / DASHBOARD DEMO",
    title: "Institute management",
    description:
      "Run your school or institute from one dashboard: student and teacher records, attendance, exams and fee tracking — searchable, backed up, role-based.",
    tags: ["Product thinking", "Dashboard", "UX"],
    subject: "Institute management",
    image: {
      src: "/demos/institute-management.png",
      width: 1112,
      height: 560,
      alt: "Institute management dashboard demo — student and teacher records, attendance, exams and fees",
    },
  },
] as const;

export const services = [
  {
    num: "01",
    title: "Automation & AI agents",
    tags: "AI agents, workflow automation, API integrations, CRM",
    description:
      "Connect the tools you already use so enquiries are captured, routed and followed up without manual work.",
  },
  {
    num: "02",
    title: "Websites & e-commerce",
    tags: "Business websites, online stores, landing pages",
    description:
      "Fast, mobile-first websites designed to turn visitors into enquiries — not just to look good.",
  },
  {
    num: "03",
    title: "Web apps & dashboards",
    tags: "Internal tools, admin dashboards, mobile apps",
    description:
      "Custom systems for records, attendance, exams, fees, bookings and reports — searchable, role-based and backed up.",
  },
  {
    num: "04",
    title: "Integrations & clean-ups",
    tags: "API integrations, Sheets/CRM sync, data clean-up",
    description:
      "Already have tools that do not talk to each other? I connect them and remove the copy-paste work.",
  },
] as const;

export const processSteps = [
  {
    num: "01",
    title: "Map the work",
    description:
      "We talk about where work gets stuck and what your team still does by hand.",
  },
  {
    num: "02",
    title: "Agree on scope",
    description:
      "You get a clear scope, timeline and a fixed quote — no surprises later.",
  },
  {
    num: "03",
    title: "Build and test",
    description:
      "You get a working version fast and test it against your real work.",
  },
  {
    num: "04",
    title: "Refine & hand over",
    description:
      "We refine based on your feedback. You own the code, with documentation and a handover call.",
  },
] as const;

export const whyPoints = [
  "Fixed quote before any work starts",
  "Weekly progress updates in plain language",
  "You own everything I build — code, data, accounts",
  "Documentation and handover included, not billed extra",
  "I reply within 24 hours — usually faster",
] as const;

// Answers are shared with the FAQPage JSON-LD — keep UI and schema in sync.
// Confirm the timelines in the second answer before publishing.
export const faqItems = [
  {
    question: "How much does a project cost?",
    answer:
      "Every project is scoped individually. After a short chat you get a fixed quote before any work starts. Small automations cost less than full builds, and you always approve the number first.",
  },
  {
    question: "How long does it take?",
    answer:
      "A simple automation or landing page usually takes about a week. Full websites, dashboards or stores typically take 2–4 weeks depending on scope.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. I work remotely over email, WhatsApp and video calls, and schedule updates around your timezone.",
  },
  {
    question: "Who owns the code and data?",
    answer:
      "You do. At handover you get the repository, credentials and documentation — everything is in your name.",
  },
  {
    question: "Can you work with my existing tools or CRM?",
    answer:
      "Yes. I integrate with the tools you already use — forms, inboxes, WhatsApp, spreadsheets, CRMs and payment providers.",
  },
  {
    question: "What if I do not know exactly what I need?",
    answer:
      "That is normal. Tell me where work gets stuck or what you want the business to achieve, and I will suggest the smallest build that fixes it.",
  },
] as const;
