import { withBasePath } from "@/lib/base-path";

export const content = {
  site: {
    brand: "Astra Zoes",
    tagline: "Bintang Kehidupan",
    description:
      "Penguatan mental, pembukaan potensi, dan pendampingan perubahan yang lembut.",
  },
  scene2: {
    eyebrow: "Tentang",
    title: "Astra Zoes - Bintang Kehidupan",
    lines: [
      "Di balik setiap beban yang kau pikul,",
      "ada cahaya yang belum sempat bersinar.",
      "Astra Zoes hadir untuk menemanimu",
      "melepaskan kebiasaan yang menahan langkah,",
      "meringankan beban yang terlalu lama kau bawa,",
      "dan membantumu bangkit kembali.",
      "Karena setiap bintang pernah redup.",
      "Dan setiap bintang berhak bersinar lagi.",
    ],
    poster: {
      src: withBasePath("/scene2/poster.webp"),
      alt: "Poster lanskap sinematik Astra Zoes dengan latar gelap dan pencahayaan berkontras",
      caption: "Astra Zoes - Bintang Kehidupan",
      meta: "Scene 02 / Poster",
    },
    posterMobile: {
      src: withBasePath("/scene2/poster-mobile.webp"),
      alt: "Poster mobile Astra Zoes dengan tampilan vertikal sinematik",
      caption: "Astra Zoes - Bintang Kehidupan",
      meta: "Scene 02 / Poster",
    },
  },
} as const;