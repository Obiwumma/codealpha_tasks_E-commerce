/** Chalk pitch markings used as a decorative background layer. */
export default function PitchLines({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="40" y="40" width="1120" height="620" />
        <line x1="600" y1="40" x2="600" y2="660" />
        <circle cx="600" cy="350" r="95" />
        <circle cx="600" cy="350" r="4" fill="currentColor" />
        <rect x="40" y="190" width="170" height="320" />
        <rect x="40" y="270" width="60" height="160" />
        <path d="M210 290a75 75 0 0 1 0 120" />
        <rect x="990" y="190" width="170" height="320" />
        <rect x="1100" y="270" width="60" height="160" />
        <path d="M990 290a75 75 0 0 0 0 120" />
      </g>
    </svg>
  );
}
