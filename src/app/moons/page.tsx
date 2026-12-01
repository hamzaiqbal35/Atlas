import type { Metadata } from "next";
import { MoonsDirectoryClient } from "./MoonsDirectoryClient";

export const metadata: Metadata = {
  title: "Solar System Moons Directory | Atlas",
  description:
    "Observatory directory of major natural satellites across Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto with NASA imagery and physical telemetry.",
};

export default function MoonsPage() {
  return <MoonsDirectoryClient />;
}
