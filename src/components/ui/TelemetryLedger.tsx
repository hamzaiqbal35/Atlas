import React from "react";

export interface TelemetryLedgerItem {
  label: string;
  value: string;
  unit?: string;
}

interface TelemetryLedgerProps {
  items: TelemetryLedgerItem[];
  maxCols?: 2 | 4;
  compact?: boolean;
  cellBgClass?: string;
  className?: string;
}

function getContainerClass(n: number, maxCols: 2 | 4): string {
  if (maxCols === 2) {
    return n === 1 ? "grid-cols-1" : "grid-cols-2";
  }

  switch (n) {
    case 1:
      return "grid-cols-1 max-w-md";
    case 2:
      return "grid-cols-1 sm:grid-cols-2";
    case 3:
      return "grid-cols-1 sm:grid-cols-3";
    case 4:
      return "grid-cols-2 lg:grid-cols-4";
    case 5:
      return "grid-cols-2 lg:grid-cols-6";
    case 6:
      return "grid-cols-2 lg:grid-cols-3";
    case 7:
      return "grid-cols-2 lg:grid-cols-12";
    case 8:
      return "grid-cols-2 lg:grid-cols-4";
    default:
      return "grid-cols-2 lg:grid-cols-12";
  }
}

function getItemSpanClass(index: number, n: number, maxCols: 2 | 4): string {
  if (maxCols === 2) {
    return n % 2 === 1 && index === n - 1 ? "col-span-2" : "";
  }

  if (n <= 4 || n === 6 || n === 8) {
    return "";
  }

  if (n === 5) {
    if (index < 3) return "lg:col-span-2";
    if (index === 3) return "lg:col-span-3";
    return "col-span-2 lg:col-span-3";
  }

  if (n === 7) {
    if (index < 4) return "lg:col-span-3";
    if (index < 6) return "lg:col-span-4";
    return "col-span-2 lg:col-span-4";
  }

  const rem = n % 4;
  const inTrailingRow = rem > 0 && index >= n - rem;
  const mobileLastOdd = n % 2 === 1 && index === n - 1 ? "col-span-2 " : "";

  if (!inTrailingRow) {
    return `${mobileLastOdd}lg:col-span-3`;
  }
  if (rem === 1) return `${mobileLastOdd}lg:col-span-12`;
  if (rem === 2) return `${mobileLastOdd}lg:col-span-6`;
  return `${mobileLastOdd}lg:col-span-4`;
}

/**
 * Architectural hairline-divided telemetry grid that balances rows cleanly
 * across breakpoints so trailing unused grid cells never appear.
 */
export function TelemetryLedger({
  items,
  maxCols = 4,
  compact = false,
  cellBgClass = "bg-[#13161C]",
  className = "",
}: TelemetryLedgerProps) {
  if (items.length === 0) return null;

  const containerCols = getContainerClass(items.length, maxCols);
  const rounded = compact ? "rounded-sm" : "rounded-md";

  return (
    <div
      className={`grid ${containerCols} gap-px bg-white/10 border border-white/10 ${rounded} overflow-hidden ${className}`}
    >
      {items.map((item, index) => {
        const spanClass = getItemSpanClass(index, items.length, maxCols);
        return (
          <div
            key={`${item.label}-${index}`}
            className={`${cellBgClass} ${compact ? "p-2.5" : "p-4 md:p-5"} ${spanClass}`}
          >
            <div
              className={`font-mono uppercase tracking-[0.14em] text-[#949BA6] truncate ${
                compact ? "text-[10px] mb-1" : "text-[11px] mb-2"
              }`}
            >
              {item.label}
            </div>
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span
                className={`font-telemetry font-medium text-[#F0F2F5] truncate ${
                  compact ? "text-xs" : "text-lg md:text-2xl"
                }`}
              >
                {item.value}
              </span>
              {item.unit && (
                <span className="text-xs font-mono text-[#949BA6] shrink-0">
                  {item.unit}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
