"use client";

import { useDataStore } from "@/store/useDataStore";
import { useUIStore } from "@/store/useUIStore";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ChevronDown } from "lucide-react";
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
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-xl mt-6 md:mt-10 self-start text-left"
        >
          {/* Observatory Telemetry Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0D1016]/75 backdrop-blur-md border border-white/[0.08] mb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E2A03F] shadow-[0_0_8px_rgba(226,160,63,0.9)] animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8CDD5]">
              Solar Ephemeris · J2000.0
            </span>
          </div>

          <h1 className="font-display text-6xl sm:text-7xl md:text-[5.5rem] font-normal tracking-[-0.035em] leading-[0.92] mb-5 bg-gradient-to-b from-[#F8FAFC] via-[#ECEFF4] to-[#9AA3B2] bg-clip-text text-transparent drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
            Atlas
          </h1>

          <p className="text-base md:text-[17px] text-[#A4ACB8] mb-8 max-w-[44ch] leading-relaxed font-normal">
            Real-time 3D orbital simulation, live planetary telemetry, and a 40-domain astrophysics reference spanning from Sol to the Kuiper belt.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleBeginSurvey}
              className="h-11 px-5 rounded-md bg-primary text-primary-foreground hover:bg-[#ebb25a] active:translate-y-px font-medium text-sm inline-flex items-center gap-2 transition-all duration-150 cursor-pointer shadow-[0_8px_24px_rgba(226,160,63,0.22)]"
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
              className="h-11 px-5 rounded-md bg-[#0D1016]/75 backdrop-blur-md border border-white/15 hover:border-white/30 text-[#F0F2F5] active:translate-y-px font-medium text-sm inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <span>Inspect Sol</span>
            </button>

            <Link
              href="/explore"
              className="h-11 px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#A4ACB8] hover:text-[#F0F2F5] underline underline-offset-4 decoration-white/20 hover:decoration-[#E2A03F] transition-colors duration-150"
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

          <button
            type="button"
            onClick={handleBeginSurvey}
            className="hidden md:inline-flex items-center gap-2 mt-7 text-[11px] font-mono uppercase tracking-[0.16em] text-[#949BA6]/85 hover:text-[#E2A03F] transition-colors cursor-pointer group"
          >
            <span>Scroll to transit</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#E2A03F]" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
