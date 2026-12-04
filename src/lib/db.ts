import "server-only";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Activity, Content } from "@/lib/types";

export const DATA_DIR = process.env.JP_DATA_DIR || join(process.cwd(), "data");
export const MEDIA_DIR = join(DATA_DIR, "media");
const CONTENT_FILE = join(DATA_DIR, "content.json");

function defaultContent(): Content {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    profile: {
      fullName: "Jyrus Ace P. Pampolina",
      gradeSection: "Grade 12 — Patient",
      school: "Bicol Regional Science High School",
      subject: "Piling Larang sa Filipino",
      schoolYear: "2026–2027",
      tagline: "A Collection of Works, Learning, and Expression",
      filipinoTagline: "Isang Koleksiyon ng mga Gawa, Pagkatuto, at Pagpapahayag.",
      aboutIntro:
        "Ako si Jyrus Ace P. Pampolina, isang mag-aaral mula sa Grade 12–Patient ng Bicol Regional Science High School. Bilang isang mag-aaral, pinahahalagahan ko ang pagkatuto, paglinang ng aking kakayahan, at pagtuklas ng mga bagong kaalaman. Naniniwala ako na bawat gawaing pang-akademiko ay nagbibigay ng pagkakataong maipahayag ang aking mga ideya, mapalawak ang aking pang-unawa, at mapaunlad ang aking sarili.",
      goals:
        "Layunin kong patuloy na mapalawak ang aking kaalaman, malinang ang aking mga kakayahan, at maging isang responsable at mahusay na mag-aaral. Nais kong gamitin ang mga natutuhan ko hindi lamang upang makamit ang aking mga layuning pang-akademiko, kundi upang maging handa sa mga hamon at oportunidad sa hinaharap.",
      interests: [
        { title: "Science and Biology", filipino: "Agham at Biyolohiya" },
        { title: "Technology and Computers", filipino: "Teknolohiya at Kompyuter" },
        { title: "Research and Writing", filipino: "Pananaliksik at Pagsulat" },
      ],
      portrait: null,
      heroImage: null,
    },
    teacher: {
      name: "Jose Martin P. Bongao",
      role: "Piling Larang Teacher",
      school: "Bicol Regional Science High School",
    },
    activities: [],
    journey: {
      intro:
        "Ang bahaging ito ay ibabatay lamang sa mga aktwal na gawain at impormasyong makikita sa compiled portfolio document.",
      entries: [],
    },
    reflections: {
      intro: "Mga personal na realisasyon at pananaw mula sa pag-aaral.",
      entries: [],
    },
    acknowledgments: {
      teacherMessage:
        "Nagpapasalamat ako nang taos-puso kay G. Jose Martin P. Bongao, ang aming guro sa Piling Larang, sa kanyang gabay, pasensya, at inspirasyon. Ang kanyang pagtuturo ay hindi lamang nagturo sa akin ng mga aralin sa asignatura, kundi pati na rin ng disiplina at pagpapahalaga sa bawat gawain.",
      dedication:
        "Iniaalay ko ang portfolio na ito sa aking pamilya na laging sumusuporta sa aking pag-aaral, at sa lahat ng nagtulungan upang maisakatuparan ang mga gawaing nakalimbag sa pahinang ito.",
    },
    archive: {
      pdf: null,
      note: "Ang buong orihinal na dokumento ay ilalagay dito pagkatapos ma-upload ang compiled PDF.",
    },
    education: [
      {
        id: "edu-brshs",
        institution: "Bicol Regional Science High School",
        logo: null,
        qualification: "Secondary Education",
        field: "Grade 12 — Patient",
        startDate: "",
        endDate: "",
        status: "Currently enrolled",
        description: "School Year 2026–2027. Piling Larang sa Filipino under G. Jose Martin P. Bongao.",
      },
    ],
    experience: [],
    certificates: [],
    awards: [],
    socials: [],
    testimonials: [],
    gallery: [
      { id: "gal-1", src: "/gallery-1.jpeg", caption: "" },
      { id: "gal-2", src: "/gallery-2.jpeg", caption: "" },
      { id: "gal-3", src: "/gallery-3.jpeg", caption: "" },
      { id: "gal-4", src: "/gallery-4.jpeg", caption: "" },
      { id: "gal-5", src: "/gallery-5.jpeg", caption: "" },
    ],
    contact: {
      note: "Para sa mga katanungan tungkol sa portfolio na ito, maaari akong kontakin sa pamamagitan ng pindutan sa ibaba.",
      footerText: "© 2027 Jyrus Ace P. Pampolina. All Rights Reserved.",
    },
    music: {
      file: null,
      title: "Favorite Vice",
      artist: "Arthur Nery",
    },
  };
}

export function readContent(): Content {
  if (!existsSync(CONTENT_FILE)) {
    return defaultContent();
  }
  try {
    const raw = JSON.parse(readFileSync(CONTENT_FILE, "utf-8")) as Content;
    const base = defaultContent();
    return {
      ...base,
      ...raw,
      profile: { ...base.profile, ...raw.profile },
      teacher: { ...base.teacher, ...raw.teacher },
      journey: { ...base.journey, ...raw.journey },
      reflections: { ...base.reflections, ...raw.reflections },
      acknowledgments: { ...base.acknowledgments, ...raw.acknowledgments },
      archive: { ...base.archive, ...raw.archive },
      education: Array.isArray(raw.education) ? raw.education : base.education,
      experience: Array.isArray(raw.experience) ? raw.experience : base.experience,
      certificates: Array.isArray(raw.certificates) ? raw.certificates : base.certificates,
      awards: Array.isArray(raw.awards) ? raw.awards : base.awards,
      socials: Array.isArray(raw.socials) ? raw.socials : base.socials,
      testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : base.testimonials,
      gallery: Array.isArray(raw.gallery) ? raw.gallery : base.gallery,
      contact: { ...base.contact, ...raw.contact },
      music: { ...base.music, ...raw.music },
    };
  } catch {
    return defaultContent();
  }
}

export function ensureDirs(): void {
  try {
    if (!existsSync(MEDIA_DIR)) {
      mkdirSync(MEDIA_DIR, { recursive: true });
    }
  } catch {
    throw new Error(
      `Data directory is not writable: ${DATA_DIR}. Set JP_DATA_DIR to a writable path (e.g. /tmp/data on Vercel).`
    );
  }
}

export function writeContent(content: Content): void {
  ensureDirs();
  const updated: Content = { ...content, updatedAt: new Date().toISOString() };
  const tmp = `${CONTENT_FILE}.tmp`;
  writeFileSync(tmp, JSON.stringify(updated, null, 2), "utf-8");
  renameSync(tmp, CONTENT_FILE);
}

export function publishedActivities(content: Content): Activity[] {
  return content.activities
    .filter((a) => a.published)
    .sort((a, b) => a.number - b.number);
}

export function newId(): string {
  return `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
