"use client";

import { useDataStore } from "@/store/useDataStore";
import { useUIStore } from "@/store/useUIStore";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function HeroText() {
  const activeNodeId = useDataStore((state) => state.activeNodeId);
  const setActiveNode = useDataStore((state) => state.setActiveNode);
  const setTelemetryVisible = useUIStore((state) => state.setTelemetryVisible);

  const handleBeginSurvey = () => {
    const mercurySection = document.getElementById("section-mercury");
    if (mercurySection) {
      mercurySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {!activeNodeId && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-xl mt-8 md:mt-12 self-start text-left"
        >
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl font-normal tracking-[-0.03em] text-[#F0F2F5] leading-[0.95] mb-5">
            Atlas
          </h1>

          <p className="text-base md:text-lg text-[#949BA6] mb-8 max-w-[44ch] leading-relaxed font-normal">
            Real-time orbital simulation, planetary telemetry, and a 40-domain astrophysics reference spanning the solar system.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleBeginSurvey}
              className="h-11 px-5 rounded-md bg-primary text-primary-foreground hover:bg-[#ebb25a] active:translate-y-px font-medium text-sm inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
            >
              <span>Begin Orbital Survey</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setTelemetryVisible(true);
                setActiveNode("sun");
              }}
              className="h-11 px-5 rounded-md bg-[#13161C]/90 border border-white/15 hover:border-white/30 text-[#F0F2F5] active:translate-y-px font-medium text-sm inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
            >
              <span>Inspect Sol</span>
            </button>

            <Link
              href="/explore"
              className="h-11 px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#949BA6] hover:text-[#F0F2F5] underline underline-offset-4 decoration-white/20 hover:decoration-[#E2A03F] transition-colors duration-150"
            >
              <span>Knowledge Index</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-telemetry text-[#949BA6]">
            <span>Span: 0.00 – 39.48 AU</span>
            <span>Bodies: 12 Mapped</span>
            <span>
              Search:{" "}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-omnisearch"))}
                className="text-[#F0F2F5] hover:text-[#E2A03F] underline underline-offset-4 decoration-white/20 transition-colors cursor-pointer"
              >
                Ctrl+K
              </button>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
