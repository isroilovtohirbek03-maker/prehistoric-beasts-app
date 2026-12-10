import { BeastDefinition } from '../types/game';

const portraitCache = new Map<string, string>();

function seededRandom(seed: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawCreatureSilhouette(
  ctx: CanvasRenderingContext2D,
  type: BeastDefinition['silhouetteType'],
  w: number,
  h: number,
  accent: string
) {
  ctx.save();
  ctx.translate(w * 0.5, h * 0.54);
  const scale = Math.min(w, h) / 400;
  ctx.scale(scale, scale);

  const drawHornOrCrest = () => {
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.9;
  };

  ctx.beginPath();
  switch (type) {
    case 'bigcat':
    case 'sabertooth':
    case 'lion': {
      // Majestic feline head & shoulders profile
      ctx.moveTo(-135, 165);
      ctx.quadraticCurveTo(-115, 45, -72, -18);
      ctx.quadraticCurveTo(-78, -68, -56, -108); // left ear
      ctx.lineTo(-34, -82);
      ctx.quadraticCurveTo(0, -96, 34, -82);
      ctx.lineTo(56, -108); // right ear
      ctx.quadraticCurveTo(78, -68, 72, -18);
      ctx.quadraticCurveTo(118, 42, 138, 165);
      ctx.closePath();
      break;
    }
    case 'rhino': {
      // Heavy armored horn & ridge profile
      ctx.moveTo(-140, 165);
      ctx.quadraticCurveTo(-115, 30, -58, -32);
      ctx.quadraticCurveTo(-24, -78, 35, -70);
      ctx.quadraticCurveTo(78, -62, 108, -22);
      ctx.quadraticCurveTo(132, -88, 148, -118); // front horn
      ctx.quadraticCurveTo(140, -44, 128, 12);
      ctx.quadraticCurveTo(136, 48, 105, 86);
      ctx.lineTo(112, 165);
      ctx.closePath();
      break;
    }
    case 'gorilla':
    case 'bear':
    case 'panda':
    case 'sloth': {
      // Powerful broad-shouldered silhouette
      ctx.moveTo(-150, 165);
      ctx.bezierCurveTo(-140, 35, -105, -20, -68, -42);
      ctx.bezierCurveTo(-65, -105, -25, -130, 0, -130);
      ctx.bezierCurveTo(25, -130, 65, -105, 68, -42);
      ctx.bezierCurveTo(105, -20, 140, 35, 150, 165);
      ctx.closePath();
      break;
    }
    case 'whale':
    case 'shark':
    case 'leviathan': {
      // Sweeping deep-sea leviathan curve
      ctx.moveTo(-165, 95);
      ctx.quadraticCurveTo(-75, -12, 0, -52);
      ctx.lineTo(14, -128); // dorsal fin
      ctx.lineTo(44, -48);
      ctx.quadraticCurveTo(125, -26, 165, 25);
      ctx.quadraticCurveTo(112, 72, 22, 76);
      ctx.quadraticCurveTo(-80, 90, -165, 145);
      ctx.closePath();
      break;
    }
    case 'elephant':
    case 'mammoth': {
      ctx.moveTo(-145, 165);
      ctx.quadraticCurveTo(-125, 10, -76, -42);
      ctx.quadraticCurveTo(-85, -112, 0, -124);
      ctx.quadraticCurveTo(85, -112, 76, -42);
      ctx.quadraticCurveTo(108, 16, 122, 92);
      ctx.quadraticCurveTo(64, 58, 36, 124);
      ctx.quadraticCurveTo(12, 158, -14, 128);
      ctx.quadraticCurveTo(-18, 70, -12, 165);
      ctx.closePath();
      break;
    }
    case 'trex':
    case 'spino':
    case 'raptor': {
      // Ferocious theropod profile with serrated ridge
      ctx.moveTo(-145, 165);
      ctx.quadraticCurveTo(-105, 45, -45, -18);
      ctx.quadraticCurveTo(-24, -88, 22, -112);
      ctx.lineTo(124, -92); // upper jaw
      ctx.lineTo(118, -56);
      ctx.lineTo(52, -52);
      ctx.lineTo(106, -24); // lower jaw
      ctx.lineTo(95, -4);
      ctx.quadraticCurveTo(28, 18, 26, 78);
      ctx.lineTo(45, 165);
      ctx.closePath();
      break;
    }
    case 'brachio':
    case 'elk':
    case 'moa': {
      // Towering graceful neck & crowned head
      ctx.moveTo(-120, 165);
      ctx.quadraticCurveTo(-78, 42, -32, -38);
      ctx.quadraticCurveTo(-14, -108, 12, -138);
      ctx.quadraticCurveTo(56, -148, 86, -120);
      ctx.quadraticCurveTo(46, -98, 22, -62);
      ctx.quadraticCurveTo(32, 48, 84, 165);
      ctx.closePath();
      break;
    }
    case 'ankylo':
    case 'stego':
    case 'triceratops': {
      // Spiked prehistoric armor crest
      ctx.moveTo(-155, 165);
      ctx.quadraticCurveTo(-128, 24, -66, -30);
      ctx.lineTo(-42, -98);
      ctx.lineTo(-10, -76);
      ctx.lineTo(14, -124);
      ctx.lineTo(42, -82);
      ctx.lineTo(78, -108);
      ctx.quadraticCurveTo(108, -22, 145, 58);
      ctx.lineTo(122, 165);
      ctx.closePath();
      break;
    }
    case 'phoenix':
    case 'dragon':
    case 'griffin':
    case 'pegasus':
    case 'ptero':
    case 'dodo':
    default: {
      // Spread celestial / winged apex silhouette
      ctx.moveTo(0, 165);
      ctx.lineTo(-42, 68);
      ctx.bezierCurveTo(-115, 22, -172, -46, -175, -128);
      ctx.quadraticCurveTo(-98, -76, -40, -44);
      ctx.quadraticCurveTo(-22, -108, 0, -126);
      ctx.quadraticCurveTo(22, -108, 40, -44);
      ctx.quadraticCurveTo(98, -76, 175, -128);
      ctx.bezierCurveTo(172, -46, 115, 22, 42, 68);
      ctx.closePath();
      break;
    }
  }

  // Deep obsidian textured body fill
  const bodyGrad = ctx.createLinearGradient(-120, -130, 120, 160);
  bodyGrad.addColorStop(0, '#242228');
  bodyGrad.addColorStop(0.5, '#121319');
  bodyGrad.addColorStop(1, '#07080b');
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Volumetric golden/accent rim stroke
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = accent;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 18;
  ctx.stroke();

  // Inner anatomical linework / armor contour
  ctx.shadowBlur = 0;
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#FCE38A';
  ctx.stroke();

  // Piercing glowing eyes
  drawHornOrCrest();
  const eyePositions: [number, number][] =
    type === 'trex' || type === 'spino' || type === 'raptor' || type === 'rhino'
      ? [[46, -78]]
      : type === 'brachio' || type === 'elk' || type === 'moa'
      ? [[38, -120]]
      : [
          [-20, -52],
          [20, -52],
        ];

  for (const [ex, ey] of eyePositions) {
    ctx.beginPath();
    ctx.ellipse(ex, ey, 6.5, 3.2, ex < 0 ? 0.18 : -0.18, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16;
    ctx.fill();
  }

  ctx.restore();
}

export function getBeastArtUrl(beast: BeastDefinition): string {
  if (beast.imageUrl) return beast.imageUrl;
  const cached = portraitCache.get(beast.id);
  if (cached) return cached;

  const w = 520;
  const h = 390;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const [primary, secondary, accent] = beast.palette;
  const rand = seededRandom(beast.id);

  // 1. Deep obsidian studio atmosphere
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.35, 24, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0, primary + '55');
  bg.addColorStop(0.45, secondary);
  bg.addColorStop(1, '#06070a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // 2. Volumetric overhead spotlight beam
  ctx.save();
  const beam = ctx.createLinearGradient(w * 0.5, 0, w * 0.5, h);
  beam.addColorStop(0, accent + '44');
  beam.addColorStop(0.55, primary + '18');
  beam.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(w * 0.34, 0);
  ctx.lineTo(w * 0.66, 0);
  ctx.lineTo(w * 0.92, h);
  ctx.lineTo(w * 0.08, h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 3. Subtle sacred runic arc behind beast
  ctx.save();
  ctx.strokeStyle = accent + '36';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.48, 128, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.48, 148, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 4. Sculpted creature silhouette with studio rim light
  drawCreatureSilhouette(ctx, beast.silhouetteType, w, h, accent);

  // 5. Drifting golden embers / dust motes & mist
  for (let i = 0; i < 42; i++) {
    const px = rand() * w;
    const py = rand() * h;
    const r = 0.7 + rand() * 2.1;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? accent : '#FCE38A';
    ctx.globalAlpha = 0.18 + rand() * 0.55;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 6. Bottom ground mist vignette
  const mist = ctx.createLinearGradient(0, h * 0.58, 0, h);
  mist.addColorStop(0, 'rgba(6, 7, 10, 0)');
  mist.addColorStop(1, 'rgba(6, 7, 10, 0.92)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, h * 0.58, w, h * 0.42);

  const dataUrl = canvas.toDataURL('image/webp', 0.92);
  portraitCache.set(beast.id, dataUrl);
  return dataUrl;
}
