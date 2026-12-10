import React, { useEffect, useMemo, useState } from 'react';
import { X, Leaf, MapPin, Lock } from 'lucide-react';
import {
  BIOMES,
  formatCompactCoins,
  getBeastIncomeAtLevel,
  getBeastUpgradeCost,
} from '../data/gameData';
import { BeastDefinition } from '../types/game';
import { isBeastReferralUnlocked, isBeastSequenceUnlocked } from '../utils/gameCalculations';
import { getBeastArtUrl, useBeastPortrait } from '../utils/beastArtGenerator';
import { GoldCoinIcon } from './GoldCoinIcon';

interface BeastDetailModalProps {
  beast: BeastDefinition | null;
  onClose: () => void;
  coins: number;
  cardLevels: Record<string, number>;
  referralCount: number;
  onUpgradeBeast: (beast: BeastDefinition) => void;
}

export const BeastDetailModal: React.FC<BeastDetailModalProps> = ({
  beast,
  onClose,
  coins,
  cardLevels,
  referralCount,
  onUpgradeBeast,
}) => {
  const [imgError, setImgError] = useState(false);
  const portraitUrl = useBeastPortrait(beast, Boolean(beast));
  const fallbackArtUrl = useMemo(() => (beast ? getBeastArtUrl(beast) : ''), [beast]);

  useEffect(() => {
    setImgError(false);
  }, [beast?.id, portraitUrl]);

  if (!beast) return null;

  const level = cardLevels[beast.id] || 0;
  const cost = getBeastUpgradeCost(beast, level);
  const currentIncome = getBeastIncomeAtLevel(beast, level);
  const nextIncome = getBeastIncomeAtLevel(beast, level + 1);
  const seq = isBeastSequenceUnlocked(beast, cardLevels);
  const refOk = isBeastReferralUnlocked(beast, referralCount);
  const canUpgrade = (seq.unlocked || level >= 1) && refOk && coins >= cost;
  const biomeMeta = BIOMES.find((b) => b.id === beast.biome);
  const displaySrc = imgError ? fallbackArtUrl : portraitUrl || fallbackArtUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md obsidian-card-active rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col max-h-[88vh]"
      >
        <div className="relative h-52 w-full">
          {displaySrc && (
            <img
              src={displaySrc}
              alt={beast.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E13] via-black/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-black/70 border border-white/15 flex items-center justify-center text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4">
            <div className="text-[11px] font-mono-num text-[#E4BA47]">
              {beast.latinName} · {beast.role === 'herbivore' ? "O'txo'r" : 'Yirtqich'}
            </div>
            <h2 className="text-xl font-display font-bold text-[#FCE38A]">{beast.name}</h2>
          </div>
        </div>

        <div className="p-4 space-y-3.5 overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-[#C9C1B4] pb-2.5 border-b border-[#D4AF37]/15">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>{biomeMeta?.name}</span>
            </div>
            <span className="font-mono-num text-[#FCE38A]">Daraja: {level}</span>
          </div>

          <div className="rounded-2xl bg-[#090B0E] border border-emerald-500/25 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <Leaf className="w-4 h-4" />
              <span>Tabiatni asrash sabog&apos;i</span>
            </div>
            <p className="text-xs text-[#D7D0C5] leading-relaxed">{beast.ecoFact}</p>
            <div className="text-[11px] text-[#8C8478] pt-1">Makon: {beast.habitatNote}</div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#0C0D12] border border-white/10 p-3">
              <div className="text-[11px] text-[#9A9183]">Hozirgi daromad</div>
              <div className="text-sm font-mono-num font-bold text-emerald-400 mt-0.5 whitespace-nowrap">
                +{formatCompactCoins(currentIncome)} / soat
              </div>
            </div>
            <div className="rounded-xl bg-[#0C0D12] border border-white/10 p-3">
              <div className="text-[11px] text-[#9A9183]">Keyingi daraja</div>
              <div className="text-sm font-mono-num font-bold text-[#FCE38A] mt-0.5 whitespace-nowrap">
                +{formatCompactCoins(nextIncome)} / soat
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!canUpgrade}
            onClick={() => onUpgradeBeast(beast)}
            className={`w-full min-h-[48px] rounded-xl px-4 py-3 text-xs sm:text-sm font-bold whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] ${
              canUpgrade
                ? 'bg-gradient-to-r from-[#B88D28] via-[#E4BA47] to-[#FCE38A] text-[#08090C]'
                : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
            }`}
          >
            {!refOk ? (
              <>
                <Lock className="w-4 h-4 shrink-0" />
                <span>{beast.referralRequired} do&apos;st taklif qiling</span>
              </>
            ) : (
              <>
                <span>{level > 0 ? 'Kuchaytirish' : 'Sotib olish'}</span>
                <span className="font-mono-num">· {formatCompactCoins(cost)}</span>
                <GoldCoinIcon size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
