import { getDocumentBySlug, getAllDocuments } from "@/lib/mdx";
import { getCategoryBySlug } from "@/lib/categories";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { DynamicPlanetModel as PlanetModel } from "@/components/mdx/DynamicPlanetModel";
import { ResearchPapers } from "@/components/ResearchPapers";
import { Suspense } from "react";
import PeriodicTable from "@/components/ui/PeriodicTable";
import { getArticleMedia } from "@/lib/mediaRegistry";
import { TelemetryLedger } from "@/components/ui/TelemetryLedger";

export async function generateStaticParams() {
  const docs = getAllDocuments();
  return docs.map((doc) => ({
    category: doc.category,
    slug: doc.slug,
  }));
}

const CELESTIAL_BODIES = new Set([
  "sun",
  "mercury",
  "venus",
  "earth",
  "moon",
  "luna",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
]);

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const resolvedParams = await params;
  const doc = getDocumentBySlug(resolvedParams.category, resolvedParams.slug);

  if (!doc) {
    notFound();
  }

  const categoryMeta = getCategoryBySlug(doc.category) || {
    color: "",
    title: doc.category,
    description: "",
    slug: doc.category,
  };

  // Retrieve sibling docs in the same category for next/prev navigation
  const allDocs = getAllDocuments();
  const categoryDocs = allDocs.filter(
    (d) => d.category.toLowerCase() === resolvedParams.category.toLowerCase()
  );
  const currentIndex = categoryDocs.findIndex(
    (d) => d.slug.toLowerCase() === resolvedParams.slug.toLowerCase()
  );
  const prevDoc = currentIndex > 0 ? categoryDocs[currentIndex - 1] : null;
  const nextDoc =
    currentIndex !== -1 && currentIndex < categoryDocs.length - 1
      ? categoryDocs[currentIndex + 1]
      : null;

  // Extract key telemetry metrics from frontmatter
  const ignoredKeys = new Set(["title", "subtitle", "category", "description", "hide_hero", "color"]);
  const specs: { label: string; value: string }[] = [];
  if (doc.frontmatter) {
    for (const [key, val] of Object.entries(doc.frontmatter)) {
      if (!ignoredKeys.has(key) && val && typeof val === "string" && val !== "N/A" && val !== "Unknown") {
        specs.push({
          label: key.replace(/_/g, " "),
          value: val,
        });
        if (specs.length >= 4) break;
      }
    }
  }

  const isCelestialBody = CELESTIAL_BODIES.has(resolvedParams.slug.toLowerCase());
  const bodyModelName =
    resolvedParams.slug.toLowerCase() === "luna" ? "moon" : resolvedParams.slug.toLowerCase();
  const articleMedia = !isCelestialBody
    ? getArticleMedia(doc.category, resolvedParams.slug)
    : null;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F0F2F5] relative z-10 pb-28">
      <div className="max-w-4xl mx-auto px-6 md:px-8 pt-28 md:pt-32">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <Link
              href={`/explore/${doc.category.toLowerCase()}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#13161C] border border-white/10 hover:border-white/25 text-[#949BA6] hover:text-[#F0F2F5] transition-colors duration-150 group"
            >
              <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
              <span>{categoryMeta.title}</span>
            </Link>
            <span className="text-[#4A515E]">/</span>
            <span className="text-[#F0F2F5] truncate">{doc.frontmatter.title}</span>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#949BA6]">
            Sector: {categoryMeta.title}
          </span>
        </div>

        {/* Monograph Editorial Header */}
        <header className="pb-10 mb-10 border-b border-white/10">
          <h1 className="font-display text-4xl md:text-6xl font-normal tracking-[-0.025em] text-[#F0F2F5] leading-[1.05] mb-4">
            {doc.frontmatter.title}
          </h1>

          {doc.frontmatter.subtitle && (
            <p className="text-lg md:text-xl text-[#949BA6] font-normal leading-relaxed max-w-[64ch]">
              {doc.frontmatter.subtitle}
            </p>
          )}
        </header>

        {/* Hairline-divided Telemetry Ledger */}
        {specs.length > 0 && (
          <TelemetryLedger items={specs} className="mb-12" />
        )}

        {/* Interactive 3D Model Viewport for Celestial Bodies, or NASA Observational Plate */}
        {isCelestialBody ? (
          <section className="mb-12 rounded-md p-4 bg-[#13161C] border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
                3D Planetary Simulation
              </span>
              <span className="text-[11px] font-mono text-[#949BA6]">WebGL Viewport</span>
            </div>
            <div className="h-80 md:h-96 w-full relative rounded-sm overflow-hidden border border-white/10 bg-[#0B0D10]">
              <PlanetModel body={bodyModelName} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#949BA6]">
              <span>Drag to rotate orbital axis</span>
              <Link
                href={`/body/${bodyModelName}`}
                className="text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40 inline-flex items-center gap-1 font-medium"
              >
                <span>Open Observatory Telemetry</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        ) : articleMedia ? (
          <figure className="mb-12 rounded-md p-3 bg-[#13161C] border border-white/10">
            <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm border border-white/10 bg-[#0B0D10]">
              <Image
                src={articleMedia.src}
                alt={articleMedia.title}
                fill
                sizes="(max-width: 896px) 100vw, 840px"
                className="object-cover"
                priority
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#949BA6]">
              <span className="truncate max-w-xl">{articleMedia.title}</span>
              <span className="shrink-0">
                Source: {articleMedia.credit === "Wikimedia Commons" ? "Wikimedia Commons" : `NASA / ${articleMedia.credit}`} · {articleMedia.nasaId}
              </span>
            </figcaption>
          </figure>
        ) : null}

        {/* Scientific MDX Monograph */}
        <article className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:text-[#F0F2F5] prose-headings:tracking-[-0.02em] prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-3 prose-h2:mt-14 prose-h2:text-3xl prose-p:text-[#C8CDD5] prose-p:leading-[1.75] prose-p:font-normal prose-p:max-w-[68ch] prose-li:text-[#C8CDD5] prose-li:max-w-[65ch] prose-strong:text-[#F0F2F5] prose-strong:font-semibold prose-code:text-[#E2A03F] prose-code:bg-[#13161C] prose-code:border prose-code:border-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-code:font-mono prose-blockquote:border-l-2 prose-blockquote:border-l-[#E2A03F] prose-blockquote:bg-[#13161C] prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-md prose-blockquote:text-[#C8CDD5]">
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css" />
          <MDXRemote
            source={doc.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkMath],
                rehypePlugins: [rehypeKatex],
              },
            }}
            components={{
              PlanetModel: () => null,
              PeriodicTable: () => <PeriodicTable />,
              img: () => null,
            }}
          />
        </article>

        {/* Live Peer-Reviewed Research via arXiv / CrossRef */}
        <Suspense
          fallback={
            <div className="mt-16 pt-12 border-t border-white/10 h-32 bg-[#13161C] border border-white/10 rounded-md" />
          }
        >
          <ResearchPapers query={doc.frontmatter.title} />
        </Suspense>

        {/* Sibling Topic Navigation Footer */}
        <nav
          aria-label="Sibling topics"
          className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {prevDoc ? (
            <Link
              href={`/explore/${doc.category}/${prevDoc.slug}`}
              className="group p-5 rounded-md bg-[#13161C] border border-white/10 hover:border-[#E2A03F]/50 transition-colors duration-150 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#949BA6] group-hover:text-[#F0F2F5] mb-2">
                <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
                <span>Previous Topic</span>
              </div>
              <div className="font-display text-xl text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors">
                {prevDoc.frontmatter.title || prevDoc.slug}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextDoc && (
            <Link
              href={`/explore/${doc.category}/${nextDoc.slug}`}
              className="group p-5 rounded-md bg-[#13161C] border border-white/10 hover:border-[#E2A03F]/50 transition-colors duration-150 flex flex-col justify-between items-end text-right md:col-start-2"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[#949BA6] group-hover:text-[#F0F2F5] mb-2">
                <span>Next Topic</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
              <div className="font-display text-xl text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors">
                {nextDoc.frontmatter.title || nextDoc.slug}
              </div>
            </Link>
          )}
        </nav>

        {/* Return to Category Directory */}
        <div className="mt-10 flex justify-center">
          <Link
            href={`/explore/${doc.category.toLowerCase()}`}
            className="px-6 py-3 rounded-md bg-[#13161C] border border-white/10 hover:border-white/25 text-[#C8CDD5] hover:text-[#F0F2F5] text-xs font-mono uppercase tracking-[0.14em] transition-colors duration-150 inline-flex items-center gap-2 group"
          >
            <span>Return to {categoryMeta.title}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
