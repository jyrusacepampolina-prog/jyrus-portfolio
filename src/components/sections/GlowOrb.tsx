export default function GlowOrb({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`ambient-orb pointer-events-none absolute rounded-full ${className}`}
    />
  );
}
