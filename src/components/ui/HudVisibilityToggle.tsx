"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/useUIStore";
import { Eye, EyeOff } from "lucide-react";

export function HudVisibilityToggle() {
  const isTelemetryVisible = useUIStore((state) => state.isTelemetryVisible);
  const toggleTelemetry = useUIStore((state) => state.toggleTelemetry);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      if (e.key === "v" || e.key === "V") {
        e.preventDefault();
        toggleTelemetry();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTelemetry]);

  return (
    <div className="hidden md:block fixed bottom-6 right-8 z-40 pointer-events-auto">
      <button
        type="button"
        onClick={toggleTelemetry}
        className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs font-medium transition-colors duration-150 cursor-pointer backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] ${
          isTelemetryVisible
            ? "bg-[#0D1016]/78 border-white/[0.09] hover:border-white/25 text-[#949BA6] hover:text-[#F0F2F5]"
            : "bg-[#0D1016]/78 border-[#E2A03F]/60 hover:border-[#E2A03F] text-[#E2A03F]"
        }`}
        title="Toggle planet telemetry cards (Shortcut: V)"
        aria-label={isTelemetryVisible ? "Hide telemetry cards" : "Show telemetry cards"}
        aria-pressed={!isTelemetryVisible}
      >
        {isTelemetryVisible ? (
          <>
            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hide Cards</span>
            <kbd className="text-[10px] bg-[#0B0D10] px-1.5 py-0.5 rounded-sm border border-white/10 font-mono text-[#949BA6]">
              V
            </kbd>
          </>
        ) : (
          <>
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show Cards</span>
            <kbd className="text-[10px] bg-[#0B0D10] px-1.5 py-0.5 rounded-sm border border-[#E2A03F]/40 font-mono text-[#E2A03F]">
              V
            </kbd>
          </>
        )}
      </button>
    </div>
  );
}
