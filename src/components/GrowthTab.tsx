import React from 'react';
import { Award, Zap, BatteryCharging, Sparkles, TrendingUp } from 'lucide-react';
import { BIOMES, formatCompactCoins } from '../data/gameData';
import { GameState, HeroStage } from '../types/game';
import {
  AirdropBreakdown,
  EcoHarmonyInfo,
  getEnergyLimitUpgradeCost,
  getMaxEnergy,
  getMultitapUpgradeCost,
  getTapPower,
} from '../utils/gameCalculations';
import { GoldCoinIcon } from './GoldCoinIcon';

interface GrowthTabProps {
  state: GameState;
  heroStage: HeroStage;
  ecoHarmony: EcoHarmonyInfo;
  airdrop: AirdropBreakdown;
  onUpgradeMultitap: () => void;
  onUpgradeEnergyLimit: () => void;
  onFreeEnergyRefill: () => void;
}

export const GrowthTab: React.FC<GrowthTabProps> = ({
  state,
  heroStage,
  ecoHarmony,
  airdrop,
  onUpgradeMultitap,
  onUpgradeEnergyLimit,
  onFreeEnergyRefill,
}) => {
  const multitapCost = getMultitapUpgradeCost(state.multitapLevel);
  const energyCost = getEnergyLimitUpgradeCost(state.energyLimitLevel);
  const maxEnergy = getMaxEnergy(state);
  const tapPower = getTapPower(state);
  const canRefill = state.freeRefillsRemaining > 0 && state.energy < maxEnergy;

  return (
    <div className="h-full overflow-y-auto px-3 pt-3 pb-6 max-w-4xl mx-auto space-y-4">
      {/* Real-Time Alp Coin Airdrop Rating Card */}
      <div className="obsidian-card-active rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs text-[#D4AF37] font-medium">Alp Coin Ecosystem</div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-[#FCE38A]">
              Alp Coin Airdrop Reytingi
            </h2>
            <p className="text-xs text-[#A89F91] mt-0.5">
              3D biomlar, Eco-Harmony va kolleksiya asosida real vaqtda hisoblanadi
            </p>
          </div>

          <div className="text-right">
            <div className="text-[11px] text-[#A89F91]">Umumiy Ball</div>
            <div className="text-2xl font-mono-num font-bold text-gold-gradient">
              {formatCompactCoins(airdrop.totalScore)}
            </div>
            <div className="text-xs font-semibold text-emerald-400 font-mono-num">
              {airdrop.estimatedAllocation}
            </div>
          </div>
        </div>

        {/* Tier & Multiplier Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#090A0E] border border-[#D4AF37]/20 text-xs">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#FCE38A]" />
            <span className="font-semibold text-[#F7E8C8]">{airdrop.tierName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono-num">
            <span className="text-emerald-400">
              Hudud bonusi: ×{airdrop.expansionMultiplier.toFixed(2)}
            </span>
            <span className="text-[#E4BA47]">
              Qahramon: ×{heroStage.airdropMultiplier.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Real Formula Breakdown Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <div className="rounded-xl bg-[#0B0C11] border border-white/10 p-2.5">
            <div className="text-[10px] text-[#8C8478]">3D Biomlar</div>
            <div className="text-xs font-semibold text-[#F5EFE6] font-mono-num mt-0.5">
              {state.unlockedBiomes.length} / {BIOMES.length}
            </div>
            <div className="text-[10px] font-mono-num text-[#D4AF37]">+{airdrop.biomePoints}</div>
          </div>

          <div className="rounded-xl bg-[#0B0C11] border border-white/10 p-2.5">
            <div className="text-[10px] text-[#8C8478]">Eco-Harmony</div>
            <div className="text-xs font-semibold text-[#F5EFE6] mt-0.5">
              {ecoHarmony.isActive ? 'Faol (+50%)' : 'Nofaol'}
            </div>
            <div className="text-[10px] font-mono-num text-[#D4AF37]">+{airdrop.ecoPoints}</div>
          </div>

          <div className="rounded-xl bg-[#0B0C11] border border-white/10 p-2.5">
            <div className="text-[10px] text-[#8C8478]">Hayvon darajalari</div>
            <div className="text-xs font-semibold text-[#F5EFE6] font-mono-num mt-0.5">
              {Object.values(state.cardLevels).reduce((s, v) => s + v, 0)} daraja
            </div>
            <div className="text-[10px] font-mono-num text-[#D4AF37]">
              +{formatCompactCoins(airdrop.animalLevelsPoints)}
            </div>
          </div>

          <div className="rounded-xl bg-[#0B0C11] border border-white/10 p-2.5">
            <div className="text-[10px] text-[#8C8478]">Qahramon</div>
            <div className="text-xs font-semibold text-[#F5EFE6] font-mono-num mt-0.5">
              Daraja {heroStage.level}
            </div>
            <div className="text-[10px] font-mono-num text-[#D4AF37]">
              +{formatCompactCoins(airdrop.heroRankPoints)}
            </div>
          </div>

          <div className="rounded-xl bg-[#0B0C11] border border-white/10 p-2.5 col-span-2 sm:col-span-1">
            <div className="text-[10px] text-[#8C8478]">Do&apos;stlar</div>
            <div className="text-xs font-semibold text-[#F5EFE6] font-mono-num mt-0.5">
              {state.referralCount} nafar
            </div>
            <div className="text-[10px] font-mono-num text-[#D4AF37]">
              +{formatCompactCoins(airdrop.friendPoints)}
            </div>
          </div>
        </div>
      </div>

      {/* Tap & Energy Boosters Section */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-display font-bold text-[#F7E8C8]">
            Kuchaytirgichlar va Energiya
          </h3>
          <span className="text-[11px] text-[#8C8478] font-mono-num">
            Hozirgi zarba: +{tapPower}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Free Instant Energy Refill */}
          <div className="obsidian-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-950/50 border border-emerald-500/35 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F5EFE6]">
                  Tezkor Energiya Tiklash
                </div>
                <p className="text-xs text-[#9A9183] mt-0.5">
                  Energiyani bir zumda {maxEnergy} gacha to&apos;ldiradi
                </p>
                <div className="text-[11px] font-mono-num text-emerald-400 mt-1">
                  Bepul · Bugun {state.freeRefillsRemaining} / 3 ta qoldi
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={!canRefill}
              onClick={onFreeEnergyRefill}
              className={`w-full min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-transform active:scale-[0.98] ${
                canRefill
                  ? 'bg-emerald-500 text-[#05120C]'
                  : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
              }`}
            >
              {state.energy >= maxEnergy ? "Energiya to'liq" : 'Bepul tiklash'}
            </button>
          </div>

          {/* Multitap Upgrade */}
          <div className="obsidian-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#251E0E] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-[#FCE38A]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F5EFE6]">
                  Bosish kuchi (Multitap)
                </div>
                <p className="text-xs text-[#9A9183] mt-0.5">
                  Har bir bosishda +1 bazaviy tanga qo&apos;shadi
                </p>
                <div className="text-[11px] font-mono-num text-[#E4BA47] mt-1">
                  Daraja {state.multitapLevel} → {state.multitapLevel + 1}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={state.coins < multitapCost}
              onClick={onUpgradeMultitap}
              className={`w-full min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] ${
                state.coins >= multitapCost
                  ? 'bg-gradient-to-r from-[#C89E32] to-[#FCE38A] text-[#090A0D]'
                  : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
              }`}
            >
              <span>Kuchaytirish</span>
              <span className="font-mono-num">· {formatCompactCoins(multitapCost)}</span>
              <GoldCoinIcon size={14} />
            </button>
          </div>

          {/* Energy Limit Upgrade */}
          <div className="obsidian-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1A202C] border border-sky-400/35 flex items-center justify-center shrink-0">
                <BatteryCharging className="w-5 h-5 text-sky-400" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F5EFE6]">Energiya limiti</div>
                <p className="text-xs text-[#9A9183] mt-0.5">
                  Maksimal energiya hajmini +500 ga oshiradi
                </p>
                <div className="text-[11px] font-mono-num text-sky-400 mt-1">
                  {maxEnergy} → {maxEnergy + 500} Energiya
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={state.coins < energyCost}
              onClick={onUpgradeEnergyLimit}
              className={`w-full min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] ${
                state.coins >= energyCost
                  ? 'bg-gradient-to-r from-[#C89E32] to-[#FCE38A] text-[#090A0D]'
                  : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
              }`}
            >
              <span>Kuchaytirish</span>
              <span className="font-mono-num">· {formatCompactCoins(energyCost)}</span>
              <GoldCoinIcon size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Conservation Tip Note */}
      <div className="obsidian-card rounded-2xl p-3.5 flex items-center gap-3 text-xs text-[#B8AF9F]">
        <Zap className="w-4 h-4 text-[#D4AF37] shrink-0" />
        <span>
          Maslahat: O&apos;txo&apos;r va yirtqich turlarni teng muvozanatda saqlab{' '}
          <strong className="text-[#FCE38A]">Eco-Harmony +50%</strong> daromad va Airdrop
          reytingini oshiring.
        </span>
      </div>
    </div>
  );
};
