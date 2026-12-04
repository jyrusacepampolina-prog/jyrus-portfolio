import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { readContent } from "@/lib/db";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
};

export const instant = false;

async function ContactSections() {
  await connection();
  const content = readContent();
  const { profile, socials, testimonials, contact } = content;

  return (
    <div className="topo-light min-h-screen bg-[#f8f9fc]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-4xl font-extrabold tracking-tight text-[#292d35] sm:text-5xl">
          Contact
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[#8a91a0]">
          Get in touch or leave a message about the portfolio.
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <section
            aria-label="Contact information"
            className="rounded-3xl border border-[rgba(41,45,53,0.08)] bg-white p-8 shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)]"
          >
            <div className="flex items-center gap-5">
              {profile.portrait ? (
                <img
                  src={`/api/media/${profile.portrait}`}
                  alt={`Portrait of ${profile.fullName}`}
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-[rgba(48,101,242,0.25)]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#12234d] to-[#050b19] text-lg font-extrabold text-white"
                >
                  {site.initials}
                </span>
              )}
              <div>
                <h3 className="text-xl font-bold text-[#292d35]">{profile.fullName}</h3>
                <p className="text-sm text-[#8a91a0]">
                  {profile.gradeSection} · {profile.school}
                </p>
              </div>
            </div>

            <p className="mt-6 leading-relaxed text-[#565b66]">{contact.note}</p>

            <a href={`mailto:${site.contactEmail}`} className="btn-accent mt-6">
              Contact Me
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
            <p className="mt-3 text-xs text-[#8a91a0]">
              Opens your email app — the address stays private.
            </p>

            <div className="mt-8 border-t border-[rgba(41,45,53,0.07)] pt-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-[#8a91a0]">
                Social Media
              </h4>
              {socials.length === 0 ? (
                <p className="mt-4 text-sm text-[#8a91a0]">
                  Social links will appear here once they are added through the
                  dashboard.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {socials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-2xl border border-[rgba(41,45,53,0.07)] px-4 py-3 transition hover:border-[var(--accent)]"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(48,101,242,0.08)] text-[var(--accent)]">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
                            <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
                          </svg>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-[#292d35]">
                            {social.platform}
                          </span>
                          <span className="block truncate text-xs text-[#8a91a0]">
                            {social.handle}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section
            aria-label="Visitor messages"
            className="rounded-3xl border border-[rgba(41,45,53,0.08)] bg-white p-8 shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)]"
          >
            <h3 className="text-xl font-bold text-[#292d35]">Visitor Messages</h3>
            <p className="mt-2 text-sm text-[#8a91a0]">
              Notes and feedback from classmates, teachers, and visitors.
            </p>

            {testimonials.length === 0 ? (
              <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[rgba(41,45,53,0.12)] px-6 py-14 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(48,101,242,0.08)] text-[var(--accent)]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a8 8 0 0 1-8 8H4l2.5-2.5A8 8 0 1 1 21 12Z" />
                  </svg>
                </span>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8a91a0]">
                  Visitor messages will appear here once they are added through
                  the dashboard.
                </p>
              </div>
            ) : (
              <ul className="mt-6 space-y-5">
                {testimonials.map((testimonial) => (
                  <li
                    key={testimonial.id}
                    className="rounded-2xl border border-[rgba(41,45,53,0.07)] bg-[#f8f9fc] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[#1d3f99] text-xs font-bold text-white"
                      >
                        {testimonial.name.slice(0, 1).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#292d35]">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-[#8a91a0]">{testimonial.date}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#565b66]">
                      {testimonial.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ContactSections />
    </Suspense>
  );
}
