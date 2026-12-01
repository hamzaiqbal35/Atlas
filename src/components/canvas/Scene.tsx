"use client";

import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Suspense, useState } from "react";
import * as THREE from "three";
import { Earth } from "./Earth";
import { Moon } from "./Moon";
import { Mars } from "./Mars";
import { Sun } from "./Sun";
import { AsteroidBelt } from "./AsteroidBelt";
import { Mercury } from "./Mercury";
import { Venus } from "./Venus";
import { Jupiter } from "./Jupiter";
import { Saturn } from "./Saturn";
import { Uranus } from "./Uranus";
import { Neptune } from "./Neptune";
import { Pluto } from "./Pluto";
import { Stars } from "./Stars";
import { CameraSystem } from "./CameraSystem";
import { useTheme } from "next-themes";

export function Scene() {
  const { theme } = useTheme();
  const [dpr, setDpr] = useState(1.25);

  return (
    <div className="fixed inset-0 z-[-1] bg-background">
      <Canvas
        dpr={dpr}
        shadows
        gl={{
          powerPreference: "high-performance",
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <PerformanceMonitor onIncline={() => setDpr(1.75)} onDecline={() => setDpr(1)} />
        <CameraSystem />

        {/* Cinematic 3-point Solar System Lighting */}
        <hemisphereLight args={["#9db6ff", "#07090e", 0.22]} />
        <directionalLight position={[-18, 6, 14]} intensity={2.2} color="#fff2d9" />
        <directionalLight position={[14, -4, -12]} intensity={0.42} color="#4d79ff" />

        <Stars theme={theme} />
        <Sun />

        <Suspense fallback={null}>
          <Mercury />
          <Venus />
          <Earth />
          <Moon />
          <Mars />
          <AsteroidBelt />
          <Jupiter />
          <Saturn />
          <Uranus />
          <Neptune />
          <Pluto />
        </Suspense>
      </Canvas>
    </div>
  );
}
