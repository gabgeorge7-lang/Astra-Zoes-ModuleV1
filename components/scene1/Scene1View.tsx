"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { withBasePath } from "@/lib/base-path";
import { useReducedMotion } from "@/lib/useReducedMotion";

const Scene1Canvas = dynamic(() => import("./Scene1Canvas"), {
  ssr: false,
  loading: () => <div className="scene1__fallback" aria-hidden="true" />,
});

const INTRO_SECONDS = 3.8;
const COPY_AT = 3.15;

export default function Scene1View() {
  const reduced = useReducedMotion();
  const [startTime, setStartTime] = useState<number | null>(null);
  const [copyVisible, setCopyVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setStartTime(performance.now());
      setCopyVisible(true);
      return;
    }

    const start = performance.now();
    setStartTime(start);
    document.documentElement.classList.add("scene1-locked");

    let frame = 0;
    let copyDone = false;

    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;

      if (!copyDone && elapsed >= COPY_AT) {
        copyDone = true;
        setCopyVisible(true);
      }

      if (elapsed >= INTRO_SECONDS) {
        document.documentElement.classList.remove("scene1-locked");
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("scene1-locked");
    };
  }, [reduced]);

  return (
    <main className="scene1">
      <div className="scene1__stage">
        <div className="scene1__canvas">
          {startTime !== null && (
            <Scene1Canvas startTime={startTime} reduced={reduced} />
          )}
        </div>

        <div className="scene1__scrim" aria-hidden="true" />

        <div className="scene1__overlay">
          <header className="scene1__top">
            <a
              className="scene1__brand"
              href={withBasePath("/")}
              aria-label="Astra Zoes, beranda"
            >
              <span className="scene1__brand-name">Astra Zoes</span>
              <span className="scene1__brand-sub">Bintang Kehidupan</span>
            </a>
            <span className="scene1__index">Scene 01 / Transisi</span>
          </header>

          <div className={`scene1__copy${copyVisible ? " is-visible" : ""}`}>
            <p className="scene1__eyebrow">Sebelum cahaya</p>
            <h1 className="scene1__title">
              Satu titik.
              <br />
              Seluruh <em>semesta</em>.
            </h1>
            <p className="scene1__subtitle">
              Satu cahaya kecil menyala di tengah. Lalu kosong berputar,
              bintang menyebar, dan semesta mulai bernama.
            </p>
            <div className="scene1__actions">
              <a className="scene1__scroll-hint" href="#scene1-end">
                Lanjut dengan scroll
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <footer className="scene1__bottom">
            <span>Intro ± 4 detik</span>
            <span className="scene1__bottom-right">
              <span className="scene1__bottom-dot" aria-hidden="true" />
              <span>Masuk ke alam semesta</span>
            </span>
          </footer>
        </div>
      </div>

      <section id="scene1-end" className="scene1__end">
        <div className="scene1__end-inner">
          <p className="scene1__eyebrow">Scene 01 / Selesai</p>
          <h2 className="scene1__end-title">
            Semesta tidak dimulai dengan <em>senyap</em>.
          </h2>
          <p className="scene1__end-copy">
            Satu titik cahaya telah menjadi ruang yang luas. Di Astra Zoes,
            kita belajar bahwa hal yang tampak redup bisa mulai bernada
            kembali.
          </p>
          <div className="scene1__end-actions">
            <a className="scene1__cta" href={withBasePath("/scene2")}>
              Lanjut ke Scene 2
              <span aria-hidden="true">→</span>
            </a>
            <a className="scene1__text-link" href={withBasePath("/")}>
              Ulangi transisi
            </a>
          </div>
          <p className="scene1__end-meta">Astra Zoes · Bintang Kehidupan</p>
        </div>
      </section>

      <noscript>
        <style>{`
          .scene1__copy {
            opacity: 1 !important;
            transform: none !important;
          }
          .scene1__canvas {
            background: radial-gradient(circle at 50% 48%, #2a1f5c, #030308 60%);
          }
        `}</style>
      </noscript>
    </main>
  );
}