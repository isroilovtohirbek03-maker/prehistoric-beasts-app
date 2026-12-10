import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  Compass,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layers,
  Maximize2,
} from 'lucide-react';
import { BEASTS, BIOMES, LAND_EXPANSION_TIERS, formatCompactCoins } from '../data/gameData';
import { BeastDefinition, BiomeId } from '../types/game';
import {
  EcoHarmonyInfo,
  getBiomeExpansionTier,
  getTotalExpandedHectares,
} from '../utils/gameCalculations';
import { SanctuarySatelliteMap, SanctuaryTiltMode } from './SanctuarySatelliteMap';
import { GoldCoinIcon } from './GoldCoinIcon';

interface SanctuaryTabProps {
  coins: number;
  unlockedBiomes: BiomeId[];
  biomeExpansions: Record<BiomeId, number>;
  cardLevels: Record<string, number>;
  ecoHarmony: EcoHarmonyInfo;
  onUnlockBiome: (biomeId: BiomeId) => void;
  onExpandBiome: (biomeId: BiomeId) => void;
  onInspectBeast: (beast: BeastDefinition) => void;
}

export const SanctuaryTab: React.FC<SanctuaryTabProps> = ({
  coins,
  unlockedBiomes,
  biomeExpansions,
  cardLevels,
  ecoHarmony,
  onUnlockBiome,
  onExpandBiome,
  onInspectBeast,
}) => {
  const [selectedBiome, setSelectedBiome] = useState<BiomeId | null>(null);
  const [tiltMode, setTiltMode] = useState<SanctuaryTiltMode>('satellite');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const activeBiomeObj = BIOMES.find((b) => b.id === selectedBiome) ?? BIOMES[0];
  const isActiveUnlocked = unlockedBiomes.includes(activeBiomeObj.id);
  const canAffordUnlock = coins >= activeBiomeObj.unlockCost;
  const totalRoaming = Object.values(cardLevels).filter((lvl) => lvl > 0).length;

  const activeTierInfo = getBiomeExpansionTier(biomeExpansions, activeBiomeObj.id);
  const nextExpansionTier =
    activeTierInfo.tier < LAND_EXPANSION_TIERS.length
      ? LAND_EXPANSION_TIERS[activeTierInfo.tier]
      : null;
  const canAffordExpand = nextExpansionTier ? coins >= nextExpansionTier.upgradeCost : false;

  const activeBiomeBeastCount = BEASTS.filter(
    (b) => b.biome === activeBiomeObj.id && (cardLevels[b.id] || 0) > 0
  ).length;

  const totalHectares = getTotalExpandedHectares({
    unlockedBiomes,
    biomeExpansions,
  } as Parameters<typeof getTotalExpandedHectares>[0]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#060B14]">
      {/* High-Detail 2.5D Google Maps / Satellite Sanctuary Map */}
      <SanctuarySatelliteMap
        unlockedBiomes={unlockedBiomes}
        biomeExpansions={biomeExpansions}
        cardLevels={cardLevels}
        selectedBiome={selectedBiome}
        tiltMode={tiltMode}
        ecoHarmonyActive={ecoHarmony.isActive}
        onSelectBiome={(id) => setSelectedBiome(id)}
        onSelectBeast={onInspectBeast}
      />

      {/* Top Eco-Harmony + Google Maps Controls Strip */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="obsidian-hud rounded-xl px-3 py-2 pointer-events-auto flex items-center gap-2.5">
          <Sparkles
            className={`w-4 h-4 shrink-0 ${
              ecoHarmony.isActive ? 'text-[#FCE38A]' : 'text-[#8C8478]'
            }`}
          />
          <div className="text-xs">
            <div className="font-semibold text-[#F5EFE6]">
              {ecoHarmony.isActive
                ? 'Eco-Harmony +50% Income faol'
                : 'Tabiat muvozanati'}
            </div>
            <div className="text-[11px] text-[#A89F91] font-mono-num">
              O&apos;txo&apos;r: {ecoHarmony.herbivores} · Yirtqich: {ecoHarmony.predators} ·
              Jami: {totalRoaming} · {formatCompactCoins(totalHectares)} Ga
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setTiltMode((m) => (m === '3d' ? 'satellite' : '3d'))}
            className="obsidian-hud rounded-xl px-3 py-2 text-xs font-medium text-[#7DD3FC] flex items-center gap-1.5 min-h-[44px] active:scale-[0.98]"
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span>{tiltMode === '3d' ? "Sun'iy yo'ldosh" : '3D Nishab'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedBiome(null)}
            className="obsidian-hud rounded-xl px-3 py-2 text-xs font-medium text-[#FCE38A] flex items-center gap-1.5 min-h-[44px] active:scale-[0.98]"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>Dunyo xaritasi</span>
          </button>
        </div>
      </div>

      {/* Collapsible Bottom Territory & Expansion Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(96vw,780px)] z-10 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="obsidian-hud rounded-t-xl px-3.5 py-1.5 text-[11px] font-medium text-[#E5D3B3] flex items-center gap-1.5 border-b-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Hududlar va kengaytirish</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Yashirish</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full obsidian-hud rounded-2xl p-2.5 sm:p-3 space-y-2.5">
            {/* 4 Living Biomes Switcher */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {BIOMES.map((biome) => {
                const unlocked = unlockedBiomes.includes(biome.id);
                const active = selectedBiome === biome.id;
                const tierInfo = getBiomeExpansionTier(biomeExpansions, biome.id);
                const biomeBeastCount = BEASTS.filter(
                  (b) => b.biome === biome.id && (cardLevels[b.id] || 0) > 0
                ).length;

                return (
                  <button
                    key={biome.id}
                    type="button"
                    onClick={() => setSelectedBiome(biome.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-left transition-colors min-h-[46px] border ${
                      active
                        ? 'bg-[#261F10] border-[#D4AF37]/70 text-[#FCE38A]'
                        : 'bg-[#0B0C11] border-white/10 text-[#C9C1B4] hover:border-[#D4AF37]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-semibold truncate">{biome.name}</span>
                      {unlocked ? (
                        <Unlock className="w-3 h-3 text-emerald-400 shrink-0" />
                      ) : (
                        <Lock className="w-3 h-3 text-[#A89F91] shrink-0" />
                      )}
                    </div>
                    <div className="text-[10px] text-[#8C8478] font-mono-num truncate">
                      {unlocked
                        ? `${tierInfo.hectaresLabel} · ${biomeBeastCount} tur`
                        : `${formatCompactCoins(biome.unlockCost)} tanga`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Biome Land Expansion / Unlock Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#D4AF37]/15">
              <div className="min-w-0 space-y-0.5">
                <div className="text-xs font-semibold text-[#F7E8C8] truncate">
                  {activeBiomeObj.name} ·{' '}
                  <span className="text-[#FCE38A] font-mono-num">
                    {isActiveUnlocked
                      ? `${activeTierInfo.name}: ${activeTierInfo.hectaresLabel}`
                      : activeBiomeObj.subtitle}
                  </span>
                </div>
                <p className="text-[11px] text-[#9A9183] line-clamp-1">
                  {isActiveUnlocked
                    ? `Sig'im: ${activeBiomeBeastCount} / ${activeTierInfo.maxAnimals} hayvon · Airdrop bonusi ×${activeTierInfo.airdropBonusMultiplier.toFixed(2)}`
                    : activeBiomeObj.description}
                </p>
              </div>

              {!isActiveUnlocked ? (
                <button
                  type="button"
                  disabled={!canAffordUnlock}
                  onClick={() => onUnlockBiome(activeBiomeObj.id)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 min-h-[44px] transition-transform active:scale-[0.98] ${
                    canAffordUnlock
                      ? 'bg-gradient-to-r from-[#C89E32] to-[#F5D061] text-[#090A0D]'
                      : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Ochish</span>
                  <span className="font-mono-num">
                    · {formatCompactCoins(activeBiomeObj.unlockCost)}
                  </span>
                  <GoldCoinIcon size={14} />
                </button>
              ) : nextExpansionTier ? (
                <button
                  type="button"
                  disabled={!canAffordExpand}
                  onClick={() => onExpandBiome(activeBiomeObj.id)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 min-h-[44px] transition-transform active:scale-[0.98] ${
                    canAffordExpand
                      ? 'bg-gradient-to-r from-[#10B981] to-[#34D399] text-[#05120C]'
                      : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Kengaytirish → {nextExpansionTier.hectaresLabel}</span>
                  <span className="font-mono-num">
                    · {formatCompactCoins(nextExpansionTier.upgradeCost)}
                  </span>
                  <GoldCoinIcon size={14} />
                </button>
              ) : (
                <div className="shrink-0 text-[11px] font-semibold text-emerald-400 px-3 py-2 rounded-xl bg-emerald-950/35 border border-emerald-500/30 whitespace-nowrap">
                  Maksimal Mega Biosfera faol
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
