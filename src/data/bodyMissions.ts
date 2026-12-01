import { getMoonById, resolveBodyId } from "./moonsCatalog";

export interface BodyMissionData {
  id: string;
  discipline: string;
  heading: string;
  description: string;
  imageSrc: string;
  altText: string;
  nasaId: string;
  missionLabel: string;
  missionName: string;
  missionLink: string;
}

export const BODY_MISSIONS: Record<string, BodyMissionData> = {
  sun: {
    id: "sun",
    discipline: "Heliophysics Telemetry",
    heading: "Solar Dynamics & Corona Telemetry",
    description:
      "NASA SDO and Parker Solar Probe live telemetry tracking solar flares, coronal mass ejections, and magnetic reconnection in the solar corona.",
    imageSrc: "/images/missions/sun.webp",
    altText: "NASA Parker Solar Probe spacecraft during antenna deployment integration",
    nasaId: "KSC-20180419-PH_KLS01_0054",
    missionLabel: "Mission Authority",
    missionName: "NASA SDO Mission",
    missionLink: "https://science.nasa.gov/mission/sdo/",
  },
  mercury: {
    id: "mercury",
    discipline: "Hermean Radar & Surface",
    heading: "Hermean Surface & Caloris Basin",
    description:
      "MESSENGER and BepiColombo orbital radar mapping Caloris Basin impact structures, global contraction scarps, and exospheric sodium tails.",
    imageSrc: "/images/missions/mercury.webp",
    altText: "NASA MESSENGER spacecraft topographic close-up of Mercury cratered terrain",
    nasaId: "PIA10381",
    missionLabel: "Mission Telemetry",
    missionName: "NASA MESSENGER",
    missionLink: "https://science.nasa.gov/mission/messenger/",
  },
  venus: {
    id: "venus",
    discipline: "Atmospheric Radar Topography",
    heading: "Super-Rotational Atmosphere & Radar",
    description:
      "Magellan synthetic aperture radar penetrating 90-bar supercritical carbon dioxide to chart volcanic shield fields and tectonic tesserae.",
    imageSrc: "/images/missions/venus.webp",
    altText: "Global radar topography of Venus compiled from Magellan, Pioneer, and Venera data",
    nasaId: "S91-50688",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Magellan Mission",
    missionLink: "https://science.nasa.gov/mission/magellan/",
  },
  earth: {
    id: "earth",
    discipline: "Orbital Earth Telemetry",
    heading: "Observatory Data & Telemetry",
    description:
      "Live orbital telemetry, atmospheric metrics, and cosmic imagery straight from deep space orbiters and ISS remote sensing.",
    imageSrc: "/images/missions/earth.webp",
    altText: "Earth atmospheric limb observed from the International Space Station",
    nasaId: "iss045e013851",
    missionLabel: "Source Authority",
    missionName: "NASA Solar System",
    missionLink: "https://science.nasa.gov/solar-system/",
  },
  luna: {
    id: "luna",
    discipline: "Lunar Reconnaissance & Artemis",
    heading: "Lunar Surface & Polar Ice Reserves",
    description:
      "LRO laser altimetry charting permanently shadowed regions in Shackleton Crater containing volatile sub-surface water ice reservoirs.",
    imageSrc: "/images/missions/luna.webp",
    altText: "Diviner radiometer instrument integrated onto the Lunar Reconnaissance Orbiter",
    nasaId: "PIA12088",
    missionLabel: "Mission Telemetry",
    missionName: "NASA LRO Reconnaissance",
    missionLink: "https://science.nasa.gov/mission/lro/",
  },
  mars: {
    id: "mars",
    discipline: "Mars 2020 Astrobiology",
    heading: "Mars Exploration Rover",
    description:
      "NASA Perseverance rover investigating Jezero Crater geology, ancient habitability, and returning surface telemetry.",
    imageSrc: "/perseverance_rover.webp",
    altText: "NASA Perseverance Mars Exploration Rover surface mission",
    nasaId: "Mars 2020 / JPL",
    missionLabel: "Mission Telemetry",
    missionName: "NASA JPL Mars 2020",
    missionLink: "https://mars.nasa.gov/mars2020/",
  },
  asteroid_belt: {
    id: "asteroid_belt",
    discipline: "Protoplanetary Archaeology",
    heading: "Protoplanetary Relics & Dawn Mission",
    description:
      "Dawn spacecraft telemetry detailing differentiated protoplanet Vesta and dwarf planet Ceres' subsurface ocean cryovolcanoes.",
    imageSrc: "/images/missions/asteroid_belt.webp",
    altText: "NASA Dawn framing camera view of Claudia Crater on protoplanet Vesta",
    nasaId: "PIA15872",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Dawn Mission",
    missionLink: "https://science.nasa.gov/mission/dawn/",
  },
  jupiter: {
    id: "jupiter",
    discipline: "Jovian Magnetosphere",
    heading: "Juno Jovian Magnetosphere Telemetry",
    description:
      "Juno polar orbiter probing deep under ammonia cloud decks to map Jupiter's complex dynamo, radiation belts, and Great Red Spot roots.",
    imageSrc: "/images/missions/jupiter.webp",
    altText: "NASA Juno spacecraft capture of Jupiter with Galilean moons Io and Europa",
    nasaId: "PIA25014",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Juno Mission",
    missionLink: "https://science.nasa.gov/mission/juno/",
  },
  saturn: {
    id: "saturn",
    discipline: "Cassini Ring Dynamics",
    heading: "Cassini Ring Dynamics & Icy Moons",
    description:
      "Cassini-Huygens telemetry resolving dense water-ice ringlets, Titan's liquid methane hydrologic cycle, and Enceladus cryogeysers.",
    imageSrc: "/images/missions/saturn.webp",
    altText: "NASA Cassini spacecraft high-resolution view of Saturn's ring divisions",
    nasaId: "PIA08901",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Cassini-Huygens",
    missionLink: "https://science.nasa.gov/mission/cassini/",
  },
  uranus: {
    id: "uranus",
    discipline: "Ice Giant Spectroscopy",
    heading: "Retrograde Tilted Ice Giant",
    description:
      "Voyager 2 telemetry measuring Uranus' unique 97.8° axial tilt, corkscrew magnetotail, and deep icy mantle convective circulation.",
    imageSrc: "/images/missions/uranus.jpg",
    altText: "NASA Voyager 2 crescent view of Uranus",
    nasaId: "PIA00346",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Voyager 2",
    missionLink: "https://science.nasa.gov/mission/voyager/",
  },
  neptune: {
    id: "neptune",
    discipline: "Supersonic Atmosphere",
    heading: "Supersonic Winds & Great Dark Spot",
    description:
      "Voyager 2 and JWST infrared spectroscopy tracking 2,100 km/h retrograde winds and Triton's cryogenic nitrogen plume eruptive vents.",
    imageSrc: "/images/missions/neptune.webp",
    altText: "NASA Voyager 2 global mosaic of Neptune's largest moon Triton",
    nasaId: "PIA01994",
    missionLabel: "Mission Telemetry",
    missionName: "NASA Voyager 2",
    missionLink: "https://science.nasa.gov/mission/voyager/",
  },
  pluto: {
    id: "pluto",
    discipline: "Kuiper Belt Exploration",
    heading: "New Horizons Kuiper Belt Reconnaissance",
    description:
      "New Horizons flyby data discovering nitrogen ice glaciers in Sputnik Planitia, cryovolcanic water-ice peaks, and Charon's dark tholins.",
    imageSrc: "/images/missions/pluto.webp",
    altText: "NASA New Horizons spacecraft configuration during Kuiper Belt cruise",
    nasaId: "PIA21589",
    missionLabel: "Mission Telemetry",
    missionName: "NASA New Horizons",
    missionLink: "https://science.nasa.gov/mission/new-horizons/",
  },
};

export const MOON_MISSION_MEDIA: Record<string, { imageSrc: string; nasaId: string }> = {
  phobos: { imageSrc: "/images/missions/phobos.webp", nasaId: "PIA21837" },
  deimos: { imageSrc: "/images/missions/deimos.webp", nasaId: "PIA17305" },
  io: { imageSrc: "/images/missions/io.webp", nasaId: "PIA02541" },
  europa: { imageSrc: "/images/missions/europa.webp", nasaId: "PIA26461" },
  ganymede: { imageSrc: "/images/missions/ganymede.webp", nasaId: "PIA26075" },
  callisto: { imageSrc: "/images/missions/callisto.webp", nasaId: "PIA00516" },
  mimas: { imageSrc: "/images/missions/mimas.webp", nasaId: "PIA12570" },
  enceladus: { imageSrc: "/images/missions/enceladus.webp", nasaId: "PIA11688" },
  tethys: { imageSrc: "/images/missions/tethys.webp", nasaId: "PIA12686" },
  dione: { imageSrc: "/images/missions/dione.webp", nasaId: "PIA18330" },
  rhea: { imageSrc: "/images/missions/rhea.webp", nasaId: "PIA11586" },
  titan: { imageSrc: "/images/missions/titan.webp", nasaId: "KSC-97pc678" },
  iapetus: { imageSrc: "/images/missions/iapetus.webp", nasaId: "PIA07660" },
  miranda: { imageSrc: "/images/missions/miranda.webp", nasaId: "ARC-1986-A86-7030" },
  ariel: { imageSrc: "/images/missions/ariel.webp", nasaId: "PIA00041" },
  umbriel: { imageSrc: "/images/missions/umbriel.webp", nasaId: "GSFC_20171208_Archive_e000100" },
  titania: { imageSrc: "/images/missions/titania.webp", nasaId: "PIA00039" },
  oberon: { imageSrc: "/images/missions/oberon.webp", nasaId: "PIA01361" },
  triton: { imageSrc: "/images/missions/triton.webp", nasaId: "PIA02215" },
  proteus: { imageSrc: "/images/missions/proteus.webp", nasaId: "PIA01493" },
  charon: { imageSrc: "/images/missions/charon.webp", nasaId: "PIA19856" },
};

export function getBodyMission(id: string): BodyMissionData | null {
  const normalized = resolveBodyId(id);
  if (BODY_MISSIONS[normalized]) {
    return BODY_MISSIONS[normalized];
  }

  const moon = getMoonById(normalized);
  const media = MOON_MISSION_MEDIA[normalized];
  if (!moon || !media) {
    return null;
  }

  return {
    id: moon.id,
    discipline: moon.mission.discipline,
    heading: moon.mission.heading,
    description: moon.mission.description,
    imageSrc: media.imageSrc,
    altText: moon.mission.altText,
    nasaId: media.nasaId,
    missionLabel: moon.mission.missionLabel,
    missionName: moon.mission.missionName,
    missionLink: moon.mission.missionLink,
  };
}
