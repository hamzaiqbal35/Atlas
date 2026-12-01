"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ArrowUpRight, Search, Compass, X, ArrowRight } from "lucide-react";
import type { MediaAsset } from "@/lib/mediaRegistry";
import { TelemetryLedger } from "@/components/ui/TelemetryLedger";

export interface SerializedDoc {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  specs: { label: string; value: string }[];
}

interface CategoryIndexClientProps {
  categorySlug: string;
  categoryTitle: string;
  categoryDescription: string;
  categoryColor: string;
  categoryIconName: string;
  categoryIndex: number;
  totalCategories: number;
  subcategories: { slug: string; title: string }[];
  docs: SerializedDoc[];
  categoryMedia?: MediaAsset | null;
}

export default function CategoryIndexClient({
  categoryTitle,
  categoryDescription,
  categoryIndex,
  totalCategories,
  subcategories,
  docs,
  categoryMedia,
}: CategoryIndexClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");

  const filteredDocs = useMemo(() => {
    return docs.filter((doc) => {
      const matchesSearch =
        !searchQuery.trim() ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specs.some(
          (s) =>
            s.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.value.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesSubcategory =
        selectedSubcategory === "all" ||
        doc.slug === selectedSubcategory ||
        doc.title.toLowerCase() === selectedSubcategory.toLowerCase();

      return matchesSearch && matchesSubcategory;
    });
  }, [docs, searchQuery, selectedSubcategory]);

  const domainIndexFormatted = String(categoryIndex + 1).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F0F2F5] relative z-10 pb-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8 pt-28 md:pt-32">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#13161C] border border-white/10 hover:border-white/25 text-[#949BA6] hover:text-[#F0F2F5] transition-colors duration-150 group"
            >
              <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
              <span>Atlas Directory</span>
            </Link>
            <span className="text-[#4A515E]">/</span>
            <span className="text-[#949BA6]">Domain {domainIndexFormatted}</span>
            <span className="text-[#4A515E]">/</span>
            <span className="text-[#F0F2F5] font-medium">{categoryTitle}</span>
          </div>

          <div className="font-telemetry text-xs text-[#949BA6]">
            Sector {domainIndexFormatted} of {totalCategories} · {docs.length} Archives
          </div>
        </div>

        {/* Category Editorial Header */}
        <header className="pb-10 mb-10 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className={categoryMedia ? "lg:col-span-7" : "lg:col-span-12"}>
            <h1 className="font-display text-5xl md:text-7xl font-normal tracking-[-0.025em] text-[#F0F2F5] leading-[1.02] mb-4">
              {categoryTitle}
            </h1>

            <p className="text-base md:text-lg text-[#949BA6] font-normal leading-relaxed max-w-[64ch]">
              {categoryDescription}
            </p>

            {subcategories && subcategories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-7">
                <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#949BA6] mr-1">
                  Sub-domains:
                </span>
                {subcategories.slice(0, 7).map((sub) => (
                  <span
                    key={sub.slug}
                    className="px-2.5 py-1 rounded-sm bg-[#13161C] border border-white/10 text-xs font-mono text-[#C8CDD5]"
                  >
                    {sub.title}
                  </span>
                ))}
                {subcategories.length > 7 && (
                  <span className="text-xs font-telemetry text-[#949BA6] px-1.5">
                    +{subcategories.length - 7} more
                  </span>
                )}
              </div>
            )}
          </div>

          {categoryMedia && (
            <figure className="lg:col-span-5 rounded-md bg-[#13161C] border border-white/10 p-2.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0B0D10] border border-white/10">
                <Image
                  src={categoryMedia.src}
                  alt={categoryMedia.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                  priority
                />
              </div>
              <figcaption className="mt-2 flex items-center justify-between gap-3 text-[11px] font-mono text-[#949BA6]">
                <span className="truncate">{categoryMedia.title}</span>
                <span className="shrink-0">NASA · {categoryMedia.nasaId}</span>
              </figcaption>
            </figure>
          )}
        </header>

        {/* Search & Count Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#949BA6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Filter topics in ${categoryTitle}...`}
              aria-label={`Filter topics in ${categoryTitle}`}
              className="w-full bg-[#13161C] border border-white/10 focus:border-[#E2A03F] rounded-md pl-10 pr-9 py-2.5 text-sm text-[#F0F2F5] placeholder:text-[#6B7280] outline-none transition-colors duration-150"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#949BA6] hover:text-[#F0F2F5] transition-colors p-1 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="font-telemetry text-xs text-[#949BA6] bg-[#13161C] border border-white/10 px-3.5 py-2 rounded-md self-end sm:self-center">
            Showing <span className="text-[#F0F2F5] font-medium">{filteredDocs.length}</span> of {docs.length} topics
          </div>
        </div>

        {/* Subcategory Filter Controls */}
        {subcategories && subcategories.length > 0 && docs.length > 4 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-4 hide-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedSubcategory("all")}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                selectedSubcategory === "all"
                  ? "bg-primary text-primary-foreground font-medium"
                  : "bg-[#13161C] border border-white/10 text-[#949BA6] hover:text-[#F0F2F5] hover:border-white/25"
              }`}
            >
              All Topics ({docs.length})
            </button>
            {subcategories.map((sub) => {
              const count = docs.filter(
                (d) => d.slug === sub.slug || d.title.toLowerCase() === sub.title.toLowerCase()
              ).length;
              if (count === 0) return null;
              const isSelected = selectedSubcategory === sub.slug;
              return (
                <button
                  type="button"
                  key={sub.slug}
                  onClick={() => setSelectedSubcategory(isSelected ? "all" : sub.slug)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-mono whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground font-medium"
                      : "bg-[#13161C] border border-white/10 text-[#949BA6] hover:text-[#F0F2F5] hover:border-white/25"
                  }`}
                >
                  {sub.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Archive Grid or Empty State */}
        {filteredDocs.length === 0 ? (
          <div className="rounded-md p-14 text-center bg-[#13161C] border border-white/10 my-8">
            <Compass className="w-8 h-8 text-[#949BA6] mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-display text-2xl font-normal text-[#F0F2F5] mb-2">
              No Matching Archives
            </h3>
            <p className="text-[#949BA6] text-sm max-w-md mx-auto mb-6 leading-relaxed">
              {searchQuery
                ? `No topic files match "${searchQuery}". Adjust your search query or reset filters.`
                : "No documentation archives are registered under this filter."}
            </p>
            {(searchQuery || selectedSubcategory !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubcategory("all");
                }}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-[#ebb25a] text-xs font-medium transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDocs.map((doc, idx) => {
              const cardIndex = String(idx + 1).padStart(2, "0");

              return (
                <Link
                  key={doc.slug}
                  href={`/explore/${doc.category}/${doc.slug}`}
                  className="group outline-none block h-full"
                >
                  <article className="h-full flex flex-col justify-between rounded-md p-6 bg-[#13161C] border border-white/10 group-hover:border-[#E2A03F]/50 group-hover:-translate-y-0.5 transition-all duration-150">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-telemetry text-[11px] text-[#949BA6]">
                          ARC-{cardIndex}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#949BA6] group-hover:text-[#E2A03F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                          aria-hidden="true"
                        />
                      </div>

                      <h2 className="font-display text-2xl font-normal tracking-[-0.015em] text-[#F0F2F5] mb-2">
                        {doc.title}
                      </h2>

                      <p className="text-sm text-[#949BA6] font-normal leading-relaxed line-clamp-2 min-h-[44px]">
                        {doc.subtitle || "Astrophysical analysis and observational telemetry."}
                      </p>

                      {doc.specs && doc.specs.length > 0 && (
                        <TelemetryLedger
                          items={doc.specs.slice(0, 2)}
                          maxCols={2}
                          compact
                          cellBgClass="bg-[#0E1116]"
                          className="my-5"
                        />
                      )}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#949BA6] group-hover:text-[#F0F2F5] transition-colors">
                      <span>Archive Dossier</span>
                      <span className="inline-flex items-center gap-1 group-hover:text-[#E2A03F] transition-colors">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
