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
        "Isang paglalakbay sa mga aktwal na gawain, aral, at tagumpay mula sa Piling Larang — batay sa mga dokumentadong output sa archive.",
      entries: [
        {
          id: "journey-01",
          title: "Pagkilala sa Panitikan: Talambuhay ni Lualhati Bautista",
          date: null,
          body: "Sinimulan ko ang paglalakbay sa Piling Larang sa pag-aaral ng buhay at mga ambag ni Lualhati Bautista sa panitikang Filipino. Sa gawaing ito, mas naunawaan ko kung paano naghuhugpong ang buhay ng isang manunulat sa kanyang mga akda.",
        },
        {
          id: "journey-02",
          title: "Pagsulat ng mga Memorandum",
          date: null,
          body: "Sanay ako sa pagsulat ng mga memorandum — mula sa kahilingan sa paggamit ng silid-aklatan hanggang sa memorandum para sa mga guro. Dito ko natutunan ang pormal at maingat na wika ng administratibong komunikasyon.",
        },
        {
          id: "journey-03",
          title: "Panukalang Proyekto: Pamamahala ng Basura sa Brgy. 6",
          date: null,
          body: "Bumuo ako ng panukalang proyekto tungkol sa pamamahala ng basura sa Barangay 6. Natutunan ko rito ang tamang estructura ng isang proposisyon — mula sa layunin hanggang sa mga hakbang ng pagpapatupad.",
        },
        {
          id: "journey-04",
          title: "Project LINIS para sa BRSHS",
          date: null,
          body: "Mas pinalawak ko ang aking kasanayan sa pamamagitan ng Project LINIS — isang mas malaking panukalang proyekto para sa Bicol Regional Science High School. Anim na pahina ng maingat na pagpaplano at pagsusulat.",
        },
        {
          id: "journey-05",
          title: "Position Paper: Tutol sa Pagbabalik ng Death Penalty",
          date: null,
          body: "Isa sa mga pinakamalaking gawain: isang position paper na tumututol sa pagbabalik ng death penalty sa Pilipinas. Ginawa ko muna itong draft, pagkatapos hinasa hanggang sa pangwakas na bersyon — natutunan kong paiigtingin ang isang argumento gamit ang ebidensya.",
        },
        {
          id: "journey-06",
          title: "Mga Quiz at Perpektong Skor",
          date: "2026-10-16",
          body: "Dumaan ako sa mga quiz at pagsusulit — kasama ang isang perpektong 15 sa 15, at isang quiz noong Oktubre 16, 2026 na may 9 sa 10. Bawat pagsusulit ay pagsasanay sa pagbasa nang mabuti at pagsagot nang may katiyakan.",
        },
        {
          id: "journey-07",
          title: "Mga Lagumang Pagsusulit at Term Examination",
          date: null,
          body: "Naisagawa ko ang unang lagumang pagsusulit na may kumpletong sagutang papel, at ang ikalawang terming pagsusulit sa Filipino sa Piling Larang. Patunay ang mga ito ng patuloy na pagsisikap sa buong semestre.",
        },
        {
          id: "journey-08",
          title: "Talumpati: Bato-bato sa Langit",
          date: null,
          body: "Nagsulat at nagtalumpati ako ng 'Bato-bato sa Langit' sa harap ng klase, at tinasa ng mga kapwa mag-aaral sa pamamagitan ng peer evaluation. Natutunan ko rito ang confidence sa paghahatid ng mensahe sa madla.",
        },
        {
          id: "journey-09",
          title: "Mga Malikhaing Gawa: Video Analysis at Larawang Sanaysay",
          date: null,
          body: "Nagsuri ako ng video tungkol sa kalikasan at pakikipagsapalaran sa Bataan, at gumawa ng larawang sanaysay mula sa aking personal na koleksyon. Patunay ang mga ito na ang pagkatuto ay maaari ring malikha at makita.",
        },
        {
          id: "journey-10",
          title: "Pagsulat ng Sintesis at Replektibong Sanaysay",
          date: null,
          body: "Isinulat ko ang sintesis tungkol sa epekto ng teknolohiya sa edukasyon, at ang replektibong sanaysay na 'Sa Hampas ng Alon, Sa Aral ng Lupa.' Sa mga huling gawaing ito, pinagsama ko ang lahat ng natutunan sa pagsusulat — pagsusuri, pagsasama-sama ng ideya, at paglalahad ng sariling pananaw.",
        },
      ],
    },
    reflections: {
      intro: "Mga personal na realisasyon at pananaw mula sa pag-aaral.",
      entries: [
        {
          id: "ref-piling-larang",
          title: "My Reflection on Piling Larang",
          body: `“Learning is not only about discovering new knowledge, but also about discovering what we are capable of expressing.”

Throughout our journey sa Piling Larang, marami akong natutunan tungkol sa kahalagahan ng wika, pagsusulat, at pagpapahayag ng ating mga saloobin. Dito ko mas naunawaan na ang wika ay hindi lamang ginagamit para makipagkomunikasyon, kundi isa rin itong paraan upang maibahagi natin ang ating mga ideya, karanasan, at damdamin sa ibang tao.

Sa simula, may mga activities at lessons na nahirapan akong gawin, especially when it came to organizing my thoughts, choosing the right words, and expressing my ideas through writing. May mga pagkakataon din na hindi ko alam kung paano sisimulan o kung paano ko maipapahayag nang maayos ang gusto kong sabihin. However, as we continued with our lessons, I gradually learned that writing is not about using complicated words. It is about delivering a meaningful message that other people can understand.

One of the most important lessons I learned is that every word has its own purpose. Sa bawat sanaysay na ginagawa natin, bawat ideyang ibinabahagi, at bawat gawaing tinatapos, may pagkakataon tayong mas makilala ang ating sarili at mas mahasa ang ating kakayahan. I realized that making mistakes is part of learning, and improvement does not happen overnight.

As the saying goes, “A journey of a thousand miles begins with a single step.” Para sa akin, bawat activity at challenge na pinagdaanan natin sa subject na ito ay isang hakbang tungo sa pagiging mas mahusay na manunulat at tagapagpahayag. Hindi man naging madali ang lahat, bawat karanasan ay may naituro sa akin.

Higit sa lahat, mas natutunan kong pahalagahan ang wikang Filipino. Bilang mga Pilipino, mahalagang hindi natin makalimutan ang sariling wika dahil bahagi ito ng ating kultura, pagkakakilanlan, at kasaysayan. Hindi lamang ito isang subject na kailangan nating ipasa, kundi isang mahalagang bahagi ng kung sino tayo bilang mamamayan ng ating bansa.

Looking back, masasabi kong ang Piling Larang ay hindi lamang tungkol sa pagsusulat at paggawa ng mga academic activities. It also taught me to become more thoughtful, creative, and confident in expressing my ideas. Maaaring marami pa akong kailangang matutunan at pagbutihin, pero alam kong may mga bagay akong dadalhin mula sa subject na ito.

As I end this journey, I want to remember one simple saying: “Hindi kailangang maging perpekto ang bawat salitang isinusulat, ang mahalaga ay may katotohanan at kahulugang nais itong ipahayag.”

Sa huli, natutunan ko na ang bawat salita ay may kakayahang magbigay ng kahulugan, magbahagi ng karanasan, at mag-iwan ng aral. And perhaps, that is one of the greatest things Piling Larang has taught me—not just how to write, but how to give meaning to the words I express.`,
        },
      ],
    },
    acknowledgments: {
      teacherMessage:
        "Nagpapasalamat ako nang taos-puso kay G. Jose Martin P. Bongao, ang aming guro sa Piling Larang, sa kanyang gabay, pasensya, at inspirasyon. Ang kanyang pagtuturo ay hindi lamang nagturo sa akin ng mga aralin sa asignatura, kundi pati na rin ng disiplina at pagpapahalaga sa bawat gawain.",
      dedication:
        "Iniaalay ko ang portfolio na ito sa aking pamilya na laging sumusuporta sa aking pag-aaral, at sa lahat ng nagtulungan upang maisakatuparan ang mga gawaing nakalimbag sa pahinang ito.",
    },
    archive: {
      pdf: null,
      note: "Ang kumpletong compiled portfolio — lahat ng akademikong gawain sa isang dokumento.",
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
      title: "Pahintulot",
      artist: "Shirebound & Busking",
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
