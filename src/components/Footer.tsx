import { Suspense } from "react";
import { connection } from "next/server";
import { readContent } from "@/lib/db";
import { site } from "@/lib/site";

async function FooterContent() {
  await connection();
  const { profile } = readContent();
  return (
    <footer className="relative z-10 border-t border-[var(--border-soft)] px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-base tracking-widest text-[var(--gold)]">
          {site.initials}
        </span>
        <div>
          <p className="font-serif text-xl text-[var(--foreground)]">{profile.fullName}</p>
          <p className="mt-1 text-xs tracking-[0.2em] text-[var(--muted)] uppercase">
            {profile.gradeSection} · {profile.school}
          </p>
        </div>
        <div className="hairline w-40" />
        <p className="max-w-md font-serif text-sm italic text-[var(--muted)]">
          {profile.filipinoTagline}
        </p>
        <p className="text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
          {profile.subject} · S.Y. {profile.schoolYear}
        </p>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <Suspense
      fallback={
        <footer className="border-t border-[var(--border-soft)] px-5 py-12">
          <div className="mx-auto max-w-6xl" />
        </footer>
      }
    >
      <FooterContent />
    </Suspense>
  );
}
