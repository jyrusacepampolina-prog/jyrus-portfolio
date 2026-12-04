"use client";

import { useState } from "react";
import type { Content } from "@/lib/types";

type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "image";
};

type CollectionDef = {
  key: "education" | "experience" | "certificates" | "awards" | "socials" | "testimonials";
  label: string;
  addLabel: string;
  fields: FieldDef[];
  make: () => Record<string, unknown>;
};

const newId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

const COLLECTIONS: CollectionDef[] = [
  {
    key: "education",
    label: "Education",
    addLabel: "Add education entry",
    fields: [
      { name: "institution", label: "Institution", type: "text" },
      { name: "qualification", label: "Qualification", type: "text" },
      { name: "field", label: "Course / Grade / Section", type: "text" },
      { name: "startDate", label: "Start (year or label)", type: "text" },
      { name: "endDate", label: "End (year or label)", type: "text" },
      { name: "status", label: "Status label (e.g. Currently enrolled)", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "logo", label: "Institution logo", type: "image" },
    ],
    make: () => ({
      id: newId(),
      institution: "",
      logo: null,
      qualification: "",
      field: "",
      startDate: "",
      endDate: "",
      status: "",
      description: "",
    }),
  },
  {
    key: "experience",
    label: "Experience",
    addLabel: "Add experience entry",
    fields: [
      { name: "organization", label: "Organization", type: "text" },
      { name: "role", label: "Role / Position", type: "text" },
      { name: "startDate", label: "Start (year or label)", type: "text" },
      { name: "endDate", label: "End (year or label)", type: "text" },
      { name: "status", label: "Status label", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "logo", label: "Organization logo", type: "image" },
    ],
    make: () => ({
      id: newId(),
      organization: "",
      logo: null,
      role: "",
      startDate: "",
      endDate: "",
      status: "",
      description: "",
    }),
  },
  {
    key: "certificates",
    label: "Certificates",
    addLabel: "Add certificate",
    fields: [
      { name: "title", label: "Certificate title", type: "text" },
      { name: "issuer", label: "Issuing organization", type: "text" },
      { name: "date", label: "Date (when available)", type: "text" },
      { name: "image", label: "Certificate image", type: "image" },
    ],
    make: () => ({ id: newId(), title: "", issuer: "", date: "", image: null }),
  },
  {
    key: "awards",
    label: "Awards & Achievements",
    addLabel: "Add award",
    fields: [
      { name: "title", label: "Award title", type: "text" },
      { name: "issuer", label: "Awarded by", type: "text" },
      { name: "date", label: "Date (when available)", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Award image (optional)", type: "image" },
    ],
    make: () => ({ id: newId(), title: "", issuer: "", date: "", description: "", image: null }),
  },
  {
    key: "socials",
    label: "Social Media Links",
    addLabel: "Add social link",
    fields: [
      { name: "platform", label: "Platform (e.g. Facebook)", type: "text" },
      { name: "handle", label: "Username / handle", type: "text" },
      { name: "url", label: "Profile URL", type: "text" },
    ],
    make: () => ({ id: newId(), platform: "", handle: "", url: "" }),
  },
  {
    key: "testimonials",
    label: "Visitor Messages",
    addLabel: "Add visitor message",
    fields: [
      { name: "name", label: "Visitor name", type: "text" },
      { name: "date", label: "Date", type: "text" },
      { name: "text", label: "Message", type: "textarea" },
    ],
    make: () => ({ id: newId(), name: "", date: "", text: "" }),
  },
];

const inputCls =
  "w-full rounded-lg border border-[var(--border-soft)] bg-[var(--background-elevated)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--gold-dim)] focus:outline-none";
const labelCls = "mb-1.5 block text-[10px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase";
const btnGold =
  "rounded-full border border-[var(--gold-dim)] bg-[var(--glow)] px-6 py-2.5 text-xs font-medium tracking-[0.15em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--gold-dim)] disabled:opacity-40";
const btnGhost =
  "rounded-full border border-[var(--border-soft)] px-5 py-2.5 text-xs font-medium tracking-[0.15em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--foreground)] disabled:opacity-40";

type Item = Record<string, unknown> & { id: string };

export default function CollectionsEditor({
  content,
  mutate,
  onMessage,
}: {
  content: Content;
  mutate: (next: Content) => void;
  onMessage: (msg: string) => void;
}) {
  const [openKeys, setOpenKeys] = useState<Record<string, boolean>>({});
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const itemsOf = (key: CollectionDef["key"]): Item[] =>
    (content[key] as unknown as Item[]) ?? [];

  const setItems = (key: CollectionDef["key"], items: Item[]) => {
    mutate({ ...content, [key]: items } as Content);
  };

  const updateItem = (
    key: CollectionDef["key"],
    itemId: string,
    patch: Record<string, unknown>
  ) => {
    setItems(
      key,
      itemsOf(key).map((item) => (item.id === itemId ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (key: CollectionDef["key"], itemId: string) => {
    setItems(key, itemsOf(key).filter((item) => item.id !== itemId));
  };

  const addItem = (def: CollectionDef) => {
    setItems(def.key, [...itemsOf(def.key), def.make() as Item]);
  };

  const uploadImage = async (
    key: CollectionDef["key"],
    itemId: string,
    field: string,
    file: File
  ) => {
    const form = new FormData();
    form.set("file", file);
    form.set("kind", "image");
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const data = await res.json();
    if (!res.ok) {
      onMessage(data.error || "Upload failed");
      return;
    }
    updateItem(key, itemId, { [field]: data.filename });
    onMessage(`Uploaded: ${data.filename}`);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--muted)]">
        Edit the extra portfolio collections. Remember to press Publish changes to
        save.
      </p>
      {COLLECTIONS.map((def) => {
        const items = itemsOf(def.key);
        const open = openKeys[def.key] ?? true;
        return (
          <div key={def.key} className="glass-card rounded-2xl">
            <button
              type="button"
              onClick={() => setOpenKeys((s) => ({ ...s, [def.key]: !open }))}
              className="flex w-full items-center justify-between p-5 text-left"
              aria-expanded={open}
            >
              <span className="font-serif text-lg text-[var(--foreground)]">
                {def.label}
                <span className="ml-3 rounded-full bg-[var(--glow)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--gold)]">
                  {items.length}
                </span>
              </span>
              <span aria-hidden="true" className="text-[var(--muted)]">
                {open ? "−" : "+"}
              </span>
            </button>

            {open ? (
              <div className="space-y-4 border-t border-[var(--border-soft)] p-5">
                {items.length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">No entries yet.</p>
                ) : (
                  items.map((item) => {
                    const itemOpen = openItems[item.id] ?? true;
                    const titleField = def.fields[0].name as string;
                    const title = String(item[titleField] || "").trim();
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[var(--border-soft)] bg-[var(--background-elevated)]"
                      >
                        <div className="flex items-center justify-between gap-3 p-4">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenItems((s) => ({ ...s, [item.id]: !itemOpen }))
                            }
                            className="min-w-0 flex-1 text-left"
                            aria-expanded={itemOpen}
                          >
                            <span className="block truncate text-sm font-semibold text-[var(--foreground)]">
                              {title || `Untitled ${def.label.toLowerCase()} entry`}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(def.key, item.id)}
                            className={btnGhost}
                          >
                            Remove
                          </button>
                        </div>

                        {itemOpen ? (
                          <div className="space-y-4 border-t border-[var(--border-soft)] p-4">
                            {def.fields.map((field) => (
                              <div key={field.name}>
                                <span className={labelCls}>{field.label}</span>
                                {field.type === "textarea" ? (
                                  <textarea
                                    rows={3}
                                    value={String(item[field.name] ?? "")}
                                    onChange={(e) =>
                                      updateItem(def.key, item.id, {
                                        [field.name]: e.target.value,
                                      })
                                    }
                                    className={inputCls}
                                  />
                                ) : field.type === "image" ? (
                                  <div className="flex flex-wrap items-center gap-3">
                                    {item[field.name] ? (
                                      <img
                                        src={`/api/media/${String(item[field.name])}`}
                                        alt=""
                                        className="h-14 w-14 rounded-lg object-cover"
                                      />
                                    ) : null}
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="block w-full text-sm text-[var(--muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--glow)] file:px-5 file:py-2.5 file:text-xs file:font-medium file:tracking-[0.15em] file:text-[var(--gold)] file:uppercase"
                                      onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        e.target.value = "";
                                        if (file)
                                          await uploadImage(
                                            def.key,
                                            item.id,
                                            field.name,
                                            file
                                          );
                                      }}
                                    />
                                  </div>
                                ) : (
                                  <input
                                    value={String(item[field.name] ?? "")}
                                    onChange={(e) =>
                                      updateItem(def.key, item.id, {
                                        [field.name]: e.target.value,
                                      })
                                    }
                                    className={inputCls}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })
                )}
                <button type="button" onClick={() => addItem(def)} className={btnGold}>
                  {def.addLabel}
                </button>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
