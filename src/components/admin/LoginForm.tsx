"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/lib/site";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState<string>(site.contactEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        setInitialized(data.initialized);
        if (data.authenticated) router.push("/admin");
      })
      .catch(() => setInitialized(false));
  }, [router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="glass-card w-full max-w-md rounded-3xl p-10">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-base tracking-[0.2em] text-[var(--gold)]">
            {site.initials}
          </span>
          <h1 className="font-serif text-2xl font-light text-[var(--foreground)]">Admin Login</h1>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Private access — {site.gradeSection} portfolio
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-[10px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--background-elevated)] px-4 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--gold-dim)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[10px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--background-elevated)] px-4 py-2.5 text-sm text-[var(--foreground)] focus:border-[var(--gold-dim)] focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="rounded-lg border border-red-900/40 bg-red-950/30 px-4 py-2.5 text-sm text-red-300">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full border border-[var(--gold-dim)] bg-[var(--glow)] px-6 py-3 text-xs font-medium tracking-[0.2em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--gold-dim)] disabled:opacity-40"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {initialized === false ? (
          <p className="mt-6 text-center text-xs leading-relaxed text-[var(--muted)]">
            No admin account is initialized yet. Run{" "}
            <code className="rounded bg-[var(--background-elevated)] px-2 py-0.5">
              npm run admin:set-password -- &quot;your-password&quot;
            </code>{" "}
            to create one.
          </p>
        ) : null}
      </div>
    </div>
  );
}
