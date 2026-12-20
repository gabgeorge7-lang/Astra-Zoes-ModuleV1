"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { makeHaloTexture } from "./textures";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

export default function Scene1Core({
  startTime,
  reduced,
}: {
  startTime: number;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null!);
  const halo = useRef<THREE.Sprite>(null!);
  const light = useRef<THREE.PointLight>(null!);
  const ringA = useRef<THREE.Mesh>(null!);
  const ringB = useRef<THREE.Mesh>(null!);

  const haloMaterial = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: makeHaloTexture(),
        color: "#ffd27a",
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useFrame((_, delta) => {
    const elapsed = reduced
      ? 3.6
      : Math.max(0, (performance.now() - startTime) / 1000);

    const grow = easeOutCubic(clamp01(elapsed / 3.1));
    const pulse = 1 + Math.sin(elapsed * 1.7) * 0.018 * grow;
    const scale = (0.06 + 0.94 * grow) * pulse;

    if (group.current) group.current.scale.setScalar(scale);
    if (halo.current) halo.current.scale.setScalar(2 + 5 * grow);
    if (light.current) light.current.intensity = 8 + 90 * grow;
    if (ringA.current) ringA.current.rotation.z += delta * 0.12;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 32, 24]} />
        <meshBasicMaterial color="#ffd27a" toneMapped={false} />
      </mesh>
      <mesh scale={0.42}>
        <sphereGeometry args={[1, 24, 18]} />
        <meshBasicMaterial color="#fff8e8" toneMapped={false} />
      </mesh>
      <mesh ref={ringA} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[1.9, 0.008, 8, 128]} />
        <meshBasicMaterial
          color="#9fd8ff"
          transparent
          opacity={0.34}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringB} rotation={[0.9, -0.5, 0.4]}>
        <torusGeometry args={[2.5, 0.005, 6, 128]} />
        <meshBasicMaterial
          color="#ffd27a"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <sprite ref={halo} scale={[8, 8, 1]}>
        <primitive object={haloMaterial} attach="material" />
      </sprite>
      <pointLight
        ref={light}
        color="#ffd27a"
        intensity={8}
        distance={45}
        decay={2}
      />
    </group>
  );
}