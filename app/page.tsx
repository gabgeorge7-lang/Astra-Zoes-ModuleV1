import type { Metadata } from "next";

import Scene1View from "@/components/scene1/Scene1View";
import "@/app/scene1/globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Scene 1 / Transisi ke Universe",
  description:
    "Scene 1 Astra Zoes: satu titik cahaya menyala, kamera masuk ke alam semesta, bintang menyebar, dan satu jatuh cahaya melintas.",
};

export default function HomePage() {
  return <Scene1View />;
}