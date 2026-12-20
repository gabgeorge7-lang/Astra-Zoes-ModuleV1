import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Scene 1 / Transisi ke Universe",
  description:
    "Scene 1 Astra Zoes: satu titik cahaya menyala, kamera masuk ke alam semesta, bintang menyebar, dan satu jatuh cahaya melintas.",
};

export default function Scene1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}