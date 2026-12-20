import * as THREE from "three";

function makeCanvas(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  draw(context);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function makeDotTexture() {
  if (typeof document === "undefined") return new THREE.Texture();

  return makeCanvas(64, 64, (context) => {
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.18, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.45, "rgba(255,255,255,0.34)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
  });
}

export function makeHaloTexture() {
  if (typeof document === "undefined") return new THREE.Texture();

  return makeCanvas(128, 128, (context) => {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255,250,235,1)");
    gradient.addColorStop(0.1, "rgba(255,210,122,0.95)");
    gradient.addColorStop(0.28, "rgba(255,180,120,0.42)");
    gradient.addColorStop(0.5, "rgba(159,216,255,0.16)");
    gradient.addColorStop(0.75, "rgba(91,63,166,0.06)");
    gradient.addColorStop(1, "rgba(3,3,8,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  });
}

export function makeTrailTexture() {
  if (typeof document === "undefined") return new THREE.Texture();

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 32;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  const streak = context.createLinearGradient(0, 0, 128, 0);
  streak.addColorStop(0, "rgba(255,210,122,0)");
  streak.addColorStop(0.42, "rgba(159,216,255,0.07)");
  streak.addColorStop(0.76, "rgba(255,210,122,0.5)");
  streak.addColorStop(0.92, "rgba(255,244,214,0.95)");
  streak.addColorStop(1, "rgba(255,255,255,1)");
  context.fillStyle = streak;
  context.fillRect(0, 0, 128, 32);

  const head = context.createRadialGradient(122, 16, 0, 122, 16, 18);
  head.addColorStop(0, "rgba(255,255,255,1)");
  head.addColorStop(0.34, "rgba(255,244,214,0.82)");
  head.addColorStop(1, "rgba(255,210,122,0)");
  context.fillStyle = head;
  context.fillRect(104, 0, 24, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}