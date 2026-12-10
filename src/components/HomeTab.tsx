import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Zap, Shield, Sparkles, Flame } from 'lucide-react';
import { HeroStage } from '../types/game';
import { HeroPedestal3D, TapPulseEvent } from './HeroPedestal3D';
import { TapSplashCanvas, TapSplashHandle } from './TapSplashCanvas';
import { formatCompactCoins } from '../data/gameData';

interface HomeTabProps {
  heroStage: HeroStage;
  energy: number;
  maxEnergy: number;
  tapPower: number;
  totalTaps: number;
  passiveIncomePerHour: number;
  ecoHarmonyActive: boolean;
  onTap: () => boolean;
  onOpenEvolutionModal: () => void;
}

const HERO_EMBERS = [
  { left: '13%', bottom: '14%', size: 4, dur: '3.6s', delay: '0s', drift: '-12px', color: '#F5B041' },
  { left: '25%', bottom: '8%', size: 3, dur: '4.4s', delay: '0.7s', drift: '14px', color: '#FCE38A' },
  { left: '38%', bottom: '7%', size: 5, dur: '3.9s', delay: '1.4s', drift: '-8px', color: '#F5B041' },
  { left: '62%', bottom: '10%', size: 4, dur: '4.2s', delay: '0.4s', drift: '10px', color: '#00E5FF' },
  { left: '76%', bottom: '15%', size: 3, dur: '3.7s', delay: '1.9s', drift: '-14px', color: '#FCE38A' },
  { left: '85%', bottom: '11%', size: 4, dur: '4.5s', delay: '1.1s', drift: '8px', color: '#F5B041' },
  { left: '50%', bottom: '5%', size: 3, dur: '3.4s', delay: '2.2s', drift: '6px', color: '#FCE38A' },
  { left: '18%', bottom: '25%', size: 3, dur: '4.1s', delay: '2.6s', drift: '12px', color: '#00E5FF' },
];

export const HomeTab: React.FC<HomeTabProps> = ({
  heroStage,
  energy,
  maxEnergy,
  tapPower,
  totalTaps,
  passiveIncomePerHour,
  ecoHarmonyActive,
  onTap,
  onOpenEvolutionModal,
}) => {
  const [tapStreak, setTapStreak] = useState(0);
  const tapStreakRef = useRef(0);
  const streakResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const splashRef = useRef<TapSplashHandle>(null);
  const tapPulseRef = useRef<TapPulseEvent | null>(null);
  const pointerNormRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const energyPct = Math.max(0, Math.min(100, (energy / maxEnergy) * 100));

  useEffect(() => {
    return () => {
      if (streakResetTimerRef.current) clearTimeout(streakResetTimerRef.current);
    };
  }, []);

  const updatePointerNorm = useCallback((clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { nx: 0, ny: 0 };
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const nx = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2));
    pointerNormRef.current.x = nx;
    pointerNormRef.current.y = ny;
    return { nx, ny };
  }, []);

  const triggerTapFeedback = useCallback(
    (clientX: number, clientY: number) => {
      const success = onTap();
      if (!success) return;

      const id = nextIdRef.current++;
      const { nx, ny } = updatePointerNorm(clientX, clientY);
      tapPulseRef.current = { id, timestamp: Date.now(), nx, ny };

      const nextStreak = tapStreakRef.current + 1;
      tapStreakRef.current = nextStreak;
      setTapStreak(nextStreak);

      if (streakResetTimerRef.current) clearTimeout(streakResetTimerRef.current);
      streakResetTimerRef.current = setTimeout(() => {
        tapStreakRef.current = 0;
        setTapStreak(0);
      }, 2200);

      // Fire 60fps splashing Gold ALP Coins + Sparks + Bold +tapPower number at exact tap spot
      splashRef.current?.spawnTap(clientX, clientY, tapPower, nextStreak);
    },
    [onTap, tapPower, updatePointerNorm]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    triggerTapFeedback(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerNorm(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    pointerNormRef.current.x = 0;
    pointerNormRef.current.y = 0;
  };

  return (
    <div className="relative flex flex-col items-center justify-between h-full w-full max-w-5xl mx-auto px-3 pt-2 pb-3 select-none overflow-hidden">
      {/* Compact Hero Stage Title, Live Tap Counter & Multiplier Strip */}
      <div className="w-full flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={onOpenEvolutionModal}
          className="obsidian-hud rounded-xl px-2.5 sm:px-3 py-2 flex items-center gap-2 text-left transition-transform active:scale-[0.98] min-h-[44px] min-w-0"
        >
          <Shield className="w-4 h-4 text-[#F5B041] shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] sm:text-[11px] text-[#A89F91] leading-tight">Daraja</div>
            <div className="text-xs font-semibold text-[#F7E8C8] truncate">
              {heroStage.title}
            </div>
          </div>
        </button>

        <div className="obsidian-hud rounded-xl px-2.5 sm:px-3 py-2 flex items-center gap-2.5 sm:gap-3 min-h-[44px] shrink-0">
          <div>
            <div className="text-[10px] sm:text-[11px] text-[#A89F91] leading-tight">Urish</div>
            <div className="text-xs font-mono-num font-bold text-[#FCE38A]">+{tapPower}</div>
          </div>
          <div className="h-6 w-px bg-[#D4AF37]/20" />
          <div>
            <div className="text-[10px] sm:text-[11px] text-[#A89F91] leading-tight">
              Jami zarba
            </div>
            <div className="text-xs font-mono-num font-bold text-[#00E5FF]">
              {formatCompactCoins(totalTaps)}
            </div>
          </div>
          <div className="h-6 w-px bg-[#D4AF37]/20" />
          <div>
            <div className="text-[10px] sm:text-[11px] text-[#A89F91] leading-tight">Soatiga</div>
            <div className="text-xs font-mono-num font-bold text-emerald-400">
              +{formatCompactCoins(passiveIncomePerHour)}
            </div>
          </div>
        </div>
      </div>

      {/* Unboxed Full 3D Integrated Hero & Tap Coin Splash Stage */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-label="Qahramonni bosing va Alp Coin ishlang"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const rect = stageRef.current?.getBoundingClientRect();
            triggerTapFeedback(
              rect ? rect.left + rect.width / 2 : 180,
              rect ? rect.top + rect.height / 2 : 240
            );
          }
        }}
        className="relative flex-1 w-full flex items-end justify-center cursor-pointer touch-none my-1"
      >
        <HeroPedestal3D
          portraitUrl={heroStage.portraitUrl}
          ringColor={heroStage.armorPalette.ringColor}
          glowColor={heroStage.armorPalette.glow}
          heroLevel={heroStage.level}
          tapPulseRef={tapPulseRef}
          pointerNormRef={pointerNormRef}
        />

        {/* Live Active Combo Streak Badge (Shows exact number of consecutive taps right on screen) */}
        {tapStreak > 0 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
            <div className="px-3.5 py-1.5 rounded-xl bg-[#161108]/92 border border-[#FCE38A]/70 shadow-[0_0_24px_rgba(245,176,65,0.45)] flex items-center gap-2 whitespace-nowrap">
              <Flame className="w-4 h-4 text-[#F5B041]" />
              <span className="font-mono-num text-sm font-extrabold text-[#FCE38A]">
                {tapStreak} ta zarba
              </span>
              <span className="text-xs font-mono-num font-bold text-emerald-400">
                (+{formatCompactCoins(tapStreak * tapPower)})
              </span>
            </div>
          </div>
        )}

        {/* Floating Golden Embers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
          {HERO_EMBERS.map((ember, idx) => (
            <span
              key={idx}
              className="hero-ember absolute rounded-full"
              style={
                {
                  left: ember.left,
                  bottom: ember.bottom,
                  width: ember.size,
                  height: ember.size,
                  backgroundColor: ember.color,
                  boxShadow: `0 0 8px ${ember.color}`,
                  animationDelay: ember.delay,
                  '--ember-dur': ember.dur,
                  '--ember-drift': ember.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Clean Unboxed Bottom Stage Caption */}
        <div className="relative z-10 pointer-events-none flex flex-col items-center gap-1.5 pb-1.5">
          {ecoHarmonyActive && (
            <div className="px-3 py-1 rounded-lg bg-[#1A1508]/90 border border-[#F5B041]/50 flex items-center gap-1.5 text-[11px] text-[#FCE38A]">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B041]" />
              <span>Eco-Harmony faol · +50% Daromad</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-xs text-[#E6D5B8]">
            <span className="font-display font-semibold tracking-wide text-[#FCE38A]">
              {heroStage.uzbekTitle}
            </span>
            <span aria-hidden="true" className="text-[#7D7569]">·</span>
            <span className="font-mono-num text-[#00E5FF]">{heroStage.bonusLabel}</span>
          </div>
        </div>
      </div>

      {/* Bottom Energy Bar */}
      <div className="w-full max-w-md z-10 obsidian-hud rounded-2xl px-4 py-2.5">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
            <Zap className="w-4 h-4 text-[#F5B041]" />
            <span>
              Energiya:{' '}
              <span className="font-mono-num text-[#FCE38A]">
                {Math.floor(energy)} / {maxEnergy}
              </span>
            </span>
          </div>
          <span className="text-[11px] font-mono-num text-[#A89F91]">+2 / sek</span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#090A0E] border border-[#D4AF37]/20 overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{
              width: `${energyPct}%`,
              background: 'linear-gradient(90deg, #9A7B2C 0%, #F5B041 55%, #FCE38A 100%)',
            }}
          />
        </div>
      </div>

      <TapSplashCanvas ref={splashRef} />
    </div>
  );
};
