"use client";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#f4f1ff" />
      <pointLight position={[0, 2, 3]} intensity={80} distance={18} color="#ffd27a" />
      <pointLight position={[-3, -1, -2]} intensity={40} distance={16} color="#5b3fa6" />
    </>
  );
}
