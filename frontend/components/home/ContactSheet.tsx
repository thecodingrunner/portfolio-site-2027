import { SpecTable } from "@/components/data/SpecTable";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { SheetHeading } from "@/components/drawing/SheetHeading";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import type { LocalizedContact, LocalizedSite } from "@/content";
import { hasPlaceholder } from "@/lib/content-checks";
import type { Locale } from "@/lib/locale";
import { ContactForm } from "./ContactForm";

export type ContactSheetProps = {
  copy: LocalizedSite["contact"];
  contact: LocalizedContact;
  endOfSet: string;
  labels: LocalizedSite["titleBlock"];
  dwg: string;
  currentRev: string;
  locale: Locale;
};

/** A link, or plain text while the value is still a placeholder */
function linkOrText(href: string, text: string) {
  return hasPlaceholder(href) ? text : <a href={href}>{text}</a>;
}

const withoutScheme = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

/** Sheet 07: contact details beside the contact form */
export function ContactSheet({
  copy,
  contact,
  endOfSet,
  labels,
  dwg,
  currentRev,
  locale,
}: ContactSheetProps) {
  return (
    <SheetFrame
      id="contact"
      labelledBy="h-contact"
      footNote={<p className="label">{endOfSet}</p>}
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
      <div className="grid grid-cols-2 gap-14 @max-narrow:grid-cols-1 @max-narrow:gap-7">
        <div className="flex flex-col gap-5">
          <SheetHeading id="h-contact" sheet={copy.sheetLabel}>
            {copy.heading}
          </SheetHeading>
          <p className="max-w-lead">{copy.lead}</p>
          <SpecTable
            title={copy.blockHeading}
            tag={dwg}
            valueClassName="data"
            rows={[
              {
                key: copy.email,
                value: linkOrText(`mailto:${contact.email}`, contact.email),
              },
              {
                key: copy.github,
                value: linkOrText(
                  contact.github,
                  withoutScheme(contact.github),
                ),
              },
              {
                key: copy.linkedin,
                value: linkOrText(
                  contact.linkedin,
                  withoutScheme(contact.linkedin),
                ),
              },
              { key: copy.cv, value: <a href={contact.cv}>{copy.cvLink}</a> },
            ]}
            emphasis={{ key: copy.availability, value: copy.availabilityValue }}
          />
        </div>
        <ContactForm copy={copy} locale={locale} />
      </div>
    </SheetFrame>
  );
}
