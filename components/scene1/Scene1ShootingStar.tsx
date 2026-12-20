"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { makeDotTexture, makeTrailTexture } from "./textures";

const START = new THREE.Vector3(-16, 8, -26);
const CONTROL = new THREE.Vector3(-3, 12, -22);
const END = new THREE.Vector3(14, -7, -18);

export default function Scene1ShootingStar({
  startTime,
  reduced,
}: {
  startTime: number;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null!);

  const trailMaterial = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: makeTrailTexture(),
        color: "#ffe9c4",
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  const coreMaterial = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: makeDotTexture(),
        color: "#ffffff",
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useFrame(() => {
    if (!group.current) return;

    if (reduced) {
      group.current.visible = false;
      return;
    }

    const elapsed = Math.max(0, (performance.now() - startTime) / 1000);
    const local = (elapsed - 1.95) / 0.95;

    if (local <= 0 || local >= 1) {
      group.current.visible = false;
      return;
    }

    group.current.visible = true;

    const eased = local * local;
    const remaining = 1 - eased;

    const x =
      remaining * remaining * START.x +
      2 * remaining * eased * CONTROL.x +
      eased * eased * END.x;
    const y =
      remaining * remaining * START.y +
      2 * remaining * eased * CONTROL.y +
      eased * eased * END.y;
    const z =
      remaining * remaining * START.z +
      2 * remaining * eased * CONTROL.z +
      eased * eased * END.z;

    const dx =
      2 * remaining * (CONTROL.x - START.x) +
      2 * eased * (END.x - CONTROL.x);
    const dy =
      2 * remaining * (CONTROL.y - START.y) +
      2 * eased * (END.y - CONTROL.y);

    group.current.position.set(x, y, z);
    group.current.rotation.z = Math.atan2(dy, dx);

    const fade =
      Math.min(1, local / 0.12) * Math.min(1, (1 - local) / 0.18);

    trailMaterial.opacity = 0.95 * fade;
    coreMaterial.opacity = fade;
  });

  return (
    <group ref={group} visible={false}>
      <sprite position={[-5.5, 0, 0]} scale={[11, 1.2, 1]}>
        <primitive object={trailMaterial} attach="material" />
      </sprite>
      <sprite scale={[1.6, 1.6, 1]}>
        <primitive object={coreMaterial} attach="material" />
      </sprite>
    </group>
  );
}