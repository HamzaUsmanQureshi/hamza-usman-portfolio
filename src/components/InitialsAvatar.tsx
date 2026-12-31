const TONES = ["blue", "teal", "purple", "amber", "indigo", "green"] as const;

const HONORIFICS = new Set([
  "dr",
  "mufti",
  "hafiz",
  "mr",
  "mrs",
  "ms",
  "engr",
  "prof",
]);

export function initialsFromName(name: string) {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => !HONORIFICS.has(word.replace(/[^a-z]/gi, "").toLowerCase()));
  const source = words.length > 0 ? words : name.trim().split(/\s+/);
  const first = source[0]?.[0] ?? "";
  const last = source.length > 1 ? source[source.length - 1][0] : "";
  return `${first}${last}`.toUpperCase() || "?";
}

function toneForName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return TONES[hash % TONES.length];
}

export default function InitialsAvatar({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const cls = `avatar-initials avatar-initials--${toneForName(name)}${
    className ? ` ${className}` : ""
  }`;
  return (
    <span className={cls} aria-hidden="true">
      {initialsFromName(name)}
    </span>
  );
}
