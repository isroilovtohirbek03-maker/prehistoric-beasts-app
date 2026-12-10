import React, { useCallback, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Sparkles } from 'lucide-react';
import { HeroStage, FloatingTapNumber } from '../types/game';
import { HeroPedestal3D, TapPulseEvent } from './HeroPedestal3D';
import { GoldCoinIcon } from './GoldCoinIcon';
import { formatCompactCoins } from '../data/gameData';

interface HomeTabProps {
  heroStage: HeroStage;
  energy: number;
  maxEnergy: number;
  tapPower: number;
  passiveIncomePerHour: number;
  ecoHarmonyActive: boolean;
  onTap: () => boolean;
  onOpenEvolutionModal: () => void;
}

const GUARDIAN_BASE_IMG = '/src/assets/images/hero_guardian_armored_1796855893396.jpg';
const GUARDIAN_SOVEREIGN_IMG = '/src/assets/images/hero_cosmic_sovereign_1796855893338.jpg';

export const HomeTab: React.FC<HomeTabProps> = ({
  heroStage,
  energy,
  maxEnergy,
  tapPower,
  passiveIncomePerHour,
  ecoHarmonyActive,
  onTap,
  onOpenEvolutionModal,
}) => {
  const [floatingNumbers, setFloatingNumbers] = useState<FloatingTapNumber[]>([]);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [isPressed, setIsPressed] = useState(false);
  const tapPulseRef = useRef<TapPulseEvent | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const portraitSrc = heroStage.level >= 5 ? GUARDIAN_SOVEREIGN_IMG : GUARDIAN_BASE_IMG;
  const energyPct = Math.max(0, Math.min(100, (energy / maxEnergy) * 100));

  const triggerTapFeedback = useCallback(
    (clientX: number, clientY: number) => {
      const success = onTap();
      if (!success) return;

      const id = nextIdRef.current++;
      tapPulseRef.current = { id, timestamp: Date.now() };

      const rect = stageRef.current?.getBoundingClientRect();
      const x = rect ? clientX - rect.left : 160;
      const y = rect ? clientY - rect.top : 180;

      // 3D parallax impulse toward tap point
      if (rect) {
        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        setTilt({ rx: -ny * 9, ry: nx * 9 });
        setTimeout(() => setTilt({ rx: 0, ry: 0 }), 170);
      }

      setFloatingNumbers((prev) => [...prev.slice(-14), { id, x, y, amount: tapPower }]);
      setTimeout(() => {
        setFloatingNumbers((prev) => prev.filter((item) => item.id !== id));
      }, 860);
    },
    [onTap, tapPower]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsPressed(true);
    triggerTapFeedback(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    setIsPressed(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 5, ry: nx * 5 });
  };

  const handlePointerLeave = () => {
    setIsPressed(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div className="relative flex flex-col items-center justify-between h-full w-full max-w-4xl mx-auto px-3 pt-2 pb-3 select-none overflow-hidden">
      {/* Compact Hero Stage Title & Multiplier Strip */}
      <div className="w-full flex items-center justify-between gap-2 z-10">
        <button
          type="button"
          onClick={onOpenEvolutionModal}
          className="obsidian-hud rounded-xl px-3 py-2 flex items-center gap-2.5 text-left transition-transform active:scale-[0.98] min-h-[44px]"
        >
          <Shield className="w-4 h-4 text-[#E4BA47] shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] text-[#A89F91] leading-tight">Qahramon Darajasi</div>
            <div className="text-xs font-semibold text-[#F7E8C8] truncate">
              {heroStage.uzbekTitle}
            </div>
          </div>
        </button>

        <div className="obsidian-hud rounded-xl px-3 py-2 flex items-center gap-3 min-h-[44px]">
          <div>
            <div className="text-[11px] text-[#A89F91] leading-tight">Bosish kuchi</div>
            <div className="text-xs font-mono-num font-bold text-[#FCE38A]">+{tapPower}</div>
          </div>
          <div className="h-6 w-px bg-[#D4AF37]/20" />
          <div>
            <div className="text-[11px] text-[#A89F91] leading-tight">Soatiga</div>
            <div className="text-xs font-mono-num font-bold text-emerald-400">
              +{formatCompactCoins(passiveIncomePerHour)}
            </div>
          </div>
        </div>
      </div>

      {/* Center Interactive 3D Pedestal + Armored Guardian Stage */}
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-label="Qahramonni bosing va Alp Coin ishlang"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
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
        className="relative flex-1 w-full flex items-center justify-center cursor-pointer touch-manipulation my-1"
      >
        {/* 3D WebGL Holographic Pedestal, Volumetric Beam, Runic Rings & Coin Bursts */}
        <HeroPedestal3D
          ringColor={heroStage.armorPalette.ringColor}
          glowColor={heroStage.armorPalette.glow}
          heroLevel={heroStage.level}
          tapPulseRef={tapPulseRef}
        />

        {/* 3D Parallax Armored Guardian Card/Portrait floating in the Spotlight */}
        <motion.div
          animate={{
            y: [0, -7, 0],
            scale: isPressed ? 0.96 : 1,
          }}
          transition={{
            y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 0.12 },
          }}
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative z-10 flex flex-col items-center pointer-events-none -mt-6"
        >
          {/* Stage Aura Ring Behind Portrait */}
          <div
            className="absolute -inset-3 rounded-[28px] opacity-55 blur-xl pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 35%, ${heroStage.armorPalette.glow}55, transparent 70%)`,
            }}
          />

          <div
            className="relative w-[205px] h-[272px] sm:w-[235px] sm:h-[312px] rounded-[24px] overflow-hidden border shadow-2xl"
            style={{
              borderColor: `${heroStage.armorPalette.primary}99`,
              boxShadow: `0 22px 50px rgba(0,0,0,0.85), 0 0 32px ${heroStage.armorPalette.glow}33`,
            }}
          >
            <img
              src={portraitSrc}
              alt={heroStage.uzbekTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
              draggable={false}
            />

            {/* Holographic Visor Scanline Sweep */}
            <div
              className="visor-scan-line absolute inset-x-0 h-14 pointer-events-none"
              style={{
                background: `linear-gradient(180deg, transparent, ${heroStage.armorPalette.glow}2e, transparent)`,
              }}
            />

            {/* Measured Bottom Scrim + Armor Stage Signifier */}
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/60 to-transparent">
              <div className="flex items-center justify-between text-[11px] text-[#E6D5B8]">
                <span className="font-display font-semibold tracking-wide text-[#FCE38A]">
                  {heroStage.title}
                </span>
                <span className="font-mono-num text-[#D4AF37]">{heroStage.bonusLabel}</span>
              </div>
            </div>
          </div>

          {ecoHarmonyActive && (
            <div className="mt-2 px-3 py-1 rounded-lg bg-[#1A1508]/90 border border-[#D4AF37]/50 flex items-center gap-1.5 text-[11px] text-[#FCE38A]">
              <Sparkles className="w-3.5 h-3.5 text-[#F5D061]" />
              <span>Eco-Harmony faol · +50% Daromad</span>
            </div>
          )}
        </motion.div>

        {/* Floating +Tap Numbers */}
        {floatingNumbers.map((item) => (
          <div
            key={item.id}
            style={{ left: item.x, top: item.y }}
            className="animate-float-up pointer-events-none absolute z-30 flex items-center gap-1 font-mono-num text-xl sm:text-2xl font-bold text-[#FCE38A] drop-shadow-[0_2px_10px_rgba(212,175,55,0.8)]"
          >
            <span>+{item.amount}</span>
            <GoldCoinIcon size={18} />
          </div>
        ))}
      </div>

      {/* Bottom Energy Bar */}
      <div className="w-full max-w-md z-10 obsidian-hud rounded-2xl px-4 py-2.5">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
            <Zap className="w-4 h-4 text-[#F5D061]" />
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
              background: 'linear-gradient(90deg, #9A7B2C 0%, #D4AF37 55%, #FCE38A 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
