"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Lenis from "lenis";

import Loading from "../components/Loading";
import CustomCursor from "../components/CustomCursor";
import LineReveal from "../components/LineReveal";
import PosterReveal from "../components/PosterReveal";
import { content } from "../content/content";
import { withBasePath } from "@/lib/base-path";

const Universe = dynamic(() => import("../components/UniverseScene"), {
  ssr: false,
  loading: () => <div className="universe-fallback" />,
});

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, duration: 1.15 });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const scene = document.getElementById("scene-2");
    if (!scene) return;

    const lines = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-line]"),
    );

    const updateLines = () => {
      const distance = window.scrollY - scene.offsetTop;
      const total = scene.offsetHeight;
      lines.forEach((line, index) => {
        if (line.dataset.revealed === "true") return;
        const revealAt = (total * (index + 1)) / (lines.length + 1);
        if (distance >= revealAt) {
          line.dataset.revealed = "true";
          line.classList.add("is-visible");
        }
      });
    };

    updateLines();

    let frame = 0;
    const update = () => {
      updateLines();
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-ink text-mist">
      <Loading show={loading} />
      <CustomCursor />

      <header className="site-header">
        <a className="brand" href="#scene-2">
          {content.site.brand}
        </a>
        <span className="brand-sub">{content.site.tagline}</span>
      </header>

      <div className="universe-fixed">
        <Universe />
      </div>

      <section id="scene-2" className="scene scene-2" data-scene="2">
        <div className="scene-2__scrim" aria-hidden="true" />
        <div className="scene-2__layout">
            <div className="scene-2__copy">
              <p className="eyebrow">{content.scene2.eyebrow}</p>
              <h2 className="section-title">{content.scene2.title}</h2>
              <LineReveal lines={content.scene2.lines} />
            </div>
            <div className="scene-2__poster">
              <PosterReveal
                src={content.scene2.poster.src}
                mobileSrc={content.scene2.posterMobile.src}
                alt={content.scene2.poster.alt}
                caption={content.scene2.poster.caption}
                meta={content.scene2.poster.meta}
              />
              <div className="scene-2__versions">
                <a className="scene-2__next" href={withBasePath("/scene-3-separate.html")}>
                  <span>Scene terpisah</span>
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  className="scene-2__next scene-2__next--ghost"
                  href={withBasePath("/scene-3-sewn")}
                >
                  <span>Sewn scroll</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
      </section>

      <div className="scene-2__runway" aria-hidden="true" />

      <div className="scroll-hint">Lanjut dengan scroll</div>
      <noscript>
        <style>{`
          .poster-reveal__frame,
          .poster-reveal__img {
            clip-path: none !important;
            opacity: 1 !important;
          }
          .poster-reveal__caption {
            opacity: 1 !important;
            transform: none !important;
          }
        `}</style>
      </noscript>
    </main>
  );
}