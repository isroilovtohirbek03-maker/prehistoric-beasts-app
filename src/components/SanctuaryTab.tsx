import React, { useState } from 'react';
import { Lock, Unlock, Compass, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { BIOMES, formatCompactCoins } from '../data/gameData';
import { BeastDefinition, BiomeId } from '../types/game';
import { EcoHarmonyInfo } from '../utils/gameCalculations';
import { Sanctuary3DScene } from './Sanctuary3DScene';
import { GoldCoinIcon } from './GoldCoinIcon';

interface SanctuaryTabProps {
  coins: number;
  unlockedBiomes: BiomeId[];
  cardLevels: Record<string, number>;
  ecoHarmony: EcoHarmonyInfo;
  onUnlockBiome: (biomeId: BiomeId) => void;
  onInspectBeast: (beast: BeastDefinition) => void;
}

export const SanctuaryTab: React.FC<SanctuaryTabProps> = ({
  coins,
  unlockedBiomes,
  cardLevels,
  ecoHarmony,
  onUnlockBiome,
  onInspectBeast,
}) => {
  const [selectedBiome, setSelectedBiome] = useState<BiomeId | null>('valley');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const activeBiomeObj = BIOMES.find((b) => b.id === selectedBiome) ?? BIOMES[0];
  const isActiveUnlocked = unlockedBiomes.includes(activeBiomeObj.id);
  const canAfford = coins >= activeBiomeObj.unlockCost;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#05070C]">
      {/* 100% Full-Viewport Interactive 3D Archipelago */}
      <Sanctuary3DScene
        unlockedBiomes={unlockedBiomes}
        cardLevels={cardLevels}
        selectedBiome={selectedBiome}
        ecoHarmonyActive={ecoHarmony.isActive}
        onSelectBiome={(id) => setSelectedBiome(id)}
        onSelectBeast={onInspectBeast}
      />

      {/* Top Eco-Harmony Status Strip (Compact, single-row, unobstructed center) */}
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
                : 'Eco-Harmony muvozanati'}
            </div>
            <div className="text-[11px] text-[#A89F91] font-mono-num">
              O&apos;txo&apos;rlar: {ecoHarmony.herbivores} · Yirtqichlar: {ecoHarmony.predators}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSelectedBiome(null)}
          className="obsidian-hud rounded-xl px-3 py-2 pointer-events-auto text-xs font-medium text-[#FCE38A] flex items-center gap-1.5 min-h-[44px] active:scale-[0.98]"
        >
          <Compass className="w-4 h-4" />
          <span>360° Umumiy</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(94vw,680px)] z-10 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="obsidian-hud rounded-t-xl px-3.5 py-1.5 text-[11px] font-medium text-[#E5D3B3] flex items-center gap-1.5 border-b-0"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Hududlarni ko&apos;rsatish</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Yashirish</span>
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="w-full obsidian-hud rounded-2xl p-3 space-y-2.5">
            {/* 4 Biome Camera & Focus Switcher */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {BIOMES.map((biome) => {
                const unlocked = unlockedBiomes.includes(biome.id);
                const active = selectedBiome === biome.id;
                return (
                  <button
                    key={biome.id}
                    type="button"
                    onClick={() => setSelectedBiome(biome.id)}
                    className={`px-2.5 py-2 rounded-xl text-left transition-colors min-h-[44px] border ${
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
                    <div className="text-[10px] text-[#8C8478] truncate">{biome.roleFocus}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Biome Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-[#D4AF37]/15">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#F7E8C8] truncate">
                  {activeBiomeObj.name} ·{' '}
                  <span className="text-[#A89F91] font-normal">{activeBiomeObj.subtitle}</span>
                </div>
                <p className="text-[11px] text-[#9A9183] line-clamp-1">
                  {activeBiomeObj.description}
                </p>
              </div>

              {!isActiveUnlocked ? (
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onUnlockBiome(activeBiomeObj.id)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[44px] transition-transform active:scale-[0.98] ${
                    canAfford
                      ? 'bg-gradient-to-r from-[#C89E32] to-[#F5D061] text-[#090A0D]'
                      : 'bg-[#171923] text-[#7D7569] border border-white/10 cursor-not-allowed'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Ochish:</span>
                  <span className="font-mono-num">
                    {formatCompactCoins(activeBiomeObj.unlockCost)}
                  </span>
                  <GoldCoinIcon size={14} />
                </button>
              ) : (
                <div className="shrink-0 text-[11px] font-medium text-emerald-400 px-3 py-1.5 rounded-xl bg-emerald-950/30 border border-emerald-500/25">
                  Hudud ochilgan · Aylantirish uchun suring
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
