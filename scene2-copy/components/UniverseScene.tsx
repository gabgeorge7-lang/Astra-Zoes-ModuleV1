"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useRef, useState } from "react";

import Lighting from "./Lighting";
import Scene2Backdrop from "./scene2/Scene2Backdrop";
import Scene2Camera from "./scene2/Scene2Camera";
import Scene2Nebula from "./scene2/Scene2Nebula";
import Starfield from "./Starfield";

export default function UniverseScene() {
  const [mobile, setMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    let frame = 0;
    const resize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="universe-canvas">
      <Canvas
        camera={{ position: [0, 1.8, 7], fov: 42 }}
        dpr={mobile ? [1, 1.75] : [1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#030308"]} />
        <fog attach="fog" args={["#030308", 12, 30]} />
        <Lighting />
        <Starfield count={mobile ? 1400 : 3500} />
        <Scene2Backdrop />
        <Scene2Nebula count={mobile ? 450 : 800} />
        <Scene2Camera />
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.65}
            luminanceSmoothing={0.2}
            height={320}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}