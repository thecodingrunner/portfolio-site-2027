import { SheetFrame } from "@/components/drawing/SheetFrame";
import { SheetHeading } from "@/components/drawing/SheetHeading";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import { ProjectCard } from "@/components/project/ProjectCard";
import type { LocalizedProject, LocalizedSite } from "@/content";

export type ProjectsSheetProps = {
  copy: LocalizedSite["projects"];
  projects: LocalizedProject[];
  labels: LocalizedSite["titleBlock"];
  /** A range, e.g. "FM-03–06": one sheet per project */
  dwg: string;
  currentRev: string;
};

/** Sheets 03–06: the drawing register, one card per project. */
export function ProjectsSheet({
  copy,
  projects,
  labels,
  dwg,
  currentRev,
}: ProjectsSheetProps) {
  return (
    <SheetFrame
      id="projects"
      labelledBy="h-projects"
      titleBlock={
        <TitleBlock
          variant="compact"
          labels={labels}
          dwg={dwg}
          title={copy.title}
          rev={currentRev}
        />
      }
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <SheetHeading id="h-projects" sheet={copy.sheetLabel}>
          {copy.heading}
        </SheetHeading>
        <p className="max-w-lead text-body-sm text-muted">{copy.lead}</p>
      </div>
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} labels={copy} />
        ))}
      </div>
    </SheetFrame>
  );
}
