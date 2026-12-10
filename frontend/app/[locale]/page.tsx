// Home: Sheets 00–07 (Phase 4). Until then, one empty sheet shows the
// page ground: drafting grid outside, solid paper inside.
import type { Metadata } from "next";
import { getSite } from "@/content";
import { isLocale } from "@/lib/locale";
import { alternatesFor } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getSite(locale).meta.title,
    alternates: alternatesFor("/", locale),
  };
}

export default function HomePage() {
  return (
    <main className="page">
      <section className="sheet">
        <div className="sheet-inner">
          <p className="label">[SHEETS 00–07]</p>
        </div>
      </section>
    </main>
  );
}
