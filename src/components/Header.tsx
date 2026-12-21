import { ArrowUpRight } from "./Icons";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#top" aria-label="Hamza Usman — back to top">
          <span className="brand__mark">HU.</span>
          <span className="brand__text">
            <span className="brand__name">HAMZA USMAN</span>
            <span className="brand__role">
              AUTOMATION&nbsp;&nbsp;/&nbsp;&nbsp;DIGITAL PRODUCTS
            </span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <p className="availability">
            <span className="availability__dot" aria-hidden="true" />
            AVAILABLE FOR PROJECTS
          </p>

          <a className="btn btn--sm" href="#contact">
            {"Let's talk"}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  );
}
