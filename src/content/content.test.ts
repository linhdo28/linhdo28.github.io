import { describe, expect, it } from "vitest";
import { content } from ".";

const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : Object.values(value as object).flatMap(strings);

describe("content", () => {
  it.each(Object.entries(content))("%s has no blank text", (_, locale) => {
    expect(strings(locale).filter((text) => !text.trim())).toEqual([]);
  });

  it("lists the same projects in every language", () => {
    const summary = (locale: keyof typeof content) =>
      content[locale].projects.items.map(({ id, status, href, tags }) => ({
        id,
        status,
        href,
        tags: tags.length,
      }));

    expect(summary("en")).toEqual(summary("vi"));
  });
});
