import type { Content, SocialLink } from "@/lib/types";
import Reveal from "@/components/Reveal";

function PlatformIcon({ platform }: { platform: string }) {
  const p = platform.toLowerCase();
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (p.includes("linkedin")) {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4 0 4.75 2.6 4.75 6V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.15 1.4-2.15 2.9V21H9z" />
      </svg>
    );
  }
  if (p.includes("instagram")) {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (p.includes("github")) {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }
  if (p.includes("tiktok")) {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M16.6 3c.4 2.1 1.8 3.6 3.9 3.9v3c-1.5 0-2.9-.5-3.9-1.3v6.6c0 3.4-2.4 5.8-5.6 5.8A5.4 5.4 0 0 1 5.6 15.6c0-3.1 2.5-5.5 5.7-5.4v3.1a2.5 2.5 0 0 0-2.6 2.4 2.4 2.4 0 0 0 2.4 2.4c1.5 0 2.5-1 2.5-2.6V3h3Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function SocialRow({ social }: { social: SocialLink }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3.5 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-bg)] px-4 py-3 transition-all duration-200 hover:border-[rgba(53,101,240,0.4)] hover:shadow-[0_10px_24px_-16px_rgba(53,101,240,0.5)]"
    >
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[rgba(53,101,240,0.09)] text-[var(--accent)]">
        <PlatformIcon platform={social.platform} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-[var(--fg)]">{social.platform}</span>
        <span className="block truncate text-xs text-[var(--fg-muted)]">{social.handle}</span>
      </span>
      <svg
        className="flex-none text-[var(--fg-soft)] transition-colors group-hover:text-[var(--accent)]"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 17 17 7m0 0H8m9 0v9" />
      </svg>
    </a>
  );
}

export default function ContactSection({ content }: { content: Content }) {
  const { profile, socials, testimonials, contact } = content;

  return (
    <div className="mx-auto max-w-[1100px] px-6 pb-10 pt-24">
      <div className="grid gap-7 lg:grid-cols-2">
        <Reveal className="h-full">
        <section aria-label="Social connections" className="card-light h-full p-8">
          <h3 className="text-2xl font-bold text-[var(--fg)]">Let&rsquo;s Connect</h3>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            Find me on these platforms, or send a message by email.
          </p>

          {socials.length > 0 && (
            <div className="mt-6 space-y-3">
              {socials.map((social) => (
                <SocialRow key={social.id} social={social} />
              ))}
            </div>
          )}

          <a
            href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "jyrusacepampolina@gmail.com"}`}
            className={`btn-accent ${socials.length > 0 ? "mt-6" : "mt-8"}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 7 10 6 10-6" />
            </svg>
            Contact Me
          </a>
          <p className="mt-2 text-[11px] text-[var(--fg-soft)]">
            Opens your email app — the address stays private.
          </p>

          <div className="mt-7 aspect-[4/3] overflow-hidden rounded-xl border border-[var(--surface-border)]">
            <img
              src={profile.portrait ? `/api/media/${profile.portrait}` : "/spiderman.jpeg"}
              alt="Spider-Man pointing at the contact button"
              className="h-full w-full object-cover object-[center_65%]"
            />
          </div>
        </section>
        </Reveal>

        <Reveal className="h-full" delay={0.12}>
        <section aria-label="Visitor comments" className="card-light h-full p-8">
          <div className="flex items-baseline justify-between">
            <h3 className="text-2xl font-bold text-[var(--fg)]">Comments</h3>
            {testimonials.length > 0 && (
              <span className="rounded-full bg-[rgba(53,101,240,0.08)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                {testimonials.length}
              </span>
            )}
          </div>

          {testimonials.length === 0 ? (
            <p className="mt-8 text-sm leading-relaxed text-[var(--fg-soft)]">
              Messages from classmates, teachers, and visitors will appear here
              once added through the dashboard.
            </p>
          ) : (
            <ul className="mt-4 max-h-[560px] divide-y divide-[var(--surface-border)] overflow-y-auto pr-1">
              {testimonials.map((testimonial) => (
                <li key={testimonial.id} className="flex gap-3.5 py-5 first:pt-2">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[#1d3f99] text-xs font-bold text-white"
                  >
                    {testimonial.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-sm font-bold text-[var(--fg)]">
                        {testimonial.name}
                      </p>
                      <span className="flex-none text-[11px] text-[var(--fg-soft)]">
                        {testimonial.date}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                      {testimonial.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
        </Reveal>
      </div>

      <p className="mt-16 text-center text-xs text-[var(--fg-soft)]">
        {contact.footerText ||
          `© ${new Date().getFullYear()} ${profile.fullName}. All Rights Reserved.`}
      </p>
    </div>
  );
}
