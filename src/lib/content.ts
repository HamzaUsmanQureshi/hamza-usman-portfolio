// Shared content for the multi-page portfolio.

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceCards = [
  {
    title: "AI Automation",
    description: "Smart AI agents, workflow automation & custom solutions.",
    icon: "robot",
    href: "/services#ai-automation",
  },
  {
    title: "Website Development",
    description: "Modern, responsive & SEO-friendly websites.",
    icon: "laptopCode",
    href: "/services#web-development",
  },
  {
    title: "App Development",
    description: "Powerful mobile apps for Android & iOS.",
    icon: "mobile",
    href: "/services#app-development",
  },
  {
    title: "Business Automation",
    description: "Automate your operations and save valuable time.",
    icon: "chart",
    href: "/services#business-automation",
  },
] as const;

export const homeProjects = [
  {
    title: "Gym Management Platform",
    subtitle: "Fit-Zone",
    icon: "dumbbell",
    image: "/images/home-project-fit-zone.jpg",
    href: "/portfolio#fit-zone",
  },
  {
    title: "Jamia Faizan-e-Gaziyan",
    subtitle: "Institute Website & System",
    icon: "mosque",
    image: "/images/home-project-jamia.jpg",
    href: "/portfolio#jamia",
  },
  {
    title: "Automation Solution",
    subtitle: "Business Automation",
    icon: "cpu",
    image: "/images/home-project-automation.jpg",
    href: "/portfolio#automation-dashboard",
  },
  {
    title: "Personal Portfolio",
    subtitle: "Responsive Portfolio Website",
    icon: "idCard",
    image: "/images/home-project-portfolio.jpg",
    href: "/portfolio",
  },
] as const;

export const projectFilters = [
  { id: "all", label: "All Projects", icon: "grid" },
  { id: "web", label: "Web Development", icon: "globe" },
  { id: "app", label: "App Development", icon: "mobile" },
  { id: "automation", label: "Automation", icon: "gear" },
  { id: "business", label: "Business Solutions", icon: "briefcaseBox" },
] as const;

export const projects = [
  {
    slug: "jamia",
    title: "Jamia Faizan-e-Gaziyan",
    description:
      "A premium institute website with full management system and Islamic calculators.",
    tags: ["WordPress", "PHP", "MySQL", "UI/UX"],
    filters: ["web"],
    badge: "Website",
    image: "/images/project-jamia.jpg",
    imageAlt:
      "Jamia Faizan-e-Gaziyan website showing the institute building and navigation",
  },
  {
    slug: "fit-zone",
    title: "Fit-Zone Gym Platform",
    description:
      "Complete gym management & member engagement platform with multi-app support.",
    tags: ["Laravel", "React", "PWA", "APIs"],
    filters: ["web", "app"],
    badge: "Web App",
    image: "/images/project-fit-zone.jpg",
    imageAlt:
      "Fit-Zone gym platform landing page with a fitness athlete and membership CTA",
  },
  {
    slug: "student-app",
    title: "Jamia Student App",
    description:
      "A complete student app for attendance, exams, and progress tracking.",
    tags: ["Flutter", "Dart", "Firebase"],
    filters: ["app"],
    badge: "Mobile App",
    image: "/images/project-student-app.jpg",
    imageAlt:
      "Jamia Student App mobile screens showing welcome, attendance and progress",
  },
  {
    slug: "automation-dashboard",
    title: "Business Automation Dashboard",
    description:
      "Smart dashboard with automated reports and workflows for businesses.",
    tags: ["n8n", "Python", "APIs", "Automation"],
    filters: ["automation", "business"],
    badge: "Automation",
    image: "/images/project-dashboard.jpg",
    imageAlt:
      "Business automation dashboard with analytics charts and automated reports",
  },
] as const;

export const processSteps = [
  {
    num: "1",
    title: "Discuss Your Needs",
    description: "Share your idea or requirements",
    icon: "message",
  },
  {
    num: "2",
    title: "Plan & Design",
    description: "Get a tailored solution",
    icon: "gear",
  },
  {
    num: "3",
    title: "Develop & Test",
    description: "Ensure quality & performance",
    icon: "code",
  },
  {
    num: "4",
    title: "Launch & Support",
    description: "Ongoing support for your success",
    icon: "rocket",
  },
] as const;

export const servicesDetail = [
  {
    slug: "ai-automation",
    eyebrow: "AI Automation",
    title: "Intelligent Automation for Maximum Productivity",
    description:
      "Leverage the power of AI to automate repetitive tasks, streamline workflows and boost efficiency.",
    bullets: [
      "AI Agents & Chatbots",
      "Workflow Automation (n8n, Make)",
      "Data Processing & Analysis",
      "Custom AI Solutions",
    ],
    twoCol: false,
    art: "/images/service-ai.jpg",
    artAlt:
      "AI automation illustration with an OpenAI chip connected to chatbots, automations, integrations and smart workflows",
    artSide: "right",
  },
  {
    slug: "web-development",
    eyebrow: "Web Development",
    title: "Modern Websites for Your Business",
    description:
      "Get high-performance, responsive and SEO-friendly websites that make your brand stand out and bring more customers.",
    bullets: [
      "Business Websites",
      "Landing Pages",
      "E-Commerce Stores",
      "Portfolio Websites",
      "Blogs & News Portals",
    ],
    twoCol: true,
    art: "/images/service-web.jpg",
    artAlt:
      "Modern website design on a laptop with WordPress, React and Next.js badges",
    artSide: "left",
  },
  {
    slug: "app-development",
    eyebrow: "App Development",
    title: "Powerful Mobile Apps for Your Ideas",
    description:
      "From concept to launch, I develop feature-rich and user-friendly mobile applications for Android & iOS.",
    bullets: [
      "Android Apps",
      "iOS Apps",
      "Cross-Platform Apps",
      "Business & Utility Apps",
      "Custom App Solutions",
    ],
    twoCol: true,
    art: "/images/service-app.jpg",
    artAlt:
      "Mobile app screens with a student dashboard, Google Play and App Store badges",
    artSide: "right",
  },
  {
    slug: "business-automation",
    eyebrow: "Business Automation",
    title: "Automate Your Business and Save Time",
    description:
      "I help businesses automate their operations — from CRM and reporting to custom dashboards.",
    bullets: [
      "CRM & Business Tools",
      "Reporting & Analytics",
      "Data Management",
      "Custom Dashboards",
    ],
    twoCol: true,
    art: "/images/service-business.jpg",
    artAlt:
      "Business dashboard on a laptop connected to CRM & Sales, Reports & Analytics, Operations and Data Management",
    artSide: "left",
  },
] as const;

export const serviceFeatures = [
  { title: "On-Time Delivery", icon: "rocket" },
  { title: "100% Client Satisfaction", icon: "shieldCheck" },
  { title: "Professional Support", icon: "headset" },
  { title: "Flexible Pricing", icon: "handshake" },
] as const;

export const portfolioStats = [
  { value: "50+", label: "Projects Completed", icon: "check" },
  { value: "100+", label: "Happy Clients", icon: "users" },
  { value: "5+", label: "Years Experience", icon: "globe" },
  { value: "4.9/5", label: "Client Rating", icon: "star" },
] as const;

export const testimonials = [
  {
    name: "Ahmed Raza",
    role: "CEO, Fit-Zone UAE",
    avatar: "/images/avatar-ahmed.jpg",
    quote:
      "Hamza Usman delivered an outstanding platform. Professional, on time and with excellent support!",
    badge: "Fit-Zone Gym Platform",
    badgeIcon: "dumbbell",
  },
  {
    name: "Dr. Asad Mahmood",
    role: "Director, Jamia Faizan-e-Gaziyan",
    avatar: "/images/avatar-asad.jpg",
    quote:
      "A highly skilled developer. The institute management system was exactly what we needed. Highly recommended!",
    badge: "Institute Management System",
    badgeIcon: "graduation",
  },
  {
    name: "Mufti Imran Khan",
    role: "Islamic Scholar",
    avatar: "/images/avatar-imran.jpg",
    quote:
      "Very professional work with deep understanding of our requirements. May Allah bless his efforts.",
    badge: "Islamic Website & Tools",
    badgeIcon: "book",
  },
  {
    name: "Usman Tariq",
    role: "Business Owner",
    avatar: "/images/avatar-usman.jpg",
    quote:
      "Excellent service! The automation solutions saved us time and increased our productivity.",
    badge: "Business Automation",
    badgeIcon: "gear",
  },
  {
    name: "Bilal Ahmed",
    role: "Entrepreneur",
    avatar: "/images/avatar-bilal.jpg",
    quote:
      "Professional approach, great communication and top-notch quality. Will work again!",
    badge: "Website Development",
    badgeIcon: "globe",
  },
  {
    name: "Hafiz Muhammad Ali",
    role: "Islamic Institute",
    avatar: "/images/avatar-hafiz.jpg",
    quote:
      "Outstanding work on our student app. Very cooperative and delivered beyond expectations.",
    badge: "Student Mobile App",
    badgeIcon: "mobile",
  },
] as const;

export const sliderTestimonials = [
  {
    name: "Ahmed Raza",
    role: "CEO, Fit-Zone UAE",
    avatar: "/images/avatar-ahmed.jpg",
    quote:
      "Hamza Usman delivered an outstanding gym management platform. Professional, on time and with excellent support. Highly recommended!",
  },
  {
    name: "Dr. Asad Mahmood",
    role: "Director, Jamia Faizan-e-Gaziyan",
    avatar: "/images/avatar-asad.jpg",
    quote:
      "A highly skilled developer. The institute management system was exactly what we needed. Highly recommended!",
  },
  {
    name: "Mufti Imran Khan",
    role: "Islamic Scholar",
    avatar: "/images/avatar-imran.jpg",
    quote:
      "Very professional work with deep understanding of our requirements. May Allah bless his efforts.",
  },
] as const;

export const clientLogos = [
  { name: "Fit-Zone", sub: "Fitness & Wellness", icon: "dumbbell" },
  { name: "Jamia Faizan-e-Gaziyan", sub: "Islamic Institute", icon: "mosque" },
  { name: "Automation Solution", sub: "Smart Automation", icon: "cpu" },
  { name: "Vesper", sub: "Digitizing", monogram: "V" },
  { name: "AL-Ummah", sub: "Educational Trust", icon: "book" },
  { name: "Global Business Solutions", sub: "Worldwide", icon: "globe" },
] as const;

export const statsTestimonials = [
  { value: "100+", label: "Happy Clients", icon: "handshake" },
  { value: "50+", label: "Projects Delivered", icon: "check" },
  { value: "5+", label: "Years Experience", icon: "trophy" },
  { value: "4.9/5", label: "Client Rating", icon: "star" },
] as const;

export const aboutTimeline = [
  {
    title: "Islamic Education",
    description: "Dars-e-Nizami & Islamic Studies",
    icon: "graduation",
  },
  {
    title: "Technical Skills",
    description: "Web Development, AI & Automation",
    icon: "monitor",
  },
  {
    title: "Professional Experience",
    description: "Delivering Quality Solutions for Clients",
    icon: "rocket",
  },
  {
    title: "My Goal",
    description: "To grow, innovate and serve the community",
    icon: "target",
  },
] as const;

export const techStack = [
  { name: "Python", icon: "/images/icons/python.svg" },
  { name: "Laravel", icon: "/images/icons/laravel.svg" },
  { name: "React", icon: "/images/icons/react.svg" },
  { name: "Next.js", icon: "/images/icons/nextjs.svg" },
  { name: "Flutter", icon: "/images/icons/flutter.svg" },
  { name: "n8n", icon: "/images/icons/n8n.svg" },
  { name: "WordPress", icon: "/images/icons/wordpress.svg" },
  { name: "MySQL", icon: "/images/icons/mysql.svg" },
  { name: "Firebase", icon: "/images/icons/firebase.svg" },
  { name: "APIs", icon: "/images/icons/api.svg" },
] as const;

export const aboutStats = [
  { value: "5+", label: "Years Experience", icon: "briefcase" },
  { value: "50+", label: "Projects Completed", icon: "check" },
  { value: "100+", label: "Happy Clients", icon: "users" },
] as const;

export const approachSteps = [
  { title: "Understand Your Needs", icon: "lightbulb" },
  { title: "Plan & Design the Solution", icon: "code" },
  { title: "Develop & Test with Quality", icon: "monitor" },
  { title: "Deliver & Support Ongoing", icon: "rocket" },
] as const;

export const whyChoose = [
  "Expert in AI Automation & Web Development",
  "On-Time Delivery & Professional Support",
  "Clear Communication & Client Satisfaction",
  "Affordable & Scalable Solutions",
] as const;

export const faqItems = [
  {
    question: "How much does a project cost?",
    answer:
      "Every project is scoped individually. After a short chat you get a fixed quote before any work starts.",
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
] as const;
