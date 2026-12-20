"use client";

export default function Loading({ show }: { show: boolean }) {
  return (
    <div className={show ? "loading" : "loading is-hidden"} aria-hidden={!show}>
      <div className="loading__star" />
      <div className="loading__label">Menyiapkan bintang...</div>
    </div>
  );
}
