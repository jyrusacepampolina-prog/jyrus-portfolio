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
  music: {
    file: string | null;
    title: string;
    artist: string;
  };
};
