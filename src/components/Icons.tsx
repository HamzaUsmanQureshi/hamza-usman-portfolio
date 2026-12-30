import type { CSSProperties, ReactNode } from "react";

type IconName =
  | "menu"
  | "close"
  | "arrowRight"
  | "arrowUpRight"
  | "arrowDown"
  | "chevronLeft"
  | "chevronRight"
  | "chevronDown"
  | "play"
  | "check"
  | "star"
  | "quote"
  | "mail"
  | "phone"
  | "pin"
  | "clock"
  | "send"
  | "whatsapp"
  | "robot"
  | "laptopCode"
  | "mobile"
  | "chart"
  | "globe"
  | "gear"
  | "code"
  | "shieldCheck"
  | "headset"
  | "handshake"
  | "target"
  | "rocket"
  | "lightbulb"
  | "monitor"
  | "layers"
  | "users"
  | "trophy"
  | "briefcase"
  | "facebook"
  | "instagram"
  | "linkedin"
  | "download"
  | "cpu"
  | "message"
  | "bolt"
  | "grid"
  | "briefcaseBox"
  | "user"
  | "graduation"
  | "book"
  | "dumbbell"
  | "mosque"
  | "folder"
  | "idCard"
  | "map";

const strokeIcons: Partial<Record<IconName, ReactNode>> = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrowRight: <path d="M4 12h15m-6-6 6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
  arrowDown: <path d="M12 4v15m-6-6 6 6 6-6" />,
  chevronLeft: <path d="m14 6-6 6 6 6" />,
  chevronRight: <path d="m10 6 6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  star: (
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
  ),
  quote: (
    <path d="M9.5 7C6.5 8.2 5 10.4 5 13.4V18h5v-5H7.4c.1-1.5.8-2.5 2.1-3V7Zm9 0c-3 1.2-4.5 3.4-4.5 6.4V18h5v-5h-2.6c.1-1.5.8-2.5 2.1-3V7Z" />
  ),
  mail: <path d="M4 6h16v12H4V6Zm0 1 8 6 8-6" />,
  phone: (
    <path d="M6.5 4h3l1.5 4-2 1.3a12 12 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
  ),
  pin: (
    <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Zm0-8.2a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z" />
  ),
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3.2 2" />,
  send: <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8.5L2 8.5 21 3Z" />,
  robot: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4v4M9 5.5h6M9 13h.01M15 13h.01M9.5 16h5M3 12v3M21 12v3" />
    </>
  ),
  laptopCode: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 19h20M9.5 9 7 11l2.5 2M14.5 9 17 11l-2.5 2" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
  shieldCheck: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.4 3 8 7.5 9.5 4.5-1.5 7.5-5.1 7.5-9.5V6L12 3Z" />
      <path d="m8.5 12 2.4 2.4 4.6-4.8" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="2" />
      <rect x="17" y="13" width="4" height="6" rx="2" />
      <path d="M19 19a3 3 0 0 1-3 2h-3" />
    </>
  ),
  handshake: (
    <path d="m3 11 4-4 4 3 3-3 4 4 3-1-2 5-5 4-3-2-3 2-5-4-2-5 2 1Zm7 2 2 1.5 2-1.5M8 10l3 2m5-2-3 2" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" />
      <path d="m14 10 6-6m-4 0h4v4" />
    </>
  ),
  rocket: (
    <path d="M14.5 4.5C17 2.8 20 3 20 3s.2 3-1.5 5.5L14 14l-4-4 4.5-5.5ZM10 10l-4.5 1.5L4 15l4-.5M14 14l-1.5 4.5L9 20l.5-4M7 17c-2 .5-3 3-3 3s2.5-1 3-3Z" />
  ),
  lightbulb: (
    <path d="M9 18h6M10 21h4M8.5 15.5a6 6 0 1 1 7 0c-.8.6-1.5 1.4-1.5 2.5h-4c0-1.1-.7-1.9-1.5-2.5Z" />
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c.3-3.4 2.7-5.2 6-5.2s5.7 1.8 6 5.2M16 5.2a3 3 0 0 1 0 5.8M17.5 15c2 .5 3.2 2.2 3.5 5" />
    </>
  ),
  trophy: (
    <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Zm0 1.5H4.5V8a3.5 3.5 0 0 0 3.5 3.5m8-6h3.5V8A3.5 3.5 0 0 1 16 11.5M12 12.5V17m-3.5 3h7l-1-3h-5l-1 3Z" />
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12c5.5 2.4 12.5 2.4 18 0" />
    </>
  ),
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 20h16" />,
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.5V6m6-3.5V6M9 18v3.5M15 18v3.5M2.5 9H6m-3.5 6H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  message: <path d="M4 5h16v11H9l-5 4V5Zm4 4h8m-8 3h5" />,
  bolt: <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />,
  grid: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </>
  ),
  briefcaseBox: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 7V5h6v2M9 12h6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21c.5-4 3.5-6.2 7.5-6.2s7 2.2 7.5 6.2" />
    </>
  ),
  graduation: (
    <>
      <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
      <path d="M6.5 11.3V16c2.9 2.3 8.1 2.3 11 0v-4.7M21.5 9v6" />
    </>
  ),
  book: <path d="M4 5.5c2.8-.8 5.3-.3 8 1.4 2.7-1.7 5.2-2.2 8-1.4V19c-2.8-.8-5.3-.3-8 1.4-2.7-1.7-5.2-2.2-8-1.4V5.5ZM12 7v13.4" />,
  dumbbell: <path d="M6.5 8v8M3.5 9.5v5M17.5 8v8M20.5 9.5v5M6.5 12h11" />,
  mosque: (
    <>
      <path d="M5 21V12c0-2.5 2-4 7-7 5 3 7 4.5 7 7v9H5Z" />
      <path d="M12 2v3M10 21v-4a2 2 0 0 1 4 0v4M4 21h16M8 5v2m8-2v2" />
    </>
  ),
  folder: <path d="M3 6h7l2 2h9v11H3V6Zm0 5h18" />,
  idCard: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="11" r="2" />
      <path d="M5.5 16c.4-1.7 1.4-2.5 3-2.5s2.6.8 3 2.5M13.5 10h4.5m-4.5 3.5H18" />
    </>
  ),
  map: <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" />,
};

const fillIcons: Partial<Record<IconName, ReactNode>> = {
  whatsapp: (
    <>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24Zm-4.52 2.7c-.17 0-.44.06-.67.31-.23.25-.89.87-.89 2.12 0 1.25.91 2.46 1.03 2.63.13.17 1.79 2.73 4.33 3.73 2.14.84 2.57.67 3.04.63.46-.04 1.5-.61 1.71-1.21.21-.59.21-1.1.15-1.21-.07-.1-.23-.17-.48-.29-.25-.13-1.5-.74-1.73-.83-.23-.08-.4-.12-.56.13-.17.25-.65.83-.8 1-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43Z" />
    </>
  ),
  facebook: (
    <path d="M13.5 22v-8h2.8l.4-3.2h-3.2V8.7c0-.9.3-1.6 1.7-1.6h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.3 1.5-4.3 4.4v2.3H7.3V14h2.8v8h3.4Z" />
  ),
  instagram: (
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.93 3.89 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0-2.16C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
  ),
  linkedin: (
    <path d="M6.2 8.2H2.9V21h3.3V8.2ZM4.5 2.7a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21.1 13.6c0-3.2-1.8-4.7-4.2-4.7-1.9 0-2.8 1-3.3 1.8V8.2h-3.3c0 .9 0 12.8 0 12.8h3.3v-7.1c0-.4 0-.8.1-1 .4-.8 1.1-1.7 2.4-1.7 1.7 0 2.3 1.3 2.3 3.2V21h3.4l-.7-7.4Z" />
  ),
};

export function Icon({
  name,
  className,
  style,
}: {
  name: IconName;
  className?: string;
  style?: CSSProperties;
}) {
  const filled = fillIcons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {filled ?? strokeIcons[name]}
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hu-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#45b6ff" />
          <stop offset="0.5" stopColor="#1684ff" />
          <stop offset="1" stopColor="#0062e6" />
        </linearGradient>
      </defs>
      <path
        fill="url(#hu-logo-grad)"
        d="M4.5 8.2C4.5 5.9 6.3 4 8.6 4h5.9v14.2h19V4h5.9c2.3 0 4.1 1.9 4.1 4.2v31.6c0 2.3-1.8 4.2-4.1 4.2h-5.9V29.8h-19V44H8.6c-2.3 0-4.1-1.9-4.1-4.2V8.2Z"
      />
    </svg>
  );
}

export function CheckDot({ className }: { className?: string }) {
  return (
    <span className={`check-dot${className ? ` ${className}` : ""}`} aria-hidden="true">
      <Icon name="check" />
    </span>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={`stars${className ? ` ${className}` : ""}`} aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" />
      ))}
    </span>
  );
}
