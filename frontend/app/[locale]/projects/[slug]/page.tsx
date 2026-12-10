// Project sheet template (Phase 5).

// PHASE 0 SCAFFOLD — with cacheComponents, generateStaticParams must return
// at least one param. Phase 3 derives these from content/projects/.
export function generateStaticParams() {
  return [{ slug: "foreigners-traverse" }, { slug: "the-arena" }];
}

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params;
  return (
    <main className="page">
      <p className="label">[PROJECT SHEET: {slug}]</p>
    </main>
  );
}
