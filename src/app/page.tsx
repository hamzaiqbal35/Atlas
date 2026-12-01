import { ScrollManager } from "@/components/ScrollManager";
import { InfoPanel } from "@/components/ui/InfoPanel";
import { MiniMap } from "@/components/ui/MiniMap";
import { HeroText } from "@/components/ui/HeroText";
import { HudVisibilityToggle } from "@/components/ui/HudVisibilityToggle";

const ORBITAL_SECTION_IDS = [
  "mercury",
  "venus",
  "earth",
  "luna",
  "mars",
  "asteroid_belt",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
] as const;

export default function Home() {
  return (
    <>
      <ScrollManager />
      <InfoPanel />
      <MiniMap />
      <HudVisibilityToggle />

      <main id="main-scroll-container" className="flex flex-col relative pointer-events-none z-10">
        {/* Cinematic ambient edge vignette for hero legibility & depth */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_70%_45%,transparent_30%,rgba(6,8,12,0.55)_100%)]"
        />

        {/* Section 1: Sun & Hero */}
        <section
          id="section-sun"
          className="h-screen w-full relative z-10 flex flex-col px-6 py-24 md:px-8 md:py-24 justify-between"
        >
          <HeroText />
        </section>

        {ORBITAL_SECTION_IDS.map((bodyId) => (
          <section
            key={bodyId}
            id={`section-${bodyId}`}
            className="h-screen w-full pointer-events-none"
          />
        ))}

        {/* GEO & Accessibility: Semantic Crawlable Knowledge Kernel */}
        <section className="sr-only" aria-label="Atlas Celestial Guide and Solar System Index">
          <h2>Solar System Mechanics &amp; Planetary Overview</h2>
          <p>
            Atlas provides real-time 3D visualization and astrophysics telemetry for the Solar System, rendering planetary orbits, gravitational physics, and planetary science.
          </p>

          <h3>Planetary Properties &amp; Comparison</h3>
          <table>
            <thead>
              <tr>
                <th>Celestial Body</th>
                <th>Classification</th>
                <th>Distance from Sun</th>
                <th>Orbital Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sun</td>
                <td>Yellow Dwarf (G2V)</td>
                <td>0 AU</td>
                <td>230M years (Galactic)</td>
              </tr>
              <tr>
                <td>Mercury</td>
                <td>Terrestrial Planet</td>
                <td>0.39 AU</td>
                <td>88 days</td>
              </tr>
              <tr>
                <td>Venus</td>
                <td>Terrestrial Planet</td>
                <td>0.72 AU</td>
                <td>225 days</td>
              </tr>
              <tr>
                <td>Earth</td>
                <td>Terrestrial Planet</td>
                <td>1.00 AU</td>
                <td>365.25 days</td>
              </tr>
              <tr>
                <td>Mars</td>
                <td>Terrestrial Planet</td>
                <td>1.52 AU</td>
                <td>687 days</td>
              </tr>
              <tr>
                <td>Jupiter</td>
                <td>Gas Giant</td>
                <td>5.20 AU</td>
                <td>11.86 years</td>
              </tr>
              <tr>
                <td>Saturn</td>
                <td>Gas Giant</td>
                <td>9.58 AU</td>
                <td>29.45 years</td>
              </tr>
              <tr>
                <td>Uranus</td>
                <td>Ice Giant</td>
                <td>19.22 AU</td>
                <td>84 years</td>
              </tr>
              <tr>
                <td>Neptune</td>
                <td>Ice Giant</td>
                <td>30.05 AU</td>
                <td>164.8 years</td>
              </tr>
              <tr>
                <td>Pluto</td>
                <td>Dwarf Planet</td>
                <td>39.48 AU</td>
                <td>248 years</td>
              </tr>
            </tbody>
          </table>

          <h3>Astrophysics Research Citations</h3>
          <ul>
            <li>
              <a href="https://science.nasa.gov/solar-system/" target="_blank" rel="noopener noreferrer">
                NASA Planetary Science Division
              </a>
            </li>
            <li>
              <a href="https://www.esa.int/Science_Exploration/Space_Science" target="_blank" rel="noopener noreferrer">
                ESA Space Science Directorate
              </a>
            </li>
            <li>
              <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener noreferrer">
                NASA JPL Horizons Ephemeris System
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
