"use client";

import { knowledgeGraph } from "@/data/knowledgeGraph";

interface TimelineProps {
  bodyId: string;
}

export function Timeline({ bodyId }: TimelineProps) {
  const body = knowledgeGraph[bodyId];
  if (!body || !body.timeline) return null;

  return (
    <div className="flex flex-col gap-3 mt-5 pt-4 border-t border-white/10">
      <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
        Chronology
      </h4>
      <div className="flex flex-col gap-3 border-l border-white/15 ml-1.5 pl-4 relative">
        {body.timeline.map((item, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[19.5px] top-1.5 w-1.5 h-1.5 rounded-full bg-[#E2A03F]" />
            <div className="text-[11px] font-telemetry text-[#949BA6]">{item.year}</div>
            <div className="text-xs text-[#F0F2F5] leading-snug mt-0.5">{item.event}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
