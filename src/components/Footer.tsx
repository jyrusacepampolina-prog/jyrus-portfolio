import { Suspense } from "react";
import { connection } from "next/server";
import { readContent } from "@/lib/db";
import { site } from "@/lib/site";

async function FooterContent() {
  await connection();
  const { profile, contact } = readContent();
  return (
    <footer className="relative z-10 border-t border-[var(--border-soft)] px-5 py-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <span className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--gold-dim)] text-[10px] font-semibold tracking-widest text-[var(--gold)]">
            {site.initials}
          </span>
          <span className="text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
            {profile.fullName}
          </span>
        </span>
        <p className="text-[11px] text-[var(--muted)]">
          {contact.footerText || `© 2027 ${profile.fullName} · ${profile.school}`}
        </p>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <Suspense
      fallback={
        <footer className="border-t border-[var(--border-soft)] px-5 py-6">
          <div className="mx-auto max-w-6xl" />
        </footer>
      }
    >
      <FooterContent />
    </Suspense>
  );
}
