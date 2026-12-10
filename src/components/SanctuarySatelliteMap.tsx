import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lock, Compass } from 'lucide-react';
import {
  BEASTS,
  BIOMES,
  SANCTUARY_LOCK_CREST_URL,
  SANCTUARY_MASTER_MAP_URL,
  formatCompactCoins,
} from '../data/gameData';
import { BeastDefinition, BiomeDefinition, BiomeId } from '../types/game';
import { getBiomeExpansionTier } from '../utils/gameCalculations';
import { getBeastArtUrl, useBeastPortrait } from '../utils/beastArtGenerator';

export type SanctuaryTiltMode = '3d' | 'satellite';

interface SanctuarySatelliteMapProps {
  unlockedBiomes: BiomeId[];
  biomeExpansions: Record<BiomeId, number>;
  cardLevels: Record<string, number>;
  selectedBiome: BiomeId | null;
  tiltMode: SanctuaryTiltMode;
  ecoHarmonyActive: boolean;
  onSelectBiome: (biomeId: BiomeId) => void;
  onSelectBeast: (beast: BeastDefinition) => void;
}

const WORLD_W = 1800;
const WORLD_H = 1260;
const MIN_ZOOM = 0.45;
const MAX_ZOOM = 2.4;

function getBiomeById(id: BiomeId): BiomeDefinition {
  return BIOMES.find((b) => b.id === id) || BIOMES[0];
}

// ============================================================================
// WALKING WILDLIFE MAP TOKEN (REAL PHOTO + GOLDEN BORDER + NAME + LEVEL BADGE)
// ============================================================================
const WalkingBeastToken: React.FC<{
  beast: BeastDefinition;
  level: number;
  index: number;
  totalInBiome: number;
  roamRadiusScale: number;
  tiltMode: SanctuaryTiltMode;
  onSelect: (beast: BeastDefinition, worldX: number, worldY: number) => void;
}> = ({ beast, level, index, totalInBiome, roamRadiusScale, tiltMode, onSelect }) => {
  const tokenRef = useRef<HTMLButtonElement>(null);
  const posRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);

  const portraitUrl = useBeastPortrait(beast, true);
  const fallbackUrl = useMemo(() => getBeastArtUrl(beast), [beast]);

  useEffect(() => {
    setImgError(false);
  }, [beast.id, portraitUrl]);

  const biome = getBiomeById(beast.biome);
  const centerX = (biome.mapPos.x / 100) * WORLD_W;
  const centerY = (biome.mapPos.y / 100) * WORLD_H;

  // Patrol ellipse radius scales dynamically with the biome's 5-tier territory expansion
  const angleOffset = (index / Math.max(1, totalInBiome)) * Math.PI * 2;
  const radiusX = (112 + (index % 3) * 46) * roamRadiusScale;
  const radiusY = (76 + (index % 3) * 30) * roamRadiusScale;
  const speed = 0.24 + (index % 4) * 0.055;

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = (now - start) / 1000;
      const t = elapsed * speed + angleOffset;
      const x = centerX + Math.cos(t) * radiusX + Math.sin(t * 2.1) * 16;
      const y = centerY + Math.sin(t) * radiusY + Math.cos(t * 1.7) * 12;
      const walkBob = -Math.abs(Math.sin(elapsed * 3.8 + index)) * 5;

      posRef.current.x = x;
      posRef.current.y = y;

      if (tokenRef.current) {
        const counterTilt = tiltMode === '3d' ? 'rotateX(-24deg)' : 'rotateX(0deg)';
        tokenRef.current.style.transform = `translate3d(${x}px, ${y + walkBob}px, 32px) translate(-50%, -82%) ${counterTilt}`;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [angleOffset, centerX, centerY, index, radiusX, radiusY, speed, tiltMode]);

  const displaySrc = imgError ? fallbackUrl : portraitUrl || fallbackUrl;
  const ringGlow = beast.palette[2] || '#FCE38A';

  return (
    <button
      ref={tokenRef}
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(beast, posRef.current.x, posRef.current.y);
      }}
      style={{
        left: 0,
        top: 0,
        transformStyle: 'preserve-3d',
      }}
      aria-label={`${beast.name}, Daraja ${level}`}
      className="absolute z-40 group flex flex-col items-center cursor-pointer focus-visible:outline-none"
    >
      {/* Glowing Circular Wildlife Portrait Token */}
      <div
        className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full p-[2.5px] transition-transform duration-200 group-hover:scale-110 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #FCE38A 0%, #D4AF37 50%, #FCE38A 100%)',
          boxShadow: `0 0 24px ${ringGlow}B8, 0 10px 20px rgba(0,0,0,0.8)`,
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#0D1017]">
          {displaySrc && (
            <img
              src={displaySrc}
              alt={beast.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
              draggable={false}
            />
          )}
        </div>

        {/* Crisp Golden Level Badge */}
        <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-md bg-[#090A0E] border border-[#FCE38A]/85 text-[10px] font-mono-num font-bold text-[#FCE38A] shadow-md">
          D{level}
        </span>
      </div>

      {/* Nameplate */}
      <div className="mt-1 px-2 py-0.5 rounded-md bg-[#090B10]/94 border border-[#D4AF37]/60 shadow-lg whitespace-nowrap">
        <span className="text-[11px] font-semibold text-[#F7E8C8]">{beast.name}</span>
      </div>

      {/* Ground Contact Shadow */}
      <div className="w-9 h-2 rounded-full bg-black/60 mt-0.5 blur-[1px]" />
    </button>
  );
};

// ============================================================================
// HIGH-DETAIL 2.5D GOOGLE MAPS / SATELLITE TOPOGRAPHIC WORLD MAP
// ============================================================================
export const SanctuarySatelliteMap: React.FC<SanctuarySatelliteMapProps> = ({
  unlockedBiomes,
  biomeExpansions,
  cardLevels,
  selectedBiome,
  tiltMode,
  ecoHarmonyActive,
  onSelectBiome,
  onSelectBeast,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);

  const camRef = useRef({ x: WORLD_W / 2, y: WORLD_H / 2, zoom: 0.72 });
  const targetCamRef = useRef<{ x: number; y: number; zoom: number } | null>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragMovedRef = useRef(false);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef(1);

  const [zoomUi, setZoomUi] = useState(72);

  const applyTransform = useCallback(() => {
    const vp = viewportRef.current;
    const world = worldRef.current;
    if (!vp || !world) return;

    const vw = vp.clientWidth || 360;
    const vh = vp.clientHeight || 600;
    const { x, y, zoom } = camRef.current;

    camRef.current.x = Math.max(160, Math.min(WORLD_W - 160, x));
    camRef.current.y = Math.max(140, Math.min(WORLD_H - 140, y));
    camRef.current.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));

    const tx = vw / 2 - camRef.current.x * camRef.current.zoom;
    const ty = vh / 2 - camRef.current.y * camRef.current.zoom;

    world.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${camRef.current.zoom})`;
  }, []);

  // Smooth camera fly-to animation loop
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      if (targetCamRef.current) {
        const t = targetCamRef.current;
        const dx = t.x - camRef.current.x;
        const dy = t.y - camRef.current.y;
        const dz = t.zoom - camRef.current.zoom;

        camRef.current.x += dx * 0.14;
        camRef.current.y += dy * 0.14;
        camRef.current.zoom += dz * 0.14;

        applyTransform();
        setZoomUi(Math.round(camRef.current.zoom * 100));

        if (Math.abs(dx) < 0.6 && Math.abs(dy) < 0.6 && Math.abs(dz) < 0.004) {
          camRef.current = { ...t };
          targetCamRef.current = null;
          applyTransform();
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform]);

  // Fit-to-screen zoom & respond to selectedBiome
  useEffect(() => {
    const vp = viewportRef.current;
    const vw = vp?.clientWidth || 390;
    const vh = vp?.clientHeight || 620;
    const fitZoom = Math.max(MIN_ZOOM, Math.min(0.92, Math.min(vw / WORLD_W, vh / WORLD_H) * 1.15));

    if (!selectedBiome) {
      targetCamRef.current = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: fitZoom };
    } else {
      const biome = getBiomeById(selectedBiome);
      targetCamRef.current = {
        x: (biome.mapPos.x / 100) * WORLD_W,
        y: (biome.mapPos.y / 100) * WORLD_H,
        zoom: Math.max(0.9, fitZoom * 1.6),
      };
    }
  }, [selectedBiome]);

  useEffect(() => {
    applyTransform();
    const onResize = () => applyTransform();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [applyTransform]);

  // Pointer & Two-Finger Pinch-to-Zoom Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    targetCamRef.current = null;
    dragMovedRef.current = false;

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      pinchStartDistRef.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchStartZoomRef.current = camRef.current.zoom;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const prev = pointersRef.current.get(e.pointerId);
    if (!prev) return;

    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    if (Math.hypot(dx, dy) > 2) dragMovedRef.current = true;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      camRef.current.x -= dx / camRef.current.zoom;
      camRef.current.y -= dy / camRef.current.zoom;
      applyTransform();
    } else if (pointersRef.current.size === 2 && pinchStartDistRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, pinchStartZoomRef.current * (dist / Math.max(1, pinchStartDistRef.current)))
      );
      camRef.current.zoom = nextZoom;
      setZoomUi(Math.round(nextZoom * 100));
      applyTransform();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartDistRef.current = null;
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    targetCamRef.current = null;
    const factor = e.deltaY > 0 ? 0.9 : 1.11;
    camRef.current.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camRef.current.zoom * factor));
    setZoomUi(Math.round(camRef.current.zoom * 100));
    applyTransform();
  };

  const adjustZoom = (mult: number) => {
    targetCamRef.current = {
      x: camRef.current.x,
      y: camRef.current.y,
      zoom: Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camRef.current.zoom * mult)),
    };
  };

  const ownedBeasts = useMemo(
    () => BEASTS.filter((b) => (cardLevels[b.id] || 0) > 0),
    [cardLevels]
  );

  const countsByBiome = useMemo(() => {
    const counts: Record<BiomeId, number> = { valley: 0, canyon: 0, volcano: 0, sky: 0 };
    ownedBeasts.forEach((b) => {
      counts[b.biome] += 1;
    });
    return counts;
  }, [ownedBeasts]);

  const indexByBeastId = useMemo(() => {
    const running: Record<BiomeId, number> = { valley: 0, canyon: 0, volcano: 0, sky: 0 };
    const map = new Map<string, number>();
    ownedBeasts.forEach((b) => {
      map.set(b.id, running[b.biome]);
      running[b.biome] += 1;
    });
    return map;
  }, [ownedBeasts]);

  const handleAnimalSelect = useCallback(
    (beast: BeastDefinition, worldX: number, worldY: number) => {
      targetCamRef.current = {
        x: worldX,
        y: worldY,
        zoom: Math.max(camRef.current.zoom, 1.35),
      };
      onSelectBeast(beast);
    },
    [onSelectBeast]
  );

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className="relative w-full h-full overflow-hidden touch-none select-none cursor-grab active:cursor-grabbing"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #0F2337 0%, #07111D 65%, #04070D 100%)',
      }}
    >
      {/* Centered 2.5D Perspective Tilt Plane */}
      <div
        className="w-full h-full transition-transform duration-500 ease-out"
        style={{
          transformOrigin: '50% 54%',
          transformStyle: 'preserve-3d',
          transform:
            tiltMode === '3d'
              ? 'perspective(1350px) rotateX(24deg)'
              : 'perspective(1350px) rotateX(0deg)',
        }}
      >
        {/* Pan & Zoom Continuous World Canvas */}
        <div
          ref={worldRef}
          style={{
            width: WORLD_W,
            height: WORLD_H,
            transformOrigin: '0 0',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
          className="relative"
        >
          {/* 1. Master Continuous Satellite World Map Base (overscaled slightly to crop outer corner marks) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              maskImage: 'radial-gradient(ellipse 95% 93% at 50% 50%, #000 72%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 95% 93% at 50% 50%, #000 72%, transparent 100%)',
            }}
          >
            <img
              src={SANCTUARY_MASTER_MAP_URL}
              alt="Eco-Genesis Dunyo Xaritasi"
              draggable={false}
              className="w-full h-full object-cover scale-[1.12] contrast-[1.06] saturate-[1.08] opacity-95"
            />
          </div>

          {/* Topographic Contour Rings & Flowing Central Turquoise River */}
          <svg
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
          >
            <defs>
              <linearGradient id="worldRiverGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {BIOMES.map((b) => (
              <ellipse
                key={b.id}
                cx={(b.mapPos.x / 100) * WORLD_W}
                cy={(b.mapPos.y / 100) * WORLD_H}
                rx="350"
                ry="240"
                fill="none"
                stroke={b.accentHex}
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeDasharray="8 10"
              />
            ))}

            <path
              d="M 140 970 Q 470 865 730 675 T 1240 635 T 1660 870"
              fill="none"
              stroke="url(#worldRiverGrad)"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.58"
            />
            <path
              d="M 140 970 Q 470 865 730 675 T 1240 635 T 1660 870"
              fill="none"
              stroke="#ECFEFF"
              strokeWidth="3.5"
              strokeDasharray="18 28"
              strokeLinecap="round"
              className="animate-river-flow"
              opacity="0.78"
            />
          </svg>

          {/* 2. Four Seamless Blended Aerial Biome Quadrants */}
          {BIOMES.map((biome) => {
            const unlocked = unlockedBiomes.includes(biome.id);
            const tierInfo = getBiomeExpansionTier(biomeExpansions, biome.id);
            const bx = (biome.mapPos.x / 100) * WORLD_W;
            const by = (biome.mapPos.y / 100) * WORLD_H;

            const activeDiameter = Math.round(430 * tierInfo.roamRadiusScale);
            const holePct = Math.round(28 * tierInfo.roamRadiusScale);
            const fogStrength = unlocked ? Math.max(0, (5 - tierInfo.tier) * 0.14) : 0.72;

            return (
              <div
                key={biome.id}
                onClick={() => {
                  if (!dragMovedRef.current) onSelectBiome(biome.id);
                }}
                style={{
                  left: bx,
                  top: by,
                  width: 820,
                  height: 580,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute cursor-pointer"
              >
                {/* Feathered High-Detail Satellite Aerial Photograph (cropped to eliminate source corner badges) */}
                <div
                  className="w-full h-full relative overflow-hidden"
                  style={{
                    maskImage:
                      'radial-gradient(ellipse 68% 64% at 50% 50%, #000 56%, rgba(0,0,0,0.6) 76%, transparent 98%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 68% 64% at 50% 50%, #000 56%, rgba(0,0,0,0.6) 76%, transparent 98%)',
                  }}
                >
                  <img
                    src={biome.aerialImageUrl}
                    alt={biome.name}
                    draggable={false}
                    className={`w-full h-full object-cover scale-[1.12] transition-all duration-500 ${
                      unlocked
                        ? 'brightness-105 contrast-[1.06] saturate-[1.08]'
                        : 'brightness-50 saturate-50'
                    }`}
                  />

                  {/* Flowing River & White Waterfall Cascade on Valley */}
                  {biome.id === 'valley' && unlocked && (
                    <svg
                      viewBox="0 0 820 580"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <path
                        d="M 270 190 Q 345 270 410 340 T 520 470"
                        fill="none"
                        stroke="rgba(34,211,238,0.48)"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 270 190 Q 345 270 410 340 T 520 470"
                        fill="none"
                        stroke="rgba(224,242,254,0.88)"
                        strokeWidth="4"
                        strokeDasharray="14 22"
                        strokeLinecap="round"
                        className="animate-river-flow"
                      />
                      <circle cx="272" cy="195" r="24" fill="rgba(240,249,255,0.58)" />
                    </svg>
                  )}

                  {/* Glowing Molten Lava Channels on Volcano Island */}
                  {biome.id === 'volcano' && unlocked && (
                    <svg
                      viewBox="0 0 820 580"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    >
                      <defs>
                        <linearGradient id="volcanoLavaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FEF08A" />
                          <stop offset="50%" stopColor="#F97316" />
                          <stop offset="100%" stopColor="#DC2626" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 420 215 Q 440 280 495 340 T 555 430"
                        fill="none"
                        stroke="url(#volcanoLavaGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        opacity="0.78"
                      />
                      <path
                        d="M 420 215 Q 440 280 495 340 T 555 430"
                        fill="none"
                        stroke="#FEF08A"
                        strokeWidth="3"
                        strokeDasharray="16 24"
                        strokeLinecap="round"
                        className="animate-river-flow"
                        opacity="0.9"
                      />
                      <circle cx="420" cy="215" r="32" fill="rgba(251,146,60,0.48)" />
                    </svg>
                  )}

                  {/* Aurora Crystal Shimmer on Sky Islands */}
                  {biome.id === 'sky' && unlocked && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'radial-gradient(circle at 52% 35%, rgba(125,211,252,0.26), transparent 60%)',
                      }}
                    />
                  )}
                </div>

                {/* Expanding Territory Ring & Surrounding Exploration Fog Overlay */}
                {unlocked ? (
                  <>
                    {fogStrength > 0.02 && (
                      <div
                        className="absolute inset-0 pointer-events-none rounded-full transition-all duration-500"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, transparent ${holePct}%, rgba(6,10,18,${fogStrength}) ${
                            holePct + 24
                          }%, transparent 82%)`,
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: activeDiameter,
                        height: Math.round(activeDiameter * 0.72),
                        borderColor: biome.accentHex,
                        boxShadow: `0 0 28px ${biome.accentHex}33, inset 0 0 22px ${biome.accentHex}22`,
                      }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed pointer-events-none transition-all duration-500"
                    />
                  </>
                ) : (
                  /* Locked Biome: Swirling Storm Clouds + Golden Lock Badge */
                  <div className="absolute inset-4 pointer-events-none flex items-center justify-center">
                    <img
                      src={SANCTUARY_LOCK_CREST_URL}
                      alt=""
                      draggable={false}
                      className="w-full h-full object-cover opacity-80 rounded-full"
                      style={{
                        maskImage: 'radial-gradient(circle at 50% 50%, #000 38%, transparent 72%)',
                        WebkitMaskImage:
                          'radial-gradient(circle at 50% 50%, #000 38%, transparent 72%)',
                      }}
                    />
                    <div className="absolute px-3.5 py-2 rounded-xl bg-[#0A0C12]/92 border border-[#D4AF37]/75 shadow-2xl flex items-center gap-2">
                      <Lock className="w-4 h-4 text-[#FCE38A] shrink-0" />
                      <div className="text-left">
                        <div className="text-xs font-bold text-[#FCE38A]">{biome.name}</div>
                        <div className="text-[11px] font-mono-num text-[#C9C1B4]">
                          Ochish: {formatCompactCoins(biome.unlockCost)} tanga
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Crisp Region Label at Bottom-Center of Each Quadrant */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 pointer-events-none z-20">
                  <div className="px-3 py-1 rounded-lg bg-[#090B10]/90 border border-[#D4AF37]/45 shadow-lg flex items-center gap-2 whitespace-nowrap">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: biome.accentHex }}
                    />
                    <span className="text-xs font-display font-bold text-[#F7E8C8]">
                      {biome.name}
                    </span>
                    {unlocked && (
                      <span className="text-[11px] font-mono-num text-[#FCE38A]">
                        · {tierInfo.hectaresLabel}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* 3. Drifting Atmospheric Cloud Shadows Across the World */}
          <div
            className="animate-cloud-drift absolute inset-0 pointer-events-none opacity-28"
            style={{
              background:
                'radial-gradient(ellipse 340px 170px at 32% 40%, rgba(255,255,255,0.22), transparent), radial-gradient(ellipse 380px 190px at 70% 60%, rgba(255,255,255,0.18), transparent)',
            }}
          />

          {/* 4. Eco-Harmony Golden Sunlight Glow */}
          {ecoHarmonyActive && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(252,227,138,0.12), transparent 65%)',
              }}
            />
          )}

          {/* 5. CLEARLY VISIBLE WALKING WILDLIFE TOKENS FOR EVERY LEVEL 1+ BEAST */}
          {ownedBeasts.map((beast) => {
            const tierInfo = getBiomeExpansionTier(biomeExpansions, beast.biome);
            return (
              <WalkingBeastToken
                key={beast.id}
                beast={beast}
                level={cardLevels[beast.id] || 1}
                index={indexByBeastId.get(beast.id) || 0}
                totalInBiome={countsByBiome[beast.biome] || 1}
                roamRadiusScale={tierInfo.roamRadiusScale}
                tiltMode={tiltMode}
                onSelect={handleAnimalSelect}
              />
            );
          })}
        </div>
      </div>

      {/* Right-Side Google Maps Zoom Controls */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-1.5 pointer-events-auto">
        <button
          type="button"
          onClick={() => adjustZoom(1.25)}
          aria-label="Yaqinlashtirish"
          className="w-10 h-10 obsidian-hud rounded-xl text-base font-bold text-[#FCE38A] flex items-center justify-center active:scale-95"
        >
          +
        </button>
        <div className="w-10 py-1 obsidian-hud rounded-lg text-[10px] font-mono-num text-center text-[#C9C1B4]">
          {zoomUi}%
        </div>
        <button
          type="button"
          onClick={() => adjustZoom(0.8)}
          aria-label="Uzoqlashtirish"
          className="w-10 h-10 obsidian-hud rounded-xl text-base font-bold text-[#FCE38A] flex items-center justify-center active:scale-95"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => {
            targetCamRef.current = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: 0.72 };
          }}
          aria-label="Markazga qaytarish"
          className="w-10 h-10 obsidian-hud rounded-xl text-[#7DD3FC] flex items-center justify-center active:scale-95"
        >
          <Compass className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
