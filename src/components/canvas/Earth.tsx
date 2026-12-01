"use client";

import { useRef, useMemo } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const earthAtmosphereVertex = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const earthAtmosphereFragment = /* glsl */ `
  uniform vec3 sunDirection;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPosition);
    vec3 L = normalize(sunDirection);

    float ndotv = max(dot(-N, V), 0.0);
    float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), 3.8);
    float sunSide = smoothstep(-0.25, 0.75, dot(N, L));

    vec3 skyBlue = vec3(0.32, 0.64, 1.0);
    float alpha = rim * mix(0.14, 0.68, sunSide);
    gl_FragColor = vec4(skyBlue * alpha, alpha);
  }
`;

export function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);
  const colorMap = useTexture("/earth_texture.webp");

  const atmosphereUniforms = useMemo(
    () => ({
      sunDirection: { value: new THREE.Vector3(-18, 6, 14).normalize() },
    }),
    []
  );

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "auto";
  };

  return (
    <group position={[90, 0, 0]}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = "/body/earth";
        }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial map={colorMap} metalness={0.08} roughness={0.78} />

        {/* Cloud layer approximation */}
        <mesh>
          <sphereGeometry args={[2.018, 64, 64]} />
          <meshStandardMaterial transparent opacity={0.28} color="#ffffff" depthWrite={false} />
        </mesh>
      </mesh>

      {/* Rayleigh Blue Atmospheric Scattering Halo */}
      <mesh scale={1.06} raycast={() => null}>
        <sphereGeometry args={[2, 48, 48]} />
        <shaderMaterial
          vertexShader={earthAtmosphereVertex}
          fragmentShader={earthAtmosphereFragment}
          uniforms={atmosphereUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
