"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import {
  HOST_SYSTEMS,
  HostPlanetId,
  MOONS_CATALOG,
  MoonEntry,
} from "@/data/moonsCatalog";
import { BODY_MEDIA } from "@/lib/mediaRegistry";

function formatOrbitPeriod(days: number): string {
  return days < 1 ? `${(days * 24).toFixed(1)} h` : `${days.toFixed(2)} d`;
}

function MoonFeatureRowCard({ moon }: { moon: MoonEntry }) {
  const media = BODY_MEDIA[moon.id];
  return (
    <Link
      href={`/body/${moon.id}`}
      className="group grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden bg-[#13161C] hover:bg-[#171B22] border border-white/10 hover:border-white/25 transition-colors"
    >
      <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[260px] bg-[#0B0D10] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        {media && (
          <Image
            src={media.src}
            alt={media.title}
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2 py-0.5 rounded-sm bg-[#0B0D10]/90 border border-white/10 text-[10px] font-mono text-[#949BA6]">
            {media ? `${media.nasaId} · NASA/${media.credit}` : "NASA"}
          </span>
          {moon.orbitDirection === "Retrograde" && (
            <span className="px-2 py-0.5 rounded-sm bg-[#0B0D10]/90 border border-[#E2A03F]/40 text-[10px] font-mono text-[#E2A03F]">
              Retrograde
            </span>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="font-display text-3xl font-normal text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors leading-tight">
                {moon.name}
              </h3>
              <div className="text-xs font-mono text-[#949BA6] mt-1">
                {moon.classification} · {moon.tagline}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-[#E2A03F] shrink-0 pt-1">
              <span>Dossier</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>

          <p className="text-sm md:text-base text-[#C8CDD5] leading-relaxed mt-3 max-w-[60ch]">
            {moon.description}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
          <div className="bg-[#0E1116] px-3 py-2.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
              Radius
            </div>
            <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
              {moon.telemetry.meanRadius.toLocaleString()} km
            </div>
          </div>
          <div className="bg-[#0E1116] px-3 py-2.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
              Period
            </div>
            <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
              {formatOrbitPeriod(moon.telemetry.sideralOrbit)}
            </div>
          </div>
          <div className="bg-[#0E1116] px-3 py-2.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
              Gravity
            </div>
            <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
              {moon.telemetry.gravity} m/s²
            </div>
          </div>
          <div className="bg-[#0E1116] px-3 py-2.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
              Orbit Distance
            </div>
            <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
              {moon.telemetry.semimajorAxis.toLocaleString()} km
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function MoonCompactCard({ moon }: { moon: MoonEntry }) {
  const media = BODY_MEDIA[moon.id];
  return (
    <Link
      href={`/body/${moon.id}`}
      className="group rounded-md overflow-hidden bg-[#13161C] hover:bg-[#171B22] border border-white/10 hover:border-white/25 transition-colors p-5 flex flex-col justify-between gap-4"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0B0D10] border border-white/10 mb-4">
          {media && (
            <Image
              src={media.src}
              alt={media.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2 py-0.5 rounded-sm bg-[#0B0D10]/90 border border-white/10 text-[10px] font-mono text-[#949BA6]">
              {media ? `${media.nasaId} · NASA/${media.credit}` : "NASA"}
            </span>
            {moon.orbitDirection === "Retrograde" && (
              <span className="px-2 py-0.5 rounded-sm bg-[#0B0D10]/90 border border-[#E2A03F]/40 text-[10px] font-mono text-[#E2A03F]">
                Retrograde
              </span>
            )}
          </div>
        </div>

        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-2xl font-normal text-[#F0F2F5] group-hover:text-[#E2A03F] transition-colors leading-tight">
            {moon.name}
          </h3>
          <ArrowUpRight
            className="w-4 h-4 text-[#949BA6] group-hover:text-[#E2A03F] transition-colors shrink-0 mt-1"
            aria-hidden="true"
          />
        </div>

        <div className="text-[11px] font-mono text-[#949BA6] mb-2.5">
          {moon.classification}
        </div>

        <p className="text-sm text-[#C8CDD5] leading-relaxed line-clamp-2">
          {moon.description}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-sm overflow-hidden">
        <div className="bg-[#0E1116] px-2.5 py-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
            Radius
          </div>
          <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
            {moon.telemetry.meanRadius.toLocaleString()} km
          </div>
        </div>
        <div className="bg-[#0E1116] px-2.5 py-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
            Period
          </div>
          <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
            {formatOrbitPeriod(moon.telemetry.sideralOrbit)}
          </div>
        </div>
        <div className="bg-[#0E1116] px-2.5 py-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#949BA6]">
            Gravity
          </div>
          <div className="font-telemetry text-xs text-[#F0F2F5] mt-0.5">
            {moon.telemetry.gravity} m/s²
          </div>
        </div>
      </div>
    </Link>
  );
}

/**
 * Picks balanced row layout so every host system renders zero empty orphan slots:
 * - 1 moon: full-width horizontal feature plate
 * - 2 or 4 moons: 2-column grid (2x1 or 2x2)
 * - 3 or 6 moons: 3-column grid (3x1 or 3x2)
 * - 5 moons: primary feature plate + 2x2 grid
 * - 7 moons: primary feature plate + 3x2 grid
 */
function SystemMoonGrid({ moons }: { moons: MoonEntry[] }) {
  const count = moons.length;

  if (count === 1) {
    return <MoonFeatureRowCard moon={moons[0]} />;
  }

  if (count === 5 || count === 7) {
    // Spotlight the largest moon (e.g., Titan for Saturn, Titania for Uranus)
    const leadMoon = moons.reduce((largest, current) =>
      current.telemetry.meanRadius > largest.telemetry.meanRadius ? current : largest
    );
    const remainder = moons.filter((m) => m.id !== leadMoon.id);
    const gridCols =
      remainder.length === 4
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

    return (
      <div className="space-y-5">
        <MoonFeatureRowCard moon={leadMoon} />
        <div className={`grid ${gridCols} gap-5`}>
          {remainder.map((moon) => (
            <MoonCompactCard key={moon.id} moon={moon} />
          ))}
        </div>
      </div>
    );
  }

  const gridCols =
    count === 3 || count === 6
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className={`grid ${gridCols} gap-5`}>
      {moons.map((moon) => (
        <MoonCompactCard key={moon.id} moon={moon} />
      ))}
    </div>
  );
}

export function MoonsDirectoryClient() {
  const [selectedHost, setSelectedHost] = useState<HostPlanetId | "all">("all");
  const [query, setQuery] = useState("");

  const totalConfirmed = useMemo(
    () => HOST_SYSTEMS.reduce((acc, host) => acc + host.confirmedTotal, 0),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const groupedSystems = useMemo(() => {
    return HOST_SYSTEMS.filter(
      (host) => selectedHost === "all" || host.hostId === selectedHost
    )
      .map((host) => {
        const moons = MOONS_CATALOG.filter((m) => {
          if (m.hostId !== host.hostId) return false;
          if (!normalizedQuery) return true;
          return (
            m.name.toLowerCase().includes(normalizedQuery) ||
            m.hostName.toLowerCase().includes(normalizedQuery) ||
            m.classification.toLowerCase().includes(normalizedQuery) ||
            m.tagline.toLowerCase().includes(normalizedQuery)
          );
        });
        return { host, moons };
      })
      .filter((group) => group.moons.length > 0);
  }, [selectedHost, normalizedQuery]);

  const visibleMoonCount = useMemo(
    () => groupedSystems.reduce((sum, g) => sum + g.moons.length, 0),
    [groupedSystems]
  );

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F0F2F5] selection:bg-[#E2A03F]/30 selection:text-[#F0F2F5]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-28 pb-24">
        {/* Top Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3 text-xs font-mono text-[#949BA6]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#13161C] border border-white/10 hover:border-white/25 text-[#949BA6] hover:text-[#F0F2F5] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Solar System</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#F0F2F5]">Natural Satellites</span>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#949BA6]">
            Planetary Ephemeris · {MOONS_CATALOG.length} Major Dossiers
          </span>
        </nav>

        {/* Editorial Hero Header */}
        <header className="pt-10 pb-12 border-b border-white/10">
          <h1 className="font-display text-5xl md:text-7xl font-normal tracking-[-0.03em] text-[#F0F2F5] leading-[0.98] mb-5">
            Solar System Moons
          </h1>
          <p className="text-lg md:text-xl text-[#949BA6] max-w-[60ch] leading-relaxed font-normal mb-10">
            Observatory directory of the Solar System&apos;s major natural
            satellites—organized by host primary from Earth&apos;s giant-impact
            companion to Neptune&apos;s captured Kuiper world and Pluto&apos;s
            binary partner.
          </p>

          {/* Architectural Summary Telemetry Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-md overflow-hidden">
            <div className="bg-[#13161C] px-5 py-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-1.5">
                Host Systems
              </div>
              <div className="font-telemetry text-2xl font-medium text-[#F0F2F5]">
                {HOST_SYSTEMS.length}
              </div>
            </div>
            <div className="bg-[#13161C] px-5 py-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-1.5">
                Profiled Major Moons
              </div>
              <div className="font-telemetry text-2xl font-medium text-[#F0F2F5]">
                {MOONS_CATALOG.length}
              </div>
            </div>
            <div className="bg-[#13161C] px-5 py-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-1.5">
                Confirmed Total
              </div>
              <div className="font-telemetry text-2xl font-medium text-[#F0F2F5]">
                {totalConfirmed}
              </div>
            </div>
            <div className="bg-[#13161C] px-5 py-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#949BA6] mb-1.5">
                Interactive 3D Meshes
              </div>
              <div className="font-telemetry text-2xl font-medium text-[#E2A03F]">
                {MOONS_CATALOG.filter((m) => m.has3DModel).length}
              </div>
            </div>
          </div>
        </header>

        {/* Filter & Search Toolbar */}
        <section
          aria-label="Filter satellites by host planet"
          className="py-6 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedHost("all")}
              className={`px-3 py-1.5 rounded-sm text-xs font-mono transition-colors border ${
                selectedHost === "all"
                  ? "bg-[#E2A03F] text-[#0B0D10] border-[#E2A03F] font-medium"
                  : "bg-[#13161C] text-[#949BA6] border-white/10 hover:text-[#F0F2F5] hover:border-white/25"
              }`}
            >
              All ({MOONS_CATALOG.length})
            </button>
            {HOST_SYSTEMS.map((host) => {
              const count = MOONS_CATALOG.filter(
                (m) => m.hostId === host.hostId
              ).length;
              const active = selectedHost === host.hostId;
              return (
                <button
                  key={host.hostId}
                  type="button"
                  onClick={() => setSelectedHost(host.hostId)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-mono transition-colors border ${
                    active
                      ? "bg-[#E2A03F] text-[#0B0D10] border-[#E2A03F] font-medium"
                      : "bg-[#13161C] text-[#949BA6] border-white/10 hover:text-[#F0F2F5] hover:border-white/25"
                  }`}
                >
                  {host.hostName} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-3.5 h-3.5 text-[#949BA6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter moon or class..."
              aria-label="Filter moons by name or classification"
              className="w-full pl-9 pr-8 py-1.5 rounded-sm bg-[#13161C] border border-white/10 focus:border-[#E2A03F] focus:outline-none text-xs font-mono text-[#F0F2F5] placeholder:text-[#949BA6]/70"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#949BA6] hover:text-[#F0F2F5]"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* Grouped Host Planet Sections */}
        {groupedSystems.length === 0 ? (
          <div className="py-20 text-center border-b border-white/10">
            <p className="text-base text-[#949BA6] mb-4">
              No cataloged satellites match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedHost("all");
              }}
              className="px-4 py-2 rounded-md bg-[#13161C] border border-white/10 hover:border-[#E2A03F]/60 text-xs font-mono text-[#E2A03F]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/10">
            {groupedSystems.map(({ host, moons }) => (
              <section
                key={host.hostId}
                id={host.hostId}
                className="py-14 md:py-16 scroll-mt-32"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-[#F0F2F5]">
                        {host.hostName} System
                      </h2>
                      <span className="px-2 py-0.5 rounded-sm bg-[#13161C] border border-white/10 text-[11px] font-telemetry text-[#949BA6]">
                        {host.confirmedTotal} confirmed
                      </span>
                    </div>
                    <p className="text-sm text-[#949BA6] max-w-[66ch] leading-relaxed">
                      {host.summary}
                    </p>
                  </div>

                  <Link
                    href={`/body/${host.hostId}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40 hover:decoration-[#E2A03F] transition-colors shrink-0"
                  >
                    <span>{host.hostName} Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <SystemMoonGrid moons={moons} />
              </section>
            ))}
          </div>
        )}

        <footer className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#949BA6]">
          <span>
            Showing {visibleMoonCount} of {MOONS_CATALOG.length} cataloged major satellites
          </span>
          <Link
            href="/explore/natural-satellites"
            className="text-[#E2A03F] hover:text-[#ebb25a] underline underline-offset-4 decoration-[#E2A03F]/40"
          >
            Read Satellite Orbital Dynamics in The Atlas →
          </Link>
        </footer>
      </div>
    </div>
  );
}
