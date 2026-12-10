import React, { useEffect, useMemo, useState } from 'react';
import { Lock, Users, Clock, HelpCircle, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  BEASTS,
  CATEGORIES,
  formatCompactCoins,
  getBeastIncomeAtLevel,
  getBeastUpgradeCost,
  getDailyComboTargetIds,
} from '../data/gameData';
import { BeastCategoryId, BeastDefinition } from '../types/game';
import { isBeastReferralUnlocked, isBeastSequenceUnlocked } from '../utils/gameCalculations';
import { getBeastArtUrl, useBeastPortrait } from '../utils/beastArtGenerator';
import { GoldCoinIcon } from './GoldCoinIcon';

interface CardsTabProps {
  coins: number;
  cardLevels: Record<string, number>;
  referralCount: number;
  dailyComboDate: string;
  dailyComboUpgradedIds: string[];
  dailyComboClaimed: boolean;
  celestialSecondsLeft: number;
  onUpgradeBeast: (beast: BeastDefinition) => void;
  onInspectBeast: (beast: BeastDefinition) => void;
}

const formatCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${days} kun ${String(hours).padStart(2, '0')}:${String(mins).padStart(
    2,
    '0'
  )}:${String(secs).padStart(2, '0')}`;
};

const TiltBeastCard: React.FC<{
  beast: BeastDefinition;
  level: number;
  coins: number;
  seqUnlocked: boolean;
  prevBeastName?: string;
  refUnlocked: boolean;
  referralCount: number;
  onUpgrade: () => void;
  onInspect: () => void;
}> = ({
  beast,
  level,
  coins,
  seqUnlocked,
  prevBeastName,
  refUnlocked,
  referralCount,
  onUpgrade,
  onInspect,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);
  const cost = getBeastUpgradeCost(beast, level);
  const currentIncome = getBeastIncomeAtLevel(beast, level);
  const nextIncome = getBeastIncomeAtLevel(beast, level + 1);
  const incomeDelta = nextIncome - currentIncome;
  const canAfford = coins >= cost;

  // Unlocked once previous card is Level 1+ OR this card itself is Level 1+
  const isRevealed = seqUnlocked || level >= 1;
  const isFullyUnlocked = isRevealed && refUnlocked;

  const portraitUrl = useBeastPortrait(beast, isRevealed);
  const fallbackArtUrl = useMemo(
    () => (isRevealed ? getBeastArtUrl(beast) : ''),
    [beast, isRevealed]
  );

  useEffect(() => {
    setImgError(false);
  }, [beast.id, portraitUrl]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 6, ry: nx * 6 });
  };

  // Mystery Silhouette State ONLY while locked (Level 0 and previous card not yet owned)
  if (!isRevealed) {
    return (
      <div className="obsidian-card rounded-2xl p-3 flex flex-col justify-between min-h-[258px] relative overflow-hidden">
        <div
          className="relative h-32 rounded-xl bg-[#07080C] border border-[#D4AF37]/15 flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.12), rgba(7,8,12,0.98) 72%)',
          }}
        >
          <div className="w-16 h-16 rounded-full border border-[#D4AF37]/30 flex items-center justify-center bg-black/50 shadow-[0_0_24px_rgba(212,175,55,0.18)]">
            <HelpCircle className="w-7 h-7 text-[#D4AF37]/75" />
          </div>
          <span className="mt-2 text-[11px] font-mono-num tracking-wider text-[#C89E32]">
            #{beast.order} · Sirli Mavjudot ???
          </span>
        </div>

        <div className="pt-3 space-y-1.5">
          <div className="text-sm font-display font-semibold text-[#A89F91]">
            Sirli Mavjudot ???
          </div>
          <p className="text-[11px] text-[#787066] leading-snug">
            Ochish uchun avval <span className="text-[#D4AF37]">{prevBeastName}</span> kartasini
            sotib oling.
          </p>
        </div>

        <div className="mt-3 py-2 px-3 rounded-xl bg-[#0A0B10] border border-white/5 text-[11px] text-[#787066] flex items-center justify-center gap-1.5 whitespace-nowrap">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>Ketma-ketlik qulfi</span>
        </div>
      </div>
    );
  }

  const displaySrc = imgError ? fallbackArtUrl : portraitUrl || fallbackArtUrl;

  return (
    <div
      onPointerMove={handleMouseMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`rounded-2xl p-2.5 flex flex-col justify-between min-h-[258px] relative overflow-hidden ${
        level > 0 ? 'obsidian-card-active' : 'obsidian-card'
      }`}
    >
      {/* Portrait Frame */}
      <button
        type="button"
        onClick={onInspect}
        className="relative h-32 w-full rounded-xl overflow-hidden border border-[#D4AF37]/35 group text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCE38A]"
      >
        {displaySrc ? (
          <img
            src={displaySrc}
            alt={beast.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-[#0B0C11]" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#07080C]/85 via-transparent to-transparent" />

        {/* Unboxed Top-Right Order & Level Text */}
        <div className="absolute top-2 right-2 text-[10px] font-mono-num text-[#FCE38A] bg-black/70 px-2 py-0.5 rounded-md border border-[#D4AF37]/30">
          {level > 0 ? `Daraja ${level}` : `#${beast.order}`}
        </div>

        {/* Referral Lock Badge (does not black out creature photo) */}
        {!refUnlocked && beast.referralRequired && (
          <div className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-black/75 border border-[#D4AF37]/40 px-2 py-0.5 text-[10px] text-[#FCE38A]">
            <Users className="w-3 h-3 shrink-0" />
            <span className="font-mono-num">
              {referralCount}/{beast.referralRequired}
            </span>
          </div>
        )}

        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-display font-bold text-[#F7E8C8] truncate">
              {beast.name}
            </div>
            <div className="text-[10px] text-[#B8AF9F] truncate">
              {beast.role === 'herbivore' ? "O'txo'r" : 'Yirtqich'} · {beast.latinName}
            </div>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 opacity-85" />
        </div>
      </button>

      {/* Income Stats */}
      <div className="px-1 pt-2.5 space-y-1">
        <div className="flex items-center justify-between text-[11px] gap-1">
          <span className="text-[#9A9183] truncate">Soatiga daromad</span>
          <span className="font-mono-num font-semibold text-emerald-400 whitespace-nowrap">
            {level > 0
              ? `+${formatCompactCoins(currentIncome)}`
              : `+${formatCompactCoins(beast.baseIncome)}`}
          </span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-[#8C8478] gap-1">
          <span className="truncate">Keyingi daraja</span>
          <span className="font-mono-num text-[#E4BA47] whitespace-nowrap">
            +{formatCompactCoins(incomeDelta)}/soat
          </span>
        </div>
      </div>

      {/* Purchase / Upgrade Action — Strict Single-Line Compact Layout */}
      <button
        type="button"
        disabled={!isFullyUnlocked || !canAfford}
        onClick={onUpgrade}
        className={`mt-2.5 w-full min-h-[42px] rounded-xl px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] ${
          !refUnlocked
            ? 'bg-[#171923] text-[#8C8478] border border-white/10 cursor-not-allowed'
            : canAfford
            ? 'bg-gradient-to-r from-[#B88D28] via-[#E4BA47] to-[#FCE38A] text-[#08090C] shadow-md shadow-[#D4AF37]/15'
            : 'bg-[#161820] text-[#7D7569] border border-white/10 cursor-not-allowed'
        }`}
      >
        {!refUnlocked ? (
          <>
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>{beast.referralRequired} do&apos;st kerak</span>
          </>
        ) : (
          <>
            <span>{level > 0 ? 'Kuchaytirish' : 'Sotib olish'}</span>
            <span className="font-mono-num">· {formatCompactCoins(cost)}</span>
            <GoldCoinIcon size={13} />
          </>
        )}
      </button>
    </div>
  );
};

export const CardsTab: React.FC<CardsTabProps> = ({
  coins,
  cardLevels,
  referralCount,
  dailyComboDate,
  dailyComboUpgradedIds,
  dailyComboClaimed,
  celestialSecondsLeft,
  onUpgradeBeast,
  onInspectBeast,
}) => {
  const [activeCategory, setActiveCategory] = useState<BeastCategoryId>('endangered');
  const [showComboHint, setShowComboHint] = useState(false);

  const comboTargets = useMemo(() => getDailyComboTargetIds(dailyComboDate), [dailyComboDate]);
  const comboBeasts = useMemo(
    () => comboTargets.map((id) => BEASTS.find((b) => b.id === id)!),
    [comboTargets]
  );

  const categoryBeasts = useMemo(() => {
    return BEASTS.filter((b) => b.category === activeCategory).sort((a, b) => a.order - b.order);
  }, [activeCategory]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <div className="h-full overflow-y-auto px-3 pt-3 pb-6 max-w-5xl mx-auto space-y-3.5">
      {/* Daily Mystery Combo Banner */}
      <div className="obsidian-card-active rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div>
            <div className="text-xs font-display font-bold text-[#FCE38A] flex items-center gap-1.5">
              <span>Kunlik Sirli Kombo: +1,000,000</span>
              <GoldCoinIcon size={16} />
            </div>
            <p className="text-[11px] text-[#B8AF9F]">
              Bugungi 3 ta sirli mavjudotni oching yoki kuchaytiring
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowComboHint((v) => !v)}
            className="text-[11px] font-medium text-[#E4BA47] hover:text-[#FCE38A] px-2.5 py-1.5 rounded-lg bg-[#0A0B0F] border border-[#D4AF37]/25 min-h-[36px] whitespace-nowrap"
          >
            {showComboHint ? 'Ishorani yopish' : 'Sirli ishora'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {comboBeasts.map((target, idx) => {
            const discovered = dailyComboUpgradedIds.includes(target.id);
            const catTitle = CATEGORIES.find((c) => c.id === target.category)?.title;
            return (
              <div
                key={target.id}
                className={`rounded-xl p-2 border text-center flex flex-col items-center justify-center min-h-[68px] ${
                  discovered
                    ? 'bg-[#1D180C] border-[#FCE38A]/60'
                    : 'bg-[#090A0E] border-[#D4AF37]/20'
                }`}
              >
                {discovered ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-1" />
                    <div className="text-[11px] font-semibold text-[#FCE38A] truncate w-full">
                      {target.name}
                    </div>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-4 h-4 text-[#D4AF37]/70 mb-1" />
                    <div className="text-[11px] font-mono-num text-[#8C8478]">
                      Slot #{idx + 1} · ???
                    </div>
                    {showComboHint && (
                      <div className="text-[9px] text-[#D4AF37] truncate w-full mt-0.5">
                        {catTitle} #{target.order}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {dailyComboClaimed && (
          <div className="mt-2 text-[11px] font-semibold text-emerald-400 text-center">
            Bugungi +1,000,000 Alp Coin mukofoti muvaffaqiyatli qo&apos;shildi!
          </div>
        )}
      </div>

      {/* 4 Category Interactive Filter Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#0B0C11] border border-[#D4AF37]/15">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          const ownedInCat = BEASTS.filter(
            (b) => b.category === cat.id && (cardLevels[b.id] || 0) > 0
          ).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-2 rounded-xl text-left transition-colors min-h-[44px] ${
                active
                  ? 'bg-[#231D10] text-[#FCE38A] border border-[#D4AF37]/50'
                  : 'text-[#A89F91] hover:text-[#F5EFE6] border border-transparent'
              }`}
            >
              <div className="text-xs font-semibold truncate">{cat.title}</div>
              <div className="text-[10px] font-mono-num opacity-75">{ownedInCat} / 8 ochilgan</div>
            </button>
          );
        })}
      </div>

      {/* Category Subtitle & Monthly Celestial Timer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <h2 className="text-base font-display font-bold text-[#F7E8C8]">
            {activeCategoryMeta.title}
          </h2>
          <p className="text-xs text-[#9A9183]">{activeCategoryMeta.subtitle}</p>
        </div>

        {activeCategory === 'celestial' && (
          <div className="obsidian-hud rounded-xl px-3 py-2 flex items-center gap-2 border-[#38BDF8]/35">
            <Clock className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <div className="text-[11px]">
              <span className="text-[#B8AF9F]">Yangi Samoviy Hayvon ochilishigacha: </span>
              <span className="font-mono-num font-bold text-[#7DD3FC]">
                {formatCountdown(celestialSecondsLeft)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 8 Beast Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {categoryBeasts.map((beast) => {
          const level = cardLevels[beast.id] || 0;
          const seq = isBeastSequenceUnlocked(beast, cardLevels);
          const refOk = isBeastReferralUnlocked(beast, referralCount);

          return (
            <TiltBeastCard
              key={beast.id}
              beast={beast}
              level={level}
              coins={coins}
              seqUnlocked={seq.unlocked}
              prevBeastName={seq.prevBeastName}
              refUnlocked={refOk}
              referralCount={referralCount}
              onUpgrade={() => onUpgradeBeast(beast)}
              onInspect={() => onInspectBeast(beast)}
            />
          );
        })}
      </div>
    </div>
  );
};
