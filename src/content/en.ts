import { profile } from "./profile";
import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: `${profile.name} · Fullstack Developer`,
    description: "A fullstack developer's portfolio: web, mobile and what is behind them.",
  },
  nav: { about: "About", skills: "Skills", projects: "Projects", build: "Under the hood" },
  hero: {
    greeting: `Hi, I'm ${profile.name}`,
    headline: "Fullstack Developer",
    intro: "I build products from the interface to the server, and I'm taking them to mobile too.",
    cta: "See projects",
  },
  about: {
    title: "About",
    paragraphs: [
      "I like owning a feature end to end: modelling the data, writing the API, building the interface and shipping it.",
      "This site is a small project of its own, showing how I pick tools and organise code.",
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { name: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { name: "Backend", items: ["Java"] },
      { name: "Mobile", items: ["Kotlin Multiplatform", "Compose Multiplatform", "Flutter"] },
      { name: "Tooling", items: ["Git", "GitHub Actions", "pnpm"] },
    ],
  },
  projects: {
    title: "Projects",
    soon: "Coming soon",
    view: "View source",
    items: [
      {
        id: "portfolio",
        title: "This portfolio",
        description: "A bilingual static site with dark mode, automated tests before every release.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        status: "live",
        href: profile.repo,
      },
      {
        id: "mobile-app",
        title: "Mobile app",
        description: "It will show up here once it is on the stores.",
        tags: ["Mobile"],
        status: "soon",
      },
    ],
  },
  build: {
    title: "How this site is built",
    points: [
      { name: "Static rendering", detail: "Next.js writes the HTML at build time, so there is no server." },
      { name: "Type safety", detail: "Both languages share one TypeScript type; a missing field fails the build." },
      { name: "Testing", detail: "Vitest for the content, Playwright against the built site." },
      { name: "Releases", detail: "One script lints, type-checks and tests, and publishes only if all pass." },
    ],
  },
  footer: { contact: "Contact" },
  ui: { toggleTheme: "Toggle light/dark theme", otherLanguage: "Tiếng Việt" },
  notFound: { title: "Page not found", back: "Back to home" },
};
