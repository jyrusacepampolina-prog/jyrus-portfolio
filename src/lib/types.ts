export type Interest = {
  title: string;
  filipino: string;
};

export type Activity = {
  id: string;
  number: number;
  title: string;
  category: string;
  date: string | null;
  competency: string | null;
  preview: string;
  content: string;
  images: string[];
  contributors: string[];
  attachment: string | null;
  published: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type JourneyEntry = {
  id: string;
  title: string;
  date: string | null;
  body: string;
};

export type ReflectionEntry = {
  id: string;
  title: string;
  body: string;
};

export type EducationEntry = {
  id: string;
  institution: string;
  logo: string | null;
  qualification: string;
  field: string;
  startDate: string;
  endDate: string;
  status: string;
  description: string;
};

export type ExperienceEntry = {
  id: string;
  organization: string;
  logo: string | null;
  role: string;
  startDate: string;
  endDate: string;
  status: string;
  description: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string | null;
};

export type Award = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string | null;
};

export type GalleryImage = {
  id: string;
  src: string | null;
  caption: string;
};

export type SocialLink = {
  id: string;
  platform: string;
  handle: string;
  url: string;
};

export type Testimonial = {
  id: string;
  name: string;
  date: string;
  text: string;
};

export type Content = {
  version: number;
  updatedAt: string;
  profile: {
    fullName: string;
    gradeSection: string;
    school: string;
    subject: string;
    schoolYear: string;
    tagline: string;
    filipinoTagline: string;
    aboutIntro: string;
    goals: string;
    interests: Interest[];
    portrait: string | null;
    heroImage: string | null;
  };
  teacher: {
    name: string;
    role: string;
    school: string;
  };
  activities: Activity[];
  journey: {
    intro: string;
    entries: JourneyEntry[];
  };
  reflections: {
    intro: string;
    entries: ReflectionEntry[];
  };
  acknowledgments: {
    teacherMessage: string;
    dedication: string;
  };
  archive: {
    pdf: string | null;
    note: string;
  };
  education: EducationEntry[];
  experience: ExperienceEntry[];
  certificates: Certificate[];
  awards: Award[];
  socials: SocialLink[];
  testimonials: Testimonial[];
  gallery: GalleryImage[];
  contact: {
    note: string;
    footerText: string;
  };
  music: {
    file: string | null;
    title: string;
    artist: string;
  };
};
