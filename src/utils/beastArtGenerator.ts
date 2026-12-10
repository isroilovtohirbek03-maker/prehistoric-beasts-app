import { useEffect, useState } from 'react';
import { BeastDefinition } from '../types/game';

const portraitCache = new Map<string, string>();
const remotePhotoCache = new Map<string, string>();
const remotePending = new Map<string, Promise<string | null>>();

function buildPollinationsPortraitUrl(beast: BeastDefinition): string {
  const speciesHint = beast.photoPrompt
    ? beast.photoPrompt
    : `${beast.latinName} ${beast.name} in ${beast.habitatNote}, single creature, anatomically accurate, national geographic wildlife photography, dramatic cinematic lighting, 8k photorealistic`;
  let seed = 0;
  for (let i = 0; i < beast.id.length; i++) {
    seed = (seed * 31 + beast.id.charCodeAt(i)) % 99991;
  }
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(
    speciesHint
  )}?width=640&height=480&nologo=true&seed=${seed + 107}`;
}

function preloadVerifiedImage(url: string, timeoutMs = 9000): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(false);
      }
    }, timeoutMs);

    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve(img.naturalWidth > 64 && img.naturalHeight > 64);
      }
    };
    img.onerror = () => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve(false);
      }
    };
    img.src = url;
  });
}

export async function fetchWikimediaWildlifePhoto(wikiTitle: string): Promise<string | null> {
  try {
    const restRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`
    );
    if (restRes.ok) {
      const data = (await restRes.json()) as {
        thumbnail?: { source?: string };
        originalimage?: { source?: string };
      };
      const url = data.thumbnail?.source || data.originalimage?.source || null;
      if (url && !/\.svg($|\?)/i.test(url)) {
        return url;
      }
    }

    const mwRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail|original&pithumbsize=800&format=json&origin=*&titles=${encodeURIComponent(
        wikiTitle
      )}`
    );
    if (mwRes.ok) {
      const mwData = (await mwRes.json()) as {
        query?: {
          pages?: Record<
            string,
            { thumbnail?: { source?: string }; original?: { source?: string } }
          >;
        };
      };
      const pages = mwData.query?.pages ? Object.values(mwData.query.pages) : [];
      const first = pages[0];
      const url = first?.thumbnail?.source || first?.original?.source || null;
      if (url && !/\.svg($|\?)/i.test(url)) {
        return url;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function resolveBeastImageSource(beast: BeastDefinition): Promise<string> {
  if (beast.imageUrl) return beast.imageUrl;
  if (remotePhotoCache.has(beast.id)) return remotePhotoCache.get(beast.id)!;

  if (remotePending.has(beast.id)) {
    const pendingUrl = await remotePending.get(beast.id)!;
    return pendingUrl || getBeastArtUrl(beast);
  }

  const task = (async () => {
    // 1. Prefer verified Wikimedia Commons wildlife photo for real species
    if (beast.wikiTitle) {
      const wikiUrl = await fetchWikimediaWildlifePhoto(beast.wikiTitle);
      if (wikiUrl && (await preloadVerifiedImage(wikiUrl, 5500))) {
        remotePhotoCache.set(beast.id, wikiUrl);
        return wikiUrl;
      }
    }

    // 2. Dynamic photorealistic Pollinations wildlife/fantasy render with pre-verification
    const pollinationsUrl = buildPollinationsPortraitUrl(beast);
    if (await preloadVerifiedImage(pollinationsUrl, 12000)) {
      remotePhotoCache.set(beast.id, pollinationsUrl);
      return pollinationsUrl;
    }

    return null;
  })().finally(() => {
    remotePending.delete(beast.id);
  });

  remotePending.set(beast.id, task);
  const resolved = await task;
  return resolved || getBeastArtUrl(beast);
}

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

function drawBiomeBackdrop(
  ctx: CanvasRenderingContext2D,
  beast: BeastDefinition,
  w: number,
  h: number,
  rand: () => number
) {
  const [primary, secondary, accent] = beast.palette;
  const mood = beast.sceneMood;

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  if (mood === 'savannah' || mood === 'golden_mist' || mood === 'celestial_gold') {
    sky.addColorStop(0, '#5A3A18');
    sky.addColorStop(0.5, '#A16227');
    sky.addColorStop(1, '#26180B');
  } else if (mood === 'deep_ocean' || mood === 'abyss_ocean' || mood === 'crystal_ice') {
    sky.addColorStop(0, '#09314D');
    sky.addColorStop(0.5, '#135D85');
    sky.addColorStop(1, '#071B2C');
  } else if (mood === 'arctic_aurora' || mood === 'astral_blue' || mood === 'thunder_storm') {
    sky.addColorStop(0, '#0C213D');
    sky.addColorStop(0.48, '#1B4D78');
    sky.addColorStop(1, '#0A1324');
  } else if (
    mood === 'lava_cliffs' ||
    mood === 'lava_peak' ||
    mood === 'solar_corona' ||
    mood === 'solar_flames'
  ) {
    sky.addColorStop(0, '#36150B');
    sky.addColorStop(0.5, '#7C2912');
    sky.addColorStop(1, '#1A0B06');
  } else if (
    mood === 'misty_jungle' ||
    mood === 'mossy_branch' ||
    mood === 'rainforest' ||
    mood === 'ancient_forest' ||
    mood === 'misty_canopy' ||
    mood === 'dark_ferns' ||
    mood === 'dorsal_glow'
  ) {
    sky.addColorStop(0, '#0F3325');
    sky.addColorStop(0.52, '#1E5B40');
    sky.addColorStop(1, '#0A1E15');
  } else {
    sky.addColorStop(0, secondary);
    sky.addColorStop(0.52, primary);
    sky.addColorStop(1, '#141824');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  if (mood === 'arctic_aurora' || mood === 'astral_blue' || mood === 'crystal_ice') {
    const aurora = ctx.createLinearGradient(0, 15, w, 190);
    aurora.addColorStop(0, 'rgba(52, 211, 153, 0.0)');
    aurora.addColorStop(0.35, 'rgba(52, 211, 153, 0.5)');
    aurora.addColorStop(0.65, 'rgba(56, 189, 248, 0.55)');
    aurora.addColorStop(1, 'rgba(167, 139, 250, 0.0)');
    ctx.fillStyle = aurora;
    ctx.beginPath();
    ctx.moveTo(0, 95);
    ctx.bezierCurveTo(w * 0.3, 15, w * 0.65, 135, w, 45);
    ctx.lineTo(w, 175);
    ctx.bezierCurveTo(w * 0.65, 225, w * 0.3, 95, 0, 180);
    ctx.closePath();
    ctx.fill();
  } else if (mood === 'crescent_moon') {
    ctx.save();
    ctx.fillStyle = '#FEF3C7';
    ctx.shadowColor = '#FDE68A';
    ctx.shadowBlur = 28;
    ctx.beginPath();
    ctx.arc(w * 0.78, h * 0.22, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(w * 0.73, h * 0.19, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const halo = ctx.createRadialGradient(w * 0.5, h * 0.45, 22, w * 0.5, h * 0.45, 220);
  halo.addColorStop(0, accent + 'AA');
  halo.addColorStop(0.45, primary + '55');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.64);
  for (let x = 0; x <= w; x += 32) {
    const ridgeY = h * 0.61 + Math.sin(x * 0.017 + rand() * 0.4) * 32;
    ctx.lineTo(x, ridgeY);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  for (let i = 0; i < 4; i++) {
    const rx = w * (0.16 + i * 0.21);
    const beam = ctx.createLinearGradient(rx, 0, rx + 70, h);
    beam.addColorStop(0, accent + '45');
    beam.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(rx - 18, 0);
    ctx.lineTo(rx + 28, 0);
    ctx.lineTo(rx + 125, h);
    ctx.lineTo(rx + 20, h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  if (mood === 'thunder_storm') {
    ctx.save();
    ctx.strokeStyle = '#E0F2FE';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#38BDF8';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(w * 0.2, 0);
    ctx.lineTo(w * 0.27, 74);
    ctx.lineTo(w * 0.22, 92);
    ctx.lineTo(w * 0.3, 185);
    ctx.stroke();
    ctx.restore();
  }
}

function drawDetailedCreature(
  ctx: CanvasRenderingContext2D,
  beast: BeastDefinition,
  w: number,
  h: number,
  rand: () => number
) {
  const [primary, secondary, accent] = beast.palette;
  const type = beast.silhouetteType;

  ctx.save();
  ctx.translate(w * 0.5, h * 0.56);
  const scale = Math.min(w, h) / 380;
  ctx.scale(scale, scale);

  const paintSculptedShape = (
    buildPath: () => void,
    topCol: string,
    midCol: string,
    deepCol: string,
    rimCol: string
  ) => {
    ctx.beginPath();
    buildPath();
    const grad = ctx.createLinearGradient(-110, -145, 110, 150);
    grad.addColorStop(0, topCol);
    grad.addColorStop(0.45, midCol);
    grad.addColorStop(1, deepCol);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.save();
    ctx.clip();
    const spec = ctx.createRadialGradient(-35, -75, 10, -10, -35, 165);
    spec.addColorStop(0, 'rgba(255, 250, 232, 0.55)');
    spec.addColorStop(0.55, 'rgba(255, 255, 255, 0.08)');
    spec.addColorStop(1, 'rgba(0, 0, 0, 0.18)');
    ctx.fillStyle = spec;
    ctx.fillRect(-200, -190, 400, 380);

    ctx.globalAlpha = 0.28;
    for (let i = 0; i < 20; i++) {
      const tx = (rand() - 0.5) * 210;
      const ty = (rand() - 0.5) * 200;
      ctx.fillStyle = i % 2 === 0 ? accent : '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(tx, ty, 5 + rand() * 14, 2 + rand() * 5, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.lineWidth = 2.6;
    ctx.strokeStyle = rimCol;
    ctx.shadowColor = rimCol;
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.shadowBlur = 0;
  };

  if (type === 'griffin' || type === 'pegasus' || type === 'phoenix' || type === 'dragon') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-26, -10);
        ctx.bezierCurveTo(-110, -35, -172, -105, -176, -155);
        ctx.quadraticCurveTo(-112, -110, -76, -78);
        ctx.quadraticCurveTo(-120, -45, -148, -18);
        ctx.quadraticCurveTo(-84, -8, -32, 20);
        ctx.closePath();

        ctx.moveTo(26, -10);
        ctx.bezierCurveTo(110, -35, 172, -105, 176, -155);
        ctx.quadraticCurveTo(112, -110, 76, -78);
        ctx.quadraticCurveTo(120, -45, 148, -18);
        ctx.quadraticCurveTo(84, -8, 32, 20);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );

    paintSculptedShape(
      () => {
        ctx.moveTo(-64, 160);
        ctx.quadraticCurveTo(-56, 44, -34, -22);
        ctx.quadraticCurveTo(-36, -86, 0, -124);
        ctx.quadraticCurveTo(36, -86, 34, -22);
        ctx.quadraticCurveTo(56, 44, 64, 160);
        ctx.closePath();
      },
      '#FFFBEB',
      accent,
      primary,
      accent
    );

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    if (type === 'griffin' || type === 'phoenix') {
      ctx.moveTo(-12, -74);
      ctx.quadraticCurveTo(0, -42, 12, -74);
      ctx.quadraticCurveTo(0, -64, -12, -74);
    } else {
      ctx.moveTo(-14, -118);
      ctx.lineTo(0, -156);
      ctx.lineTo(14, -118);
    }
    ctx.fill();
  } else if (type === 'wolf' || type === 'lion' || type === 'bigcat' || type === 'sabertooth') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-136, 162);
        ctx.quadraticCurveTo(-120, 48, -82, -12);
        ctx.quadraticCurveTo(-98, -56, -64, -104);
        ctx.quadraticCurveTo(0, -142, 64, -104);
        ctx.quadraticCurveTo(98, -56, 82, -12);
        ctx.quadraticCurveTo(120, 48, 136, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );

    paintSculptedShape(
      () => {
        ctx.moveTo(-48, -20);
        ctx.quadraticCurveTo(-62, -68, -48, -122);
        ctx.lineTo(-20, -90);
        ctx.quadraticCurveTo(0, -98, 20, -90);
        ctx.lineTo(48, -122);
        ctx.quadraticCurveTo(62, -68, 48, -20);
        ctx.quadraticCurveTo(22, 22, 0, 26);
        ctx.quadraticCurveTo(-22, 22, -48, -20);
        ctx.closePath();
      },
      '#FFFBEB',
      accent,
      primary,
      '#FFFFFF'
    );

    ctx.fillStyle = secondary;
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.lineTo(12, -8);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'whale' || type === 'shark' || type === 'leviathan') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-168, 96);
        ctx.quadraticCurveTo(-78, -16, 4, -56);
        ctx.lineTo(22, -134);
        ctx.lineTo(54, -48);
        ctx.quadraticCurveTo(132, -24, 168, 24);
        ctx.quadraticCurveTo(116, 72, 24, 80);
        ctx.quadraticCurveTo(-80, 96, -168, 146);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );

    ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
    ctx.beginPath();
    ctx.moveTo(-64, 52);
    ctx.quadraticCurveTo(36, 40, 146, 26);
    ctx.quadraticCurveTo(84, 72, -64, 52);
    ctx.fill();
  } else if (type === 'spino' || type === 'raptor' || type === 'trex') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-148, 162);
        ctx.quadraticCurveTo(-112, 46, -58, -18);
        if (type === 'spino') {
          ctx.quadraticCurveTo(-48, -142, -6, -134);
          ctx.quadraticCurveTo(22, -108, 24, -96);
        } else {
          ctx.quadraticCurveTo(-24, -92, 24, -112);
        }
        ctx.lineTo(130, -88);
        ctx.lineTo(120, -54);
        ctx.lineTo(56, -50);
        ctx.lineTo(106, -20);
        ctx.lineTo(94, 0);
        ctx.quadraticCurveTo(28, 22, 28, 78);
        ctx.lineTo(48, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );

    ctx.fillStyle = '#FFFBEB';
    for (let t = 0; t < 5; t++) {
      const tx = 66 + t * 11;
      ctx.beginPath();
      ctx.moveTo(tx, -52);
      ctx.lineTo(tx + 4, -40);
      ctx.lineTo(tx + 8, -52);
      ctx.fill();
    }
  } else if (type === 'brachio' || type === 'elk' || type === 'moa') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-124, 162);
        ctx.quadraticCurveTo(-78, 42, -32, -38);
        ctx.quadraticCurveTo(-14, -108, 12, -136);
        ctx.quadraticCurveTo(56, -148, 86, -118);
        ctx.quadraticCurveTo(46, -96, 22, -60);
        ctx.quadraticCurveTo(32, 48, 84, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
    if (type === 'elk') {
      ctx.strokeStyle = '#FEF3C7';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(12, -128);
      ctx.quadraticCurveTo(-50, -176, -102, -144);
      ctx.moveTo(28, -128);
      ctx.quadraticCurveTo(88, -176, 134, -138);
      ctx.stroke();
    }
  } else if (type === 'ankylo' || type === 'stego' || type === 'triceratops') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-156, 162);
        ctx.quadraticCurveTo(-132, 22, -68, -28);
        ctx.lineTo(-42, -102);
        ctx.lineTo(-10, -76);
        ctx.lineTo(14, -128);
        ctx.lineTo(44, -82);
        ctx.lineTo(78, -112);
        ctx.quadraticCurveTo(110, -24, 148, 58);
        ctx.lineTo(124, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
  } else if (type === 'elephant' || type === 'mammoth') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-148, 162);
        ctx.quadraticCurveTo(-134, 8, -88, -48);
        ctx.quadraticCurveTo(-128, -96, -78, -124);
        ctx.quadraticCurveTo(0, -138, 78, -124);
        ctx.quadraticCurveTo(128, -96, 88, -48);
        ctx.quadraticCurveTo(118, 16, 128, 92);
        ctx.quadraticCurveTo(72, 62, 42, 126);
        ctx.quadraticCurveTo(16, 158, -12, 130);
        ctx.quadraticCurveTo(-18, 74, -12, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(-36, 25);
    ctx.quadraticCurveTo(-78, 86, -42, 126);
    ctx.quadraticCurveTo(-54, 78, -24, 34);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(36, 25);
    ctx.quadraticCurveTo(78, 86, 42, 126);
    ctx.quadraticCurveTo(54, 78, 24, 34);
    ctx.fill();
  } else if (type === 'rhino') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-148, 162);
        ctx.quadraticCurveTo(-132, 24, -68, -28);
        ctx.quadraticCurveTo(-30, -82, 34, -76);
        ctx.quadraticCurveTo(84, -68, 114, -22);
        ctx.quadraticCurveTo(138, -94, 156, -124);
        ctx.quadraticCurveTo(146, -42, 134, 14);
        ctx.quadraticCurveTo(142, 52, 108, 86);
        ctx.lineTo(116, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
  } else if (type === 'dodo' || type === 'ptero') {
    paintSculptedShape(
      () => {
        ctx.moveTo(-110, 162);
        ctx.quadraticCurveTo(-96, 36, -44, -24);
        ctx.quadraticCurveTo(-36, -98, 12, -118);
        ctx.quadraticCurveTo(64, -116, 126, -78);
        ctx.quadraticCurveTo(76, -54, 48, -32);
        ctx.quadraticCurveTo(76, 44, 96, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
  } else {
    paintSculptedShape(
      () => {
        ctx.moveTo(-148, 162);
        ctx.bezierCurveTo(-140, 34, -104, -24, -64, -46);
        ctx.bezierCurveTo(-68, -104, -32, -132, 0, -132);
        ctx.bezierCurveTo(32, -132, 68, -104, 64, -46);
        ctx.bezierCurveTo(104, -24, 140, 34, 148, 162);
        ctx.closePath();
      },
      accent,
      primary,
      secondary,
      accent
    );
    paintSculptedShape(
      () => {
        ctx.ellipse(0, -68, 42, 38, 0, 0, Math.PI * 2);
      },
      '#FFFBEB',
      accent,
      primary,
      '#FFFFFF'
    );
  }

  const eyePositions: [number, number][] =
    type === 'rhino' ||
    type === 'spino' ||
    type === 'raptor' ||
    type === 'trex' ||
    type === 'dodo' ||
    type === 'ptero'
      ? [[52, -72]]
      : type === 'brachio' || type === 'elk' || type === 'moa'
      ? [[44, -118]]
      : type === 'whale' || type === 'shark' || type === 'leviathan'
      ? [[72, 16]]
      : [
          [-20, -64],
          [20, -64],
        ];

  for (const [ex, ey] of eyePositions) {
    ctx.beginPath();
    ctx.ellipse(ex, ey, 7.5, 4.4, ex < 0 ? 0.14 : -0.14, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFBEB';
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ex, ey, 2.7, 0, Math.PI * 2);
    ctx.fillStyle = '#090A0D';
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

  const rand = seededRandom(beast.id);
  const accent = beast.palette[2] || '#FCE38A';

  drawBiomeBackdrop(ctx, beast, w, h, rand);
  drawDetailedCreature(ctx, beast, w, h, rand);

  for (let i = 0; i < 42; i++) {
    const px = rand() * w;
    const py = rand() * h;
    const r = 0.8 + rand() * 2.2;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? accent : '#FFFFFF';
    ctx.globalAlpha = 0.28 + rand() * 0.55;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const mist = ctx.createLinearGradient(0, h * 0.68, 0, h);
  mist.addColorStop(0, 'rgba(6, 7, 10, 0)');
  mist.addColorStop(1, 'rgba(6, 7, 10, 0.85)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, h * 0.68, w, h * 0.32);

  const dataUrl = canvas.toDataURL('image/webp', 0.92);
  portraitCache.set(beast.id, dataUrl);
  return dataUrl;
}

export function useBeastPortrait(beast: BeastDefinition | null, enabled: boolean): string {
  const [resolvedUrl, setResolvedUrl] = useState<string>(() => {
    if (!beast || !enabled) return '';
    if (beast.imageUrl) return beast.imageUrl;
    if (remotePhotoCache.has(beast.id)) {
      return remotePhotoCache.get(beast.id)!;
    }
    return getBeastArtUrl(beast);
  });

  useEffect(() => {
    if (!beast || !enabled) {
      setResolvedUrl('');
      return;
    }
    if (beast.imageUrl) {
      setResolvedUrl(beast.imageUrl);
      return;
    }

    if (remotePhotoCache.has(beast.id)) {
      setResolvedUrl(remotePhotoCache.get(beast.id)!);
      return;
    }

    setResolvedUrl(getBeastArtUrl(beast));

    let cancelled = false;
    resolveBeastImageSource(beast).then((url) => {
      if (!cancelled && url) {
        setResolvedUrl(url);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [beast, enabled]);

  return resolvedUrl;
}
