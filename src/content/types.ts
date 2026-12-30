export type Locale = "vi" | "en";

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "live" | "soon";
  href?: string;
};

export type Content = {
  meta: { title: string; description: string };
  nav: { about: string; skills: string; projects: string; build: string };
  hero: { greeting: string; headline: string; intro: string; cta: string };
  about: { title: string; paragraphs: string[] };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  projects: {
    title: string;
    soon: string;
    view: string;
    items: Project[];
  };
  build: { title: string; points: { name: string; detail: string }[] };
  footer: { contact: string };
  ui: { toggleTheme: string; otherLanguage: string };
  notFound: { title: string; back: string };
};
