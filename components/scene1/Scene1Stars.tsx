"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { makeDotTexture } from "./textures";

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

export default function Scene1Stars({
  startTime,
  reduced,
  count,
}: {
  startTime: number;
  reduced: boolean;
  count: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const data = useMemo(() => {
    const random = mulberry32(0x51ce1);
    const positions = new Float32Array(count * 3);
    const dirs = new Float32Array(count * 3);
    const starts = new Float32Array(count);
    const ends = new Float32Array(count);
    const delays = new Float32Array(count);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#f4f1ff"),
      new THREE.Color("#9fd8ff"),
      new THREE.Color("#8b6cff"),
      new THREE.Color("#6f4bd8"),
      new THREE.Color("#ffd27a"),
    ];

    for (let i = 0; i < count; i += 1) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const sinPhi = Math.sin(phi);

      const x = sinPhi * Math.cos(theta);
      const y = Math.cos(phi) * 0.72;
      const z = sinPhi * Math.sin(theta);
      const length = Math.hypot(x, y, z) || 1;

      dirs[i * 3] = x / length;
      dirs[i * 3 + 1] = y / length;
      dirs[i * 3 + 2] = z / length;

      const start = 2.5 + random() * 4.5;
      starts[i] = start;
      ends[i] = 24 + Math.pow(random(), 0.7) * 32;
      delays[i] = random() * 0.55;

      sizes[i] = 0.65 + Math.pow(random(), 2.4) * 1.9;
      if (random() > 0.992) sizes[i] = 3.6;

      const base = palette[Math.floor(random() * palette.length)];
      const brightness = 0.55 + random() * 0.7;

      colors[i * 3] = base.r * brightness;
      colors[i * 3 + 1] = base.g * brightness;
      colors[i * 3 + 2] = base.b * brightness;

      positions[i * 3] = dirs[i * 3] * start;
      positions[i * 3 + 1] = dirs[i * 3 + 1] * start;
      positions[i * 3 + 2] = dirs[i * 3 + 2] * start;
    }

    return { positions, dirs, starts, ends, delays, sizes, colors };
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uProgress: { value: 0 },
          uPixelRatio: { value: 1 },
          uMap: { value: makeDotTexture() },
        },
        vertexShader: `
          uniform float uProgress;
          uniform float uPixelRatio;

          attribute vec3 aDir;
          attribute float aStart;
          attribute float aEnd;
          attribute float aDelay;
          attribute float aSize;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          float easeOutCubic(float value) {
            return 1.0 - pow(1.0 - value, 3.0);
          }

          void main() {
            float local = clamp(
              (uProgress - aDelay) / max(0.001, 0.95 - aDelay),
              0.0,
              1.0
            );
            local = easeOutCubic(local);

            float radius = mix(aStart, aEnd, local);
            vec3 position = aDir * radius;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aSize * uPixelRatio * (220.0 / max(1.0, -mvPosition.z));

            vColor = aColor;
            float appear = 0.35 + 0.65 * smoothstep(0.0, 0.1, local);
            float fade = mix(0.7, 1.0, smoothstep(0.0, 0.45, uProgress));
            vAlpha = appear * fade;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 texel = texture2D(uMap, gl_PointCoord);
            if (texel.a < 0.01) discard;
            gl_FragColor = vec4(vColor, texel.a * vAlpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: true,
        toneMapped: false,
      }),
    [],
  );

  useFrame(() => {
    if (!materialRef.current) return;

    const elapsed = reduced
      ? 3.6
      : Math.max(0, (performance.now() - startTime) / 1000);
    const progress = reduced ? 1 : Math.min(1, elapsed / 3.8);

    materialRef.current.uniforms.uProgress.value = progress;
    materialRef.current.uniforms.uPixelRatio.value = Math.min(
      window.devicePixelRatio || 1,
      2,
    );
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-aDir" args={[data.dirs, 3]} />
        <bufferAttribute attach="attributes-aStart" args={[data.starts, 1]} />
        <bufferAttribute attach="attributes-aEnd" args={[data.ends, 1]} />
        <bufferAttribute attach="attributes-aDelay" args={[data.delays, 1]} />
        <bufferAttribute attach="attributes-aSize" args={[data.sizes, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[data.colors, 3]} />
      </bufferGeometry>
      <primitive object={material} attach="material" ref={materialRef} />
    </points>
  );
}