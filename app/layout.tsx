import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Astra Zoes - Bintang Kehidupan",
  description:
    "Astra Zoes - Bintang Kehidupan. Eksplorasi 3D tentang beban, pelepasan, dan cahaya yang harus bersinar lagi.",
  openGraph: {
    title: "Astra Zoes - Bintang Kehidupan",
    description:
      "Satu scene 3D interaktif tentang Astra Zoes: nebula, kamera melayang, dan cerita yang muncul per baris saat scroll.",
    type: "website",
    siteName: "Astra Zoes",
  },
  metadataBase: new URL("https://gabgeorge7-lang.github.io/Astra-Zoes-ModuleV1"),
};

export const viewport: Viewport = {
  themeColor: "#030308",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <style>{`.line-reveal__inner{opacity:1;transform:none}`}</style>
        </noscript>
      </head>
      <body className="bg-ink text-mist antialiased">{children}</body>
    </html>
  );
}
