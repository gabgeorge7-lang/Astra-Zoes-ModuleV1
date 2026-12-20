"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { useReducedMotion } from "@/lib/useReducedMotion";

function makeMaterial(color: string, emissive = "#000000", emissiveIntensity = 0) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: new THREE.Color(emissive),
    emissiveIntensity,
    roughness: 0.38,
    metalness: 0.18,
  });
}

export default function AstraModel() {
  const reduced = useReducedMotion();
  const drag = useRef<{ active: boolean; lastX: number; rotation: number }>({
    active: false,
    lastX: 0,
    rotation: 0,
  });

  const rig = useMemo(() => {
    const root = new THREE.Group();
    const pelvis = new THREE.Bone();
    const spine = new THREE.Bone();
    const chest = new THREE.Bone();
    const neck = new THREE.Bone();
    const head = new THREE.Bone();
    const lUpper = new THREE.Bone();
    const lLower = new THREE.Bone();
    const lHand = new THREE.Bone();
    const rUpper = new THREE.Bone();
    const rLower = new THREE.Bone();
    const rHand = new THREE.Bone();
    const lHip = new THREE.Bone();
    const lKnee = new THREE.Bone();
    const lFoot = new THREE.Bone();
    const rHip = new THREE.Bone();
    const rKnee = new THREE.Bone();
    const rFoot = new THREE.Bone();

    root.add(pelvis);
    pelvis.position.set(0, 0, 0);
    pelvis.add(spine);
    spine.position.set(0, 0.82, 0);
    spine.add(chest);
    chest.position.set(0, 0.62, 0);
    chest.add(neck);
    neck.position.set(0, 0.48, 0);
    neck.add(head);
    head.position.set(0, 0.28, 0);

    spine.add(lUpper);
    lUpper.position.set(-0.48, 0.55, 0);
    lUpper.add(lLower);
    lLower.position.set(-0.24, -0.82, 0);
    lLower.add(lHand);
    lHand.position.set(-0.22, -0.82, 0);

    spine.add(rUpper);
    rUpper.position.set(0.48, 0.55, 0);
    rUpper.add(rLower);
    rLower.position.set(0.24, -0.82, 0);
    rLower.add(rHand);
    rHand.position.set(0.22, -0.82, 0);

    pelvis.add(lHip);
    lHip.position.set(-0.28, -0.12, 0);
    lHip.add(lKnee);
    lKnee.position.set(-0.24, -0.95, 0);
    lKnee.add(lFoot);
    lFoot.position.set(-0.22, -0.95, 0);

    pelvis.add(rHip);
    rHip.position.set(0.28, -0.12, 0);
    rHip.add(rKnee);
    rKnee.position.set(0.24, -0.95, 0);
    rKnee.add(rFoot);
    rFoot.position.set(0.22, -0.95, 0);

    const gold = makeMaterial("#ffd27a", "#5b3fa6", 0.45);
    const cyan = makeMaterial("#9fd8ff", "#5b3fa6", 0.25);
    const soft = makeMaterial("#f4f1ff", "#5b3fa6", 0.12);
    const voidMat = makeMaterial("#0b1030", "#ffd27a", 0.22);

    const add = (
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      parent: THREE.Bone,
      position: [number, number, number],
    ) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      parent.add(mesh);
      return mesh;
    };

    add(new THREE.CapsuleGeometry(0.48, 1.15, 8, 20), soft, spine, [0, 0, 0]);
    add(new THREE.SphereGeometry(0.38, 24, 24), gold, head, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.13, 0.78, 6, 14), cyan, lUpper, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.11, 0.82, 6, 14), cyan, lLower, [0, 0, 0]);
    add(new THREE.SphereGeometry(0.13, 16, 16), gold, lHand, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.13, 0.78, 6, 14), cyan, rUpper, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.11, 0.82, 6, 14), cyan, rLower, [0, 0, 0]);
    add(new THREE.SphereGeometry(0.13, 16, 16), gold, rHand, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.24, 0.9, 6, 16), voidMat, lHip, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.18, 0.95, 6, 16), voidMat, lKnee, [0, 0, 0]);
    add(new THREE.BoxGeometry(0.32, 0.18, 0.54), gold, lFoot, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.24, 0.9, 6, 16), voidMat, rHip, [0, 0, 0]);
    add(new THREE.CapsuleGeometry(0.18, 0.95, 6, 16), voidMat, rKnee, [0, 0, 0]);
    add(new THREE.BoxGeometry(0.32, 0.18, 0.54), gold, rFoot, [0, 0, 0]);

    root.scale.setScalar(2.15);
    return { root, pelvis, spine, chest, neck, head, lUpper, lLower, rUpper, rLower, lHip, lKnee, rHip, rKnee };
  }, []);

  const handleDown = (event: { stopPropagation: () => void; clientX: number }) => {
    event.stopPropagation();
    drag.current = {
      active: true,
      lastX: event.clientX,
      rotation: rig.root.rotation.y,
    };
  };

  const handleMove = (event: { stopPropagation: () => void; clientX: number }) => {
    if (!drag.current.active) return;
    event.stopPropagation();
    drag.current.rotation += (event.clientX - drag.current.lastX) * 0.012;
    drag.current.lastX = event.clientX;
  };

  const handleUp = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    drag.current.active = false;
  };

  useFrame((state) => {
    if (reduced) return;
    const { root, pelvis, spine, chest, neck, head, lUpper, lLower, rUpper, rLower, lHip, lKnee, rHip, rKnee } = rig;
    const t = state.clock.elapsedTime;
    root.position.y = Math.sin(t * 0.85) * 0.14;
    root.rotation.y = drag.current.active
      ? drag.current.rotation
      : Math.sin(t * 0.32) * 0.1;
    pelvis.rotation.x = Math.sin(t * 1.15) * 0.018;
    spine.rotation.x = Math.sin(t * 1.35) * 0.045;
    neck.rotation.x = Math.sin(t * 1.6) * 0.025;
    head.rotation.y = Math.sin(t * 0.72) * 0.24;
    head.rotation.x = Math.sin(t * 0.9) * 0.05;
    lUpper.rotation.z = Math.sin(t * 1.05) * 0.22;
    lLower.rotation.x = Math.sin(t * 1.05 + 0.5) * 0.08;
    rUpper.rotation.z = -Math.sin(t * 1.05) * 0.22;
    rLower.rotation.x = Math.sin(t * 1.05 + 1.4) * 0.08;
    lHip.rotation.x = Math.sin(t * 1.2 + 0.8) * 0.045;
    lKnee.rotation.x = Math.sin(t * 1.2 + 0.8) * 0.06;
    rHip.rotation.x = Math.sin(t * 1.2 + 2.2) * 0.045;
    rKnee.rotation.x = Math.sin(t * 1.2 + 2.2) * 0.06;
    void chest;
  });

  return (
    <primitive
      object={rig.root}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerLeave={handleUp}
    />
  );
}
