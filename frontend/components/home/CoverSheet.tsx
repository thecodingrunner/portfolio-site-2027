import { SpecTable } from "@/components/data/SpecTable";
import { DimensionLine } from "@/components/drawing/DimensionLine";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import { Button } from "@/components/ui/Button";
import type { LocalizedContact, LocalizedSite } from "@/content";

export type CoverSheetProps = {
  cover: LocalizedSite["cover"];
  labels: LocalizedSite["titleBlock"];
  contact: LocalizedContact;
  dwg: string;
  /** The first and current career revisions, e.g. "A" and "E" */
  firstRev: string;
  currentRev: string;
};

/**
 * Sheet 00. The first screen on a phone must show the name, role,
 * location, languages and the GitHub / CV / contact links.
 */
export function CoverSheet({
  cover,
  labels,
  contact,
  dwg,
  firstRev,
  currentRev,
}: CoverSheetProps) {
  const [first, ...rest] = cover.name.split(" ");
  return (
    <SheetFrame
      id="cover"
      labelledBy="h-cover"
      framed
      titleBlock={
        <TitleBlock
          variant="full"
          labels={labels}
          dwg={dwg}
          title={cover.title}
          scale={cover.drawing.scale}
          rev={currentRev}
          date={cover.drawing.date}
          drawnBy={cover.drawing.drawnBy}
        />
      }
    >
      {/* 7 : 5, as on the canvas; one column below 820px */}
      <div className="grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-start gap-14 @max-narrow:grid-cols-1 @max-narrow:gap-7">
        <div className="flex flex-col gap-5.5">
          <div className="flex flex-col gap-1.5">
            <h1
              id="h-cover"
              className="drawing-title text-title-xl @max-narrow:text-title-m"
            >
              {first}
              <br />
              {rest.join(" ")}
            </h1>
            {cover.nameReading && (
              // 0.08em: the label tracking, so the reading sits with the caps above
              <p className="text-xl font-medium tracking-[0.08em] text-muted">
                {cover.nameReading}
              </p>
            )}
          </div>
          {/* 34ch keeps the role to two lines beside the spec table */}
          <p className="max-w-[34ch] text-role">{cover.role}</p>
          {/* On a phone the spec table falls below the fold, so its two
              key facts are repeated here (hidden at desktop widths) */}
          <ul className="flex flex-col gap-0.5 text-body-sm text-muted @narrow:hidden">
            <li>{cover.location}</li>
            <li>{cover.bilingual}</li>
          </ul>
          <div className="btn-row mt-1">
            <Button href="#projects" variant="primary" icon="next">
              {cover.ctaProjects}
            </Button>
            <Button href={contact.cv} native icon="download">
              {cover.ctaCv}
            </Button>
            <Button href={contact.github} native icon="external">
              {cover.ctaGithub}
            </Button>
            <Button href="#contact">{cover.ctaContact}</Button>
          </div>
        </div>
        <SpecTable
          title={cover.specTitle}
          tag={`${cover.specTag} ${dwg}`}
          rows={cover.spec}
          status={{ ...cover.status, rev: currentRev }}
        />
      </div>
      <DimensionLine
        className="mt-13"
        label={cover.dimension.label}
        from={cover.dimension.from}
        to={cover.dimension.to}
        fromRef={`${labels.rev} ${firstRev}`}
        toRef={`${labels.rev} ${currentRev}`}
        ariaLabel={cover.dimension.aria}
      />
    </SheetFrame>
  );
}
