import { Stamp } from "@/components/drawing/Stamp";
import { Button } from "@/components/ui/Button";
import type { LocalizedProject, LocalizedSite } from "@/content";
import { ProjectSchematic } from "./ProjectSchematic";

export type ProjectCardProps = {
  project: LocalizedProject;
  labels: Pick<
    LocalizedSite["projects"],
    "sheetWord" | "stamp" | "viewAria" | "decision" | "open" | "live"
  >;
};

/**
 * One project in the drawing register. "Open sheet" appears only when the
 * project has a page; "Live site" only once its URL is real; the stamp
 * only while the project is flagged preliminary.
 */
export function ProjectCard({ project, labels }: ProjectCardProps) {
  const headingId = `h-${project.slug}`;
  return (
    <article
      id={project.slug}
      className="card card-trace"
      aria-labelledby={headingId}
    >
      {project.preliminary && (
        // Centred over the view: 300px as on the canvas, but never wider
        // than the card on a phone
        <Stamp className="top-23 left-1/2 w-[300px] max-w-[85%] -translate-x-1/2">
          {labels.stamp}
        </Stamp>
      )}
      <div className="card-header">
        <span className="label text-ink">
          {labels.sheetWord} {project.sheetNumber}
        </span>
        <span className="label">{project.dwg}</span>
      </div>
      <div className="px-4 pt-4">
        <div className="card-view">
          {/* A browser address bar over the view; decorative. 22px matches
              the grid-reference strip on the cover. */}
          <div
            className="flex h-[22px] items-center border-b border-line bg-paper px-2"
            aria-hidden="true"
          >
            <span className="font-mono text-[11px] text-muted">
              {project.displayUrl}
            </span>
          </div>
          <div className="absolute inset-x-0 top-[22px] bottom-0 flex items-center justify-center p-3.5">
            <ProjectSchematic
              schematic={project.schematic}
              label={labels.viewAria}
            />
          </div>
        </div>
      </div>
      <div className="card-body">
        <h3 id={headingId} className="text-h3">
          {project.name}
        </h3>
        <p className="text-body-sm">{project.summary}</p>
        <div className="flex flex-col gap-1 pt-1">
          <p className="label text-red-text">{labels.decision}</p>
          <p className="text-body-sm">{project.decision}</p>
        </div>
        <p className="card-footer">{project.stack}</p>
        {(project.href || project.liveHref) && (
          <div className="flex flex-wrap gap-2">
            {project.href && (
              <Button
                href={project.href}
                variant="primary"
                size="sm"
                icon="next"
              >
                {labels.open}
              </Button>
            )}
            {project.liveHref && (
              <Button href={project.liveHref} native size="sm" icon="external">
                {labels.live}
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
