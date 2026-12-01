"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

function seededRandom(seed: number) {
  let s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function AsteroidBelt() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 2000;
  const colorMap = useTexture("/moon_texture.webp");

  const matrices = useMemo(() => {
    const random = seededRandom(42);
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];

    for (let i = 0; i < count; i++) {
      const t = random() * Math.PI * 2;
      const radius = 140 + random() * 30;

      dummy.position.set(
        Math.cos(t) * radius,
        (random() - 0.5) * (random() * 15),
        Math.sin(t) * radius
      );
      dummy.rotation.set(
        random() * Math.PI,
        random() * Math.PI,
        random() * Math.PI
      );
      const scale = 0.14 + Math.pow(random(), 3) * 1.5;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < matrices.length; i++) {
      mesh.setMatrixAt(i, matrices[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} position={[0, 0, 0]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        map={colorMap}
        color="#a0a0a0"
        roughness={0.9}
        metalness={0.2}
      />
    </instancedMesh>
  );
}
