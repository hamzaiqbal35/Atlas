"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Deterministic PRNG so star positions & spectral classes are reproducible
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Realistic Morgan-Keenan spectral chromaticities (O, B, A, F, G, K, M)
const SPECTRAL_COLORS = [
  new THREE.Color("#9BB8FF"), // O/B blue-white
  new THREE.Color("#CAD8FF"), // B/A pale blue-white
  new THREE.Color("#F4F6FF"), // A/F pure crisp white
  new THREE.Color("#FFF4E4"), // F/G warm white
  new THREE.Color("#FFE4B5"), // G solar yellow-white
  new THREE.Color("#FFD09B"), // K warm amber-orange
  new THREE.Color("#FFB27D"), // M cool red-orange dwarf/giant
];

const starVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aBrightness;
  attribute float aPhase;
  attribute float aSpike;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vBrightness;
  varying float vSpike;

  void main() {
    vColor = aColor;
    vSpike = aSpike;

    // Gentle scintillation only on brighter foreground stars
    float shimmer = 0.92 + 0.08 * sin(uTime * 1.1 + aPhase);
    vBrightness = aBrightness * mix(1.0, shimmer, step(0.55, aBrightness));

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float dist = max(-mvPosition.z, 1.0);

    // Distance-attenuated point size with sharp pinpoint floor
    gl_PointSize = clamp(aSize * uPixelRatio * (720.0 / dist), 1.0, 26.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const starFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vBrightness;
  varying float vSpike;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Tight Airy-like Gaussian core + soft optical corona
    float core = exp(-d * d * 24.0);
    float halo = exp(-d * d * 5.0) * 0.28;

    // Subtle 4-point diffraction spikes only for brightest magnitude stars
    float sx = exp(-abs(uv.y) * 42.0) * exp(-abs(uv.x) * 6.5);
    float sy = exp(-abs(uv.x) * 42.0) * exp(-abs(uv.y) * 6.5);
    float spikes = (sx + sy) * 0.42 * vSpike;

    float intensity = (core + halo + spikes) * vBrightness;

    // Hot white core shifting into natural spectral tint in the outer halo
    vec3 finalColor = mix(vColor, vec3(1.0), core * 0.55);

    gl_FragColor = vec4(finalColor * intensity, clamp(intensity, 0.0, 1.0));
  }
`;

const milkyWayVertexShader = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const milkyWayFragmentShader = /* glsl */ `
  varying vec3 vDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    if (abs(vDir.y) > 0.55) {
      gl_FragColor = vec4(0.0);
      return;
    }
    // Faint galactic plane glow + dark dust rifts
    float plane = exp(-pow(vDir.y * 5.2, 2.0));
    float clouds = fbm(vDir * 3.8);
    float dustLane = smoothstep(0.32, 0.65, fbm(vDir * 8.5 + vec3(4.2)));
    float density = plane * clouds * (1.0 - dustLane * 0.62);

    vec3 warmCore = vec3(0.085, 0.095, 0.125);
    vec3 outerArm = vec3(0.045, 0.058, 0.085);
    vec3 col = mix(outerArm, warmCore, clouds) * density;

    gl_FragColor = vec4(col, density * 0.7);
  }
`;

export function Stars({ theme }: { theme?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();

  const { geometry, uniforms } = useMemo(() => {
    const rand = createRng(42019);
    const totalStars = 14000;

    const positions = new Float32Array(totalStars * 3);
    const colors = new Float32Array(totalStars * 3);
    const sizes = new Float32Array(totalStars);
    const brightnesses = new Float32Array(totalStars);
    const phases = new Float32Array(totalStars);
    const spikes = new Float32Array(totalStars);

    for (let i = 0; i < totalStars; i++) {
      // Concentrate ~42% of stars gently toward the galactic plane for authentic sky structure
      const inGalacticBand = i < totalStars * 0.42;
      const theta = rand() * Math.PI * 2;
      let phi: number;

      if (inGalacticBand) {
        const gauss = (rand() + rand() + rand() - 1.5) * 0.24;
        phi = Math.PI / 2 + gauss;
      } else {
        phi = Math.acos(2 * rand() - 1);
      }

      const radius = 750 + rand() * 450;
      const sinPhi = Math.sin(phi);

      positions[i * 3] = radius * sinPhi * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * sinPhi * Math.sin(theta);

      // Power-law stellar luminosity: many faint pinpoints, rare bright giants
      const magRoll = rand();
      const lum = Math.pow(magRoll, 4.2);

      sizes[i] = 1.1 + lum * 10.5;
      brightnesses[i] = 0.22 + lum * 0.88;
      phases[i] = rand() * Math.PI * 2;
      spikes[i] = magRoll > 0.985 ? 1.0 : 0.0;

      // Pick spectral class weighted toward natural F/G/K stars
      const specRoll = rand();
      let specIdx = 2;
      if (specRoll < 0.08) specIdx = 0;
      else if (specRoll < 0.22) specIdx = 1;
      else if (specRoll < 0.50) specIdx = 2;
      else if (specRoll < 0.70) specIdx = 3;
      else if (specRoll < 0.84) specIdx = 4;
      else if (specRoll < 0.94) specIdx = 5;
      else specIdx = 6;

      const c = SPECTRAL_COLORS[specIdx];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aBrightness", new THREE.BufferAttribute(brightnesses, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aSpike", new THREE.BufferAttribute(spikes, 1));

    const uniformsObj = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    };

    return { geometry: geo, uniforms: uniformsObj };
  }, [gl]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Keep the celestial sphere centered on the camera so stars stay at optical infinity
      groupRef.current.position.copy(state.camera.position);
      groupRef.current.rotation.y -= delta * 0.0025;
    }
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  if (theme === "light") return null;

  return (
    <group ref={groupRef} rotation={[0.42, 0.2, 0.48]}>
      <mesh renderOrder={-2}>
        <sphereGeometry args={[1250, 32, 32]} />
        <shaderMaterial
          vertexShader={milkyWayVertexShader}
          fragmentShader={milkyWayFragmentShader}
          side={THREE.BackSide}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <points geometry={geometry} frustumCulled={false} renderOrder={-1}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={starVertexShader}
          fragmentShader={starFragmentShader}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
