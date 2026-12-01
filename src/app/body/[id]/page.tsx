import { getCelestialBody } from "@/lib/api";
import { knowledgeGraph } from "@/data/knowledgeGraph";
import { detailedEncyclopedia } from "@/data/detailedEncyclopedia";
import { getMoonById, resolveBodyId } from "@/data/moonsCatalog";
import { notFound } from "next/navigation";
import { BodyDetailClient } from "./BodyDetailClient";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BodyPage({ params }: PageProps) {
  const { id } = await params;
  const canonicalId = resolveBodyId(id);

  // 1. Fetch static encyclopedia data (Fast)
  const staticData = knowledgeGraph[canonicalId] || knowledgeGraph[id];

  if (!staticData) {
    notFound();
  }

  const encyclopediaData = detailedEncyclopedia[canonicalId] || detailedEncyclopedia[id];
  const moonEntry = getMoonById(canonicalId);

  // Fetch live data from API
  // Le Systeme Solaire uses 'terre' for Earth, 'lune' for Moon, 'soleil' for Sun, etc.
  const apiId = moonEntry
    ? moonEntry.apiId
    : canonicalId === "earth"
    ? "terre"
    : canonicalId === "sun"
    ? "soleil"
    : canonicalId;
  const liveData = await getCelestialBody(apiId);

  return (
    <BodyDetailClient 
      staticData={staticData} 
      liveData={liveData} 
      encyclopediaData={encyclopediaData} 
    />
  );
}
