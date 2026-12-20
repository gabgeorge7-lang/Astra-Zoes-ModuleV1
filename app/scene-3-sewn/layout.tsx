import type { Metadata } from "next";

import "@/scene2-copy/app/globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Neural Atlas (Sewn Scroll)",
  description:
    "Versi sewn scroll dari Scene 2 ke Neural Atlas: Scene 2 dan scene Neural Atlas mengalir dalam satu scroll.",
};

export default function Scene3SewnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}