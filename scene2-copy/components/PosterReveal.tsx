"use client";

import { useEffect, useRef } from "react";

type PosterRevealProps = {
  src: string;
  mobileSrc: string;
  alt: string;
  caption: string;
  meta: string;
};

export default function PosterReveal({
  src,
  mobileSrc,
  alt,
  caption,
  meta,
}: PosterRevealProps) {
  const revealRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = revealRef.current;
    const frame = frameRef.current;
    const image = imageRef.current;
    const veil = veilRef.current;
    const caption = captionRef.current;

    if (!root || !frame || !image || !veil || !caption) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = (p: number) => {
      const wipe = Math.min(1, p * 1.35);
      const inset = Math.round((1 - wipe) * 100);
      const captionP = Math.min(1, Math.max(0, (p - 0.55) / 0.45));
      const drift = 1 - p;

      frame.style.opacity = String(0.45 + p * 0.55);
      frame.style.transform = `translate3d(0, ${drift * 22}px, 0) scale(${1.025 - p * 0.025})`;
      frame.style.clipPath = `inset(0 ${inset}% 0 0)`;

      image.style.opacity = String(Math.min(1, p * 1.25));
      image.style.transform = `scale(${1.08 - p * 0.08}) translate3d(0, ${drift * 18}px, 0)`;
      image.style.clipPath = `inset(0 ${inset}% 0 0)`;

      veil.style.opacity = String(0.2 + p * 0.55);

      caption.style.opacity = String(captionP);
      caption.style.transform = `translate3d(0, ${(1 - captionP) * 22}px, 0)`;
    };

    if (reduce.matches) {
      apply(1);
      return;
    }

    let frameId = 0;

    const update = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.95;
      const end = vh * 0.15;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      apply(p);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={revealRef} className="poster-reveal">
      <div ref={frameRef} className="poster-reveal__frame">
        <div ref={veilRef} className="poster-reveal__veil" aria-hidden="true" />
        <picture>
          <source media="(max-width: 720px)" srcSet={mobileSrc} type="image/webp" />
          <img
            ref={imageRef}
            className="poster-reveal__img"
            src={src}
            alt={alt}
            width={1920}
            height={1080}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div ref={captionRef} className="poster-reveal__caption">
        <p className="poster-reveal__meta">{meta}</p>
        <p className="poster-reveal__title">{caption}</p>
      </div>
    </div>
  );
}