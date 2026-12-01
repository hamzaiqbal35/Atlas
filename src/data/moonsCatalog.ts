export type HostPlanetId =
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export interface HostSystemInfo {
  hostId: HostPlanetId;
  hostName: string;
  hostTagline: string;
  confirmedTotal: number;
  summary: string;
}

export interface MoonEntry {
  id: string;
  aliases?: string[];
  apiId: string;
  name: string;
  englishName: string;
  hostId: HostPlanetId;
  hostName: string;
  classification: string;
  tagline: string;
  description: string;
  has3DModel: boolean;
  orbitDirection: "Prograde" | "Retrograde";
  telemetry: {
    semimajorAxis: number; // km from host primary
    perihelion: number; // periapsis km
    aphelion: number; // apoapsis km
    eccentricity: number;
    inclination: number; // deg to host equator or Laplace plane
    mass: { massValue: number; massExponent: number };
    vol: { volValue: number; volExponent: number };
    density: number; // g/cm^3
    gravity: number; // m/s^2
    escape: number; // km/s
    meanRadius: number; // km
    equaRadius: number; // km
    polarRadius: number; // km
    sideralOrbit: number; // Earth days
    sideralRotation: number; // hours
    axialTilt: number; // deg
    avgTemp: number; // Kelvin
    discoveredBy: string;
    discoveryDate: string;
  };
  timeline: { year: string; event: string }[];
  relatedIds: string[];
  sections: {
    overview: string[];
    composition: string[];
    orbit: string[];
    exploration: string[];
  };
  mission: {
    discipline: string;
    heading: string;
    description: string;
    altText: string;
    missionLabel: string;
    missionName: string;
    missionLink: string;
  };
}

export const HOST_SYSTEMS: HostSystemInfo[] = [
  {
    hostId: "earth",
    hostName: "Earth",
    hostTagline: "Large Impact-Formed Companion",
    confirmedTotal: 1,
    summary:
      "Earth hosts a single exceptionally massive natural satellite—Luna—whose tidal torque stabilizes our planet's axial tilt and drives global ocean tides.",
  },
  {
    hostId: "mars",
    hostName: "Mars",
    hostTagline: "Captured Asteroid-Like Inner Moons",
    confirmedTotal: 2,
    summary:
      "Two small, low-albedo, irregularly shaped satellites—Phobos and Deimos—orbit closely above the Martian equator with compositions resembling carbonaceous asteroids.",
  },
  {
    hostId: "jupiter",
    hostName: "Jupiter",
    hostTagline: "The Galilean & Jovian Satellite System",
    confirmedTotal: 95,
    summary:
      "Jupiter anchors a miniature planetary system dominated by the four large Galilean moons (Io, Europa, Ganymede, Callisto), locked in gravitational resonance.",
  },
  {
    hostId: "saturn",
    hostName: "Saturn",
    hostTagline: "Ring Shepherds, Ice Geysers & Titan",
    confirmedTotal: 146,
    summary:
      "With the largest known satellite count in the Solar System, Saturn's retinue ranges from bright ring-sculpting ice worlds like Enceladus and Mimas to haze-shrouded Titan.",
  },
  {
    hostId: "uranus",
    hostName: "Uranus",
    hostTagline: "Shakespearean Ice Worlds in Equatorial Plane",
    confirmedTotal: 28,
    summary:
      "Tilted roughly 98° on its side alongside its host planet, Uranus's five major ice-rock moons—Miranda, Ariel, Umbriel, Titania, and Oberon—exhibit ancient tectonic scarps.",
  },
  {
    hostId: "neptune",
    hostName: "Neptune",
    hostTagline: "Captured Kuiper Relic & Fragmented Inner System",
    confirmedTotal: 16,
    summary:
      "Neptune's satellite architecture was reshaped by the capture of Triton into a retrograde orbit, disrupting earlier regular moons and preserving inner remnants like Proteus.",
  },
  {
    hostId: "pluto",
    hostName: "Pluto",
    hostTagline: "Tidally Locked Binary Kuiper Pair",
    confirmedTotal: 5,
    summary:
      "Pluto's primary companion Charon possesses more than half Pluto's diameter, placing the system's barycenter in empty space between two mutually locked worlds.",
  },
];

export const HOST_SYSTEMS_BY_ID: Record<string, HostSystemInfo> = Object.fromEntries(
  HOST_SYSTEMS.map((host) => [host.hostId, host])
);

export const MOONS_CATALOG: MoonEntry[] = [
  {
    id: "luna",
    aliases: ["moon"],
    apiId: "lune",
    name: "Luna",
    englishName: "Moon",
    hostId: "earth",
    hostName: "Earth",
    classification: "Terrestrial Satellite",
    tagline: "Earth's Giant-Impact Companion",
    description:
      "Earth's sole natural satellite and the fifth-largest moon in the Solar System, distinguished by ancient basaltic maria and densely cratered anorthositic highlands.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 384400,
      perihelion: 362600,
      aphelion: 405400,
      eccentricity: 0.0549,
      inclination: 5.145,
      mass: { massValue: 7.342, massExponent: 22 },
      vol: { volValue: 2.1968, volExponent: 10 },
      density: 3.344,
      gravity: 1.62,
      escape: 2.38,
      meanRadius: 1737.4,
      equaRadius: 1738.1,
      polarRadius: 1736.0,
      sideralOrbit: 27.3217,
      sideralRotation: 655.728,
      axialTilt: 1.5424,
      avgTemp: 250,
      discoveredBy: "Prehistoric Observation",
      discoveryDate: "Antiquity",
    },
    timeline: [
      { year: "4.5B YA", event: "Giant-impact accretion following Theia collision" },
      { year: "1959", event: "Luna 2 impacts the lunar surface; Luna 3 photographs far side" },
      { year: "1969", event: "Apollo 11 achieves first crewed landing at Mare Tranquillitatis" },
      { year: "2009", event: "LRO enters polar mapping orbit; LCROSS confirms polar water ice" },
    ],
    relatedIds: ["earth", "orbital_mechanics", "apollo_missions"],
    sections: {
      overview: [
        "Luna—Earth's sole natural satellite—is exceptionally large relative to its host planet, spanning more than one-quarter of Earth's diameter. Its surface preserves a dual geological record: bright, heavily cratered highlands dating back over 4.3 billion years and dark basaltic plains (maria) that flooded colossal impact basins.",
        "Lacking a dense atmosphere or active plate tectonics, the lunar crust acts as an intact archive of inner Solar System bombardment, solar wind implantation, and early planetary differentiation.",
      ],
      composition: [
        "Seismic experiments deployed during the Apollo program revealed a differentiated body consisting of a plagioclase-rich anorthositic crust (30–50 km thick), a silicate mantle dominated by olivine and pyroxene, and a small iron-rich metallic core roughly 330 km in radius.",
        "Identical oxygen and titanium isotope ratios between Earth's mantle and returned Apollo basalts strongly support origin via a giant proto-planetary collision approximately 4.5 billion years ago.",
      ],
      orbit: [
        "Orbiting at a mean distance of 384,400 km, Luna is tidally locked in 1:1 spin-orbit resonance, presenting virtually the same hemisphere toward Earth at all times while subtle libration exposes roughly 59% of its surface over time.",
        "Laser retroreflectors placed by Apollo and Lunokhod missions measure an ongoing lunar recession of 3.8 cm per year caused by tidal dissipation in Earth's oceans.",
      ],
      exploration: [
        "Beginning with the Soviet Luna program in 1959 and culminating in six crewed Apollo surface expeditions (1969–1972) returning 382 kg of samples, the Moon remains the only extraterrestrial body walked upon by humans.",
        "NASA's Lunar Reconnaissance Orbiter (LRO) has mapped the globe at sub-meter resolution since 2009, supporting current robotic landers and the Artemis south-pole architecture.",
      ],
    },
    mission: {
      discipline: "Lunar Cartography & Artemis",
      heading: "Lunar Reconnaissance & Polar Ice",
      description:
        "NASA's Lunar Reconnaissance Orbiter (LRO) maps permanently shadowed south polar craters and prospective Artemis landing terrain in high-resolution laser altimetry.",
      altText: "NASA Lunar Reconnaissance Orbiter high-resolution view of the Moon",
      missionLabel: "Mission Observatory",
      missionName: "NASA LRO",
      missionLink: "https://science.nasa.gov/mission/lro/",
    },
  },
  {
    id: "phobos",
    apiId: "phobos",
    name: "Phobos",
    englishName: "Phobos",
    hostId: "mars",
    hostName: "Mars",
    classification: "Inner Martian Satellite",
    tagline: "Mars's Crumbling Inner Moon",
    description:
      "The larger and closer of Mars's two small moons, racing around the planet faster than Mars itself rotates and scarred by the 9-kilometer Stickney crater.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 9376,
      perihelion: 9234,
      aphelion: 9518,
      eccentricity: 0.0151,
      inclination: 1.075,
      mass: { massValue: 1.0659, massExponent: 16 },
      vol: { volValue: 5.7836, volExponent: 3 },
      density: 1.876,
      gravity: 0.0057,
      escape: 0.0114,
      meanRadius: 11.27,
      equaRadius: 13.0,
      polarRadius: 9.1,
      sideralOrbit: 0.3189,
      sideralRotation: 7.65,
      axialTilt: 0,
      avgTemp: 233,
      discoveredBy: "Asaph Hall",
      discoveryDate: "1877-08-18",
    },
    timeline: [
      { year: "1877", event: "Discovered by Asaph Hall at the U.S. Naval Observatory" },
      { year: "1971", event: "Mariner 9 returns the first close-range spacecraft imagery" },
      { year: "1977", event: "Viking Orbiter 1 maps Stickney crater and surface grooves" },
      { year: "2008", event: "Mars Reconnaissance Orbiter captures high-res HiRISE color frames" },
    ],
    relatedIds: ["mars", "deimos", "orbital_mechanics"],
    sections: {
      overview: [
        "Phobos is an elongated, potato-shaped satellite measuring roughly 27 × 22 × 18 km—tiny enough that its self-gravity cannot pull it into a sphere. Its dominant feature, Stickney crater, spans nearly half the moon's width and radiates long linear structural grooves across the regolith.",
        "Orbiting barely 5,989 km above the Martian surface—closer than any other major moon to its primary—Phobos appears one-third as wide as Earth's full Moon in the Martian sky.",
      ],
      composition: [
        "Spectroscopic reflectance closely matches dark carbonaceous chondrite (C-type or D-type) asteroids, rich in phyllosilicates and organic-bearing minerals. Its low bulk density (1.88 g/cm³) implies a highly porous rubble-pile interior riddled with voids and possibly sub-surface water ice.",
        "Debate persists between capture from the outer asteroid belt and re-accretion from a giant Martian impact disk.",
      ],
      orbit: [
        "With an orbital period of just 7 hours 39 minutes—roughly one-third of a Martian sol—Phobos rises in the west and sets in the east twice each Martian day.",
        "Because Phobos orbits inside Mars's synchronous altitude, tidal interactions sap its orbital angular momentum, spiraling it inward by roughly 1.8 meters per century toward eventual tidal disruption or impact in 30–50 million years.",
      ],
      exploration: [
        "Imaged at sub-10-meter resolution by Viking, Mars Global Surveyor, Mars Express, and Mars Reconnaissance Orbiter's HiRISE camera, Phobos serves as a natural low-gravity staging target.",
        "Japan's Martian Moons eXploration (MMX) mission is engineered to survey both moons and return a physical core sample from Phobos.",
      ],
    },
    mission: {
      discipline: "Martian System Reconnaissance",
      heading: "HiRISE Stereo & Stickney Grooves",
      description:
        "NASA's Mars Reconnaissance Orbiter captured ultra-sharp color imagery of Stickney crater's ejecta blanket and parallel tidal stress fractures cutting across Phobos.",
      altText: "NASA Mars Reconnaissance Orbiter HiRISE view of Phobos",
      missionLabel: "Orbital Survey",
      missionName: "NASA MRO / HiRISE",
      missionLink: "https://science.nasa.gov/mission/mars-reconnaissance-orbiter/",
    },
  },
  {
    id: "deimos",
    apiId: "deimos",
    name: "Deimos",
    englishName: "Deimos",
    hostId: "mars",
    hostName: "Mars",
    classification: "Outer Martian Satellite",
    tagline: "Smooth Regolith-Blanketed Companion",
    description:
      "The smaller and more distant of Mars's two satellites, coated in deep fine-grained regolith that fills in smaller impact craters.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 23463,
      perihelion: 23456,
      aphelion: 23471,
      eccentricity: 0.00033,
      inclination: 1.093,
      mass: { massValue: 1.4762, massExponent: 15 },
      vol: { volValue: 1.0, volExponent: 3 },
      density: 1.471,
      gravity: 0.003,
      escape: 0.0056,
      meanRadius: 6.2,
      equaRadius: 7.8,
      polarRadius: 5.1,
      sideralOrbit: 1.263,
      sideralRotation: 30.312,
      axialTilt: 0,
      avgTemp: 233,
      discoveredBy: "Asaph Hall",
      discoveryDate: "1877-08-12",
    },
    timeline: [
      { year: "1877", event: "First Martian moon spotted by Asaph Hall six days before Phobos" },
      { year: "1977", event: "Viking Orbiters resolve smooth regolith-filled craters" },
      { year: "2009", event: "Mars Reconnaissance Orbiter captures enhanced color surface maps" },
    ],
    relatedIds: ["mars", "phobos", "asteroid_belt"],
    sections: {
      overview: [
        "Measuring approximately 15 × 12.2 × 11 km with a mean radius of 6.2 km, Deimos is among the smallest named moons in the Solar System. Unlike scarred Phobos, Deimos displays a remarkably muted, smooth appearance because a thick blanket of loose dust settles back over craters under low surface gravity.",
        "Its largest named craters, Swift and Voltaire, span only about 2–3 kilometers across.",
      ],
      composition: [
        "Like Phobos, Deimos exhibits a dark, reddish-brown reflectance spectrum matching C- and D-type outer-belt asteroids, paired with an even lower bulk density of 1.47 g/cm³ indicative of porous silicate rock.",
        "Its extremely weak escape velocity (~20 km/h) means ejected impact debris either escapes to Mars orbit or rains back slowly across the entire body.",
      ],
      orbit: [
        "Deimos orbits Mars at 23,463 km every 30.3 hours—just slightly slower than Mars's 24.6-hour rotation—causing it to rise in the east and take nearly 2.7 Martian sols to cross the sky.",
        "Its near-circular orbit (eccentricity 0.00033) lies well beyond synchronous orbit, meaning tidal forces cause Deimos to slowly drift outward from Mars.",
      ],
      exploration: [
        "Observed at close range by Viking Orbiters, Mars Global Surveyor, and MRO's HiRISE instrument, Deimos has also been surveyed from high orbit by the UAE Hope Mars Mission.",
      ],
    },
    mission: {
      discipline: "Outer Martian Survey",
      heading: "Smooth Regolith & Ejecta Blankets",
      description:
        "Orbital observations from NASA MRO reveal how fine electrostatic regolith and downslope creep soften Deimos's cratered topography.",
      altText: "NASA Mars Reconnaissance Orbiter image of Deimos",
      missionLabel: "Orbital Survey",
      missionName: "NASA MRO",
      missionLink: "https://science.nasa.gov/mars/moons/deimos/",
    },
  },
  {
    id: "io",
    apiId: "io",
    name: "Io",
    englishName: "Io",
    hostId: "jupiter",
    hostName: "Jupiter",
    classification: "Galilean Moon · Volcanic",
    tagline: "The Most Volcanically Active World",
    description:
      "Slightly larger than Earth's Moon, Io is kneaded by relentless Jovian tidal flexing that powers over 400 active sulfur-and-silicate volcanoes.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 421700,
      perihelion: 420000,
      aphelion: 423400,
      eccentricity: 0.0041,
      inclination: 0.036,
      mass: { massValue: 8.9319, massExponent: 22 },
      vol: { volValue: 2.53, volExponent: 10 },
      density: 3.528,
      gravity: 1.796,
      escape: 2.558,
      meanRadius: 1821.6,
      equaRadius: 1830.0,
      polarRadius: 1815.3,
      sideralOrbit: 1.769,
      sideralRotation: 42.456,
      axialTilt: 0,
      avgTemp: 130,
      discoveredBy: "Galileo Galilei",
      discoveryDate: "1610-01-08",
    },
    timeline: [
      { year: "1610", event: "Discovered by Galileo Galilei—challenging geocentric cosmology" },
      { year: "1979", event: "Voyager 1 engineer Linda Morabito spots active volcanic plumes" },
      { year: "1995–2003", event: "Galileo orbiter images Loki Patera lava lakes and silicate eruptions" },
      { year: "2023–2024", event: "NASA Juno conducts closest modern flybys within 1,500 km" },
    ],
    relatedIds: ["jupiter", "europa", "ganymede", "callisto"],
    sections: {
      overview: [
        "Io is the innermost of the four Galilean moons and the fourth-largest satellite in the Solar System. Instead of ancient impact craters, its mottled yellow, orange, red, and black surface is continually paved over by active volcanic calderas, towering silicate mountains, and 300-km-high sulfur dioxide plumes.",
        "Its discovery of extraterrestrial active volcanism by Voyager 1 in 1979 remains one of the defining breakthroughs of planetary science.",
      ],
      composition: [
        "With the highest bulk density of any moon in the Solar System (3.53 g/cm³), Io is composed primarily of silicate rock and a molten iron-sulfide core rather than water ice.",
        "Sulfur frosts and allotropes paint the crust in vivid hues, while deep mafic lava lakes such as Loki Patera radiate gigawatts of geothermal heat at temperatures exceeding 1,600 K.",
      ],
      orbit: [
        "Io orbits Jupiter every 42.5 hours, locked in a 4:2:1 Laplace orbital resonance with Europa and Ganymede. Because Europa and Ganymede periodically tug Io into a non-circular orbit, Jupiter's colossal gravity raises solid-rock surface tides up to 100 meters tall.",
        "Io's passage through Jupiter's magnetic field drives a multi-million-ampere electric flux tube and populates the Io plasma torus around Jupiter.",
      ],
      exploration: [
        "Voyager 1 and 2 mapped major plumes in 1979, followed by the Galileo orbiter (1995–2003) and New Horizons' 2007 Jupiter gravity-assist flyby.",
        "In late 2023 and early 2024, NASA's Juno spacecraft skimmed within 1,500 km of Io, capturing sharp JunoCam vistas of polar plumes and glowing volcanic vents.",
      ],
    },
    mission: {
      discipline: "Volcanic & Magnetospheric Flyby",
      heading: "Juno & Galileo Plume Imaging",
      description:
        "NASA's Juno extended mission and the Galileo orbiter resolved silicate lava calderas, Loki Patera thermal emission, and towering sulfur dioxide volcanic umbrellas.",
      altText: "NASA spacecraft view of Io's multicolored volcanic surface",
      missionLabel: "Jovian Orbiter",
      missionName: "NASA Juno",
      missionLink: "https://science.nasa.gov/jupiter/moons/io/",
    },
  },
  {
    id: "europa",
    apiId: "europe",
    name: "Europa",
    englishName: "Europa",
    hostId: "jupiter",
    hostName: "Jupiter",
    classification: "Subsurface Ocean World",
    tagline: "Fractured Ice Shell Over Global Ocean",
    description:
      "The smallest Galilean moon hides a vast, salty liquid water ocean—containing roughly twice the water of all Earth's oceans—beneath a bright fractured ice crust.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 671100,
      perihelion: 664700,
      aphelion: 677500,
      eccentricity: 0.0094,
      inclination: 0.466,
      mass: { massValue: 4.7998, massExponent: 22 },
      vol: { volValue: 1.593, volExponent: 10 },
      density: 3.013,
      gravity: 1.314,
      escape: 2.025,
      meanRadius: 1560.8,
      equaRadius: 1560.8,
      polarRadius: 1560.8,
      sideralOrbit: 3.551,
      sideralRotation: 85.22,
      axialTilt: 0.1,
      avgTemp: 102,
      discoveredBy: "Galileo Galilei",
      discoveryDate: "1610-01-08",
    },
    timeline: [
      { year: "1610", event: "Observed by Galileo Galilei with his early refracting telescope" },
      { year: "1979", event: "Voyagers reveal remarkably smooth, lineated water-ice surface" },
      { year: "1998", event: "Galileo magnetometer detects induced field from a salty global ocean" },
      { year: "2024", event: "NASA launches Europa Clipper toward 2030 Jovian orbit" },
    ],
    relatedIds: ["jupiter", "io", "ganymede", "callisto"],
    sections: {
      overview: [
        "Europa has the smoothest solid surface of any known major object in the Solar System, largely devoid of large impact craters due to geologically young resurfacing (< 90 million years old). Its crisp white-and-ochre shell is crisscrossed by thousands of intersecting lineae and chaotic ice-raft blocks.",
        "Because liquid water lies in direct contact with a rocky seafloor heated by tides, astrobiologists rank Europa among the most compelling habitats for extant life beyond Earth.",
      ],
      composition: [
        "A water-ice shell roughly 15–25 km thick floats atop an unbroken saltwater ocean estimated at 60–150 km deep, resting above a silicate mantle and metallic core.",
        "Reddish-brown stains concentrated along fracture ridges contain hydrated salts and sulfuric acid radiolytically altered by Jupiter's intense radiation belts.",
      ],
      orbit: [
        "Completing one orbit every 3.55 Earth days in resonance between Io and Ganymede, Europa undergoes continuous tidal flexing that keeps its internal ocean liquid despite 102 K surface cold.",
      ],
      exploration: [
        "Voyager and Galileo gravity/magnetometer measurements established the ocean's presence, reinforced by Hubble spectroscopic hints of transient water vapor plumes.",
        "Launched in October 2024, NASA's Europa Clipper will perform nearly 50 close flybys to map ice thickness, ocean salinity, and organic chemistry.",
      ],
    },
    mission: {
      discipline: "Astrobiology & Ice-Penetrating Radar",
      heading: "Europa Clipper Reconnaissance",
      description:
        "NASA's flagship Europa Clipper spacecraft carries ice-penetrating radar, spectrometers, and magnetometers to characterize the ocean beneath Europa's chaos terrain.",
      altText: "NASA Galileo spacecraft color mosaic of Europa's lineated ice crust",
      missionLabel: "Flagship Mission",
      missionName: "NASA Europa Clipper",
      missionLink: "https://science.nasa.gov/mission/europa-clipper/",
    },
  },
  {
    id: "ganymede",
    apiId: "ganymede",
    name: "Ganymede",
    englishName: "Ganymede",
    hostId: "jupiter",
    hostName: "Jupiter",
    classification: "Galilean Moon · Magnetized",
    tagline: "Largest Moon in the Solar System",
    description:
      "Larger than the planet Mercury, Ganymede is the only known satellite capable of generating its own intrinsic dipole magnetic field.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 1070400,
      perihelion: 1069000,
      aphelion: 1071800,
      eccentricity: 0.0013,
      inclination: 0.2,
      mass: { massValue: 1.4819, massExponent: 23 },
      vol: { volValue: 7.6, volExponent: 10 },
      density: 1.936,
      gravity: 1.428,
      escape: 2.741,
      meanRadius: 2634.1,
      equaRadius: 2634.1,
      polarRadius: 2634.1,
      sideralOrbit: 7.155,
      sideralRotation: 171.72,
      axialTilt: 0.33,
      avgTemp: 110,
      discoveredBy: "Galileo Galilei",
      discoveryDate: "1610-01-11",
    },
    timeline: [
      { year: "1610", event: "Discovered alongside Io, Europa, and Callisto by Galileo" },
      { year: "1979", event: "Voyager 1 and 2 show Ganymede exceeds Titan in true diameter" },
      { year: "1996", event: "Galileo discovers an intrinsic magnetic field & mini-magnetosphere" },
      { year: "2023", event: "ESA JUICE launches to enter Ganymede orbit in 2034" },
    ],
    relatedIds: ["jupiter", "io", "europa", "callisto"],
    sections: {
      overview: [
        "At 5,268 km in diameter, Ganymede dwarfs Pluto and stands 8% wider than Mercury—enough to merit planetary classification if it orbited the Sun directly. Its face blends two contrasting terrains: ancient, dark, cratered silicate-rich plains and younger, lighter grooved ridges sculpted by cryotectonics.",
      ],
      composition: [
        "Composed in near-equal proportions of silicate rock and water ice, Ganymede is fully differentiated into a molten iron-sulfide core, silicate mantle, and multi-layered ice-ocean hydrosphere—potentially stacking deep liquid layers between high-pressure ice phases.",
        "Its convecting liquid iron core produces a permanent dipole magnetosphere that carves aurorae observed by Hubble and Juno.",
      ],
      orbit: [
        "Completing one revolution every 7.155 days, Ganymede anchors the outer 4:2:1 Laplace resonance with Europa and Io while staying tidally locked to Jupiter.",
      ],
      exploration: [
        "Pioneered by Pioneer 10, Voyager 1/2, Galileo, and Juno's 2021 close flyby, Ganymede is the primary orbital target of ESA's JUICE (Jupiter Icy Moons Explorer), scheduled to enter orbit around the moon itself in 2034.",
      ],
    },
    mission: {
      discipline: "Planetary Magnetism & Ice Worlds",
      heading: "Juno & JUICE Magnetosphere Study",
      description:
        "NASA's Juno 2021 flyby mapped Ganymede's grooved frost terrain and auroral ovals ahead of ESA's dedicated JUICE orbital phase.",
      altText: "NASA JunoCam close-up of Ganymede's dark and grooved terrains",
      missionLabel: "Jovian Science",
      missionName: "NASA Juno / JUICE",
      missionLink: "https://science.nasa.gov/jupiter/moons/ganymede/",
    },
  },
  {
    id: "callisto",
    apiId: "callisto",
    name: "Callisto",
    englishName: "Callisto",
    hostId: "jupiter",
    hostName: "Jupiter",
    classification: "Outer Galilean World",
    tagline: "Ancient Cratered Archive at the Edge of Radiation",
    description:
      "The third-largest moon in the Solar System and the most heavily cratered surface known, scarred by the multi-ringed Valhalla impact basin.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 1882700,
      perihelion: 1868800,
      aphelion: 1896600,
      eccentricity: 0.0074,
      inclination: 0.281,
      mass: { massValue: 1.0759, massExponent: 23 },
      vol: { volValue: 5.9, volExponent: 10 },
      density: 1.834,
      gravity: 1.235,
      escape: 2.44,
      meanRadius: 2410.3,
      equaRadius: 2410.3,
      polarRadius: 2410.3,
      sideralOrbit: 16.689,
      sideralRotation: 400.536,
      axialTilt: 0,
      avgTemp: 134,
      discoveredBy: "Galileo Galilei",
      discoveryDate: "1610-01-07",
    },
    timeline: [
      { year: "1610", event: "Cataloged by Galileo Galilei as the outermost Galilean satellite" },
      { year: "1979", event: "Voyager resolves the 3,800-km Valhalla multi-ring impact basin" },
      { year: "1998", event: "Galileo magnetic readings indicate a deep conducting subsurface ocean" },
    ],
    relatedIds: ["jupiter", "ganymede", "europa", "io"],
    sections: {
      overview: [
        "Nearly the size of Mercury yet remarkably serene geologically, Callisto wears an unbroken 4-billion-year-old coat of overlapping impact craters—saturation-level cratering unmatched anywhere else in the Solar System. Bright white frost peaks stand out starkly against dark carbon-rich dust blankets.",
      ],
      composition: [
        "Because Callisto escaped fierce tidal heating, its interior appears only partially differentiated—a gradual mixture of rock and ice increasing with depth. Nevertheless, Galileo magnetometer perturbations suggest a deep, salty subsurface ocean sandwiched 100–200 km beneath the lithosphere.",
      ],
      orbit: [
        "Orbiting at 1.88 million km every 16.7 days, Callisto sits outside the 4:2:1 orbital resonance shared by its inner siblings and experiences negligible radiation compared to Europa or Io—making it a benchmark site for future human Jovian outposts.",
      ],
      exploration: [
        "Voyager 1/2 and Galileo mapped Valhalla, Asgard, and Callisto's dusty crater chains; both Europa Clipper and ESA's JUICE will execute multiple gravity-assist flybys of Callisto.",
      ],
    },
    mission: {
      discipline: "Impact Chronology & Subsurface Oceans",
      heading: "Galileo Survey of Valhalla Basin",
      description:
        "NASA's Galileo spacecraft documented Callisto's bright ice-tipped crater rims and magnetic signature of an ancient deep ocean.",
      altText: "NASA Galileo spacecraft global mosaic of heavily cratered Callisto",
      missionLabel: "Jovian Flyby",
      missionName: "NASA Callisto Dossier",
      missionLink: "https://science.nasa.gov/jupiter/moons/callisto/",
    },
  },
  {
    id: "mimas",
    apiId: "mimas",
    name: "Mimas",
    englishName: "Mimas",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Inner Saturnian Ice Moon",
    tagline: "Herschel Crater & Young Subsurface Ocean",
    description:
      "The smallest astronomical body known to be rounded by self-gravity, dominated by the 130-km Herschel crater and a newly inferred global subsurface ocean.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 185539,
      perihelion: 181902,
      aphelion: 189176,
      eccentricity: 0.0196,
      inclination: 1.574,
      mass: { massValue: 3.75, massExponent: 19 },
      vol: { volValue: 3.29, volExponent: 7 },
      density: 1.15,
      gravity: 0.064,
      escape: 0.159,
      meanRadius: 198.2,
      equaRadius: 207.8,
      polarRadius: 190.6,
      sideralOrbit: 0.942,
      sideralRotation: 22.61,
      axialTilt: 0,
      avgTemp: 64,
      discoveredBy: "William Herschel",
      discoveryDate: "1789-09-17",
    },
    timeline: [
      { year: "1789", event: "Discovered by William Herschel with his 40-foot reflector" },
      { year: "1980", event: "Voyager 1 resolves giant Herschel crater across one hemisphere" },
      { year: "2010–2014", event: "Cassini maps thermal 'Pac-Man' anomaly & orbital libration" },
      { year: "2024", event: "Perihelion shift study reveals a young ocean beneath 20–30 km of ice" },
    ],
    relatedIds: ["saturn", "enceladus", "tethys"],
    sections: {
      overview: [
        "Orbiting just beyond Saturn's A-ring, Mimas is sculpted from pure water ice with a sparse dusting of silicate rock. Its silhouette is immortalized by Herschel crater—a 130-km-wide basin one-third the diameter of the moon itself, nearly shattering Mimas upon impact.",
      ],
      composition: [
        "Its remarkably low density (1.15 g/cm³) signals a composition overwhelmingly of water ice. Although heavily cratered without surface plumes like neighboring Enceladus, Cassini rotational libration and orbital precession data published in 2024 point to a surprisingly young liquid ocean 20–30 km below the frozen shell.",
      ],
      orbit: [
        "Circling Saturn every 22.6 hours, Mimas gravitationally sweeps out the iconic 4,800-km Cassini Division between Saturn's A and B rings via a 2:1 orbital resonance with ring particles.",
      ],
      exploration: [
        "Close flybys by Voyager 1 and NASA's Cassini orbiter mapped Mimas's dramatic daytime thermal anomaly—dubbed the 'Pac-Man' thermal map—reflecting compacted icy regolith.",
      ],
    },
    mission: {
      discipline: "Ring Resonance & Cryo-Geophysics",
      heading: "Cassini Thermal & Gravity Mapping",
      description:
        "NASA's Cassini orbiter captured sub-kilometer frames of Herschel crater's 5-km central peak and revealed Mimas's ring-clearing orbital resonance.",
      altText: "NASA Cassini close encounter with Mimas and Herschel crater",
      missionLabel: "Saturnian Orbiter",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/mimas/",
    },
  },
  {
    id: "enceladus",
    apiId: "enceladus",
    name: "Enceladus",
    englishName: "Enceladus",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Cryovolcanic Ocean World",
    tagline: "Ice Geysers & Hydrothermal Ocean Floor",
    description:
      "The brightest reflective body in the Solar System, venting supersonic water-ice and organic plumes into Saturn's E ring from a warm rocky-floor ocean.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 238042,
      perihelion: 236918,
      aphelion: 239166,
      eccentricity: 0.0047,
      inclination: 0.019,
      mass: { massValue: 1.08, massExponent: 20 },
      vol: { volValue: 6.72, volExponent: 7 },
      density: 1.609,
      gravity: 0.113,
      escape: 0.239,
      meanRadius: 252.1,
      equaRadius: 256.6,
      polarRadius: 248.3,
      sideralOrbit: 1.37,
      sideralRotation: 32.88,
      axialTilt: 0,
      avgTemp: 75,
      discoveredBy: "William Herschel",
      discoveryDate: "1789-08-28",
    },
    timeline: [
      { year: "1789", event: "Discovered by William Herschel" },
      { year: "2005", event: "Cassini discovers active cryovolcanic plumes at south polar 'Tiger Stripes'" },
      { year: "2015", event: "Cassini dives directly through a plume, detecting H2 and complex organics" },
    ],
    relatedIds: ["saturn", "mimas", "europa", "titan"],
    sections: {
      overview: [
        "Though barely wide enough to fit across Arizona (504 km diameter), Enceladus reflects nearly 99% of incident sunlight thanks to fresh snow falling continuously from its own south polar geysers. Four warm tectonic fractures known as the Tiger Stripes—Alexandria, Cairo, Baghdad, and Damascus—erupt supersonic jets of water vapor, salts, silica nanoparticles, and organic molecules hundreds of kilometers into space.",
      ],
      composition: [
        "Direct mass spectrometry inside the plumes by Cassini confirmed sodium salts, molecular hydrogen (H2), phosphates, and macromolecular organics—evidence of active hydrothermal vents where liquid water reacts with hot silicate core rock.",
      ],
      orbit: [
        "Locked in a 2:1 mean-motion resonance with Dione, Enceladus absorbs continuous tidal flexing that powers its warm ocean and replenishes Saturn's diffuse outer E ring.",
      ],
      exploration: [
        "Cassini executed 23 targeted flybys—including deep 49-km plume dives—transforming Enceladus into a top priority for future NASA and ESA astrobiological sample-return missions.",
      ],
    },
    mission: {
      discipline: "Plume Sampling & Astrobiology",
      heading: "Cassini South Polar Plume Dives",
      description:
        "NASA's Cassini spacecraft flew straight through Enceladus's supersonic geysers, directly sampling water, salts, and molecular hydrogen from an alien ocean.",
      altText: "NASA Cassini view of Enceladus backlit against sunlit water plumes",
      missionLabel: "Saturnian Science",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/enceladus/",
    },
  },
  {
    id: "tethys",
    apiId: "tethys",
    name: "Tethys",
    englishName: "Tethys",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Mid-Sized Saturnian Ice Moon",
    tagline: "Ithaca Chasma & Trojan Companions",
    description:
      "A low-density sphere of almost pure water ice sliced by the 2,000-km-long Ithaca Chasma canyon and anchored by the 450-km Odysseus impact crater.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 294619,
      perihelion: 294590,
      aphelion: 294648,
      eccentricity: 0.0001,
      inclination: 1.12,
      mass: { massValue: 6.174, massExponent: 20 },
      vol: { volValue: 6.24, volExponent: 8 },
      density: 0.984,
      gravity: 0.146,
      escape: 0.394,
      meanRadius: 531.1,
      equaRadius: 538.4,
      polarRadius: 526.3,
      sideralOrbit: 1.888,
      sideralRotation: 45.31,
      axialTilt: 0,
      avgTemp: 86,
      discoveredBy: "Giovanni Domenico Cassini",
      discoveryDate: "1684-03-21",
    },
    timeline: [
      { year: "1684", event: "Discovered by Giovanni Domenico Cassini alongside Dione" },
      { year: "1981", event: "Voyager 2 photographs Odysseus crater and Ithaca Chasma graben" },
      { year: "2015", event: "Cassini maps enigmatic red arcs on bright icy plains" },
    ],
    relatedIds: ["saturn", "dione", "enceladus"],
    sections: {
      overview: [
        "Tethys is composed almost exclusively of water ice—yielding a bulk density below that of liquid water (0.984 g/cm³). Two monumental scars define its geology: the vast, shallow Odysseus crater spanning two-fifths of the moon's diameter, and Ithaca Chasma, an immense canyon stretching three-quarters of the way around the globe.",
      ],
      composition: [
        "Reflectance spectra show crystalline water ice darkened only faintly along equatorial zones by Saturnian ring dust and mysterious curved reddish streaks observed by Cassini.",
      ],
      orbit: [
        "Orbiting at 294,619 km every 45.3 hours, Tethys shares its exact orbital track with two co-orbital Trojan moons—Telesto leading 60° ahead and Calypso trailing 60° behind.",
      ],
      exploration: [
        "Close flybys by Voyager 2 and Cassini mapped Tethys's frozen thermal 'Pac-Man' signature and revealed subtle crustal relaxation inside ancient Odysseus crater.",
      ],
    },
    mission: {
      discipline: "Cryo-Tectonics & Trojan Dynamics",
      heading: "Cassini Survey of Ithaca Chasma",
      description:
        "NASA Cassini high-phase mosaics revealed the massive walls of Ithaca Chasma and anomalous reddish arcs across Tethys's frosted hemisphere.",
      altText: "NASA Cassini view of Tethys and its bright icy surface",
      missionLabel: "Saturnian Orbiter",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/tethys/",
    },
  },
  {
    id: "dione",
    apiId: "dione",
    name: "Dione",
    englishName: "Dione",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Mid-Sized Saturnian Ice Moon",
    tagline: "Wispy Ice Cliffs & Dense Silicate Core",
    description:
      "A dense ice-rock moon etched with luminous hundreds-of-meters-tall tectonic ice cliffs along its trailing hemisphere.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 377396,
      perihelion: 376565,
      aphelion: 378226,
      eccentricity: 0.0022,
      inclination: 0.019,
      mass: { massValue: 1.095, massExponent: 21 },
      vol: { volValue: 7.45, volExponent: 8 },
      density: 1.478,
      gravity: 0.232,
      escape: 0.51,
      meanRadius: 561.4,
      equaRadius: 563.4,
      polarRadius: 559.6,
      sideralOrbit: 2.737,
      sideralRotation: 65.69,
      axialTilt: 0,
      avgTemp: 87,
      discoveredBy: "Giovanni Domenico Cassini",
      discoveryDate: "1684-03-30",
    },
    timeline: [
      { year: "1684", event: "Discovered by Giovanni Domenico Cassini" },
      { year: "1980", event: "Voyager 1 photographs bright 'wispy terrain' streaks" },
      { year: "2005", event: "Cassini resolves wispy lines as towering tectonic ice scarps" },
    ],
    relatedIds: ["saturn", "enceladus", "rhea", "tethys"],
    sections: {
      overview: [
        "At 1,123 km across, Dione pairs bright, cratered leading plains coated by Enceladus's E-ring frost with a fractured trailing hemisphere carved by gleaming canyon cliffs—formerly dubbed 'wispy terrain' until Cassini resolved them as steep normal faults up to several hundred meters high.",
      ],
      composition: [
        "A bulk density of 1.48 g/cm³ makes Dione the densest of Saturn's mid-sized moons after Titan, implying a substantial silicate rocky core making up nearly half its mass beneath a thick water-ice mantle.",
      ],
      orbit: [
        "Dione orbits every 2.74 days in 1:2 orbital resonance with Enceladus and hosts two Trojan moons, Helene and Polydeuces, at its Lagrangian points.",
      ],
      exploration: [
        "Cassini's close 99-km flybys detected a thin oxygen exosphere and subtle gravity anomalies suggestive of either deep viscous relaxation or a dormant remnant subsurface ocean.",
      ],
    },
    mission: {
      discipline: "Fault Scarps & Oxygen Exosphere",
      heading: "Cassini Close Flybys of Dione",
      description:
        "NASA's Cassini spacecraft dived under 100 km above Dione's fractures, resolving chasmata fault cliffs and molecular oxygen ions.",
      altText: "NASA Cassini view of Dione's fractured bright ice cliffs",
      missionLabel: "Saturnian Orbiter",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/dione/",
    },
  },
  {
    id: "rhea",
    apiId: "rhea",
    name: "Rhea",
    englishName: "Rhea",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Second-Largest Saturnian Moon",
    tagline: "Ancient Cratered Sphere With Oxygen Exosphere",
    description:
      "Saturn's second-largest moon—an ancient, cold, airless world of three-quarters water ice and bright ray craters like Inktomi.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 527108,
      perihelion: 526444,
      aphelion: 527772,
      eccentricity: 0.00126,
      inclination: 0.345,
      mass: { massValue: 2.307, massExponent: 21 },
      vol: { volValue: 1.87, volExponent: 9 },
      density: 1.236,
      gravity: 0.264,
      escape: 0.635,
      meanRadius: 763.8,
      equaRadius: 765.0,
      polarRadius: 762.4,
      sideralOrbit: 4.518,
      sideralRotation: 108.43,
      axialTilt: 0,
      avgTemp: 76,
      discoveredBy: "Giovanni Domenico Cassini",
      discoveryDate: "1672-12-23",
    },
    timeline: [
      { year: "1672", event: "Discovered by Giovanni Domenico Cassini" },
      { year: "1980", event: "Voyager 1 resolves densely cratered highlands and bright rays" },
      { year: "2010", event: "Cassini detects an ultra-tenuous oxygen and CO2 exosphere" },
    ],
    relatedIds: ["saturn", "titan", "dione"],
    sections: {
      overview: [
        "Roughly 1,528 km in diameter, Rhea is the ninth-largest moon in the Solar System. Its ancient ice crust displays intense cratering over both dark trailing basins and bright leading plains, punctuated by the strikingly fresh bluish-white Inktomi ('Splat') ray crater.",
      ],
      composition: [
        "Cassini gravity passes revealed that Rhea lacks a sharply concentrated iron core, behaving instead like an undifferentiated cold mixture of ~75% water ice and ~25% silicate rock.",
      ],
      orbit: [
        "Rhea orbits outside Saturn's E ring at 527,108 km every 4.52 days, tidally locked and showing an asymmetric dark-to-bright albedo pattern carved by magnetospheric plasma.",
      ],
      exploration: [
        "Imaged at 10-meter scales by Cassini between 2005 and 2013, Rhea yielded the first direct detection of an oxygen-carbon-dioxide exosphere sustained by Saturn's radiation sputtering surface ice.",
      ],
    },
    mission: {
      discipline: "Outer Ring-System Geology",
      heading: "Cassini Exosphere & Crater Mapping",
      description:
        "NASA's Cassini mission sniffed sputtered oxygen directly during low-altitude Rhea passes and imaged fresh icy ray craters.",
      altText: "NASA Cassini close-up of Rhea's densely cratered terrain",
      missionLabel: "Saturnian Orbiter",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/rhea/",
    },
  },
  {
    id: "titan",
    apiId: "titan",
    name: "Titan",
    englishName: "Titan",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Dense-Atmosphere Ocean & Lake World",
    tagline: "Liquid Methane Seas Under Golden Haze",
    description:
      "Saturn's largest moon and the only satellite with a thick nitrogen atmosphere, hydrocarbon rain, dunes, and flowing rivers feeding liquid methane seas.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 1221870,
      perihelion: 1186680,
      aphelion: 1257060,
      eccentricity: 0.0288,
      inclination: 0.348,
      mass: { massValue: 1.3452, massExponent: 23 },
      vol: { volValue: 7.16, volExponent: 10 },
      density: 1.8798,
      gravity: 1.352,
      escape: 2.639,
      meanRadius: 2574.7,
      equaRadius: 2574.7,
      polarRadius: 2574.7,
      sideralOrbit: 15.945,
      sideralRotation: 382.68,
      axialTilt: 0,
      avgTemp: 94,
      discoveredBy: "Christiaan Huygens",
      discoveryDate: "1655-03-25",
    },
    timeline: [
      { year: "1655", event: "Discovered by Dutch astronomer Christiaan Huygens" },
      { year: "1944", event: "Gerard Kuiper discovers methane spectroscopy in Titan's thick air" },
      { year: "2005", event: "ESA Huygens probe lands on Titan—the farthest landing ever achieved" },
      { year: "2028", event: "NASA Dragonfly rotorcraft scheduled to launch toward Shangri-La dunes" },
    ],
    relatedIds: ["saturn", "enceladus", "earth", "ganymede"],
    sections: {
      overview: [
        "Titan is larger than Mercury and stands apart from every other moon in the Solar System: wrapped in a dense, orange photochemical smog exerting 1.45 times Earth's sea-level pressure, its landscape mirrors an Earth-like hydrological cycle running on cryogenic methane and ethane instead of water.",
      ],
      composition: [
        "Its atmosphere is roughly 95% nitrogen and 5% methane, producing complex tholin aerosols that rain down to build vast equatorial sand dunes. Near the poles, mirror-flat seas such as Kraken Mare and Ligeia Mare stretch hundreds of kilometers across solid water-ice bedrock, above a deep internal liquid-water ocean.",
      ],
      orbit: [
        "Circling Saturn at 1.22 million km every 15.95 days, Titan drives subtle gravitational resonances across Saturn's ring edges and exhibits pronounced seasonal weather cycles over Saturn's 29.5-year orbit.",
      ],
      exploration: [
        "In January 2005, the ESA-built Huygens lander detached from NASA's Cassini orbiter to touch down safely on damp hydrocarbon pebble flats. NASA's upcoming nuclear-powered Dragonfly octocopter will hop across dozens of sites on Titan in the 2030s.",
      ],
    },
    mission: {
      discipline: "Hydrocarbon Meteorology & Dragonfly",
      heading: "Cassini-Huygens & Future Dragonfly",
      description:
        "NASA/ESA Cassini radar pierced Titan's golden haze to chart Kraken Mare while future NASA Dragonfly prepares autonomous flight across organic dunes.",
      altText: "NASA Cassini natural color view of Titan's golden atmospheric haze",
      missionLabel: "Saturnian Flagship",
      missionName: "NASA Cassini / Dragonfly",
      missionLink: "https://science.nasa.gov/mission/dragonfly/",
    },
  },
  {
    id: "iapetus",
    apiId: "iapetus",
    name: "Iapetus",
    englishName: "Iapetus",
    hostId: "saturn",
    hostName: "Saturn",
    classification: "Outer Dichromatic Moon",
    tagline: "Two-Tone Hemispheres & Equatorial Ridge",
    description:
      "A mysterious yin-yang satellite painted coal-black on one side and snow-bright on the other, bisected by a 20-kilometer-high equatorial mountain wall.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 3560820,
      perihelion: 3458640,
      aphelion: 3663000,
      eccentricity: 0.0286,
      inclination: 15.47,
      mass: { massValue: 1.806, massExponent: 21 },
      vol: { volValue: 1.66, volExponent: 9 },
      density: 1.088,
      gravity: 0.223,
      escape: 0.573,
      meanRadius: 734.5,
      equaRadius: 745.7,
      polarRadius: 712.1,
      sideralOrbit: 79.322,
      sideralRotation: 1903.7,
      axialTilt: 0,
      avgTemp: 110,
      discoveredBy: "Giovanni Domenico Cassini",
      discoveryDate: "1671-10-25",
    },
    timeline: [
      { year: "1671", event: "Cassini spots Iapetus only on the western side of Saturn—deducing two-tone albedo" },
      { year: "2004", event: "Cassini images the 1,300-km-long, 20-km-high Equatorial Ridge" },
      { year: "2007", event: "Close flyby explains thermal runaway driving black-vs-white hemispheres" },
    ],
    relatedIds: ["saturn", "rhea", "titan"],
    sections: {
      overview: [
        "Orbiting far outside Titan, Saturn's third-largest moon exhibits the sharpest brightness contrast of any world in the Solar System: its leading hemisphere (Cassini Regio) is as dark as soot, while its trailing face glows like fresh snow.",
        "Running strictly along the equator across Cassini Regio rises a staggering mountain wall up to 20 km high—twice the height of Mount Everest above sea level.",
      ],
      composition: [
        "Dark reddish-black dust swept inward from retrograde outer moon Phoebe warms sunlight-absorbing surfaces on Iapetus's leading side, sublimating bright water ice away to freeze out on the colder trailing hemisphere in a runaway thermal migration.",
      ],
      orbit: [
        "Iapetus takes 79.3 Earth days to circle Saturn at 3.56 million km along an orbit tilted 15.5° to Saturn's ring plane—giving astronomers rare side-angle vistas of the rings.",
      ],
      exploration: [
        "NASA's Cassini mission executed a 1,640-km flyby in September 2007, resolving landslide avalanches inside Turgis crater and pinning down the physics of its two-tone face.",
      ],
    },
    mission: {
      discipline: "Thermal Segregation & Topography",
      heading: "Cassini Flyby of Equatorial Ridge",
      description:
        "NASA Cassini resolved Iapetus's coal-dark Cassini Regio, bright polar highlands, and towering 20-km equatorial mountain chain.",
      altText: "NASA Cassini mosaic of two-toned Iapetus and its equatorial ridge",
      missionLabel: "Saturnian Orbiter",
      missionName: "NASA Cassini",
      missionLink: "https://science.nasa.gov/saturn/moons/iapetus/",
    },
  },
  {
    id: "miranda",
    apiId: "miranda",
    name: "Miranda",
    englishName: "Miranda",
    hostId: "uranus",
    hostName: "Uranus",
    classification: "Inner Major Uranian Moon",
    tagline: "Extreme Fault Canyons & Verona Rupes",
    description:
      "Uranus's smallest major satellite packs a patchwork jigsaw of giant coronae and the Solar System's tallest known cliff: 20-km Verona Rupes.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 129390,
      perihelion: 129220,
      aphelion: 129560,
      eccentricity: 0.0013,
      inclination: 4.232,
      mass: { massValue: 6.4, massExponent: 19 },
      vol: { volValue: 5.49, volExponent: 7 },
      density: 1.2,
      gravity: 0.077,
      escape: 0.193,
      meanRadius: 235.8,
      equaRadius: 240.4,
      polarRadius: 232.9,
      sideralOrbit: 1.413,
      sideralRotation: 33.92,
      axialTilt: 0,
      avgTemp: 60,
      discoveredBy: "Gerard Kuiper",
      discoveryDate: "1948-02-16",
    },
    timeline: [
      { year: "1948", event: "Discovered photographically by Gerard Kuiper at McDonald Observatory" },
      { year: "1986", event: "Voyager 2 reveals chaotic coronae and 20-km Verona Rupes cliff" },
      { year: "2024", event: "Re-analysis suggests Miranda once harbored a thick subsurface ocean" },
    ],
    relatedIds: ["uranus", "ariel", "titania"],
    sections: {
      overview: [
        "Despite measuring just 471 km across, Miranda holds some of the wildest topography in the entire Solar System. Giant grooved ovals called coronae (Arden, Elsinore, Inverness) abut ancient cratered plains, culminating in Verona Rupes—a sheer ice scarp towering roughly 20 kilometers high.",
      ],
      composition: [
        "Roughly 60% water ice mixed with 40% silicate rock and trace organics, Miranda owes its tortured crust either to massive ancient tidal heating from temporary orbital resonances or upwelling warm-ice diapirs.",
      ],
      orbit: [
        "Miranda revolves around Uranus's sharply tilted equatorial plane every 33.9 hours, inclined 4.2°—an unusually high tilt among regular satellites caused by past resonance interactions with Umbriel.",
      ],
      exploration: [
        "Voyager 2's January 1986 encounter yielded our sole close-up imagery of Miranda's southern hemisphere as the probe whipped past at 29,000 km.",
      ],
    },
    mission: {
      discipline: "Outer Ice-Giant Reconnaissance",
      heading: "Voyager 2 Encounter at Miranda",
      description:
        "NASA's Voyager 2 snapped high-resolution close-ups of Miranda's bizarre chevron and corona tectonic scarps during its 1986 flyby.",
      altText: "NASA Voyager 2 mosaic of Miranda's fractured corona terrain",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/uranus/moons/miranda/",
    },
  },
  {
    id: "ariel",
    apiId: "ariel",
    name: "Ariel",
    englishName: "Ariel",
    hostId: "uranus",
    hostName: "Uranus",
    classification: "Brightest Major Uranian Moon",
    tagline: "Ice-Flooded Rift Valleys & Canyon Plains",
    description:
      "The brightest and youngest-surfaced of Uranus's large satellites, laced with deep graben canyons filled by smooth cryovolcanic plains.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 191020,
      perihelion: 190790,
      aphelion: 191250,
      eccentricity: 0.0012,
      inclination: 0.26,
      mass: { massValue: 1.251, massExponent: 21 },
      vol: { volValue: 6.46, volExponent: 8 },
      density: 1.592,
      gravity: 0.249,
      escape: 0.559,
      meanRadius: 578.9,
      equaRadius: 581.1,
      polarRadius: 577.7,
      sideralOrbit: 2.52,
      sideralRotation: 60.48,
      axialTilt: 0,
      avgTemp: 60,
      discoveredBy: "William Lassell",
      discoveryDate: "1851-10-24",
    },
    timeline: [
      { year: "1851", event: "Discovered alongside Umbriel by William Lassell" },
      { year: "1986", event: "Voyager 2 resolves smooth resurfaced canyon floors" },
      { year: "2024", event: "JWST detects abundant carbon dioxide ice on trailing hemisphere" },
    ],
    relatedIds: ["uranus", "miranda", "umbriel", "titania"],
    sections: {
      overview: [
        "Measuring 1,158 km across, Ariel boasts the highest albedo among Uranus's five major moons and reveals clear signs of geologically recent internal resurfacing: sprawling fault canyons like Kachina Chasmata slice cratered crust and contain smooth, curved valley floors suggestive of flowing ammonia-water slush.",
      ],
      composition: [
        "Consisting of roughly equal parts water ice and rocky core material, Ariel also displays substantial carbon dioxide ice concentrated on its trailing side, pointing toward deep ocean-source outgassing or radiolytic chemistry.",
      ],
      orbit: [
        "Orbiting at 191,020 km every 2.52 days, Ariel experienced strong tidal heating during past 4:1 or 5:3 orbital resonances with Miranda and Titania.",
      ],
      exploration: [
        "Only 35% of Ariel's surface was imaged by Voyager 2 in 1986 due to Uranus's extreme axial tilt; modern James Webb Space Telescope spectroscopy continues probing its surface ices.",
      ],
    },
    mission: {
      discipline: "Cryovolcanic Tectonics",
      heading: "Voyager 2 & JWST CO2 Mapping",
      description:
        "NASA Voyager 2 mapped Ariel's smooth faulted canyon floors while Webb spectra recently revealed unexplained CO2 deposits across its trailing ice.",
      altText: "NASA Voyager 2 view of Ariel crossed by deep fault canyons",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/uranus/moons/ariel/",
    },
  },
  {
    id: "umbriel",
    apiId: "umbriel",
    name: "Umbriel",
    englishName: "Umbriel",
    hostId: "uranus",
    hostName: "Uranus",
    classification: "Dark Ancient Uranian Moon",
    tagline: "Ancient Sooty Crust & Bright Wunda Ring",
    description:
      "The darkest of Uranus's large satellites, retaining an unbroken, cratered primitive surface highlighted by the bright equatorial Wunda crater ring.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 266000,
      perihelion: 264960,
      aphelion: 267040,
      eccentricity: 0.0039,
      inclination: 0.128,
      mass: { massValue: 1.275, massExponent: 21 },
      vol: { volValue: 6.32, volExponent: 8 },
      density: 1.39,
      gravity: 0.25,
      escape: 0.52,
      meanRadius: 584.7,
      equaRadius: 584.7,
      polarRadius: 584.7,
      sideralOrbit: 4.144,
      sideralRotation: 99.46,
      axialTilt: 0,
      avgTemp: 75,
      discoveredBy: "William Lassell",
      discoveryDate: "1851-10-24",
    },
    timeline: [
      { year: "1851", event: "Discovered by English astronomer William Lassell" },
      { year: "1986", event: "Voyager 2 documents Umbriel's dark surface and bright Wunda ring" },
    ],
    relatedIds: ["uranus", "ariel", "titania"],
    sections: {
      overview: [
        "Nearly twin in diameter to bright Ariel (1,169 km), Umbriel could scarcely look more different: it reflects less than half as much sunlight, presenting a somber, heavily cratered surface that has changed little since early Solar System bombardment.",
        "Standing out vividly like a fluorescent beacon near the equator is the crater Wunda, rimmed by a bright ring of exposed pure water-ice or carbon dioxide frost.",
      ],
      composition: [
        "A density of 1.39 g/cm³ indicates roughly 60% water ice mixed with silicate and carbonaceous rock, blanketed globally by dark radiation-altered organic material.",
      ],
      orbit: [
        "Umbriel circles Uranus every 4.14 Earth days at 266,000 km inside Uranus's magnetosphere, whose charged protons steadily darken exposed surface methane ice.",
      ],
      exploration: [
        "Voyager 2's distant 325,000-km flyby in 1986 resolved craters up to 210 km wide alongside Wunda's anomalous bright collar.",
      ],
    },
    mission: {
      discipline: "Outer Planetary Archive",
      heading: "Voyager 2 Survey of Wunda Crater",
      description:
        "NASA's Voyager 2 documented Umbriel's unusually dark, crater-saturated sphere and the bright frost ring of Wunda.",
      altText: "NASA Voyager 2 image of dark Umbriel and bright Wunda ring",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/uranus/moons/umbriel/",
    },
  },
  {
    id: "titania",
    apiId: "titania",
    name: "Titania",
    englishName: "Titania",
    hostId: "uranus",
    hostName: "Uranus",
    classification: "Largest Uranian Satellite",
    tagline: "Messina Chasmata & Possible Internal Ocean",
    description:
      "The largest moon of Uranus and eighth-largest in the Solar System, cleaved by the 1,500-km-long Messina Chasmata canyon system.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 435910,
      perihelion: 435430,
      aphelion: 436390,
      eccentricity: 0.0011,
      inclination: 0.34,
      mass: { massValue: 3.4, massExponent: 21 },
      vol: { volValue: 2.07, volExponent: 9 },
      density: 1.711,
      gravity: 0.367,
      escape: 0.773,
      meanRadius: 788.4,
      equaRadius: 788.4,
      polarRadius: 788.4,
      sideralOrbit: 8.706,
      sideralRotation: 208.95,
      axialTilt: 0,
      avgTemp: 70,
      discoveredBy: "William Herschel",
      discoveryDate: "1787-01-11",
    },
    timeline: [
      { year: "1787", event: "Discovered by William Herschel alongside Oberon" },
      { year: "1986", event: "Voyager 2 maps Messina Chasmata and Gerda crater" },
      { year: "2023", event: "Thermal modeling indicates potential thin ammonia-rich liquid ocean" },
    ],
    relatedIds: ["uranus", "oberon", "ariel"],
    sections: {
      overview: [
        "Spanning 1,577 km in diameter, Titania dominates the Uranian satellite system. While less crater-saturated than Umbriel or Oberon, it exhibits expansive global fault trenches—notably the 1,500-km Messina Chasmata—formed when water freezing inside Titania swelled and cracked its brittle icy rind.",
      ],
      composition: [
        "With a rock-heavy density of 1.71 g/cm³, Titania contains sufficient radiogenic core heat that recent NASA thermal-evolution models consider a thin (<50 km), salty internal ocean plausible even today.",
      ],
      orbit: [
        "Orbiting at 435,910 km every 8.71 days, Titania passes in and out of Uranus's magnetotail and experiences extreme 42-year-long polar summers and winters.",
      ],
      exploration: [
        "Voyager 2 photographed Titania's sunlit southern hemisphere at ~3.4 km resolution in 1986; a dedicated Uranus Orbiter & Probe mission was ranked top-priority by the 2023–2032 Planetary Science Decadal Survey.",
      ],
    },
    mission: {
      discipline: "Uranian Interior Geophysics",
      heading: "Voyager 2 View of Messina Chasmata",
      description:
        "NASA Voyager 2 mapped global extensional canyons on Titania, a prime destination for future Uranus orbital magnetometry.",
      altText: "NASA Voyager 2 view of Titania slashed by Messina Chasmata",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/uranus/moons/titania/",
    },
  },
  {
    id: "oberon",
    apiId: "oberon",
    name: "Oberon",
    englishName: "Oberon",
    hostId: "uranus",
    hostName: "Uranus",
    classification: "Outermost Major Uranian Moon",
    tagline: "Charcoal Crater Floors & towering Rim Peaks",
    description:
      "The outermost and second-largest major satellite of Uranus, preserving an ancient ice-rock crust stained dark around craters like Hamlet.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 583520,
      perihelion: 582700,
      aphelion: 584340,
      eccentricity: 0.0014,
      inclination: 0.058,
      mass: { massValue: 3.076, massExponent: 21 },
      vol: { volValue: 1.86, volExponent: 9 },
      density: 1.63,
      gravity: 0.354,
      escape: 0.727,
      meanRadius: 761.4,
      equaRadius: 761.4,
      polarRadius: 761.4,
      sideralOrbit: 13.463,
      sideralRotation: 323.12,
      axialTilt: 0,
      avgTemp: 75,
      discoveredBy: "William Herschel",
      discoveryDate: "1787-01-11",
    },
    timeline: [
      { year: "1787", event: "Discovered by William Herschel on the same night as Titania" },
      { year: "1986", event: "Voyager 2 resolves Hamlet crater and an ~11-km limb mountain" },
    ],
    relatedIds: ["uranus", "titania", "umbriel"],
    sections: {
      overview: [
        "Slightly smaller than Titania at 1,523 km diameter, Oberon is the most heavily cratered of Uranus's major moons. Many of its large craters, including the 206-km Hamlet crater, contain flat pools of dark carbonaceous material that either welled up post-impact or was splashed out from shallow dark layers.",
      ],
      composition: [
        "Composed evenly of ~50% water ice, ~30% silicate rock, and ~20% methane-related organics, Oberon also boasts an unnamed ~11-km-tall mountain glimpsed silhouetted on its southern limb by Voyager 2.",
      ],
      orbit: [
        "Circling Uranus every 13.46 days at 583,520 km—just beyond Uranus's main magnetospheric belt—Oberon escaped intense plasma darkening while recording early outer-Solar-System impact history.",
      ],
      exploration: [
        "Voyager 2 remains the lone spacecraft to view Oberon close-up, capturing roughly 40% of its surface during the January 1986 flyby.",
      ],
    },
    mission: {
      discipline: "Cratered Outer Ice Moon",
      heading: "Voyager 2 Imaging of Hamlet Crater",
      description:
        "NASA's Voyager 2 recorded dark carbonaceous crater floors and an 11-km limb peak on Uranus's outermost major moon.",
      altText: "NASA Voyager 2 photograph of Oberon's cratered red-gray face",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/uranus/moons/oberon/",
    },
  },
  {
    id: "triton",
    apiId: "triton",
    name: "Triton",
    englishName: "Triton",
    hostId: "neptune",
    hostName: "Neptune",
    classification: "Captured Retrograde Kuiper World",
    tagline: "Cantaloupe Terrain & Nitrogen Geysers",
    description:
      "Neptune's largest moon travels backwards in a tilted retrograde orbit, erupting dark 8-km nitrogen geysers across a young frozen nitrogen-ice crust.",
    has3DModel: false,
    orbitDirection: "Retrograde",
    telemetry: {
      semimajorAxis: 354759,
      perihelion: 354753,
      aphelion: 354765,
      eccentricity: 0.000016,
      inclination: 156.885,
      mass: { massValue: 2.139, massExponent: 22 },
      vol: { volValue: 1.038, volExponent: 10 },
      density: 2.061,
      gravity: 0.779,
      escape: 1.455,
      meanRadius: 1353.4,
      equaRadius: 1353.4,
      polarRadius: 1353.4,
      sideralOrbit: 5.877,
      sideralRotation: 141.04,
      axialTilt: 0,
      avgTemp: 38,
      discoveredBy: "William Lassell",
      discoveryDate: "1846-10-10",
    },
    timeline: [
      { year: "1846", event: "Spotted by William Lassell just 17 days after Neptune's discovery" },
      { year: "1989", event: "Voyager 2 photographs active 8-km nitrogen geysers & cantaloupe terrain" },
    ],
    relatedIds: ["neptune", "pluto", "proteus"],
    sections: {
      overview: [
        "At 2,707 km in diameter, Triton is the seventh-largest moon in the Solar System and the only large satellite traveling in a retrograde orbit opposite its host planet's spin. Its remarkably young, sparsely cratered surface (<100 million years old) showcases wrinkled 'cantaloupe terrain' and frozen nitrogen lakes.",
      ],
      composition: [
        "Holding a rocky density of 2.06 g/cm³ remarkably close to Pluto's, Triton carries a water-ice mantle veined by volatile nitrogen, methane, and carbon monoxide ices. Sunlight warming its seasonal southern cap triggers solar-greenhouse geysers blasting nitrogen and dark organic soot 8 km high before sideways winds smear dark streaks across the ice.",
      ],
      orbit: [
        "Triton's steep retrograde inclination (156.9°) provides clear evidence it originated in the Kuiper Belt as a binary dwarf planet captured by Neptune—likely scattering earlier moons in chaos. Tidal drag slowly shrinks Triton's orbit toward Neptune's Roche limit billions of years hence.",
      ],
      exploration: [
        "Voyager 2's August 1989 close pass provided crisp 1-km mosaics of Triton's nitrogen geysers and tenuous nitrogen atmosphere, cementing Triton as a prime candidate for future Discovery-class outer-planet missions.",
      ],
    },
    mission: {
      discipline: "Active Cryovolcanism & Kuiper Capture",
      heading: "Voyager 2 Nitrogen Plume Discovery",
      description:
        "NASA's Voyager 2 captured the Solar System's coldest active geysers erupting dark nitrogen-and-carbon plumes across Triton's pink south polar cap.",
      altText: "NASA Voyager 2 high-resolution mosaic of Triton's cantaloupe terrain and polar cap",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/neptune/moons/triton/",
    },
  },
  {
    id: "proteus",
    apiId: "proteus",
    name: "Proteus",
    englishName: "Proteus",
    hostId: "neptune",
    hostName: "Neptune",
    classification: "Inner Irregular Satellite",
    tagline: "Angular Faceted Relic Near the Spherical Limit",
    description:
      "The largest of Neptune's inner regular moons—a dark, faceted polyhedron hovering right at the size limit where gravity nearly pulls rock and ice into a sphere.",
    has3DModel: false,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 117647,
      perihelion: 117585,
      aphelion: 117709,
      eccentricity: 0.00053,
      inclination: 0.524,
      mass: { massValue: 4.4, massExponent: 19 },
      vol: { volValue: 3.4, volExponent: 7 },
      density: 1.3,
      gravity: 0.07,
      escape: 0.17,
      meanRadius: 210.0,
      equaRadius: 220.0,
      polarRadius: 201.0,
      sideralOrbit: 1.122,
      sideralRotation: 26.93,
      axialTilt: 0,
      avgTemp: 51,
      discoveredBy: "Stephen Synnott (Voyager 2)",
      discoveryDate: "1989-06-16",
    },
    timeline: [
      { year: "1989", event: "Discovered in Voyager 2 approach frames despite out-sizing Nereid" },
      { year: "1994", event: "Pharos crater (230 km) formally named by the IAU" },
    ],
    relatedIds: ["neptune", "triton", "mimas"],
    sections: {
      overview: [
        "Even though Proteus is wider than Uranus's spherical moon Miranda (420 km diameter), cold rigidity lets Proteus keep a blocky, irregular box-like silhouette dominated by Pharos—a colossal 230-km crater nearly half the satellite's full width.",
      ],
      composition: [
        "Proteus reflects less than 10% of incoming sunlight, coated in soot-dark organic dust over an ice-rock interior likely re-accreted after Neptune's chaotic capture of Triton.",
      ],
      orbit: [
        "Proteus orbits close to Neptune's equatorial plane at 117,647 km every 26.9 hours—hiding so closely within Neptune's glare that Earth-based telescopes missed it until Voyager 2 arrived.",
      ],
      exploration: [
        "Mapped by Voyager 2 in August 1989 and later observed by Hubble alongside newly discovered tiny neighbor Hippocamp (whose close orbit suggests it may have been chipped directly out of Proteus by Pharos).",
      ],
    },
    mission: {
      discipline: "Irregular Inner Ring-System Dynamics",
      heading: "Voyager 2 Discovery of Proteus",
      description:
        "NASA's Voyager 2 uncovered Proteus deep within Neptune's glare, imaging the massive Pharos crater and faceted silhouette.",
      altText: "NASA Voyager 2 highest-resolution frame of boxy cratered Proteus",
      missionLabel: "Voyager Legacy",
      missionName: "NASA Voyager 2",
      missionLink: "https://science.nasa.gov/neptune/moons/proteus/",
    },
  },
  {
    id: "charon",
    apiId: "charon",
    name: "Charon",
    englishName: "Charon",
    hostId: "pluto",
    hostName: "Pluto",
    classification: "Binary Dwarf Companion",
    tagline: "Mordor Macula & Mutual Tidal Lock",
    description:
      "Half the size of Pluto itself, Charon forms a true binary dwarf-planet pair capped by the rusty polar tholin stain Mordor Macula and equatorial chasms.",
    has3DModel: true,
    orbitDirection: "Prograde",
    telemetry: {
      semimajorAxis: 19591,
      perihelion: 19591,
      aphelion: 19591,
      eccentricity: 0.0,
      inclination: 0.001,
      mass: { massValue: 1.586, massExponent: 21 },
      vol: { volValue: 9.32, volExponent: 8 },
      density: 1.702,
      gravity: 0.288,
      escape: 0.59,
      meanRadius: 606.0,
      equaRadius: 606.0,
      polarRadius: 606.0,
      sideralOrbit: 6.387,
      sideralRotation: 153.29,
      axialTilt: 0,
      avgTemp: 53,
      discoveredBy: "James Christy",
      discoveryDate: "1978-06-22",
    },
    timeline: [
      { year: "1978", event: "Identified by James Christy as a periodic bulge on Pluto plates" },
      { year: "2015", event: "New Horizons unveils 1,000-km Serenity Chasma & reddish Mordor Macula" },
    ],
    relatedIds: ["pluto", "triton"],
    sections: {
      overview: [
        "At 1,212 km wide—fully half Pluto's diameter and one-eighth its mass—Charon exerts enough pull that their shared center of mass lies in empty space between them. New Horizons unveiled a dramatic contrast between smooth southern plains (Vulcan Planitia) and rugged northern terrain cleft by Serenity Chasma, a 1,000-km canyon network dipping 7–9 km deep.",
      ],
      composition: [
        "Unlike nitrogen-covered Pluto, Charon's surface exposes clean crystalline water ice and ammonia compounds. Its defining reddish north polar cap, Mordor Macula, accumulates escaping methane gas drifting across from Pluto during winter before solar radiation cooks it into rusty red tholins.",
      ],
      orbit: [
        "Pluto and Charon circle one another every 6.387 Earth days in double synchronous lock—each frozen eternally in the exact same position in the other's sky.",
      ],
      exploration: [
        "NASA's New Horizons spacecraft swept past the Pluto-Charon binary in July 2015, transmitting crisp stereo color imagery and revealing ancient ammonia-water cryovolcanic resurfacing.",
      ],
    },
    mission: {
      discipline: "Kuiper Belt Binary Exploration",
      heading: "New Horizons Binary Flyby",
      description:
        "NASA's New Horizons probe resolved Mordor Macula's polar tholin cap and global 7-km-deep canyons across Charon in July 2015.",
      altText: "NASA New Horizons high-resolution true-color mosaic of Charon",
      missionLabel: "Kuiper Flyby",
      missionName: "NASA New Horizons",
      missionLink: "https://science.nasa.gov/dwarf-planets/pluto/moons/charon/",
    },
  },
];

export const MOONS_BY_ID: Record<string, MoonEntry> = Object.fromEntries(
  MOONS_CATALOG.map((moon) => [moon.id, moon])
);

export const MOON_ALIASES: Record<string, string> = {
  moon: "luna",
  lune: "luna",
  europe: "europa",
};

export function resolveBodyId(id: string): string {
  const lower = id.toLowerCase();
  return MOON_ALIASES[lower] || lower;
}

export function getMoonById(id: string): MoonEntry | undefined {
  return MOONS_BY_ID[resolveBodyId(id)];
}

export function getMoonsByHost(hostId: string): MoonEntry[] {
  return MOONS_CATALOG.filter((m) => m.hostId === hostId.toLowerCase());
}
