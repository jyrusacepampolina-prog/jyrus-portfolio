import type { ReactNode } from "react";

export default function PhotoBackdrop({
  src,
  children,
  className = "",
}: {
  src: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[var(--backdrop-overlay)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "var(--topo-image)",
          backgroundSize: "900px 900px",
          opacity: 0.5,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
