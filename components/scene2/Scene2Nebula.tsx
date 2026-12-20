"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.22, "rgba(255,255,255,0.85)");
  gradient.addColorStop(0.55, "rgba(255,255,255,0.22)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function mulberry32(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Scene2Nebula({ count = 900 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const random = mulberry32(0x5a7a1e);
    const position = new Float32Array(count * 3);
    const color = new Float32Array(count * 3);
    const size = new Float32Array(count);

    const palette = [
      new THREE.Color("#8b6cff"),
      new THREE.Color("#6f4bd8"),
      new THREE.Color("#4f8cff"),
      new THREE.Color("#ffcf8a"),
      new THREE.Color("#f4f1ff"),
    ];

    for (let i = 0; i < count; i += 1) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 20 * Math.pow(random(), 0.55);
      const z = -30 + random() * 42;

      position[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 1.8;
      position[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      position[i * 3 + 2] = z;

      const base = palette[Math.floor(random() * palette.length)];
      const brightness = 0.55 + random() * 0.75;
      color[i * 3] = base.r * brightness;
      color[i * 3 + 1] = base.g * brightness;
      color[i * 3 + 2] = base.b * brightness;

      size[i] = 0.6 + Math.pow(random(), 2.4) * 2.8;
      if (random() > 0.995) size[i] = 5 + random() * 3;
    }

    return { positions: position, colors: color, sizes: size };
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: 1 },
          uMap: { value: makeDotTexture() },
        },
        vertexShader: `
          uniform float uTime;
          uniform float uPixelRatio;
          attribute float aSize;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = aColor;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * uPixelRatio * (220.0 / max(1.0, -mvPosition.z));
            gl_Position = projectionMatrix * mvPosition;
            vAlpha = smoothstep(0.0, 1.0, clamp(-mvPosition.z / 55.0, 0.0, 1.0));
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uTime;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 texel = texture2D(uMap, gl_PointCoord);
            if (texel.a < 0.012) discard;
            gl_FragColor = vec4(vColor, texel.a * vAlpha * 0.8);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: true,
      }),
    [],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    group.rotation.y += delta * 0.006;
    group.rotation.x = Math.sin(t * 0.045) * 0.035;
    group.position.x = Math.sin(t * 0.031) * 1.4;
    materialRef.current.uniforms.uTime.value = t;
    materialRef.current.uniforms.uPixelRatio.value =
      typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        </bufferGeometry>
        <primitive object={material} attach="material" ref={materialRef} />
      </points>
    </group>
  );
}