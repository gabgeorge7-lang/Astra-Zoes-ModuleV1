"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Scene2Camera() {
  const camera = useThree((state) => state.camera);
  const lookTarget = useRef(new THREE.Vector3(0, 1.2, -10));
  const targetPosition = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const cycle = (t % 34) / 34;
    const e = cycle < 0.5 ? cycle * 2 : 2 - cycle * 2;

    targetPosition.current.set(
      Math.sin(e * Math.PI) * 6.0,
      1.8 + Math.sin(e * Math.PI * 2) * 1.2,
      18 - e * 38,
    );
    camera.position.lerp(targetPosition.current, 0.035);

    targetLook.current.set(
      0,
      1.2 + Math.sin(e * Math.PI * 2) * 0.5,
      camera.position.z - 20,
    );
    lookTarget.current.lerp(targetLook.current, 0.04);
    camera.lookAt(lookTarget.current);
  });

  return null;
}