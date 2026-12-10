import Link from "next/link";
import { Stamp } from "@/components/drawing/Stamp";
import { Button } from "@/components/ui/Button";

export type ProjectHeroProps = {
  headingId: string;
  /** The home page's projects register */
  backHref: string;
  backLabel: string;
  sheetLabel: string;
  kicker: string;
  /** May hold a line break */
  title: string;
  lead: string;
  /** Shown while the project is preliminary */
  stamp: string | null;
  live: { href: string; label: string } | null;
  repo: { href: string; label: string } | null;
  caseStudy: { href: string; label: string };
};

/** The top of a project sheet: back link, title, lead and actions */
export function ProjectHero({
  headingId,
  backHref,
  backLabel,
  sheetLabel,
  kicker,
  title,
  lead,
  stamp,
  live,
  repo,
  caseStudy,
}: ProjectHeroProps) {
  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="data inline-flex min-h-tap items-center gap-2"
        >
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
        <p className="label">{sheetLabel}</p>
      </div>

      <div className="relative mb-10 grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-end gap-12 @max-narrow:grid-cols-1 @max-narrow:gap-7">
        <hgroup className="flex flex-col gap-4">
          <p className="label">{kicker}</p>
          <h1 id={headingId} className="drawing-title whitespace-pre-line">
            {title}
          </h1>
          <p className="max-w-lead text-lead">{lead}</p>
        </hgroup>
        <div className="flex flex-col items-end gap-4 @max-narrow:items-stretch">
          {stamp && <Stamp className="relative mb-2 self-end">{stamp}</Stamp>}
          <div className="btn-row justify-end">
            {live && (
              <Button href={live.href} native variant="primary" icon="external">
                {live.label}
              </Button>
            )}
            {repo && (
              <Button href={repo.href} native icon="external">
                {repo.label}
              </Button>
            )}
            <Button href={caseStudy.href} native icon="down">
              {caseStudy.label}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
