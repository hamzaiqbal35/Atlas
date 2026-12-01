"use client";

import React, { useState, useSyncExternalStore, useEffect } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { elements, ElementData } from "@/data/elements";
import { X, ArrowUpRight } from "lucide-react";

const emptySubscribe = () => () => {};

function BohrShellDiagram({
  shells,
  symbol,
}: {
  shells: number[];
  symbol: string;
}) {
  const size = 180;
  const center = size / 2;
  const maxRadius = 76;
  const minRadius = 22;
  const count = Math.max(shells.length, 1);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-40 h-40 mx-auto block"
      role="img"
      aria-label={`Bohr shell electron diagram for ${symbol}: ${shells.join(", ")}`}
    >
      <circle
        cx={center}
        cy={center}
        r={11}
        fill="#13161C"
        stroke="#E2A03F"
        strokeWidth="1.2"
      />
      <text
        x={center}
        y={center + 3.5}
        textAnchor="middle"
        fill="#F0F2F5"
        fontSize="9"
        fontFamily="monospace"
        fontWeight="600"
      >
        {symbol}
      </text>

      {shells.map((electrons, shellIdx) => {
        const radius =
          count === 1
            ? (minRadius + maxRadius) / 2
            : minRadius + (shellIdx / (count - 1)) * (maxRadius - minRadius);
        const isValence = shellIdx === shells.length - 1;

        return (
          <g key={shellIdx}>
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={isValence ? "rgba(226,160,63,0.42)" : "rgba(255,255,255,0.14)"}
              strokeWidth={isValence ? "1" : "0.75"}
            />
            {Array.from({ length: electrons }).map((_, eIdx) => {
              const angle = (eIdx / electrons) * Math.PI * 2 - Math.PI / 2;
              const cx = center + Math.cos(angle) * radius;
              const cy = center + Math.sin(angle) * radius;
              return (
                <circle
                  key={eIdx}
                  cx={cx}
                  cy={cy}
                  r={isValence ? 2.4 : 1.8}
                  fill={isValence ? "#E2A03F" : "#C8CDD5"}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function getSeriesTopAccent(category: string): string {
  switch (category) {
    case "diatomic nonmetal":
      return "border-t-2 border-t-[#5B9BD5]";
    case "noble gas":
      return "border-t-2 border-t-[#9E8FB2]";
    case "alkali metal":
      return "border-t-2 border-t-[#D96B52]";
    case "alkaline earth metal":
      return "border-t-2 border-t-[#E2A03F]";
    case "metalloid":
      return "border-t-2 border-t-[#5FA88E]";
    case "polyatomic nonmetal":
      return "border-t-2 border-t-[#6FB1A0]";
    case "post-transition metal":
      return "border-t-2 border-t-[#7A9BB8]";
    case "transition metal":
      return "border-t-2 border-t-[#8B95A5]";
    case "lanthanide":
      return "border-t-2 border-t-[#C78D75]";
    case "actinide":
      return "border-t-2 border-t-[#B87A82]";
    default:
      return "border-t-2 border-t-white/25";
  }
}

export default function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!selectedElement) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedElement(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedElement]);

  return (
    <div
      className="w-full relative mt-8 mb-14 select-none font-sans overflow-x-auto pb-4"
      data-lenis-prevent="true"
    >
      <div
        className="grid gap-1 md:gap-1.5 min-w-[820px] w-max mx-auto"
        style={{
          gridTemplateColumns: "repeat(18, minmax(42px, 1fr))",
          gridTemplateRows: "repeat(10, minmax(44px, 1fr))",
        }}
      >
        {elements.map((el) => (
          <button
            type="button"
            key={el.number}
            onClick={() => setSelectedElement(el)}
            aria-label={`${el.name}, atomic number ${el.number}`}
            className={`relative cursor-pointer bg-[#13161C] border border-white/10 hover:border-[#E2A03F] hover:bg-[#1C2028] rounded-sm p-1 md:p-1.5 flex flex-col justify-between items-center transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A03F] ${getSeriesTopAccent(
              el.category
            )}`}
            style={{
              gridColumn: el.xpos,
              gridRow: el.ypos,
            }}
          >
            <div className="w-full flex justify-between text-[8px] md:text-[9px] text-[#949BA6] font-telemetry">
              <span>{el.number}</span>
              <span>{el.atomic_mass.toFixed(1)}</span>
            </div>
            <div className="text-sm md:text-lg font-semibold text-[#F0F2F5] leading-none">
              {el.symbol}
            </div>
            <div className="text-[8px] md:text-[9px] text-[#949BA6] truncate w-full text-center">
              {el.name}
            </div>
          </button>
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedElement && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6 bg-[#0B0D10]/85 backdrop-blur-sm"
                onClick={() => setSelectedElement(null)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="element-dialog-title"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-[#13161C] border border-white/15 rounded-md w-full max-w-5xl max-h-[90vh] md:h-[min(86vh,760px)] overflow-hidden text-[#F0F2F5] shadow-[0_24px_60px_rgba(0,0,0,0.75)] flex flex-col md:flex-row"
                  data-lenis-prevent="true"
                >
                  {/* Full-Height Left Instrument Sidebar */}
                  <aside className="w-full md:w-[320px] shrink-0 bg-[#0E1116] border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col gap-5 max-h-[42vh] md:max-h-none overflow-y-auto">
                    {/* Element Plate */}
                    <div
                      className={`w-full rounded-md bg-[#13161C] border border-white/15 p-5 flex flex-col items-center justify-between gap-3 ${getSeriesTopAccent(
                        selectedElement.category
                      )}`}
                    >
                      <div className="w-full flex items-center justify-between text-xs text-[#949BA6] font-telemetry">
                        <span>Z = {selectedElement.number}</span>
                        <span>{selectedElement.atomic_mass.toFixed(4)} u</span>
                      </div>
                      <div className="font-display text-6xl font-normal text-[#F0F2F5] leading-none py-1">
                        {selectedElement.symbol}
                      </div>
                      <div className="text-center">
                        <div className="text-base font-medium capitalize text-[#F0F2F5]">
                          {selectedElement.name}
                        </div>
                        <div className="text-[11px] font-mono capitalize text-[#949BA6] mt-0.5">
                          {selectedElement.category}
                        </div>
                      </div>
                    </div>

                    {/* Group / Period / Block Architectural Grid */}
                    <div className="grid grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden shrink-0">
                      <div className="bg-[#13161C] px-2.5 py-2 text-center">
                        <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
                          Group
                        </div>
                        <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
                          {selectedElement.group}
                        </div>
                      </div>
                      <div className="bg-[#13161C] px-2.5 py-2 text-center">
                        <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
                          Period
                        </div>
                        <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
                          {selectedElement.period}
                        </div>
                      </div>
                      <div className="bg-[#13161C] px-2.5 py-2 text-center">
                        <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
                          Block
                        </div>
                        <div className="font-telemetry text-xs uppercase text-[#E2A03F] mt-0.5">
                          {selectedElement.block}
                        </div>
                      </div>
                    </div>

                    {/* Electron Configuration */}
                    <div className="space-y-2.5">
                      <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
                        Electron Configuration
                      </div>
                      <div className="text-xs font-telemetry bg-[#0B0D10] border border-white/10 px-3 py-2 rounded-sm text-[#F0F2F5] break-words">
                        {selectedElement.electron_configuration_semantic}
                      </div>
                      <div className="text-[11px] font-telemetry text-[#949BA6] leading-relaxed break-words">
                        {selectedElement.electron_configuration}
                      </div>
                    </div>

                    {/* Electron Shell Distribution */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
                        <span>Electron Shells</span>
                        <span className="font-telemetry text-[#E2A03F]">
                          {selectedElement.shells.length} Shells
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedElement.shells.map((count, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 rounded-sm bg-[#13161C] border border-white/10 text-xs font-telemetry text-[#F0F2F5]"
                          >
                            {count}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Precision SVG Bohr Shell Schematic */}
                    <div className="mt-auto pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-3">
                        <span>Bohr Shell Diagram</span>
                        <span>Valence {selectedElement.shells[selectedElement.shells.length - 1]}</span>
                      </div>
                      <div className="rounded-md bg-[#0B0D10] border border-white/10 p-3">
                        <BohrShellDiagram
                          shells={selectedElement.shells}
                          symbol={selectedElement.symbol}
                        />
                      </div>
                    </div>
                  </aside>

                  {/* Right Independently Scrollable Content Pane */}
                  <div className="flex-1 min-w-0 flex flex-col bg-[#13161C] overflow-hidden">
                    {/* Pinned Header Bar */}
                    <div className="px-6 md:px-8 py-5 border-b border-white/10 flex items-start justify-between gap-4 shrink-0 bg-[#13161C]">
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-1">
                          Elemental Dossier · Z = {selectedElement.number}
                        </div>
                        <h2
                          id="element-dialog-title"
                          className="font-display text-3xl md:text-4xl font-normal text-[#F0F2F5] leading-tight"
                        >
                          {selectedElement.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedElement(null)}
                        aria-label="Close element details"
                        className="p-2 bg-[#0E1116] border border-white/10 hover:border-white/25 rounded-md text-[#949BA6] hover:text-[#F0F2F5] transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Scrollable Dossier Content */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-7">
                      <p className="text-[#C8CDD5] leading-relaxed text-sm md:text-base">
                        {selectedElement.summary}
                      </p>

                      {selectedElement.image && (
                        <figure className="rounded-md overflow-hidden border border-white/10 bg-[#0B0D10] p-2">
                          <div className="relative w-full h-48 md:h-52 overflow-hidden rounded-sm">
                            <Image
                              src={selectedElement.image.url}
                              alt={selectedElement.image.title}
                              width={720}
                              height={320}
                              unoptimized
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {selectedElement.image.title && (
                            <figcaption className="mt-2 px-1 text-[11px] font-mono text-[#949BA6] truncate">
                              {selectedElement.image.title}
                            </figcaption>
                          )}
                        </figure>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-md overflow-hidden">
                        {/* Physical Properties */}
                        <div className="bg-[#0E1116] p-5">
                          <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E2A03F] mb-4">
                            Physical Constants
                          </h3>
                          <ul className="space-y-2.5 text-sm">
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Phase</span>
                              <span className="capitalize font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.phase}
                              </span>
                            </li>
                            {selectedElement.appearance && (
                              <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                                <span className="text-[#949BA6] shrink-0">Appearance</span>
                                <span
                                  className="text-right capitalize text-[#F0F2F5] break-words"
                                  title={selectedElement.appearance}
                                >
                                  {selectedElement.appearance}
                                </span>
                              </li>
                            )}
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Melting Point</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.melt ? `${selectedElement.melt} K` : "Unknown"}
                              </span>
                            </li>
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Boiling Point</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.boil ? `${selectedElement.boil} K` : "Unknown"}
                              </span>
                            </li>
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Density</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.density ? `${selectedElement.density} g/cm³` : "Unknown"}
                              </span>
                            </li>
                            <li className="flex justify-between gap-4 pb-0.5">
                              <span className="text-[#949BA6] shrink-0">Molar Heat</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.molar_heat
                                  ? `${selectedElement.molar_heat} J/(mol·K)`
                                  : "Unknown"}
                              </span>
                            </li>
                          </ul>
                        </div>

                        {/* Chemical Properties */}
                        <div className="bg-[#0E1116] p-5">
                          <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E2A03F] mb-4">
                            Chemical Properties
                          </h3>
                          <ul className="space-y-2.5 text-sm">
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Discovered By</span>
                              <span
                                className="text-right text-[#F0F2F5] break-words"
                                title={selectedElement.discovered_by || "Unknown"}
                              >
                                {selectedElement.discovered_by || "Unknown"}
                              </span>
                            </li>
                            {selectedElement.named_by && (
                              <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                                <span className="text-[#949BA6] shrink-0">Named By</span>
                                <span className="text-right text-[#F0F2F5] break-words">
                                  {selectedElement.named_by}
                                </span>
                              </li>
                            )}
                            <li className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                              <span className="text-[#949BA6] shrink-0">Electronegativity</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.electronegativity_pauling || "N/A"}
                              </span>
                            </li>
                            <li className="flex justify-between gap-4 pb-0.5">
                              <span className="text-[#949BA6] shrink-0">Electron Affinity</span>
                              <span className="font-telemetry text-[#F0F2F5] text-right">
                                {selectedElement.electron_affinity
                                  ? `${selectedElement.electron_affinity} kJ/mol`
                                  : "N/A"}
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Ionization Energies */}
                      {selectedElement.ionization_energies &&
                        selectedElement.ionization_energies.length > 0 && (
                          <div className="bg-[#0E1116] p-4 rounded-md border border-white/10">
                            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-3">
                              Ionization Energies (kJ/mol)
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {selectedElement.ionization_energies.slice(0, 6).map((energy, idx) => (
                                <div
                                  key={idx}
                                  className="bg-[#13161C] px-2.5 py-1 rounded-sm text-xs font-telemetry border border-white/10 text-[#F0F2F5]"
                                >
                                  {idx + 1}
                                  {["st", "nd", "rd"][idx] || "th"}: {Math.round(energy)}
                                </div>
                              ))}
                              {selectedElement.ionization_energies.length > 6 && (
                                <div className="px-2 py-1 text-xs font-telemetry text-[#949BA6]">
                                  +{selectedElement.ionization_energies.length - 6} more
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                      {selectedElement.source && (
                        <div className="pt-2 border-t border-white/10 flex justify-end">
                          <a
                            href={selectedElement.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40"
                          >
                            <span>Reference Specification</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
