import * as THREE from 'three';

export interface AlpProceduralMaps {
  titaniumRoughness: THREE.CanvasTexture;
  titaniumBump: THREE.CanvasTexture;
  goldRoughness: THREE.CanvasTexture;
  goldBump: THREE.CanvasTexture;
  coinFaceColor: THREE.CanvasTexture;
  softGlowSprite: THREE.CanvasTexture;
  beamGradient: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates zero-404 procedural PBR maps (brushed titanium micro-grain, liquid-gold bevels,
 * sculpted ALP coin face, volumetric shaft gradient, and glow sprite) with proper color spaces.
 */
export function createAlpProceduralMaps(maxAnisotropy = 4): AlpProceduralMaps {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));

  // 1. Brushed Black Titanium Micro-Weave (Roughness + Bump in linear space)
  const tiRoughCanvas = document.createElement('canvas');
  tiRoughCanvas.width = 256;
  tiRoughCanvas.height = 256;
  const tiRCtx = tiRoughCanvas.getContext('2d')!;
  tiRCtx.fillStyle = '#5c5c5c';
  tiRCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const streak = 72 + Math.floor(Math.sin(y * 0.73) * 18 + Math.random() * 28);
    tiRCtx.fillStyle = `rgb(${streak},${streak},${streak})`;
    tiRCtx.fillRect(0, y, 256, 1);
  }
  // Subtle machined panel seams
  tiRCtx.strokeStyle = 'rgba(220,220,220,0.28)';
  tiRCtx.lineWidth = 1.5;
  for (let i = 32; i < 256; i += 64) {
    tiRCtx.beginPath();
    tiRCtx.moveTo(0, i);
    tiRCtx.lineTo(256, i);
    tiRCtx.stroke();
  }
  const titaniumRoughness = new THREE.CanvasTexture(tiRoughCanvas);
  titaniumRoughness.wrapS = THREE.RepeatWrapping;
  titaniumRoughness.wrapT = THREE.RepeatWrapping;
  titaniumRoughness.repeat.set(2, 2);
  titaniumRoughness.anisotropy = aniso;

  const tiBumpCanvas = document.createElement('canvas');
  tiBumpCanvas.width = 256;
  tiBumpCanvas.height = 256;
  const tiBCtx = tiBumpCanvas.getContext('2d')!;
  tiBCtx.fillStyle = '#808080';
  tiBCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 118 + Math.floor(Math.random() * 22);
    tiBCtx.fillStyle = `rgb(${v},${v},${v})`;
    tiBCtx.fillRect(0, y, 256, 1);
  }
  tiBCtx.strokeStyle = '#383838';
  tiBCtx.lineWidth = 2;
  for (let x = 0; x < 256; x += 64) {
    for (let y = 0; y < 256; y += 64) {
      tiBCtx.strokeRect(x + 2, y + 2, 60, 60);
    }
  }
  const titaniumBump = new THREE.CanvasTexture(tiBumpCanvas);
  titaniumBump.wrapS = THREE.RepeatWrapping;
  titaniumBump.wrapT = THREE.RepeatWrapping;
  titaniumBump.repeat.set(2, 2);
  titaniumBump.anisotropy = aniso;

  // 2. 24k Liquid-Gold Brushed & Engraved Filigree Maps
  const goldRCanvas = document.createElement('canvas');
  goldRCanvas.width = 256;
  goldRCanvas.height = 256;
  const gRCtx = goldRCanvas.getContext('2d')!;
  gRCtx.fillStyle = '#242424';
  gRCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 28 + Math.floor(Math.random() * 24);
    gRCtx.fillStyle = `rgb(${v},${v},${v})`;
    gRCtx.fillRect(0, y, 256, 1);
  }
  const goldRoughness = new THREE.CanvasTexture(goldRCanvas);
  goldRoughness.wrapS = THREE.RepeatWrapping;
  goldRoughness.wrapT = THREE.RepeatWrapping;
  goldRoughness.anisotropy = aniso;

  const goldBCanvas = document.createElement('canvas');
  goldBCanvas.width = 256;
  goldBCanvas.height = 256;
  const gBCtx = goldBCanvas.getContext('2d')!;
  gBCtx.fillStyle = '#808080';
  gBCtx.fillRect(0, 0, 256, 256);
  gBCtx.strokeStyle = '#a8a8a8';
  gBCtx.lineWidth = 1.5;
  for (let i = -256; i < 512; i += 32) {
    gBCtx.beginPath();
    gBCtx.moveTo(i, 0);
    gBCtx.lineTo(i + 256, 256);
    gBCtx.stroke();
  }
  const goldBump = new THREE.CanvasTexture(goldBCanvas);
  goldBump.wrapS = THREE.RepeatWrapping;
  goldBump.wrapT = THREE.RepeatWrapping;
  goldBump.anisotropy = aniso;

  // 3. Sculpted 3D ALP Coin Face Color Texture (SRGBColorSpace)
  const coinCanvas = document.createElement('canvas');
  coinCanvas.width = 256;
  coinCanvas.height = 256;
  const cCtx = coinCanvas.getContext('2d')!;
  const rimGrad = cCtx.createLinearGradient(0, 0, 256, 256);
  rimGrad.addColorStop(0, '#FFF2B2');
  rimGrad.addColorStop(0.5, '#F5B041');
  rimGrad.addColorStop(1, '#9E6E16');
  cCtx.fillStyle = rimGrad;
  cCtx.fillRect(0, 0, 256, 256);

  cCtx.beginPath();
  cCtx.arc(128, 128, 96, 0, Math.PI * 2);
  cCtx.fillStyle = '#0D1017';
  cCtx.fill();
  cCtx.lineWidth = 6;
  cCtx.strokeStyle = '#00E5FF';
  cCtx.stroke();

  // "A" Emblem inside coin
  cCtx.fillStyle = '#FCE38A';
  cCtx.beginPath();
  cCtx.moveTo(128, 62);
  cCtx.lineTo(182, 184);
  cCtx.lineTo(154, 184);
  cCtx.lineTo(143, 158);
  cCtx.lineTo(113, 158);
  cCtx.lineTo(102, 184);
  cCtx.lineTo(74, 184);
  cCtx.closePath();
  cCtx.fill();

  cCtx.fillStyle = '#0D1017';
  cCtx.beginPath();
  cCtx.moveTo(128, 98);
  cCtx.lineTo(117, 134);
  cCtx.lineTo(139, 134);
  cCtx.closePath();
  cCtx.fill();

  const coinFaceColor = new THREE.CanvasTexture(coinCanvas);
  coinFaceColor.colorSpace = THREE.SRGBColorSpace;
  coinFaceColor.anisotropy = aniso;

  // 4. Soft Ember / Dust Glow Sprite
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 64;
  glowCanvas.height = 64;
  const gCtx = glowCanvas.getContext('2d')!;
  const rad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  rad.addColorStop(0, 'rgba(255, 248, 210, 1)');
  rad.addColorStop(0.3, 'rgba(245, 176, 65, 0.78)');
  rad.addColorStop(0.7, 'rgba(0, 210, 211, 0.25)');
  rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  gCtx.fillStyle = rad;
  gCtx.fillRect(0, 0, 64, 64);
  const softGlowSprite = new THREE.CanvasTexture(glowCanvas);
  softGlowSprite.colorSpace = THREE.SRGBColorSpace;

  // 5. Volumetric Spotlight Shaft Vertical Gradient
  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 64;
  beamCanvas.height = 256;
  const bCtx = beamCanvas.getContext('2d')!;
  const vGrad = bCtx.createLinearGradient(0, 0, 0, 256);
  vGrad.addColorStop(0, 'rgba(255, 244, 200, 0.85)');
  vGrad.addColorStop(0.45, 'rgba(0, 229, 255, 0.32)');
  vGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  bCtx.fillStyle = vGrad;
  bCtx.fillRect(0, 0, 64, 256);
  const beamGradient = new THREE.CanvasTexture(beamCanvas);
  beamGradient.colorSpace = THREE.SRGBColorSpace;

  return {
    titaniumRoughness,
    titaniumBump,
    goldRoughness,
    goldBump,
    coinFaceColor,
    softGlowSprite,
    beamGradient,
    dispose: () => {
      titaniumRoughness.dispose();
      titaniumBump.dispose();
      goldRoughness.dispose();
      goldBump.dispose();
      coinFaceColor.dispose();
      softGlowSprite.dispose();
      beamGradient.dispose();
    },
  };
}
