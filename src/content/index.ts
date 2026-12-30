import { en } from "./en";
import type { Content, Locale } from "./types";
import { vi } from "./vi";

export const content: Record<Locale, Content> = { vi, en };
export const localePath: Record<Locale, string> = { vi: "/", en: "/en/" };
export const otherLocale: Record<Locale, Locale> = { vi: "en", en: "vi" };
