"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Lenis from "lenis";

import Loading from "@/scene2-copy/components/Loading";
import CustomCursor from "@/scene2-copy/components/CustomCursor";
import LineReveal from "@/scene2-copy/components/LineReveal";
import PosterReveal from "@/scene2-copy/components/PosterReveal";
import { content } from "@/scene2-copy/content/content";
import { withBasePath } from "@/lib/base-path";

const Universe = dynamic(() => import("@/scene2-copy/components/UniverseScene"), {
  ssr: false,
  loading: () => <div className="universe-fallback" />,
});

type MountStatus = "loading" | "ready" | "error";

function patchAtlasScript(source: string) {
  let code = source;
  code = code.replace(
    "function maxScroll() {",
    "function sewnOffset() {\n      const scene = document.getElementById(\"scene-2\");\n      return scene ? scene.offsetHeight : 0;\n    }\n    function maxScroll() {",
  );
  code = code.replace(
    "return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);",
    "const runway = document.getElementById(\"scene-3-runway\");\n      return Math.max(1, (runway ? runway.offsetHeight : window.innerHeight) - window.innerHeight);",
  );
  code = code.replace(
    "targetScroll = clamp(f, 0, 1) * maxScroll();",
    "targetScroll = sewnOffset() + clamp(f, 0, 1) * maxScroll();",
  );
  code = code.replace(
    "var p = clamp(window.scrollY / maxScroll(), 0, 1);",
    "var p = clamp((window.scrollY - sewnOffset()) / maxScroll(), 0, 1);",
  );
  code = code.replace(
    "p: +clamp(window.scrollY / maxScroll(), 0, 1).toFixed(4),",
    "p: +clamp((window.scrollY - sewnOffset()) / maxScroll(), 0, 1).toFixed(4),",
  );
  return code;
}

export default function Scene3SewnPage() {
  const [loading, setLoading] = useState(true);
  const [mountStatus, setMountStatus] = useState<MountStatus>("loading");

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

      useEffect(() => {
        const scene = document.getElementById("scene-2");
        if (!scene) return;

        const updatePhase = () => {
                  const boundary = scene.offsetHeight;
                  const transitionStart = boundary * 0.82;
                  const raw = Math.min(
                    1,
                    Math.max(0, (window.scrollY - transitionStart) / (boundary - transitionStart)),
                  );
                  const eased = raw * raw * (3 - 2 * raw);

                  document.documentElement.style.setProperty("--scene2-opacity", String(1 - eased));
                  document.documentElement.style.setProperty("--atlas-opacity", String(eased));
                  document.documentElement.dataset.sewnPhase =
                    window.scrollY < transitionStart
                      ? "scene2"
                      : window.scrollY < boundary
                        ? "transition"
                        : "atlas";
                };

        updatePhase();
                window.addEventListener("scroll", updatePhase, { passive: true });
                document.addEventListener("scroll", updatePhase, { passive: true });
                document.documentElement?.addEventListener("scroll", updatePhase, { passive: true });
                window.addEventListener("resize", updatePhase);
                window.addEventListener("load", updatePhase);

                return () => {
                  window.removeEventListener("scroll", updatePhase);
                  document.removeEventListener("scroll", updatePhase);
                  document.documentElement?.removeEventListener("scroll", updatePhase);
                  window.removeEventListener("resize", updatePhase);
                  window.removeEventListener("load", updatePhase);
                };
      }, []);

      useEffect(() => {
        let cancelled = false;
        let cleanup: (() => void) | null = null;

        async function mountScene3() {
          try {
        const response = await fetch(withBasePath("/scene-3.html"), { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const doc = new DOMParser().parseFromString(
          await response.text(),
          "text/html",
        );
        if (cancelled) return;

        const host = document.getElementById("scene-3-mount");
        if (!host) return;

        // The host is owned by React. Append the standalone scene instead of
        // replacing innerHTML: that removes the loading node React still tracks
        // and makes the later "ready" update fail with NotFoundError on removeChild.
        const template = document.createElement("template");
        template.innerHTML = doc.body.innerHTML || "";
        template.querySelectorAll("script").forEach((script) => script.remove());

        const appended: Node[] = [];
        while (template.content.firstChild) {
          const node = template.content.firstChild;
          host.appendChild(node);
          appended.push(node);
        }

        const injectedStyles = Array.from(doc.querySelectorAll("style")).map(
          (style) => {
            const el = document.createElement("style");
            el.textContent = style.textContent || "";
            document.head.appendChild(el);
            return el;
          },
        );

        const injectedScripts = Array.from(doc.scripts).map((script) => {
                  const el = document.createElement("script");
                  el.textContent = patchAtlasScript(script.textContent || "");
                  document.body.appendChild(el);
                  return el;
                });

        if (!cancelled) setMountStatus("ready");

        cleanup = () => {
          appended.forEach((node) => node.parentNode?.removeChild(node));
          injectedScripts.forEach((el) => el.remove());
          injectedStyles.forEach((el) => el.remove());
        };
      } catch (error) {
        console.error("Scene 3 sewn mount failed", error);
        if (!cancelled) setMountStatus("error");
      }
    }

    mountScene3();

    return () => {
      cancelled = true;
      cleanup?.();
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

      <div id="scene-3-runway" className="scene-2__runway" aria-hidden="true" />

            <div id="scene-3-mount" aria-live="polite">
        {mountStatus === "loading" ? (
          <div className="sewn-loading">Memuat Genius Blueprint…</div>
        ) : null}
        {mountStatus === "error" ? (
          <div className="sewn-error">
            Gagal memuat Genius Blueprint. Coba muat ulang.
          </div>
        ) : null}
      </div>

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