export function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden
      className={`h-10 w-full overflow-hidden ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="brushGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--color-brand-blue-500)" />
            <stop offset="55%" stopColor="var(--color-brand-blue-600)" />
            <stop offset="100%" stopColor="var(--color-brand-red-500)" />
          </linearGradient>
        </defs>
        <path
          d="M0,20 C150,60 300,0 450,25 C600,50 750,5 900,22 C1000,34 1100,10 1200,18 L1200,60 L0,60 Z"
          fill="url(#brushGradient)"
        />
      </svg>
    </div>
  );
}
