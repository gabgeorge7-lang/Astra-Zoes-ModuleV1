import type { Metadata } from "next";

import "@/scene2-copy/app/globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Genius Blueprint (Sewn Scroll)",
  description:
    "Versi sewn scroll dari Scene 2 ke Genius Blueprint: Scene 2 dan scene Genius Blueprint mengalir dalam satu scroll.",
};

export default function Scene3SewnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}