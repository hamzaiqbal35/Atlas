"use client";

import { knowledgeGraph } from "@/data/knowledgeGraph";

interface ComparisonChartProps {
  bodyId: string;
}

export function ComparisonChart({ bodyId }: ComparisonChartProps) {
  const body = knowledgeGraph[bodyId];
  if (!body) return null;

  const earth = knowledgeGraph["earth"];
  if (!body.stats || !earth || !earth.stats) return null;

  const massRatio = Math.min((Number(body.stats.mass) / Number(earth.stats.mass)) * 100, 100);
  const gravityRatio = Math.min((Number(body.stats.gravity) / Number(earth.stats.gravity)) * 100, 100);

  return (
    <div className="flex flex-col gap-3.5 mt-5 pt-4 border-t border-white/10">
      <h4 className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
        Relative Baseline (Earth = 1.0)
      </h4>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-baseline text-xs">
          <span className="text-[#949BA6]">Mass</span>
          <span className="font-telemetry text-[#F0F2F5]">
            {body.stats.massDisplay || `${body.stats.mass}×`}
          </span>
        </div>
        <div className="w-full bg-white/10 h-1 overflow-hidden">
          <div
            className="bg-[#E2A03F] h-1 transition-all duration-500 ease-out"
            style={{ width: `${massRatio}%` }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between items-baseline text-xs">
          <span className="text-[#949BA6]">Surface Gravity</span>
          <span className="font-telemetry text-[#F0F2F5]">
            {body.stats.gravityDisplay || `${body.stats.gravity} m/s²`}
          </span>
        </div>
        <div className="w-full bg-white/10 h-1 overflow-hidden">
          <div
            className="bg-[#949BA6] h-1 transition-all duration-500 ease-out"
            style={{ width: `${gravityRatio}%` }}
          />
        </div>
      </div>

      {(body.stats.temperature || body.stats.distanceFromSun) && (
        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#949BA6]">
              Surface Temp
            </span>
            <span className="text-sm font-telemetry text-[#F0F2F5] mt-0.5">
              {body.stats.temperature || "N/A"}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#949BA6]">
              Heliocentric Dist.
            </span>
            <span className="text-sm font-telemetry text-[#F0F2F5] mt-0.5">
              {body.stats.distanceFromSun || "N/A"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
