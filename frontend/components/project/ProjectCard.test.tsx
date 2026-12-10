import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getProjects, getSite } from "@/content";
import { LOCALES } from "@/lib/locale";
import { ProjectCard } from "./ProjectCard";

// Phase 4 done-when: removing the Arena's preliminary flag removes the
// stamp everywhere, with no other change.
describe.each(LOCALES)("the preliminary stamp (%s)", (locale) => {
  const arena = getProjects(locale).find((p) => p.slug === "the-arena")!;
  const labels = getSite(locale).projects;
  const render = (preliminary: boolean) =>
    renderToStaticMarkup(
      <ProjectCard project={{ ...arena, preliminary }} labels={labels} />,
    );

  it("is on the Arena's card while the content flags it preliminary", () => {
    expect(arena.preliminary).toBe(true);
    expect(render(true)).toContain(`>${labels.stamp}</p>`);
  });

  it("goes when the flag is removed, and nothing else changes", () => {
    const withStamp = render(true);
    const withoutStamp = render(false);
    const stamp = /<p class="stamp[^"]*">[^<]*<\/p>/;
    expect(withStamp).toMatch(stamp);
    expect(withoutStamp).not.toMatch(stamp);
    expect(withStamp.replace(stamp, "")).toBe(withoutStamp);
  });
});
