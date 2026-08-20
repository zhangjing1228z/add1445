import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const BeanIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.8c4.8 0 7.7 4.2 7.7 9.2s-2.9 9.2-7.7 9.2-7.7-4.2-7.7-9.2S7.2 2.8 12 2.8Z" />
    <path d="M12 3.2c-2 2.9-2 5.6 0 8.8s2 5.9 0 8.8" />
  </svg>
);

export const CupIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 10h13v4.5A5.5 5.5 0 0 1 11.5 20h-2A5.5 5.5 0 0 1 4 14.5V10Z" />
    <path d="M17 11h1.4a2.6 2.6 0 0 1 0 5.2H16" />
    <path d="M7.5 3.5c-.8 1.2-.8 2 .1 3.2M11.5 3.5c-.8 1.2-.8 2 .1 3.2" />
  </svg>
);

export const FlameIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3c.6 2.8-.7 4.4-2.2 6C8.2 10.7 7 12.3 7 14.5a5 5 0 0 0 10 0c0-1.8-.7-3.3-1.6-4.7-.5 1-1.1 1.6-1.9 2.1.4-3.2-.4-6.6-1.5-8.9Z" />
    <path d="M10.4 16.5a1.8 1.8 0 0 0 3.2 1.2" />
  </svg>
);

export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10.5" cy="10.5" r="6.2" />
    <path d="m15.2 15.5 4.6 4.6" />
  </svg>
);

export const BasketIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 9h15l-1.3 9.2a2 2 0 0 1-2 1.8H7.8a2 2 0 0 1-2-1.8L4.5 9Z" />
    <path d="M8.2 9V7.4a3.8 3.8 0 0 1 7.6 0V9" />
    <path d="M9.6 12.5v3.2M14.4 12.5v3.2" />
  </svg>
);

export const BagIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5.5 8h13l-.9 11.1a2 2 0 0 1-2 1.9H8.4a2 2 0 0 1-2-1.9L5.5 8Z" />
    <path d="M8.6 10.5V6.8a3.4 3.4 0 0 1 6.8 0v3.7" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowDownIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4v16M6 14l6 6 6-6" />
  </svg>
);

export const ChevronDownIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const TruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.8 6.5h11.4V16H2.8zM14.2 9.5h3.6l2.9 3.2V16h-6.5" />
    <circle cx="7" cy="17.5" r="1.9" />
    <circle cx="16.8" cy="17.5" r="1.9" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-6.8-5.4-6.8-10.3a6.8 6.8 0 0 1 13.6 0C18.8 15.6 12 21 12 21Z" />
    <circle cx="12" cy="10.5" r="2.4" />
  </svg>
);

export const ClockIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const ThermoIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M10.5 4a1.8 1.8 0 0 1 3.6 0v8.2a4 4 0 1 1-3.6 0V4Z" />
    <path d="M12.3 9v6" />
  </svg>
);

export const DropIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5s6 6.4 6 10.7a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z" />
    <path d="M9.4 14a2.7 2.7 0 0 0 2 2.6" />
  </svg>
);

export const TrashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5" />
    <path d="M6.5 6.5 7.3 18a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-11.5" />
    <path d="M10 10.5v5.5M14 10.5v5.5" />
  </svg>
);

export const StarIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="m12 3.2 2.5 5.4 5.9.7-4.4 4 1.2 5.8L12 16.2l-5.2 2.9 1.2-5.8-4.4-4 5.9-.7L12 3.2Z" />
  </svg>
);

export const SpinnerIcon = (p: P) => (
  <svg {...base(p)} className={`animate-spin ${p.className ?? ""}`}>
    <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
  </svg>
);

export const CardIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
    <path d="M3 10h18M7 15h4" />
  </svg>
);

export const ChatIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4.5c-4.7 0-8.5 3.1-8.5 7 0 2.2 1.2 4.1 3.1 5.4L6 20.5l3.4-1.7c.8.2 1.7.3 2.6.3 4.7 0 8.5-3.1 8.5-7s-3.8-7.1-8.5-7.1Z" />
    <path d="M8.7 11.5h.01M12 11.5h.01M15.3 11.5h.01" strokeWidth={2.4} />
  </svg>
);

export const ShieldIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5 5 6.2v5.4c0 4.4 2.9 7.5 7 9 4.1-1.5 7-4.6 7-9V6.2L12 3.5Z" />
    <path d="m9 11.6 2.2 2.2 4-4.4" />
  </svg>
);

export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19C5 9.5 12.5 5 20 4.5c.5 7.5-4 15-13.5 15" />
    <path d="M5 19c2.5-5.5 6.5-9 11-11" />
  </svg>
);

/** 烘焙度指示：三颗豆，按 level 填色 */
export function RoastMeter({ level, className = "" }: { level: 1 | 2 | 3; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[3px] ${className}`} title={`烘焙度 ${level}/3`}>
      {[1, 2, 3].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5">
          <path
            d="M12 2.8c4.8 0 7.7 4.2 7.7 9.2s-2.9 9.2-7.7 9.2-7.7-4.2-7.7-9.2S7.2 2.8 12 2.8Z"
            fill={i <= level ? "currentColor" : "rgba(247,236,217,0.14)"}
            stroke="none"
          />
          <path
            d="M12 3.6c-1.8 2.7-1.8 5.2 0 8.4s1.8 5.7 0 8.4"
            fill="none"
            stroke="#17100a"
            strokeWidth="1.6"
            opacity={i <= level ? 0.75 : 0.25}
          />
        </svg>
      ))}
    </span>
  );
}

/** 三缕蒸汽动画 */
export function Steam({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 48" fill="none" className={className} aria-hidden>
      {[
        { d: "M16 42c-3-5 3-8 0-13s3-9 0-13", c: "s1" },
        { d: "M30 44c-3-5 3-8 0-13s3-9 0-14", c: "s2" },
        { d: "M44 42c-3-5 3-8 0-13s3-9 0-13", c: "s3" },
      ].map((s) => (
        <path
          key={s.c}
          d={s.d}
          stroke="rgba(247,236,217,0.75)"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={`steam-line ${s.c}`}
        />
      ))}
    </svg>
  );
}
