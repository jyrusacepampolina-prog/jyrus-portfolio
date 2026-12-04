import Reveal from "@/components/Reveal";
import SplitChars from "@/components/SplitChars";

export default function TableOfContents() {
  const items = [
    { n: "01", label: "About Me", fil: "Tungkol sa Akin", href: "#about" },
    { n: "02", label: "Academic Outputs", fil: "Mga Gawain", href: "#portfolio" },
    { n: "03", label: "Learning Journey", fil: "Lakbay ng Pagkatuto", href: "#journey" },
    { n: "04", label: "Reflection", fil: "Repleksyon", href: "#reflections" },
    { n: "05", label: "Portfolio Archive", fil: "Arkibo", href: "#archive" },
    { n: "06", label: "Contact", fil: "Makipag-ugnayan", href: "#contact" },
  ];

  return (
    <section id="toc" className="topo-section" aria-label="Table of contents">
      <div className="mx-auto max-w-[1100px] px-6 pb-24 pt-24">
        <p className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
          <SplitChars text="Table of Contents" />
        </p>
        <h2 className="title-shimmer mt-3 font-serif text-4xl font-bold md:text-5xl">
          <SplitChars text="Mga Nilalaman" delay={0.1} stagger={0.022} />
        </h2>

        <ol className="mt-12 border-y border-[var(--surface-border)]">
          {items.map((item, index) => (
            <li key={item.n} className="border-b border-[var(--surface-border)] last:border-b-0">
              <Reveal delay={index * 0.06} y={14} blur={false}>
              <a
                href={item.href}
                className="hover-sweep group relative flex items-center justify-between gap-6 px-2 py-5 transition-colors duration-200 md:py-6"
              >
                <span className="flex min-w-0 items-baseline gap-6">
                  <span className="font-label text-xs font-semibold tracking-[0.2em] text-[var(--gold)]">
                    {item.n}
                  </span>
                  <span className="truncate font-serif text-xl text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] md:text-2xl">
                    {item.label}
                  </span>
                </span>
                <span className="flex flex-none items-center gap-4">
                  <span className="hidden font-label text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--fg-soft)] sm:inline">
                    {item.fil}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="text-[var(--fg-faint)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
