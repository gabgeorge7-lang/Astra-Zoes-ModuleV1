import type { Metadata } from "next";

import "@/scene2-copy/app/globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Bintang Kehidupan",
  description:
    "Mengenal Astra Zoes, tempat melepaskan beban dan membiarkan cahaya kembali bersinar.",
};

export default function Scene2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}