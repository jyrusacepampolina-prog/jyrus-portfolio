"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Activity, Content } from "@/lib/types";
import CollectionsEditor from "@/components/admin/CollectionsEditor";

type Tab = "overview" | "activities" | "media" | "content" | "collections" | "archive" | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "activities", label: "Activities" },
  { id: "media", label: "Media" },
  { id: "content", label: "Content" },
  { id: "collections", label: "Collections" },
  { id: "archive", label: "Archive" },
  { id: "settings", label: "Settings" },
];

const inputCls =
  "w-full rounded-lg border border-[var(--border-soft)] bg-[var(--background-elevated)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--gold-dim)] focus:outline-none";
const labelCls = "mb-1.5 block text-[10px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase";
const btnGold =
  "rounded-full border border-[var(--gold-dim)] bg-[var(--glow)] px-6 py-2.5 text-xs font-medium tracking-[0.15em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--gold-dim)] disabled:opacity-40";
const btnGhost =
  "rounded-full border border-[var(--border-soft)] px-5 py-2.5 text-xs font-medium tracking-[0.15em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--foreground)] disabled:opacity-40";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      {children}
    </div>
  );
}

function ActivityEditor({
  activity,
  onChange,
  onUpload,
}: {
  activity: Activity;
  onChange: (next: Activity) => void;
  onUpload: (kind: string, file: File, activityId: string, target: "attachment" | "image") => void;
}) {
  const [open, setOpen] = useState(false);
  const pdfRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLInputElement>(null);

  const set = (patch: Partial<Activity>) => onChange({ ...activity, ...patch });

  return (
    <div className="glass-card rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-display text-2xl text-[var(--gold-dim)]">
            {String(activity.number).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="truncate font-serif text-lg text-[var(--foreground)]">
              {activity.title || "Untitled activity"}
            </p>
            <p className="text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
              {activity.category || "Uncategorized"} · {activity.published ? "Published" : "Draft"}
              {activity.featured ? " · Featured" : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setOpen((o) => !o)} className={btnGhost} aria-expanded={open}>
            {open ? "Close" : "Edit"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="space-y-4 border-t border-[var(--border-soft)] p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Number">
              <input
                type="number"
                min={1}
                value={activity.number}
                onChange={(e) => set({ number: Number(e.target.value) || 1 })}
                className={inputCls}
              />
            </Field>
            <Field label="Title">
              <input
                value={activity.title}
                onChange={(e) => set({ title: e.target.value })}
                className={inputCls}
                placeholder="Activity title"
              />
            </Field>
            <Field label="Category">
              <input
                value={activity.category}
                onChange={(e) => set({ category: e.target.value })}
                className={inputCls}
                placeholder="e.g. Written Output"
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date (if documented)">
              <input
                type="date"
                value={activity.date || ""}
                onChange={(e) => set({ date: e.target.value || null })}
                className={inputCls}
              />
            </Field>
            <Field label="Learning competency (if documented)">
              <input
                value={activity.competency || ""}
                onChange={(e) => set({ competency: e.target.value || null })}
                className={inputCls}
              />
            </Field>
          </div>
          <Field label="Short preview">
            <textarea
              value={activity.preview}
              onChange={(e) => set({ preview: e.target.value })}
              className={`${inputCls} min-h-20`}
              rows={2}
            />
          </Field>
          <Field label="Full content (original Filipino text — preserved as submitted)">
            <textarea
              value={activity.content}
              onChange={(e) => set({ content: e.target.value })}
              className={`${inputCls} min-h-56 font-mono text-[13px]`}
              rows={8}
            />
          </Field>
          <Field label="Group contributors (comma-separated, if documented)">
            <input
              value={activity.contributors.join(", ")}
              onChange={(e) =>
                set({
                  contributors: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputCls}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--foreground)]">
              <input
                type="checkbox"
                checked={activity.published}
                onChange={(e) => set({ published: e.target.checked })}
                className="h-4 w-4 accent-[var(--gold)]"
              />
              Published
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--foreground)]">
              <input
                type="checkbox"
                checked={activity.featured}
                onChange={(e) => set({ featured: e.target.checked })}
                className="h-4 w-4 accent-[var(--gold)]"
              />
              Featured on homepage
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-4">
            <input
              ref={pdfRef}
              type="file"
              accept=".pdf"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onUpload("activity-pdf", f, activity.id, "attachment");
                e.target.value = "";
              }}
            />
            <input
              ref={imgRef}
              type="file"
              accept="image/*"
              hidden
              multiple
              onChange={(e) => {
                for (const f of Array.from(e.target.files || [])) {
                  onUpload("image", f, activity.id, "image");
                }
                e.target.value = "";
              }}
            />
            <button onClick={() => pdfRef.current?.click()} className={btnGhost}>
              {activity.attachment ? "Replace PDF" : "Upload activity PDF"}
            </button>
            <button onClick={() => imgRef.current?.click()} className={btnGhost}>
              Add images
            </button>
            {activity.attachment ? (
              <span className="text-[11px] text-[var(--muted)]">PDF: {activity.attachment}</span>
            ) : null}
          </div>

          {activity.images.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {activity.images.map((img) => (
                <div key={img} className="relative">
                  <img
                    src={`/api/media/${img}`}
                    alt=""
                    className="h-16 w-24 rounded-lg object-cover"
                  />
                  <button
                    onClick={() => set({ images: activity.images.filter((i) => i !== img) })}
                    aria-label={`Remove image ${img}`}
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--surface)] text-[10px] text-[var(--foreground)]"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function Dashboard({ email }: { email: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [content, setContent] = useState<Content | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const restoreRef = useRef<HTMLInputElement>(null);

  const mutate = useCallback((next: Content) => {
    setContent(next);
    setDirty(true);
  }, []);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    setContent(await res.json());
    setDirty(false);
  }, [router]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      load();
    });
    return () => cancelAnimationFrame(raf);
  }, [load]);

  const save = async () => {
    if (!content || saving) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Save failed");
      } else {
        setContent((c) => (c ? { ...c, version: data.version } : c));
        setDirty(false);
        setMessage("Changes published.");
      }
    } catch {
      setMessage("Network error while saving");
    } finally {
      setSaving(false);
    }
  };

  const upload = async (
    kind: string,
    file: File,
    activityId?: string,
    target?: "attachment" | "image"
  ) => {
    setMessage(null);
    const form = new FormData();
    form.set("file", file);
    form.set("kind", kind);
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Upload failed");
      return;
    }
    if (activityId && target && content) {
      mutate({
        ...content,
        activities: content.activities.map((a) =>
          a.id === activityId
            ? target === "attachment"
              ? { ...a, attachment: data.filename }
              : { ...a, images: [...a.images, data.filename] }
            : a
        ),
      });
      setDirty(true);
    } else {
      await load();
      setMessage(`Uploaded: ${data.filename}`);
    }
  };

  const addActivity = () => {
    if (!content) return;
    const maxNum = content.activities.reduce((m, a) => Math.max(m, a.number), 0);
    mutate({
      ...content,
      activities: [
        ...content.activities,
        {
          id: `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
          number: maxNum + 1,
          title: "",
          category: "",
          date: null,
          competency: null,
          preview: "",
          content: "",
          images: [],
          contributors: [],
          attachment: null,
          published: false,
          featured: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    });
    setDirty(true);
    setTab("activities");
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const downloadBackup = async () => {
    const res = await fetch("/api/admin/backup");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const restoreBackup = async (file: File) => {
    setMessage(null);
    try {
      const text = await file.text();
      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: text,
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "Restore failed");
        return;
      }
      await load();
      setMessage("Backup restored.");
    } catch {
      setMessage("Could not read the backup file");
    }
  };

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-serif text-lg italic text-[var(--muted)]">Loading dashboard…</p>
      </div>
    );
  }

  const published = content.activities.filter((a) => a.published).length;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-24 md:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
            Admin Dashboard
          </p>
          <h1 className="mt-1 font-serif text-3xl font-light text-[var(--foreground)]">
            Portfolio Management
          </h1>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {email} · Content v{content.version} · updated{" "}
            {new Date(content.updatedAt).toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {dirty ? (
            <span className="text-[11px] tracking-[0.2em] text-[var(--gold)] uppercase">
              Unsaved changes
            </span>
          ) : null}
          <button onClick={save} disabled={saving || !dirty} className={btnGold}>
            {saving ? "Publishing…" : "Publish changes"}
          </button>
          <button onClick={logout} className={btnGhost}>
            Log out
          </button>
        </div>
      </div>

      {message ? (
        <p
          role="status"
          className="mb-6 rounded-xl border border-[var(--gold-dim)] bg-[var(--glow)] px-5 py-3 text-sm text-[var(--foreground)]"
        >
          {message}
        </p>
      ) : null}

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Dashboard sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full border px-5 py-2.5 text-[11px] font-medium tracking-[0.15em] uppercase transition-colors ${
              tab === t.id
                ? "border-[var(--gold)] bg-[var(--glow)] text-[var(--gold)]"
                : "border-[var(--border-soft)] text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Activities", value: content.activities.length },
            { label: "Published", value: published },
            { label: "Journey Entries", value: content.journey.entries.length },
            { label: "Reflections", value: content.reflections.entries.length },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
              <p className="font-display text-4xl text-[var(--gold)]">{s.value}</p>
              <p className="mt-2 text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">
                {s.label}
              </p>
            </div>
          ))}
          <div className="glass-card col-span-full rounded-2xl p-6 sm:col-span-2 lg:col-span-4">
            <p className={labelCls}>Storage status</p>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>
                Portrait: {content.profile.portrait ? content.profile.portrait : "not uploaded"}
              </li>
              <li>Archive PDF: {content.archive.pdf ? content.archive.pdf : "not uploaded"}</li>
              <li>Background music: {content.music.file ? content.music.file : "not uploaded"}</li>
              <li>
                Activity files:{" "}
                {content.activities.filter((a) => a.attachment).length} PDF(s),{" "}
                {content.activities.reduce((n, a) => n + a.images.length, 0)} image(s)
              </li>
            </ul>
          </div>
        </div>
      ) : null}

      {tab === "activities" ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">
              Add, edit, reorder, publish, and feature activities. Original Filipino text must be
              preserved exactly as submitted.
            </p>
            <button onClick={addActivity} className={btnGold}>
              + Add activity
            </button>
          </div>
          {content.activities.length === 0 ? (
            <p className="glass-card rounded-2xl p-8 text-center font-serif text-lg italic text-[var(--muted)]">
              No activities yet. Once the compiled PDF is available, add each activity here —
              or provide the PDF for automated extraction.
            </p>
          ) : (
            [...content.activities]
              .sort((a, b) => a.number - b.number)
              .map((activity) => (
                <ActivityEditor
                  key={activity.id}
                  activity={activity}
                  onChange={(next) => {
                    mutate({
                      ...content,
                      activities: content.activities.map((a) =>
                        a.id === activity.id ? next : a
                      ),
                    });
                    setDirty(true);
                  }}
                  onUpload={(kind, file, id, target) => upload(kind, file, id, target)}
                />
              ))
          )}
        </div>
      ) : null}

      {tab === "media" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <p className={labelCls}>Hero image (homepage background)</p>
            {content.profile.heroImage ? (
              <img
                src={`/api/media/${content.profile.heroImage}`}
                alt="Current hero image"
                className="mb-4 h-44 w-full rounded-xl object-cover"
              />
            ) : (
              <p className="mb-4 text-sm text-[var(--muted)]">
                No hero image yet — the homepage shows a replaceable landscape placeholder.
              </p>
            )}
            <HeroUpload onDone={load} />
          </div>

          <div className="glass-card rounded-2xl p-6">
            <p className={labelCls}>Portrait</p>
            {content.profile.portrait ? (
              <img
                src={`/api/media/${content.profile.portrait}`}
                alt="Current portrait"
                className="mb-4 h-44 w-36 rounded-xl object-cover object-top"
              />
            ) : (
              <p className="mb-4 text-sm text-[var(--muted)]">No portrait uploaded yet.</p>
            )}
            <PortraitUpload onDone={load} />
          </div>

          <div className="glass-card rounded-2xl p-6">
            <p className={labelCls}>Background music</p>
            <p className="mb-4 text-sm text-[var(--muted)]">
              Current: {content.music.file ? `${content.music.file} — ${content.music.title}` : "default track (Favorite Vice — Arthur Nery)"}
            </p>
            <MusicUpload
              currentTitle={content.music.title}
              currentArtist={content.music.artist}
            />
          </div>
        </div>
      ) : null}

      {tab === "content" ? (
        <div className="space-y-8">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="mb-4 font-serif text-xl text-[var(--foreground)]">Profile</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name">
                <input
                  value={content.profile.fullName}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, fullName: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Grade & section">
                <input
                  value={content.profile.gradeSection}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, gradeSection: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="School">
                <input
                  value={content.profile.school}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, school: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Subject">
                <input
                  value={content.profile.subject}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, subject: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="School year">
                <input
                  value={content.profile.schoolYear}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, schoolYear: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="mt-4 space-y-4">
              <Field label="About me (Filipino)">
                <textarea
                  value={content.profile.aboutIntro}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, aboutIntro: e.target.value },
                    })
                  }
                  className={`${inputCls} min-h-32`}
                  rows={4}
                />
              </Field>
              <Field label="Goals (Filipino)">
                <textarea
                  value={content.profile.goals}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      profile: { ...content.profile, goals: e.target.value },
                    })
                  }
                  className={`${inputCls} min-h-28`}
                  rows={3}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                {content.profile.interests.map((interest, i) => (
                  <Field key={i} label={`Interest ${i + 1}`}>
                    <input
                      value={interest.title}
                      onChange={(e) => {
                        const interests = [...content.profile.interests];
                        interests[i] = { ...interest, title: e.target.value };
                        mutate({
                          ...content,
                          profile: { ...content.profile, interests },
                        });
                      }}
                      className={inputCls}
                    />
                  </Field>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="mb-4 font-serif text-xl text-[var(--foreground)]">Teacher</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Name">
                <input
                  value={content.teacher.name}
                  onChange={(e) =>
                    mutate({ ...content, teacher: { ...content.teacher, name: e.target.value } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="Role">
                <input
                  value={content.teacher.role}
                  onChange={(e) =>
                    mutate({ ...content, teacher: { ...content.teacher, role: e.target.value } })
                  }
                  className={inputCls}
                />
              </Field>
              <Field label="School">
                <input
                  value={content.teacher.school}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      teacher: { ...content.teacher, school: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </Field>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="mb-4 font-serif text-xl text-[var(--foreground)]">
              Acknowledgments & Dedication
            </h2>
            <div className="space-y-4">
              <Field label="Teacher acknowledgment (Filipino)">
                <textarea
                  value={content.acknowledgments.teacherMessage}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      acknowledgments: {
                        ...content.acknowledgments,
                        teacherMessage: e.target.value,
                      },
                    })
                  }
                  className={`${inputCls} min-h-28`}
                  rows={3}
                />
              </Field>
              <Field label="Dedication (Filipino)">
                <textarea
                  value={content.acknowledgments.dedication}
                  onChange={(e) =>
                    mutate({
                      ...content,
                      acknowledgments: {
                        ...content.acknowledgments,
                        dedication: e.target.value,
                      },
                    })
                  }
                  className={`${inputCls} min-h-28`}
                  rows={3}
                />
              </Field>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl text-[var(--foreground)]">Learning Journey</h2>
              <button
                className={btnGhost}
                onClick={() =>
                  mutate({
                    ...content,
                    journey: {
                      ...content.journey,
                      entries: [
                        ...content.journey.entries,
                        { id: `j${Date.now().toString(36)}`, title: "", date: null, body: "" },
                      ],
                    },
                  })
                }
              >
                + Add entry
              </button>
            </div>
            <Field label="Section intro (Filipino)">
              <textarea
                value={content.journey.intro}
                onChange={(e) =>
                  mutate({
                    ...content,
                    journey: { ...content.journey, intro: e.target.value },
                  })
                }
                className={`${inputCls} min-h-20`}
                rows={2}
              />
            </Field>
            <div className="mt-4 space-y-6">
              {content.journey.entries.map((entry, i) => (
                <div key={entry.id} className="rounded-xl border border-[var(--border-soft)] p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Title">
                      <input
                        value={entry.title}
                        onChange={(e) => {
                          const entries = [...content.journey.entries];
                          entries[i] = { ...entry, title: e.target.value };
                          mutate({ ...content, journey: { ...content.journey, entries } });
                        }}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Date (optional)">
                      <input
                        type="date"
                        value={entry.date || ""}
                        onChange={(e) => {
                          const entries = [...content.journey.entries];
                          entries[i] = { ...entry, date: e.target.value || null };
                          mutate({ ...content, journey: { ...content.journey, entries } });
                        }}
                        className={inputCls}
                      />
                    </Field>
                  </div>
                  <div className="mt-3">
                    <Field label="Entry text">
                      <textarea
                        value={entry.body}
                        onChange={(e) => {
                          const entries = [...content.journey.entries];
                          entries[i] = { ...entry, body: e.target.value };
                          mutate({ ...content, journey: { ...content.journey, entries } });
                        }}
                        className={`${inputCls} min-h-24`}
                        rows={3}
                      />
                    </Field>
                  </div>
                  <button
                    onClick={() =>
                      mutate({
                        ...content,
                        journey: {
                          ...content.journey,
                          entries: content.journey.entries.filter((x) => x.id !== entry.id),
                        },
                      })
                    }
                    className={`${btnGhost} mt-3`}
                  >
                    Remove entry
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl text-[var(--foreground)]">Reflections</h2>
              <button
                className={btnGhost}
                onClick={() =>
                  mutate({
                    ...content,
                    reflections: {
                      ...content.reflections,
                      entries: [
                        ...content.reflections.entries,
                        { id: `r${Date.now().toString(36)}`, title: "", body: "" },
                      ],
                    },
                  })
                }
              >
                + Add reflection
              </button>
            </div>
            <Field label="Section intro (Filipino)">
              <textarea
                value={content.reflections.intro}
                onChange={(e) =>
                  mutate({
                    ...content,
                    reflections: { ...content.reflections, intro: e.target.value },
                  })
                }
                className={`${inputCls} min-h-20`}
                rows={2}
              />
            </Field>
            <div className="mt-4 space-y-6">
              {content.reflections.entries.map((entry, i) => (
                <div key={entry.id} className="rounded-xl border border-[var(--border-soft)] p-4">
                  <Field label="Title">
                    <input
                      value={entry.title}
                      onChange={(e) => {
                        const entries = [...content.reflections.entries];
                        entries[i] = { ...entry, title: e.target.value };
                        mutate({
                          ...content,
                          reflections: { ...content.reflections, entries },
                        });
                      }}
                      className={inputCls}
                    />
                  </Field>
                  <div className="mt-3">
                    <Field label="Reflection text">
                      <textarea
                        value={entry.body}
                        onChange={(e) => {
                          const entries = [...content.reflections.entries];
                          entries[i] = { ...entry, body: e.target.value };
                          mutate({
                            ...content,
                            reflections: { ...content.reflections, entries },
                          });
                        }}
                        className={`${inputCls} min-h-24`}
                        rows={3}
                      />
                    </Field>
                  </div>
                  <button
                    onClick={() =>
                      mutate({
                        ...content,
                        reflections: {
                          ...content.reflections,
                          entries: content.reflections.entries.filter((x) => x.id !== entry.id),
                        },
                      })
                    }
                    className={`${btnGhost} mt-3`}
                  >
                    Remove reflection
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "archive" ? (
        <div className="glass-card rounded-2xl p-6">
          <p className={labelCls}>Compiled portfolio PDF</p>
          <p className="mb-4 text-sm text-[var(--muted)]">
            Current: {content.archive.pdf ? content.archive.pdf : "not uploaded"}
          </p>
          <Field label="Archive note (shown on the Archive section)">
            <input
              value={content.archive.note}
              onChange={(e) =>
                mutate({
                  ...content,
                  archive: { ...content.archive, note: e.target.value },
                })
              }
              className={inputCls}
            />
          </Field>
          <div className="mt-4">
            <ArchiveUpload />
          </div>
        </div>
      ) : null}

      {tab === "collections" ? (
        <CollectionsEditor content={content} mutate={mutate} onMessage={setMessage} />
      ) : null}

      {tab === "settings" ? (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="mb-2 font-serif text-xl text-[var(--foreground)]">Backup & Restore</h2>
            <p className="mb-4 text-sm text-[var(--muted)]">
              Export all portfolio content as a JSON backup, or restore from a previous backup.
              Media files (PDFs, images, music) live in the data/media directory — include them
              in full backups.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={downloadBackup} className={btnGold}>
                Download backup
              </button>
              <input
                ref={restoreRef}
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) restoreBackup(f);
                  e.target.value = "";
                }}
              />
              <button onClick={() => restoreRef.current?.click()} className={btnGhost}>
                Restore from backup
              </button>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h2 className="mb-2 font-serif text-xl text-[var(--foreground)]">Account</h2>
            <p className="text-sm text-[var(--muted)]">
              Signed in as {email}. Change the password by running{" "}
              <code className="rounded bg-[var(--background-elevated)] px-2 py-0.5 text-[12px]">
                npm run admin:set-password -- &quot;new-password&quot;
              </code>{" "}
              on the server. Magic-link login activates automatically once Supabase credentials
              are configured (Stage 5 cloud setup).
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PortraitUpload({ onDone }: { onDone: () => Promise<void> }) {
  const router = useRouter();
  return (
    <input
      type="file"
      accept="image/*"
      className="block w-full text-sm text-[var(--muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--glow)] file:px-5 file:py-2.5 file:text-xs file:font-medium file:tracking-[0.15em] file:text-[var(--gold)] file:uppercase"
      onChange={async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const form = new FormData();
        form.set("file", file);
        form.set("kind", "portrait");
        const res = await fetch("/api/admin/upload", { method: "POST", body: form });
        if (res.ok) {
          await onDone();
          router.refresh();
        }
        e.target.value = "";
      }}
    />
  );
}

function HeroUpload({ onDone }: { onDone: () => Promise<void> }) {
  const router = useRouter();
  return (
    <input
      type="file"
      accept="image/*"
      className="block w-full text-sm text-[var(--muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--glow)] file:px-5 file:py-2.5 file:text-xs file:font-medium file:tracking-[0.15em] file:text-[var(--gold)] file:uppercase"
      onChange={async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const form = new FormData();
        form.set("file", file);
        form.set("kind", "hero");
        const res = await fetch("/api/admin/upload", { method: "POST", body: form });
        if (res.ok) {
          await onDone();
          router.refresh();
        }
        e.target.value = "";
      }}
    />
  );
}

function MusicUpload({
  currentTitle,
  currentArtist,
}: {
  currentTitle: string;
  currentArtist: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(currentTitle);
  const [artist, setArtist] = useState(currentArtist);
  return (
    <div className="space-y-3">
      <Field label="Track title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
      </Field>
      <Field label="Artist (optional)">
        <input value={artist} onChange={(e) => setArtist(e.target.value)} className={inputCls} />
      </Field>
      <input
        type="file"
        accept=".mp3,.wav,.ogg,.m4a"
        className="block w-full text-sm text-[var(--muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--glow)] file:px-5 file:py-2.5 file:text-xs file:font-medium file:tracking-[0.15em] file:text-[var(--gold)] file:uppercase"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const form = new FormData();
          form.set("file", file);
          form.set("kind", "music");
          form.set("title", title);
          form.set("artist", artist);
          const res = await fetch("/api/admin/upload", { method: "POST", body: form });
          if (res.ok) router.refresh();
          e.target.value = "";
        }}
      />
    </div>
  );
}

function ArchiveUpload() {
  const router = useRouter();
  return (
    <input
      type="file"
      accept=".pdf"
      className="block w-full text-sm text-[var(--muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--glow)] file:px-5 file:py-2.5 file:text-xs file:font-medium file:tracking-[0.15em] file:text-[var(--gold)] file:uppercase"
      onChange={async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const form = new FormData();
        form.set("file", file);
        form.set("kind", "archive-pdf");
        const res = await fetch("/api/admin/upload", { method: "POST", body: form });
        if (res.ok) router.refresh();
        e.target.value = "";
      }}
    />
  );
}
