"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const easeInOutCubic = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

export default function Scene1Camera({
  startTime,
  reduced,
}: {
  startTime: number;
  reduced: boolean;
}) {
  const camera = useThree((state) => state.camera as THREE.PerspectiveCamera);

  useFrame(() => {
    const elapsed = reduced
      ? 3.6
      : Math.max(0, (performance.now() - startTime) / 1000);

    if (reduced) {
      camera.position.set(0, 1.2, 8);
      camera.fov = 42;
      camera.updateProjectionMatrix();
      camera.lookAt(0, 0.4, 0);
      return;
    }

    const progress = Math.min(1, elapsed / 3.4);
    const eased = easeInOutCubic(progress);

    camera.position.set(0, 1.6 - 0.9 * eased, 11 - 8.4 * eased);
    camera.fov = 42 + 14 * eased;
    camera.updateProjectionMatrix();
    camera.lookAt(0, 0.7 - 0.5 * eased, 0);
  });

  return null;
}