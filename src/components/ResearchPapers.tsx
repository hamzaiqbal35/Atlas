"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, Users, Loader2 } from "lucide-react";
import Link from "next/link";
import { ArxivPaper } from "@/lib/arxiv";

export function ResearchPapers({ query }: { query: string }) {
  const [papers, setPapers] = useState<ArxivPaper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchPapers() {
      try {
        const res = await fetch(`/api/arxiv?q=${encodeURIComponent(query)}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        if (isMounted) {
          setPapers(data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Failed to load papers:", error);
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPapers();
    return () => {
      isMounted = false;
    };
  }, [query]);

  if (loading) {
    return (
      <section className="mt-16 pt-12 border-t border-white/10">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-normal tracking-[-0.02em] text-[#F0F2F5]">
            Peer-Reviewed Literature
          </h2>
          <p className="text-sm font-mono text-[#949BA6] mt-1">
            Recent preprints &amp; indexed citations via CrossRef / arXiv
          </p>
        </div>
        <div className="flex items-center justify-center py-12 bg-[#13161C] border border-white/10 rounded-md">
          <Loader2 className="w-5 h-5 animate-spin text-[#949BA6]" aria-hidden="true" />
          <span className="ml-3 text-xs font-mono text-[#949BA6]">Indexing citations...</span>
        </div>
      </section>
    );
  }

  if (!papers || papers.length === 0) {
    return null;
  }

  return (
    <section className="mt-16 pt-12 border-t border-white/10">
      <div className="mb-8">
        <h2 className="font-display text-3xl font-normal tracking-[-0.02em] text-[#F0F2F5]">
          Peer-Reviewed Literature
        </h2>
        <p className="text-sm font-mono text-[#949BA6] mt-1">
          Recent preprints &amp; indexed citations via CrossRef / arXiv
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {papers.map((paper) => (
          <Link
            key={paper.id}
            href={paper.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-5 md:p-6 rounded-md bg-[#13161C] border border-white/10 hover:border-[#E2A03F]/50 transition-colors duration-150"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1 space-y-2.5">
                <h3 className="text-base md:text-lg font-medium text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors line-clamp-2 leading-snug">
                  {paper.title}
                </h3>

                <p className="text-sm text-[#949BA6] line-clamp-2 leading-relaxed">
                  {paper.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-telemetry text-[#949BA6] pt-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {new Date(paper.published).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 font-sans">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="line-clamp-1 max-w-[260px]">
                      {paper.authors.slice(0, 3).join(", ")}
                      {paper.authors.length > 3 ? ` +${paper.authors.length - 3} more` : ""}
                    </span>
                  </div>
                </div>
              </div>

              <ArrowUpRight
                className="w-4 h-4 text-[#949BA6] group-hover:text-[#E2A03F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
