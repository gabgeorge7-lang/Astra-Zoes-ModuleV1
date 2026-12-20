"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useState } from "react";

import Scene1Camera from "./Scene1Camera";
import Scene1Core from "./Scene1Core";
import Scene1Nebula from "./Scene1Nebula";
import Scene1ShootingStar from "./Scene1ShootingStar";
import Scene1Stars from "./Scene1Stars";

type Scene1CanvasProps = {
  startTime: number;
  reduced: boolean;
};

export default function Scene1Canvas({ startTime, reduced }: Scene1CanvasProps) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const update = () => setMobile(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 1.6, 11], fov: 42 }}
      dpr={mobile ? [1, 1.75] : [1, 2]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#030308"]} />
      <Scene1Camera startTime={startTime} reduced={reduced} />
      <Scene1Core startTime={startTime} reduced={reduced} />
      <Scene1Stars
        startTime={startTime}
        reduced={reduced}
        count={mobile ? 1100 : 2600}
      />
      <Scene1Nebula startTime={startTime} reduced={reduced} mobile={mobile} />
      <Scene1ShootingStar startTime={startTime} reduced={reduced} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.72}
          luminanceSmoothing={0.25}
          height={mobile ? 240 : 420}
        />
      </EffectComposer>
    </Canvas>
  );
}