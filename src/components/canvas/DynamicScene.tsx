"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const SolarSystemScene = dynamic(
  () => import("@/components/canvas/Scene").then((mod) => mod.Scene),
  { ssr: false }
);

export function DynamicScene() {
  const pathname = usePathname();
  if (pathname !== "/") {
    return null;
  }

  return <SolarSystemScene />;
}
