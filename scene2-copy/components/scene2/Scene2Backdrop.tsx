"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export default function Scene2Backdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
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
            vec2 p = (uv - 0.5) * vec2(14.0, 9.0);
            float t = uTime * 0.012;
            float n = fbm(p + vec2(t, -t * 0.7));
            float n2 = fbm(p * 2.1 - vec2(t * 1.4, t * 0.5));

            vec3 deep = vec3(0.004, 0.007, 0.030);
            vec3 blue = vec3(0.030, 0.060, 0.220);
            vec3 purple = vec3(0.180, 0.100, 0.550);
            vec3 gold = vec3(1.0, 0.80, 0.50);

            vec3 color = mix(deep, blue, smoothstep(0.25, 0.75, n));
            color = mix(color, purple, smoothstep(0.45, 0.90, n2) * 0.9);

            float haze = fbm(p * 0.65 - vec2(t * 0.6, t * 0.3));
            color *= mix(0.35, 1.0, smoothstep(0.25, 0.85, haze));

            float glow = exp(-length((uv - vec2(0.50, 0.45)) * vec2(1.0, 0.9)) * 2.6);
            color += gold * glow * 0.16;

            float band = smoothstep(0.48, 0.52, sin((uv.y - 0.5) * 9.0 + n * 4.0 + t * 2.0));
            color += vec3(0.30, 0.20, 0.60) * band * 0.05;

            float vignette = smoothstep(1.0, 0.42, length((uv - 0.5) * vec2(1.0, 0.9)));
            color *= mix(0.45, 1.0, vignette);

            gl_FragColor = vec4(color, 1.0);
          }
        `,
        side: THREE.DoubleSide,
        depthWrite: false,
        depthTest: true,
      }),
    [],
  );

  useFrame((state) => {
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh position={[0, 0, -45]}>
      <planeGeometry args={[140, 90]} />
      <primitive object={material} attach="material" ref={materialRef} />
    </mesh>
  );
}