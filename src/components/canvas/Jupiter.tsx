"use client";

import { useRef, useMemo } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Realistic gas-giant surface shader: sRGB->linear decoding, gentle zonal shear,
// wrapped solar terminator, atmospheric limb darkening, and Fresnel rim scatter.
const jupiterVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const jupiterFragmentShader = /* glsl */ `
  uniform sampler2D colorMap;
  uniform float time;
  uniform vec3 sunDirection;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    // Subtle breathing zonal micro-shear that preserves storm features like the GRS
    float latBand = sin(vUv.y * 26.0);
    float polarMask = smoothstep(0.05, 0.25, vUv.y) * smoothstep(0.95, 0.75, vUv.y);
    vec2 uv = vUv;
    uv.x += sin(time * 0.18 + vUv.y * 12.0) * 0.0022 * latBand * polarMask;

    // Decode sRGB texture into linear color space for physically plausible lighting
    vec3 albedo = pow(texture2D(colorMap, uv).rgb, vec3(2.2));

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPosition);
    vec3 L = normalize(sunDirection);

    float ndotl = dot(N, L);
    float ndotv = max(dot(N, V), 0.0);

    // Wrapped gas-giant diffuse + warm atmospheric scattering at the terminator
    float diffuse = smoothstep(-0.18, 0.92, ndotl);
    float terminatorBand = exp(-pow((ndotl + 0.04) * 4.5, 2.0));
    vec3 terminatorTint = vec3(0.95, 0.56, 0.28) * terminatorBand * 0.16;

    // Atmospheric limb darkening characteristic of thick H2/He envelopes
    float limbDarkening = mix(0.42, 1.0, pow(ndotv, 0.42));

    // Subtle sunlit atmospheric Rayleigh/haze rim + faint cool cosmic back-rim
    float fresnel = pow(1.0 - ndotv, 3.6);
    float sunFacingRim = smoothstep(-0.25, 0.65, ndotl);
    vec3 warmLimb = vec3(1.0, 0.82, 0.56) * fresnel * sunFacingRim * 0.34;
    vec3 coolNightRim = vec3(0.24, 0.36, 0.58) * fresnel * (1.0 - sunFacingRim) * 0.12;

    // Subtle night-side ambient floor so shadowed hemisphere retains silhouette depth
    vec3 ambient = albedo * 0.032;
    vec3 lit = albedo * (diffuse * 1.38 * limbDarkening) + terminatorTint;

    vec3 color = ambient + lit + warmLimb + coolNightRim;

    // Soft ACES-like filmic compression + linear -> sRGB encoding
    color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
    color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

    gl_FragColor = vec4(color, 1.0);
  }
`;

// Soft outer atmospheric scattering halo around Jupiter
const atmosphereVertexShader = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 sunDirection;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPosition);
    vec3 L = normalize(sunDirection);

    float ndotv = max(dot(-N, V), 0.0);
    float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), 4.2);
    float sunSide = smoothstep(-0.35, 0.7, dot(N, L));

    vec3 dayGlow = vec3(0.95, 0.74, 0.48);
    vec3 nightGlow = vec3(0.26, 0.38, 0.62);
    vec3 glowColor = mix(nightGlow, dayGlow, sunSide);

    float alpha = rim * mix(0.12, 0.42, sunSide);
    gl_FragColor = vec4(glowColor * alpha, alpha);
  }
`;

export function Jupiter() {
  const meshRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const rawTexture = useTexture("/jupiter_texture.webp");
  const colorMap = useMemo(() => {
    const texture = rawTexture.clone();
    texture.wrapS = THREE.RepeatWrapping;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }, [rawTexture]);

  // Matches the scene's solar key light direction from [-18, 6, 14]
  const sunDirection = useMemo(() => new THREE.Vector3(-18, 6, 14).normalize(), []);

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      colorMap: { value: colorMap },
      sunDirection: { value: sunDirection },
    }),
    [colorMap, sunDirection]
  );

  const atmosphereUniforms = useMemo(
    () => ({
      sunDirection: { value: sunDirection },
    }),
    [sunDirection]
  );

  useFrame((_, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.121; // 9.9 hours
    }
    if (materialRef.current) {
      materialRef.current.uniforms.time.value += delta;
    }
    if (meshRef.current) {
      // Rotate the whole group slowly to orbit the Galilean moons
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

  const createMoonHandler = (id: string) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    window.location.href = `/body/${id}`;
  };

  return (
    <group ref={meshRef} position={[190, 0, 0]}>
      {/* Jupiter Gas Giant Sphere */}
      <mesh
        ref={planetRef}
        castShadow
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = "/body/jupiter";
        }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[4.5, 64, 64]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={jupiterVertexShader}
          fragmentShader={jupiterFragmentShader}
          uniforms={uniforms}
        />
      </mesh>

      {/* Atmospheric Scattering Shell */}
      <mesh scale={1.032} raycast={() => null}>
        <sphereGeometry args={[4.5, 48, 48]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={atmosphereUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Galilean Moons */}
      <mesh
        position={[7, 0.15, 0]}
        castShadow
        receiveShadow
        onClick={createMoonHandler("io")}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial color="#e6c860" roughness={0.85} metalness={0.05} />
      </mesh>
      <mesh
        position={[-9, 0.45, 2.2]}
        castShadow
        receiveShadow
        onClick={createMoonHandler("europa")}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshStandardMaterial color="#dcd8cf" roughness={0.65} metalness={0.05} />
      </mesh>
      <mesh
        position={[11.5, -0.4, -3]}
        castShadow
        receiveShadow
        onClick={createMoonHandler("ganymede")}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[0.21, 32, 32]} />
        <meshStandardMaterial color="#b3a592" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh
        position={[-14.5, -0.1, 4]}
        castShadow
        receiveShadow
        onClick={createMoonHandler("callisto")}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[0.19, 32, 32]} />
        <meshStandardMaterial color="#706d68" roughness={0.92} metalness={0.05} />
      </mesh>
    </group>
  );
}
