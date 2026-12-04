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
      <div className="absolute inset-0 bg-[#050b19]/[0.84]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/topo-dark.svg)",
          backgroundSize: "900px 900px",
          opacity: 0.5,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
