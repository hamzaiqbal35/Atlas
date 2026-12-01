"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import LineSidebar from "@/components/ui/LineSidebar";
import { TelemetryLedger, type TelemetryLedgerItem } from "@/components/ui/TelemetryLedger";
import { DetailedEncyclopedia, SectionContent } from "@/data/detailedEncyclopedia";
import { getBodyMedia } from "@/lib/mediaRegistry";
import { getBodyMission } from "@/data/bodyMissions";
import {
  getMoonById,
  getMoonsByHost,
  HOST_SYSTEMS_BY_ID,
  resolveBodyId,
} from "@/data/moonsCatalog";

interface BodyDetailClientProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  staticData: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  liveData: Record<string, any> | null;
  encyclopediaData?: DetailedEncyclopedia;
}

const renderSectionContent = (content?: SectionContent) => {
  if (!content) return null;
  return (
    <div className="max-w-[68ch] space-y-5">
      {content.text.map((paragraph, index) => (
        <p key={index} className="text-base md:text-lg text-[#C8CDD5] leading-[1.7] font-normal">
          {paragraph}
        </p>
      ))}
    </div>
  );
};

type TelemetryCell = TelemetryLedgerItem;

function TelemetryGrid({ cells }: { cells: TelemetryCell[] }) {
  return <TelemetryLedger items={cells} className="mt-10" />;
}

export function BodyDetailClient({ staticData, liveData: rawLiveData, encyclopediaData }: BodyDetailClientProps) {
  const liveData = rawLiveData || {};
  const bodyId = resolveBodyId(String(staticData?.id || ""));
  const bodyMedia = getBodyMedia(bodyId);
  const missionDossier = getBodyMission(bodyId);
  const moonEntry = getMoonById(bodyId);
  const hostMoons = useMemo(() => getMoonsByHost(bodyId), [bodyId]);
  const hostInfo = HOST_SYSTEMS_BY_ID[bodyId];
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);

  const { sectionIds, sectionLabels } = useMemo(() => {
    const ids = ["overview", "physical-properties", "orbital-data", "composition", "exploration"];
    const labels = ["Overview", "Physical Properties", "Orbital Data", "Composition", "Exploration"];

    if (encyclopediaData?.sections?.moons || hostMoons.length > 0) {
      ids.push("moons");
      labels.push("Moons");
    }
    return { sectionIds: ids, sectionLabels: labels };
  }, [encyclopediaData, hostMoons]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionIds.indexOf(entry.target.id);
            if (index !== -1) {
              setActiveSection(index);
            }
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  const physicalCells: TelemetryCell[] = [];
  if (liveData.meanRadius) {
    physicalCells.push({ label: "Mean Radius", value: liveData.meanRadius.toLocaleString(), unit: "km" });
  }
  if (liveData.density) {
    physicalCells.push({ label: "Bulk Density", value: String(liveData.density), unit: "g/cm³" });
  }
  if (liveData.mass) {
    physicalCells.push({
      label: "Total Mass",
      value: `${liveData.mass.massValue} × 10^${liveData.mass.massExponent}`,
      unit: "kg",
    });
  }
  if (liveData.gravity) {
    physicalCells.push({ label: "Surface Gravity", value: String(liveData.gravity), unit: "m/s²" });
  }

  const orbitalCells: TelemetryCell[] = [];
  if (liveData.semimajorAxis) {
    orbitalCells.push({
      label: moonEntry ? `Orbit Around ${moonEntry.hostName}` : "Semi-Major Axis",
      value: liveData.semimajorAxis.toLocaleString(),
      unit: "km",
    });
  }
  if (liveData.sideralOrbit) {
    orbitalCells.push({
      label: "Orbital Period",
      value: Number(liveData.sideralOrbit).toLocaleString(undefined, { maximumFractionDigits: 3 }),
      unit: "days",
    });
  }
  if (liveData.perihelion) {
    orbitalCells.push({
      label: moonEntry ? "Periapsis" : "Perihelion",
      value: liveData.perihelion.toLocaleString(),
      unit: "km",
    });
  }
  if (liveData.aphelion) {
    orbitalCells.push({
      label: moonEntry ? "Apoapsis" : "Aphelion",
      value: liveData.aphelion.toLocaleString(),
      unit: "km",
    });
  }
  if (liveData.eccentricity !== undefined && liveData.eccentricity !== null) {
    orbitalCells.push({ label: "Eccentricity", value: String(liveData.eccentricity) });
  }
  if (liveData.inclination !== undefined && liveData.inclination !== null) {
    orbitalCells.push({ label: "Inclination", value: String(liveData.inclination), unit: "deg" });
  }
  if (liveData.axialTilt !== null && liveData.axialTilt !== undefined && liveData.axialTilt !== 0) {
    orbitalCells.push({ label: "Axial Tilt", value: String(liveData.axialTilt), unit: "deg" });
  }

  const compositionCells: TelemetryCell[] = [];
  if (rawLiveData) {
    compositionCells.push({
      label: "Average Temperature",
      value: liveData.avgTemp
        ? `${liveData.avgTemp - 273.15 > 0 ? "+" : ""}${(liveData.avgTemp - 273.15).toFixed(1)}`
        : "N/A",
      unit: liveData.avgTemp ? "°C" : undefined,
    });
    if (moonEntry) {
      compositionCells.push({
        label: "Escape Velocity",
        value: liveData.escape ? String(liveData.escape) : String(moonEntry.telemetry.escape),
        unit: "km/s",
      });
      compositionCells.push({
        label: "Orbit Motion",
        value: moonEntry.orbitDirection,
      });
    } else {
      const confirmedMoons = hostInfo
        ? hostInfo.confirmedTotal
        : liveData.moons
        ? liveData.moons.length
        : 0;
      compositionCells.push({
        label: "Confirmed Natural Moons",
        value: String(confirmedMoons),
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F0F2F5] flex overflow-x-hidden">
      {/* Observatory Left Sidebar Navigation */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-64 flex-col justify-center border-r border-white/10 bg-[#0E1116] z-40">
        <div className="absolute top-24 left-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#13161C] border border-white/10 hover:border-white/25 text-[#949BA6] hover:text-[#F0F2F5] transition-colors duration-150 text-xs font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Atlas</span>
          </Link>
        </div>
        <LineSidebar
          items={sectionLabels}
          activeItem={activeSection}
          onItemClick={(idx) => {
            const el = document.getElementById(sectionIds[idx]);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          accentColor="#E2A03F"
        />
      </aside>

      {/* Main Observatory Content Area */}
      <main ref={containerRef} className="flex-1 lg:ml-64 scroll-smooth relative">
        <div className="max-w-5xl mx-auto px-6 md:px-14 lg:px-20">
          {/* Overview Hero Section */}
          <section id="overview" className="pt-28 pb-20 md:pt-36 md:pb-24 border-b border-white/10 scroll-mt-24">
            {/* Mobile Back Nav */}
            <nav className="lg:hidden mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#13161C] border border-white/10 text-xs font-mono text-[#949BA6] hover:text-[#F0F2F5]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Atlas</span>
              </Link>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#949BA6] mb-4">
                <span>
                  Observatory Dossier · {staticData.category || "Celestial Body"}
                  {moonEntry ? ` · Satellite of ${moonEntry.hostName}` : " · Le Système Solaire"}
                </span>
                {moonEntry && (
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/body/${moonEntry.hostId}`}
                      className="text-[#E2A03F] hover:text-[#ebb25a] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{moonEntry.hostName} System</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/moons"
                      className="text-[#949BA6] hover:text-[#F0F2F5] transition-colors inline-flex items-center gap-1"
                    >
                      <span>All Moons</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <h1 className="font-display text-6xl md:text-8xl font-normal tracking-[-0.03em] mb-4 capitalize text-[#F0F2F5] leading-[0.95]">
                {staticData.name}
              </h1>

              <p className="text-xl md:text-2xl text-[#949BA6] font-normal mb-12 max-w-[46ch] leading-relaxed">
                {staticData.tagline}
              </p>

              <div className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className={bodyMedia ? "lg:col-span-7" : "lg:col-span-12"}>
                  {renderSectionContent(encyclopediaData?.sections.overview)}
                </div>

                {bodyMedia && (
                  <figure className="lg:col-span-5 rounded-md bg-[#13161C] border border-white/10 p-3">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#0B0D10] border border-white/10">
                      <Image
                        src={bodyMedia.src}
                        alt={bodyMedia.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                        priority
                      />
                    </div>
                    <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-[11px] font-mono text-[#949BA6]">
                      <span className="truncate">{bodyMedia.title}</span>
                      <span className="shrink-0">NASA / {bodyMedia.credit}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </motion.div>
          </section>

          {/* Physical Properties Telemetry Grid */}
          <section id="physical-properties" className="py-20 md:py-24 border-b border-white/10 scroll-mt-24">
            <h2 className="font-display text-3xl md:text-5xl font-normal tracking-[-0.02em] text-[#F0F2F5] mb-3">
              Physical Properties
            </h2>
            <p className="text-sm font-mono text-[#949BA6] mb-8">
              Calibrated planetary dimensions &amp; mass metrics
            </p>

            {physicalCells.length > 0 ? (
              <TelemetryGrid cells={physicalCells} />
            ) : (
              <div className="p-6 rounded-md bg-[#13161C] border border-white/10 flex items-start gap-4 max-w-2xl">
                <Info className="w-5 h-5 text-[#E2A03F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-medium mb-1.5 text-[#F0F2F5]">
                    Surface Telemetry Inapplicable
                  </h3>
                  <p className="text-sm text-[#949BA6] leading-relaxed">
                    {encyclopediaData?.unavailabilityReasons?.telemetry ||
                      "Live telemetry metrics such as solid surface gravity or uniform density are not applicable for this celestial body due to its physical state."}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Orbital Mechanics */}
          <section id="orbital-data" className="py-20 md:py-24 border-b border-white/10 scroll-mt-24">
            <h2 className="font-display text-3xl md:text-5xl font-normal tracking-[-0.02em] text-[#F0F2F5] mb-3">
              Orbital Mechanics
            </h2>
            <p className="text-sm font-mono text-[#949BA6] mb-8">
              Keplerian orbital parameters &amp; trajectory analysis
            </p>

            {renderSectionContent(encyclopediaData?.sections.orbit)}
            <TelemetryGrid cells={orbitalCells} />
          </section>

          {/* Composition & Atmosphere */}
          <section id="composition" className="py-20 md:py-24 border-b border-white/10 scroll-mt-24">
            <h2 className="font-display text-3xl md:text-5xl font-normal tracking-[-0.02em] text-[#F0F2F5] mb-3">
              Composition &amp; Atmosphere
            </h2>
            <p className="text-sm font-mono text-[#949BA6] mb-8">
              Chemical abundance &amp; thermodynamic metrics
            </p>

            {renderSectionContent(encyclopediaData?.sections.composition)}
            <TelemetryGrid cells={compositionCells} />
          </section>

          {/* Exploration History & Mission Dossier */}
          <section id="exploration" className="py-20 md:py-24 border-b border-white/10 scroll-mt-24">
            <h2 className="font-display text-3xl md:text-5xl font-normal tracking-[-0.02em] text-[#F0F2F5] mb-3">
              Exploration History
            </h2>
            <p className="text-sm font-mono text-[#949BA6] mb-10">
              Human spaceflight missions &amp; robotic flybys
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className={missionDossier ? "lg:col-span-7" : "lg:col-span-12"}>
                {renderSectionContent(encyclopediaData?.sections.exploration)}

                {liveData?.discoveredBy && (
                  <div className="mt-8 border-l-2 border-[#E2A03F] pl-4 py-1 text-sm font-mono text-[#949BA6]">
                    Discovered by <strong className="text-[#F0F2F5] font-medium">{liveData.discoveredBy}</strong>
                    {liveData.discoveryDate ? ` · ${liveData.discoveryDate}` : ""}
                  </div>
                )}
              </div>

              {missionDossier && (
                <aside
                  aria-label={`${missionDossier.missionName} dossier`}
                  className="lg:col-span-5 rounded-md bg-[#13161C] border border-white/10 p-4 flex flex-col gap-3.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#949BA6]">
                    <span>{missionDossier.discipline}</span>
                    <span>{missionDossier.nasaId}</span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/10 bg-[#0B0D10] group">
                    <Image
                      src={missionDossier.imageSrc}
                      alt={missionDossier.altText}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-normal leading-snug text-[#F0F2F5]">
                      {missionDossier.heading}
                    </h3>
                    <p className="text-sm text-[#949BA6] mt-1.5 leading-relaxed">
                      {missionDossier.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#949BA6] font-mono">{missionDossier.missionLabel}</span>
                    <a
                      href={missionDossier.missionLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40 hover:decoration-[#E2A03F] transition-colors font-medium inline-flex items-center gap-1"
                    >
                      <span>{missionDossier.missionName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </aside>
              )}
            </div>
          </section>

          {/* Moons Section if applicable */}
          {(encyclopediaData?.sections?.moons || hostMoons.length > 0) && (
            <section id="moons" className="py-20 md:py-24 scroll-mt-24">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-3xl md:text-5xl font-normal tracking-[-0.02em] text-[#F0F2F5] mb-3">
                    Natural Satellites
                  </h2>
                  <p className="text-sm font-mono text-[#949BA6]">
                    {hostInfo
                      ? `${hostInfo.confirmedTotal} confirmed satellites · ${hostMoons.length} major moons cataloged`
                      : "Gravitationally bound moons & satellite systems"}
                  </p>
                </div>

                <Link
                  href={`/moons#${bodyId}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40 hover:decoration-[#E2A03F] transition-colors shrink-0"
                >
                  <span>Full Moons Directory</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {renderSectionContent(encyclopediaData?.sections.moons)}

              {hostMoons.length > 0 && (
                <div
                  className={`mt-10 grid gap-4 ${
                    hostMoons.length === 1
                      ? "grid-cols-1 max-w-2xl"
                      : "grid-cols-1 md:grid-cols-2"
                  }`}
                >
                  {hostMoons.map((moon, idx) => {
                    const thumb = getBodyMedia(moon.id);
                    const isLeadFull =
                      hostMoons.length > 1 && hostMoons.length % 2 === 1 && idx === 0;
                    return (
                      <Link
                        key={moon.id}
                        href={`/body/${moon.id}`}
                        className={`group rounded-md border border-white/10 hover:border-white/25 bg-[#13161C] hover:bg-[#171B22] transition-colors p-5 flex items-start gap-4 ${
                          isLeadFull ? "md:col-span-2" : ""
                        }`}
                      >
                        <div className="relative w-16 h-16 shrink-0 rounded-sm overflow-hidden bg-[#0B0D10] border border-white/10">
                          {thumb && (
                            <Image
                              src={thumb.src}
                              alt={thumb.title}
                              fill
                              sizes="64px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-xl font-normal text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors leading-tight">
                              {moon.name}
                            </h3>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#949BA6] group-hover:text-[#E2A03F] transition-colors shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-xs text-[#949BA6] mt-0.5 line-clamp-1">
                            {moon.tagline}
                          </p>
                          <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-telemetry text-[#949BA6]">
                            <span>Radius {moon.telemetry.meanRadius.toLocaleString()} km</span>
                            <span>
                              Orbit{" "}
                              {moon.telemetry.sideralOrbit < 1
                                ? `${(moon.telemetry.sideralOrbit * 24).toFixed(1)} h`
                                : `${moon.telemetry.sideralOrbit.toFixed(2)} d`}
                            </span>
                            {moon.orbitDirection === "Retrograde" && (
                              <span className="text-[#E2A03F]">Retrograde</span>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
