/**
 * COLLECTED WORKS — THE ACADEMIC ARCHIVE
 * The 18 documents below are Jyrus's actual school submissions,
 * preserved as-is. Titles and descriptions are derived directly
 * from the supplied filenames and document contents — nothing invented.
 */

export type ArchiveCategoryId =
  | "written"
  | "projects"
  | "speeches"
  | "creative"
  | "assessments";

export type ArchiveDoc = {
  id: string;
  num: string;
  title: string;
  category: ArchiveCategoryId;
  type: string;
  description: string;
  file: string;
  thumb: string;
  pages: number;
};

export const ARCHIVE_CATEGORIES: {
  id: ArchiveCategoryId;
  label: string;
  fil: string;
}[] = [
  { id: "written", label: "Written Works", fil: "Mga Akdang Sinulat" },
  { id: "projects", label: "Projects & Proposals", fil: "Mga Proyekto at Panukala" },
  { id: "speeches", label: "Speeches & Presentations", fil: "Mga Talumpati at Paglalahad" },
  { id: "creative", label: "Creative Works", fil: "Mga Malikhaing Gawa" },
  { id: "assessments", label: "Assessments & Examinations", fil: "Mga Pagtataya at Pagsusulit" },
];

export const ARCHIVE_DOCS: ArchiveDoc[] = [
  {
    id: "doc-01",
    num: "01",
    title: "Talambuhay at Ambag ni Lualhati Bautista",
    category: "written",
    type: "Biographical Report",
    description:
      "Talambuhay at mga ambag ni Lualhati Bautista sa panitikang Filipino.",
    file: "/archive/01_Talambuhay_at_Ambag_ni_Lualhati_Bautista.pdf",
    thumb: "/archive/thumbs/01_Talambuhay_at_Ambag_ni_Lualhati_Bautista.jpg",
    pages: 1,
  },
  {
    id: "doc-02",
    num: "02",
    title: "Panukalang Proyekto: Pamamahala ng Basura sa Brgy. 6",
    category: "projects",
    type: "Project Proposal",
    description:
      "Panukalang proyekto tungkol sa pamamahala ng basura sa Barangay 6.",
    file: "/archive/02_Panukalang_Proyekto_Pamamahala_ng_Basura_Brgy_6.pdf",
    thumb: "/archive/thumbs/02_Panukalang_Proyekto_Pamamahala_ng_Basura_Brgy_6.jpg",
    pages: 1,
  },
  {
    id: "doc-03",
    num: "03",
    title: "Memorandum: Kahilingan sa Paggamit ng Silid-Aklatan",
    category: "projects",
    type: "Memorandum",
    description:
      "Memo ng kahilingan para sa paggamit ng silid-aklatan.",
    file: "/archive/03_Memorandum_Kahilingan_Paggamit_ng_Silid_Aklatan.pdf",
    thumb: "/archive/thumbs/03_Memorandum_Kahilingan_Paggamit_ng_Silid_Aklatan.jpg",
    pages: 1,
  },
  {
    id: "doc-04",
    num: "04",
    title: "Memorandum: Paaralan para sa mga Guro",
    category: "projects",
    type: "Memorandum",
    description:
      "Memorandum tungkol sa paaralan para sa mga guro.",
    file: "/archive/04_Memorandum_Paaralan_para_sa_mga_Guro.pdf",
    thumb: "/archive/thumbs/04_Memorandum_Paaralan_para_sa_mga_Guro.jpg",
    pages: 1,
  },
  {
    id: "doc-05",
    num: "05",
    title: "Position Paper: Tutol sa Pagbabalik ng Death Penalty (Final)",
    category: "written",
    type: "Position Paper",
    description:
      "Pangwakas na position paper na tumututol sa pagbabalik ng death penalty sa Pilipinas.",
    file: "/archive/05_Position_Paper_Tutol_sa_Death_Penalty_Final.pdf",
    thumb: "/archive/thumbs/05_Position_Paper_Tutol_sa_Death_Penalty_Final.jpg",
    pages: 3,
  },
  {
    id: "doc-06",
    num: "06",
    title: "Piling Larang Quiz — Score 15 of 15",
    category: "assessments",
    type: "Quiz",
    description:
      "Pagsusulit sa Piling Larang na nakakuha ng perpektong skor na 15 sa 15.",
    file: "/archive/06_Piling_Larang_Quiz_Score_15_of_15.pdf",
    thumb: "/archive/thumbs/06_Piling_Larang_Quiz_Score_15_of_15.jpg",
    pages: 1,
  },
  {
    id: "doc-07",
    num: "07",
    title: "Piling Larang Quiz (October 16, 2026) — Score 9 of 10",
    category: "assessments",
    type: "Quiz",
    description:
      "Quiz sa Piling Larang noong Oktubre 16, 2026 na may skor na 9 sa 10.",
    file: "/archive/07_Piling_Larang_Quiz_October_16_2026_Score_9_of_10.pdf",
    thumb: "/archive/thumbs/07_Piling_Larang_Quiz_October_16_2026_Score_9_of_10.jpg",
    pages: 1,
  },
  {
    id: "doc-08",
    num: "08",
    title: "Piling Larang Rubric and Score Record — 25 Points",
    category: "assessments",
    type: "Rubric & Score Record",
    description:
      "Rubric at tala ng skor para sa isang gawain na may kabuuang 25 puntos.",
    file: "/archive/08_Piling_Larang_Rubric_and_Score_Record_25_Points.pdf",
    thumb: "/archive/thumbs/08_Piling_Larang_Rubric_and_Score_Record_25_Points.jpg",
    pages: 1,
  },
  {
    id: "doc-09",
    num: "09",
    title: "Video Analysis: All in One — Nature and Adventure in Bataan",
    category: "creative",
    type: "Video Analysis",
    description:
      "Pagsusuri sa video tungkol sa kalikasan at pakikipagsapalaran sa Bataan.",
    file: "/archive/09_Video_Analysis_All_in_One_Nature_and_Adventure_in_Bataan.pdf",
    thumb: "/archive/thumbs/09_Video_Analysis_All_in_One_Nature_and_Adventure_in_Bataan.jpg",
    pages: 1,
  },
  {
    id: "doc-10",
    num: "10",
    title: "Unang Lagumang Pagsusulit — Answer Sheet and Responses",
    category: "assessments",
    type: "Answer Sheet",
    description:
      "Sagutang papel at mga tugon sa unang lagumang pagsusulit.",
    file: "/archive/10_Unang_Lagumang_Pagsusulit_Answer_Sheet_and_Responses.pdf",
    thumb: "/archive/thumbs/10_Unang_Lagumang_Pagsusulit_Answer_Sheet_and_Responses.jpg",
    pages: 2,
  },
  {
    id: "doc-11",
    num: "11",
    title: "Talumpati: Bato-bato sa Langit",
    category: "speeches",
    type: "Speech Manuscript",
    description:
      "Talumpating hango sa aral ng 'bato-bato sa langit'.",
    file: "/archive/11_Talumpati_Bato_bato_sa_Langit.pdf",
    thumb: "/archive/thumbs/11_Talumpati_Bato_bato_sa_Langit.jpg",
    pages: 1,
  },
  {
    id: "doc-12",
    num: "12",
    title: "Peer Evaluation of Mananalumpati: Jyrus Ace Pampolina",
    category: "speeches",
    type: "Peer Evaluation",
    description:
      "Pagtataya ng mga kapwa mag-aaral sa pagtalumpati.",
    file: "/archive/12_Peer_Evaluation_of_Mananalumpati_Jyrus_Ace_Pampolina.pdf",
    thumb: "/archive/thumbs/12_Peer_Evaluation_of_Mananalumpati_Jyrus_Ace_Pampolina.jpg",
    pages: 1,
  },
  {
    id: "doc-13",
    num: "13",
    title: "Sa Hampas ng Alon, Sa Aral ng Lupa — Reflective Essay",
    category: "written",
    type: "Reflective Essay",
    description:
      "Replektibong sanaysay tungkol sa mga aral na dala ng buhay.",
    file: "/archive/13_Sa_Hampas_ng_Alon_Sa_Aral_ng_Lupa_Reflective_Essay.pdf",
    thumb: "/archive/thumbs/13_Sa_Hampas_ng_Alon_Sa_Aral_ng_Lupa_Reflective_Essay.jpg",
    pages: 2,
  },
  {
    id: "doc-14",
    num: "14",
    title: "Project Proposal: Project LINIS (BRSHS)",
    category: "projects",
    type: "Project Proposal",
    description:
      "Panukalang proyekto ng Project LINIS para sa Bicol Regional Science High School.",
    file: "/archive/14_Project_Proposal_Project_LINIS_BRSHS.pdf",
    thumb: "/archive/thumbs/14_Project_Proposal_Project_LINIS_BRSHS.jpg",
    pages: 6,
  },
  {
    id: "doc-15",
    num: "15",
    title: "Larawang Sanaysay — Personal Collection",
    category: "creative",
    type: "Photo Essay",
    description:
      "Larawang sanaysay mula sa personal na koleksyon.",
    file: "/archive/15_Larawang_Sanaysay_Personal_Collection.pdf",
    thumb: "/archive/thumbs/15_Larawang_Sanaysay_Personal_Collection.jpg",
    pages: 4,
  },
  {
    id: "doc-16",
    num: "16",
    title: "Position Paper (Draft): Death Penalty",
    category: "written",
    type: "Position Paper Draft",
    description:
      "Unang draft ng position paper tungkol sa death penalty.",
    file: "/archive/16_Position_Paper_Draft_Death_Penalty.pdf",
    thumb: "/archive/thumbs/16_Position_Paper_Draft_Death_Penalty.jpg",
    pages: 2,
  },
  {
    id: "doc-17",
    num: "17",
    title: "Pagsulat ng Sintesis: Epekto ng Teknolohiya sa Edukasyon",
    category: "written",
    type: "Synthesis",
    description:
      "Sintesis tungkol sa epekto ng teknolohiya sa edukasyon.",
    file: "/archive/17_Pagsulat_ng_Sintesis_Epekto_ng_Teknolohiya_sa_Edukasyon.pdf",
    thumb: "/archive/thumbs/17_Pagsulat_ng_Sintesis_Epekto_ng_Teknolohiya_sa_Edukasyon.jpg",
    pages: 2,
  },
  {
    id: "doc-18",
    num: "18",
    title: "Ikalawang Terming Pagsusulit — Filipino sa Piling Larang",
    category: "assessments",
    type: "Term Examination",
    description:
      "Ikalawang terming pagsusulit sa Filipino sa Piling Larang.",
    file: "/archive/18_Ikalawang_Terming_Pagsusulit_Filipino_sa_Piling_Larang.pdf",
    thumb: "/archive/thumbs/18_Ikalawang_Terming_Pagsusulit_Filipino_sa_Piling_Larang.jpg",
    pages: 1,
  },
];

export const ARCHIVE_TOTAL = ARCHIVE_DOCS.length;
export const ARCHIVE_CATEGORY_COUNT = ARCHIVE_CATEGORIES.length;

export function categoryLabel(id: ArchiveCategoryId): string {
  return ARCHIVE_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
