"use client";

import { useDataStore } from "@/store/useDataStore";
import { useUIStore } from "@/store/useUIStore";
import { knowledgeGraph } from "@/data/knowledgeGraph";
import { ComparisonChart } from "./ComparisonChart";
import { Timeline } from "./Timeline";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { fallbackBodies } from "@/lib/fallbackData";
import { useState } from "react";
import { ChevronUp, ChevronDown, X, ArrowUpRight } from "lucide-react";

export function InfoPanel() {
  const activeNodeId = useDataStore((state) => state.activeNodeId);
  const activeNode = activeNodeId ? knowledgeGraph[activeNodeId] : null;
  const setActiveNode = useDataStore((state) => state.setActiveNode);
  const isTelemetryVisible = useUIStore((state) => state.isTelemetryVisible);
  const setTelemetryVisible = useUIStore((state) => state.setTelemetryVisible);
  const [isCollapsed, setIsCollapsed] = useState(true);

  const celestialBodyId = activeNodeId === "luna" ? "moon" : activeNodeId;
  const celestialData = celestialBodyId ? fallbackBodies[celestialBodyId] : null;

  return (
    <AnimatePresence>
      {activeNode && isTelemetryVisible && (
        <motion.aside
          aria-label={`${activeNode.name} telemetry panel`}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-4 right-4 top-20 bottom-[132px] md:left-8 md:right-auto md:top-24 md:bottom-[136px] md:w-[344px] z-40 pointer-events-none flex flex-col justify-end md:justify-start"
        >
          <div
            data-lenis-prevent="true"
            className={`w-full pointer-events-auto bg-[#0D1016]/78 backdrop-blur-xl border border-white/[0.09] rounded-md p-4 md:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col hide-scrollbar transition-[max-height] duration-200 relative overscroll-contain ${
              isCollapsed
                ? "max-h-28 overflow-hidden md:max-h-full md:h-full md:overflow-y-auto"
                : "h-full overflow-y-auto"
            }`}
          >
            {/* Top Utility Row */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
                {activeNode.category}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="md:hidden p-1.5 rounded-sm border border-white/10 bg-[#0E1116] hover:border-white/25 text-[#F0F2F5] transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCollapsed(!isCollapsed);
                  }}
                  aria-label={isCollapsed ? "Expand telemetry panel" : "Collapse telemetry panel"}
                >
                  {isCollapsed ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setTelemetryVisible(false)}
                  className="hidden md:inline-flex p-1 rounded-sm text-[#949BA6] hover:text-[#F0F2F5] hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Hide telemetry cards"
                  title="Hide cards while exploring (Shortcut: V)"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="flex-1 flex flex-col"
            >
              <h2 className="font-display text-3xl md:text-[34px] font-normal tracking-[-0.02em] text-[#F0F2F5] leading-none">
                {activeNode.name}
              </h2>
              <p className="text-sm text-[#C8CDD5] font-medium mt-1">
                {activeNode.tagline}
              </p>

              <p className="text-[#949BA6] text-[13px] leading-relaxed mt-2.5 pb-3.5 border-b border-white/10">
                {activeNode.description}
              </p>

              {/* Hairline-divided 2x2 Architectural Telemetry Grid */}
              {celestialData && (
                <div className="mt-3.5 grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
                  <div className="bg-[#0B0E13]/90 p-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#949BA6] mb-0.5">
                      Mass (kg)
                    </div>
                    <div className="font-telemetry text-xs md:text-[13px] text-[#F0F2F5]">
                      {celestialData.mass
                        ? `${celestialData.mass.massValue} × 10^${celestialData.mass.massExponent}`
                        : "N/A"}
                    </div>
                  </div>

                  <div className="bg-[#0B0E13]/90 p-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#949BA6] mb-0.5">
                      Gravity (m/s²)
                    </div>
                    <div className="font-telemetry text-xs md:text-[13px] text-[#F0F2F5]">
                      {celestialData.gravity || "N/A"}
                    </div>
                  </div>

                  <div className="bg-[#0B0E13]/90 p-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#949BA6] mb-0.5">
                      Radius (km)
                    </div>
                    <div className="font-telemetry text-xs md:text-[13px] text-[#F0F2F5]">
                      {celestialData.meanRadius
                        ? celestialData.meanRadius.toLocaleString()
                        : "N/A"}
                    </div>
                  </div>

                  <div className="bg-[#0B0E13]/90 p-2.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#949BA6] mb-0.5">
                      Mean Temp (K)
                    </div>
                    <div className="font-telemetry text-xs md:text-[13px] text-[#F0F2F5]">
                      {celestialData.avgTemp || "N/A"}
                    </div>
                  </div>
                </div>
              )}

              {activeNode.relatedIds && activeNode.relatedIds.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-2.5">
                    Linked Nodes
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.relatedIds.map((id) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() => setActiveNode(id)}
                        className="px-2.5 py-1 bg-[#0E1116] border border-white/10 hover:border-[#E2A03F]/60 hover:text-[#E2A03F] text-[#C8CDD5] text-xs font-mono rounded-sm transition-colors duration-150 cursor-pointer"
                      >
                        {id.replace(/_/g, " ")}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeNode.stats?.mass && (
                <ComparisonChart bodyId={activeNode.id} />
              )}

              {activeNode.timeline && <Timeline bodyId={activeNode.id} />}

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href={`/body/${activeNode.id}`}
                  className="w-full h-10 px-4 rounded-md bg-primary text-primary-foreground hover:bg-[#ebb25a] active:translate-y-px font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <span>Open Observatory Dossier</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
