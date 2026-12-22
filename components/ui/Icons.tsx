import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowRight = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" {...p}>
    <path d="M3 8h10M8 3l5 5-5 5" {...base} stroke="currentColor" />
  </svg>
);

export const Play = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" {...p}>
    <path d="M5 3l9 5-9 5V3z" fill="currentColor" />
  </svg>
);

export const Check = (p: P) => (
  <svg width="13" height="13" viewBox="0 0 13 13" {...p}>
    <path d="M2 6.5l3 3 6-6" {...base} strokeWidth={1.8} />
  </svg>
);

export const Close = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 18 18" {...p}>
    <path d="M3 3l12 12M15 3L3 15" {...base} strokeWidth={2} />
  </svg>
);

export const Star = ({ filled = true, ...p }: P & { filled?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" {...p}>
    <path
      d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7L7 1z"
      fill={filled ? "currentColor" : "rgb(var(--border))"}
    />
  </svg>
);

export const WhatsApp = (p: P) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    {...p}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const Phone = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...p}>
    <path
      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
      {...base}
    />
  </svg>
);

/* Section-specific icons kept here so every SVG in the app lives in one file */
export const IconVideo = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <rect x="2" y="6" width="15" height="12" rx="2" {...base} />
    <path d="M17 10l5-3v10l-5-3V10z" {...base} />
  </svg>
);
export const IconBook = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" {...base} />
    <path
      d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
      {...base}
    />
  </svg>
);
export const IconCalendar = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" {...base} />
    <path d="M3 9h18M8 3v4M16 3v4" {...base} />
  </svg>
);
export const IconChat = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <path
      d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
      {...base}
    />
  </svg>
);
export const IconGlobe = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <circle cx="12" cy="12" r="10" {...base} />
    <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" {...base} />
  </svg>
);
export const IconAward = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <circle cx="12" cy="8" r="6" {...base} />
    <path d="M8.56 14.44L7 22l5-3 5 3-1.56-7.56" {...base} />
  </svg>
);
export const IconClock = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <circle cx="12" cy="12" r="10" {...base} />
    <path d="M12 6v6l4 2" {...base} />
  </svg>
);
export const IconLayers = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <path d="M12 2L2 7l10 5 10-5-10-5z" {...base} />
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" {...base} />
  </svg>
);
export const IconPin = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" {...base} />
    <circle cx="12" cy="10" r="3" {...base} />
  </svg>
);

export const ChevronLeft = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 14 14" {...p}>
    <path d="M9 3L5 7l4 4" {...base} strokeWidth={1.6} />
  </svg>
);
