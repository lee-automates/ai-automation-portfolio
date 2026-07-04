type ToolIconProps = {
  className?: string;
};

export function TallyIcon({ className = "h-6 w-6" }: ToolIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <g className="fill-slate-950 dark:fill-white">
        <ellipse cx="12" cy="5.2" rx="2.1" ry="4.1" />
        <ellipse cx="12" cy="18.8" rx="2.1" ry="4.1" />
        <ellipse
          cx="5.5"
          cy="9.4"
          rx="2.1"
          ry="4.1"
          transform="rotate(-60 5.5 9.4)"
        />
        <ellipse
          cx="18.5"
          cy="14.6"
          rx="2.1"
          ry="4.1"
          transform="rotate(-60 18.5 14.6)"
        />
        <ellipse
          cx="18.5"
          cy="9.4"
          rx="2.1"
          ry="4.1"
          transform="rotate(60 18.5 9.4)"
        />
        <ellipse
          cx="5.5"
          cy="14.6"
          rx="2.1"
          ry="4.1"
          transform="rotate(60 5.5 14.6)"
        />
      </g>
    </svg>
  );
}

export function ZeroBounceIcon({ className = "h-6 w-6" }: ToolIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M4.4 15.8 9.1 9H4.8V6.6h8.3l-4.7 6.8h4.9v2.4H4.4Z"
        className="fill-slate-950 dark:fill-white"
      />
      <path
        d="M14.4 5.8h2.8v3.5c.5-.4 1.1-.6 1.8-.6 2.1 0 3.6 1.6 3.6 3.7s-1.5 3.7-3.6 3.7c-.8 0-1.5-.3-2-.8v.6h-2.6V5.8Zm4.1 8c.8 0 1.3-.6 1.3-1.4s-.5-1.4-1.3-1.4-1.3.6-1.3 1.4.5 1.4 1.3 1.4Z"
        className="fill-slate-950 dark:fill-white"
      />
      <path
        d="M3.8 5.7c5.8-2.2 12.7-1.6 16.4 3.6"
        className="stroke-yellow-400"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M20.2 9.3c.7-1.4 1.5-2.4 2.4-3.1"
        className="stroke-yellow-400"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NeverBounceIcon({ className = "h-6 w-6" }: ToolIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <rect
        x="3"
        y="6"
        width="18"
        height="12"
        rx="2.5"
        className="fill-sky-500 dark:fill-sky-400"
      />
      <path
        d="M4.8 8.1 12 13.1l7.2-5"
        className="stroke-white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.8 16 10 11.9M19.2 16 14 11.9"
        className="stroke-white/90"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M5.2 6h5.1L7.4 18H3.8L6.7 6Z"
        className="fill-slate-950/90 dark:fill-slate-900/90"
      />
    </svg>
  );
}

export function CanvaFallbackIcon({ className = "h-6 w-6" }: ToolIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="canva-gradient" x1="3" y1="5" x2="21" y2="19">
          <stop stopColor="#00C4CC" />
          <stop offset="0.5" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9" fill="url(#canva-gradient)" />
      <path
        d="M15.9 8.8c-.8-.8-1.9-1.2-3.1-1.2-2.7 0-4.7 1.9-4.7 4.4s2 4.4 4.7 4.4c1.3 0 2.4-.4 3.2-1.3"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
