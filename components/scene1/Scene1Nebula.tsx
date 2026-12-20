"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function createNebulaMaterial(opacity: number, tint: string, glow: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: opacity },
      uTint: { value: new THREE.Color(tint) },
      uGlow: { value: glow },
    },
    vertexShader: `
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uTint;
      uniform float uGlow;

      varying vec2 vUv;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 5; i++) {
          value += amplitude * noise(p);
          p = p * 2.03 + vec2(17.1, 9.2);
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = (uv - 0.5) * vec2(16.0, 10.0);
        float t = uTime * 0.08;

        float n = fbm(p + vec2(t, -t * 0.7));
        float n2 = fbm(p * 1.9 - vec2(t * 1.3, t * 0.6) + 7.0);
        float haze = fbm(p * 0.7 + vec2(-t * 0.5, t * 0.3));

        vec3 color = mix(
          vec3(0.006, 0.010, 0.035),
          vec3(0.02, 0.08, 0.26),
          smoothstep(0.2, 0.8, n)
        );
        color = mix(color, uTint * 0.9, smoothstep(0.45, 0.95, n2) * 0.9);
        color *= mix(0.55, 1.15, smoothstep(0.2, 0.9, haze));

        float glow = exp(-length((uv - vec2(0.5, 0.46)) * vec2(1.0, 0.9)) * 2.2);
        color += vec3(1.0, 0.82, 0.55) * glow * uGlow;

        float vignette = 1.0 - smoothstep(0.45, 1.05, length((uv - 0.5) * vec2(1.0, 0.9)));
        color *= mix(0.55, 1.0, vignette);

        float cloud = smoothstep(0.18, 0.85, n * 0.7 + n2 * 0.3);
        gl_FragColor = vec4(color, uOpacity * (0.35 + 0.65 * cloud));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export default function Scene1Nebula({
  startTime,
  reduced,
  mobile,
}: {
  startTime: number;
  reduced: boolean;
  mobile: boolean;
}) {
  const materials = useMemo(
    () => [
      createNebulaMaterial(0, "#6f4bd8", 0.18),
      createNebulaMaterial(0, "#4f8cff", 0.1),
    ],
    [],
  );

  useFrame(() => {
    const elapsed = reduced
      ? 3.6
      : Math.max(0, (performance.now() - startTime) / 1000);

    const first = reduced ? 1 : clamp01((elapsed - 0.9) / 2.6);
    const second = reduced ? 1 : clamp01((elapsed - 1.3) / 2.4);

    materials[0].uniforms.uTime.value = elapsed * 0.045;
    materials[0].uniforms.uOpacity.value = first;
    materials[1].uniforms.uTime.value = elapsed * 0.035;
    materials[1].uniforms.uOpacity.value = second;
  });

  return (
    <group>
      <mesh position={[0, 0, -46]}>
        <planeGeometry args={[170, 110]} />
        <primitive object={materials[0]} attach="material" />
      </mesh>
      {!mobile && (
        <mesh position={[18, -14, -64]} rotation={[0, 0.6, 0.15]}>
          <planeGeometry args={[150, 100]} />
          <primitive object={materials[1]} attach="material" />
        </mesh>
      )}
    </group>
  );
}