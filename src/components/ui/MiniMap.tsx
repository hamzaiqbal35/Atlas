"use client";

import { useDataStore } from "@/store/useDataStore";
import { useUIStore } from "@/store/useUIStore";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useRef } from "react";

interface EphemerisBody {
  id: string;
  label: string;
  title: string;
  au: string;
  sizeClass: string;
  offsetClass?: string;
  isDiamond?: boolean;
}

const EPHEMERIS_BODIES: EphemerisBody[] = [
  { id: "sun", label: "Sol", title: "Navigate to Sol (Sun)", au: "0.00 AU", sizeClass: "w-3.5 h-3.5" },
  { id: "mercury", label: "Mercury", title: "Navigate to Mercury", au: "0.39 AU", sizeClass: "w-2 h-2", offsetClass: "ml-1.5" },
  { id: "venus", label: "Venus", title: "Navigate to Venus", au: "0.72 AU", sizeClass: "w-2.5 h-2.5", offsetClass: "ml-1.5" },
  { id: "earth", label: "Earth", title: "Navigate to Earth", au: "1.00 AU", sizeClass: "w-2.5 h-2.5", offsetClass: "ml-1.5" },
  { id: "luna", label: "Luna", title: "Navigate to Luna (Moon)", au: "1.00 AU", sizeClass: "w-1.5 h-1.5" },
  { id: "mars", label: "Mars", title: "Navigate to Mars", au: "1.52 AU", sizeClass: "w-2 h-2", offsetClass: "ml-1.5" },
  { id: "asteroid_belt", label: "Belt", title: "Navigate to Main Asteroid Belt", au: "2.70 AU", sizeClass: "w-2.5 h-2.5", offsetClass: "ml-3", isDiamond: true },
  { id: "jupiter", label: "Jupiter", title: "Navigate to Jupiter", au: "5.20 AU", sizeClass: "w-3.5 h-3.5", offsetClass: "ml-4" },
  { id: "saturn", label: "Saturn", title: "Navigate to Saturn", au: "9.58 AU", sizeClass: "w-3.5 h-3.5", offsetClass: "ml-3" },
  { id: "uranus", label: "Uranus", title: "Navigate to Uranus", au: "19.22 AU", sizeClass: "w-3 h-3", offsetClass: "ml-3" },
  { id: "neptune", label: "Neptune", title: "Navigate to Neptune", au: "30.05 AU", sizeClass: "w-3 h-3", offsetClass: "ml-3" },
  { id: "pluto", label: "Pluto", title: "Navigate to Pluto", au: "39.48 AU", sizeClass: "w-1.5 h-1.5", offsetClass: "ml-3" },
];

export function MiniMap() {
  const focusedBody = useDataStore((state) => state.activeNodeId);
  const setActiveNode = useDataStore((state) => state.setActiveNode);
  const isTelemetryVisible = useUIStore((state) => state.isTelemetryVisible);
  const toggleTelemetry = useUIStore((state) => state.toggleTelemetry);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focusedBody && scrollRef.current) {
      const activeEl = scrollRef.current.querySelector(`[data-body="${focusedBody}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  }, [focusedBody]);

  const activeEntry = EPHEMERIS_BODIES.find((b) => b.id === focusedBody);

  const navigateTo = (bodyId: string) => {
    const el = document.getElementById(`section-${bodyId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (bodyId === "sun") {
      setActiveNode("sun");
    }
  };

  return (
    <nav
      ref={scrollRef}
      aria-label="Solar System Ephemeris Map"
      className="fixed bottom-4 left-4 right-4 md:bottom-6 md:left-8 md:right-auto bg-[#0D1016]/78 backdrop-blur-xl border border-white/[0.09] rounded-md px-4 py-3 flex flex-col gap-2 pointer-events-auto z-40 overflow-x-auto hide-scrollbar md:max-w-none shadow-[0_16px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      <div className="flex items-center justify-between gap-4 sticky left-0">
        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#949BA6]">
          Solar Ephemeris
        </span>
        <div className="flex items-center gap-3">
          <span className="font-telemetry text-[10px] text-[#E2A03F]">
            {activeEntry ? `${activeEntry.label.toUpperCase()} · ${activeEntry.au}` : "0.00 – 39.48 AU"}
          </span>
          <button
            type="button"
            onClick={toggleTelemetry}
            className={`md:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border text-[10px] font-mono transition-colors ${
              isTelemetryVisible
                ? "border-white/10 text-[#949BA6]"
                : "border-[#E2A03F]/50 text-[#E2A03F]"
            }`}
            aria-label={isTelemetryVisible ? "Hide telemetry card" : "Show telemetry card"}
          >
            {isTelemetryVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            <span>{isTelemetryVisible ? "Hide" : "Show"}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3.5 relative h-8 px-1 min-w-max">
        {/* Continuous orbital reference rule */}
        <div className="absolute left-3 right-3 top-[11px] h-px bg-white/15 z-0" />

        {EPHEMERIS_BODIES.map((body) => {
          const isActive = focusedBody === body.id;
          return (
            <button
              key={body.id}
              type="button"
              onClick={() => navigateTo(body.id)}
              title={`${body.title} (${body.au})`}
              data-body={body.id}
              aria-current={isActive ? "location" : undefined}
              className={`relative z-10 flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none ${body.offsetClass || ""}`}
            >
              <div className="h-[22px] flex items-center justify-center">
                <span
                  className={`${body.sizeClass} ${
                    body.isDiamond ? "rounded-[2px] rotate-45" : "rounded-full"
                  } border transition-colors duration-150 ${
                    isActive
                      ? "bg-[#E2A03F] border-[#E2A03F] ring-2 ring-[#E2A03F]/30 shadow-[0_0_12px_rgba(226,160,63,0.65)]"
                      : "bg-[#0B0D10] border-white/35 group-hover:border-[#F0F2F5]"
                  }`}
                />
              </div>
              <span
                className={`text-[10px] font-mono tracking-tight transition-colors duration-150 ${
                  isActive
                    ? "text-[#F0F2F5] font-medium"
                    : "text-[#949BA6] group-hover:text-[#F0F2F5]"
                }`}
              >
                {body.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
