// Тонкие линейные иконки (24×24, stroke=currentColor).
import type { SVGProps } from "react";

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Arrow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Brick = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 21V8l9-5 9 5v13" /><path d="M3 12h18M3 16.5h18M8 8v4M14 8v4M8 16.5V21M14 16.5V21" /></svg>
);
export const Layout = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
);
export const Trees = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 22v-6" /><path d="M9 16a4 4 0 0 1-1-7.9A4.5 4.5 0 0 1 16 6a4 4 0 0 1-1 10z" /></svg>
);
export const Percent = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M19 5 5 19" /><circle cx="7.5" cy="7.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></svg>
);
export const Shield = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3 5 6v5c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const Cursor = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 4l7 16 2.5-6.5L20 11z" /></svg>
);
export const Phone = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 6a2 2 0 0 1 2-2z" /></svg>
);
export const Pin = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const Clock = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const Doc = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M14 3v5h5" /><path d="M14 3H6v18h12V8z" /><path d="M9 13h6M9 17h6" /></svg>
);
export const Check = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p} strokeWidth={2}><path d="m5 12 5 5L20 6" /></svg>
);
export const Download = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
);
export const Vk = (p: SVGProps<SVGSVGElement>) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.2 18c-6 0-9.6-4.2-9.7-11.2h3c.1 5.1 2.4 7.3 4.2 7.7V6.8h2.8v3.4c1.8-.2 3.6-2.2 4.2-3.4h2.8c-.5 1.6-2 3.6-3 4.4 1 .7 2.7 2.4 3.4 4.5h-3.1c-.5-1.6-2.1-2.8-3.3-3v3.3h-.3z" />
  </svg>
);
export const Refresh = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v4h-4" /></svg>
);
export const Bell = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
);
export const Close = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);

/* --- Иконки сервисов (наглядные, узнаваемые) --- */
// Ипотека — дом с процентом
export const Mortgage = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10.5V20h14v-9.5" /><path d="m10 17 4-5" /><circle cx="10" cy="13" r="1" /><circle cx="14" cy="16" r="1" /></svg>
);
// Trade-in — обмен (две встречные стрелки)
export const Swap = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 8h13l-3-3M20 16H7l3 3" /></svg>
);
// Рассрочка — календарь платежей
export const Calendar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /><path d="M7.5 13h2M14.5 13h2M7.5 17h2M14.5 17h2" /></svg>
);
// Бронирование — закладка с галочкой
export const Bookmark = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M6 3h12v18l-6-4-6 4z" /><path d="m9 9 2 2 4-4" /></svg>
);
