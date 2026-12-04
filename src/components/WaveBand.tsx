export default function WaveBand({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-[110px] overflow-hidden md:h-[150px] ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        className="wave-a absolute bottom-0 left-0 h-full w-[200%] text-[var(--gold)]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          opacity="0.14"
          d="M0,64 C150,116 300,12 450,64 C600,116 750,12 900,64 C1050,116 1125,40 1200,64 L1200,120 L0,120 Z"
        />
      </svg>
      <svg
        className="wave-b absolute bottom-0 left-0 h-full w-[200%] text-[var(--accent)]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          opacity="0.1"
          d="M0,70 C200,20 400,110 600,70 C800,30 1000,110 1200,70 L1200,120 L0,120 Z"
        />
      </svg>
    </div>
  );
}
