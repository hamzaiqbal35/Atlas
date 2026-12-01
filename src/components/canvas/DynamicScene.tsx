"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SolarSystemScene = dynamic(
  () => import("@/components/canvas/Scene").then((mod) => mod.Scene),
  { ssr: false }
);

export function DynamicScene() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    let cancelled = false;
    const enable = () => {
      if (!cancelled) setReady(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(enable, { timeout: 250 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timer = window.setTimeout(enable, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isHome]);

  if (!isHome || !ready) {
    return null;
  }

  return <SolarSystemScene />;
}
