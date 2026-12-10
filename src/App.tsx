/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Shield, Mountain, Layers, TrendingUp, Users } from 'lucide-react';
import {
  BIOMES,
  LAND_EXPANSION_TIERS,
  formatCompactCoins,
  getBeastUpgradeCost,
  getDailyComboTargetIds,
  getTodayKey,
} from './data/gameData';
import { BeastDefinition, BiomeId, GameState, TabId } from './types/game';
import {
  calculateAirdropRating,
  getEcoHarmonyInfo,
  getEnergyLimitUpgradeCost,
  getHeroStage,
  getMaxEnergy,
  getMultitapUpgradeCost,
  getNextHeroStage,
  getPassiveIncomePerHour,
  getTapPower,
  isBeastReferralUnlocked,
  isBeastSequenceUnlocked,
  loadGameState,
  saveGameState,
} from './utils/gameCalculations';
import { GoldCoinIcon } from './components/GoldCoinIcon';
import { HomeTab } from './components/HomeTab';
import { SanctuaryTab } from './components/SanctuaryTab';
import { CardsTab } from './components/CardsTab';
import { GrowthTab } from './components/GrowthTab';
import { FriendsTab } from './components/FriendsTab';
import { EvolutionModal } from './components/EvolutionModal';
import { BeastDetailModal } from './components/BeastDetailModal';

const NAV_TABS: { id: TabId; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: 'asosiy', label: 'Asosiy', Icon: Shield },
  { id: 'qoriqxona', label: "Qo'riqxona", Icon: Mountain },
  { id: 'kartalar', label: 'Kartalar', Icon: Layers },
  { id: 'rivojlanish', label: 'Rivojlanish', Icon: TrendingUp },
  { id: 'dostlar', label: "Do'stlar", Icon: Users },
];

export default function App() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [activeTab, setActiveTab] = useState<TabId>('asosiy');
  const [isEvolutionOpen, setIsEvolutionOpen] = useState(false);
  const [inspectedBeast, setInspectedBeast] = useState<BeastDefinition | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const energyRef = useRef(state.energy);

  useEffect(() => {
    energyRef.current = state.energy;
  }, [state.energy]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    // Initialize Telegram Mini App SDK if running inside Telegram
    window.Telegram?.WebApp?.ready?.();
    window.Telegram?.WebApp?.expand?.();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  // 1-second real-time loop: energy +2/sec, passive income per sec, live timer
  useEffect(() => {
    const interval = setInterval(() => {
      const currentNow = Date.now();
      setNowMs(currentNow);

      setState((prev) => {
        const today = getTodayKey();
        const maxE = getMaxEnergy(prev);
        const hourly = getPassiveIncomePerHour(prev);
        const perSecIncome = hourly / 3600;

        const nextCoins = prev.coins + perSecIncome;
        const nextPeak = Math.max(prev.peakCoins, nextCoins);
        const nextEnergy = Math.min(maxE, prev.energy + 2);

        const dayChanged = prev.dailyComboDate !== today;
        const refillReset = prev.lastRefillResetDate !== today;

        return {
          ...prev,
          coins: nextCoins,
          peakCoins: nextPeak,
          energy: nextEnergy,
          lastEnergyTick: currentNow,
          dailyComboDate: dayChanged ? today : prev.dailyComboDate,
          dailyComboUpgradedIds: dayChanged ? [] : prev.dailyComboUpgradedIds,
          dailyComboClaimed: dayChanged ? false : prev.dailyComboClaimed,
          lastRefillResetDate: refillReset ? today : prev.lastRefillResetDate,
          freeRefillsRemaining: refillReset ? 3 : prev.freeRefillsRemaining,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const heroStage = useMemo(() => getHeroStage(state), [state]);
  const nextHeroStage = useMemo(() => getNextHeroStage(heroStage), [heroStage]);
  const maxEnergy = useMemo(() => getMaxEnergy(state), [state]);
  const tapPower = useMemo(() => getTapPower(state), [state]);
  const ecoHarmony = useMemo(() => getEcoHarmonyInfo(state), [state]);
  const passiveIncomePerHour = useMemo(() => getPassiveIncomePerHour(state), [state]);
  const airdrop = useMemo(() => calculateAirdropRating(state), [state]);

  const effectiveCoins = Math.max(state.coins, state.peakCoins);
  const rankProgressPct = useMemo(() => {
    if (!nextHeroStage) return 100;
    const span = nextHeroStage.minCoins - heroStage.minCoins;
    const progress = effectiveCoins - heroStage.minCoins;
    return Math.max(4, Math.min(100, (progress / Math.max(1, span)) * 100));
  }, [effectiveCoins, heroStage, nextHeroStage]);

  const celestialSecondsLeft = Math.max(0, Math.floor((state.celestialTimerEnd - nowMs) / 1000));

  const handleTap = useCallback((): boolean => {
    if (energyRef.current < 1) return false;
    energyRef.current = Math.max(0, energyRef.current - 1);
    setState((prev) => {
      if (prev.energy < 1) return prev;
      const power = getTapPower(prev);
      const nextCoins = prev.coins + power;
      const nextPeak = Math.max(prev.peakCoins, nextCoins);
      return {
        ...prev,
        coins: nextCoins,
        peakCoins: nextPeak,
        energy: Math.max(0, prev.energy - 1),
        totalTaps: prev.totalTaps + 1,
      };
    });
    return true;
  }, []);

  const handleUnlockBiome = useCallback(
    (biomeId: BiomeId) => {
      const biome = BIOMES.find((b) => b.id === biomeId);
      if (!biome) return;
      setState((prev) => {
        if (prev.unlockedBiomes.includes(biomeId) || prev.coins < biome.unlockCost) return prev;
        return {
          ...prev,
          coins: prev.coins - biome.unlockCost,
          unlockedBiomes: [...prev.unlockedBiomes, biomeId],
          biomeExpansions: {
            ...prev.biomeExpansions,
            [biomeId]: Math.max(1, prev.biomeExpansions?.[biomeId] || 1),
          },
        };
      });
      showToast(`${biome.name} ochildi!`);
    },
    [showToast]
  );

  const handleExpandBiome = useCallback(
    (biomeId: BiomeId) => {
      const biome = BIOMES.find((b) => b.id === biomeId);
      if (!biome) return;
      let expandedToast: string | null = null;
      setState((prev) => {
        if (!prev.unlockedBiomes.includes(biomeId)) return prev;
        const currentTier = prev.biomeExpansions?.[biomeId] || 1;
        if (currentTier >= LAND_EXPANSION_TIERS.length) return prev;
        const nextTierObj = LAND_EXPANSION_TIERS[currentTier];
        if (!nextTierObj || prev.coins < nextTierObj.upgradeCost) return prev;
        expandedToast = `${biome.name} ${nextTierObj.hectaresLabel} ga kengaytirildi!`;
        return {
          ...prev,
          coins: prev.coins - nextTierObj.upgradeCost,
          biomeExpansions: {
            ...prev.biomeExpansions,
            [biomeId]: currentTier + 1,
          },
        };
      });
      if (expandedToast) showToast(expandedToast);
    },
    [showToast]
  );

  const handleUpgradeBeast = useCallback(
    (beast: BeastDefinition) => {
      let upgradedMsg: string | null = null;
      setState((prev) => {
        const currentLvl = prev.cardLevels[beast.id] || 0;
        const cost = getBeastUpgradeCost(beast, currentLvl);
        const seq = isBeastSequenceUnlocked(beast, prev.cardLevels);
        const refOk = isBeastReferralUnlocked(beast, prev.referralCount);
        if ((!seq.unlocked && currentLvl === 0) || !refOk || prev.coins < cost) return prev;

        let nextCoins = prev.coins - cost;
        let nextPeak = prev.peakCoins;
        const nextCardLevels = { ...prev.cardLevels, [beast.id]: currentLvl + 1 };

        const targets = getDailyComboTargetIds(prev.dailyComboDate);
        let nextComboIds = prev.dailyComboUpgradedIds;
        let nextComboClaimed = prev.dailyComboClaimed;

        if (targets.includes(beast.id) && !nextComboIds.includes(beast.id)) {
          nextComboIds = [...nextComboIds, beast.id];
          if (nextComboIds.length === 3 && !nextComboClaimed) {
            nextCoins += 1_000_000;
            nextPeak = Math.max(nextPeak, nextCoins);
            nextComboClaimed = true;
            upgradedMsg = 'Kunlik Sirli Kombo bajarildi! +1,000,000 Alp Coin!';
          } else {
            upgradedMsg = `${beast.name} · Sirli Kombo sloti topildi (${nextComboIds.length}/3)!`;
          }
        } else {
          upgradedMsg =
            currentLvl === 0
              ? `${beast.name} qo'riqxonaga qo'shildi!`
              : `${beast.name} Daraja ${currentLvl + 1} ga ko'tarildi!`;
        }

        return {
          ...prev,
          coins: nextCoins,
          peakCoins: Math.max(nextPeak, nextCoins),
          cardLevels: nextCardLevels,
          dailyComboUpgradedIds: nextComboIds,
          dailyComboClaimed: nextComboClaimed,
        };
      });

      if (upgradedMsg) showToast(upgradedMsg);
    },
    [showToast]
  );

  const handleUpgradeMultitap = useCallback(() => {
    setState((prev) => {
      const cost = getMultitapUpgradeCost(prev.multitapLevel);
      if (prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        multitapLevel: prev.multitapLevel + 1,
      };
    });
    showToast('Bosish kuchi oshirildi!');
  }, [showToast]);

  const handleUpgradeEnergyLimit = useCallback(() => {
    setState((prev) => {
      const cost = getEnergyLimitUpgradeCost(prev.energyLimitLevel);
      if (prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        energyLimitLevel: prev.energyLimitLevel + 1,
      };
    });
    showToast('Energiya limiti +500 ga oshirildi!');
  }, [showToast]);

  const handleFreeEnergyRefill = useCallback(() => {
    setState((prev) => {
      const maxE = getMaxEnergy(prev);
      if (prev.freeRefillsRemaining <= 0 || prev.energy >= maxE) return prev;
      return {
        ...prev,
        energy: maxE,
        freeRefillsRemaining: prev.freeRefillsRemaining - 1,
      };
    });
    showToast("Energiya to'liq tiklandi!");
  }, [showToast]);

  return (
    <div className="h-[100dvh] w-full bg-[#060709] text-[#F5EFE6] flex flex-col overflow-hidden relative">
      {/* Subtle Ambient Obsidian Gold Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(212,175,55,0.12), transparent 70%)',
        }}
      />

      {/* TOP HEADER (Always Visible, Compact 56px height) */}
      <header className="relative z-30 h-14 shrink-0 border-b border-[#D4AF37]/20 bg-[#08090D]/95 px-3 sm:px-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsEvolutionOpen(true)}
          className="flex flex-col justify-center text-left min-w-[116px] max-w-[170px] sm:max-w-[220px] min-h-[44px] py-1 group"
        >
          <div className="flex items-center justify-between gap-1.5 text-[11px] font-semibold text-[#F7E8C8] truncate">
            <span className="truncate group-hover:text-[#FCE38A] transition-colors">
              Daraja {heroStage.level} · {heroStage.title}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#151720] border border-[#D4AF37]/25 mt-1 overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-300"
              style={{
                width: `${rankProgressPct}%`,
                background: 'linear-gradient(90deg, #F5B041, #00E5FF)',
              }}
            />
          </div>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <GoldCoinIcon size={26} />
          <span className="text-lg sm:text-2xl font-mono-num font-bold text-gold-gradient drop-shadow-[0_0_16px_rgba(212,175,55,0.35)]">
            {Math.floor(state.coins).toLocaleString('en-US').replace(/,/g, ' ')}
          </span>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[10px] text-[#A89F91] leading-tight hidden sm:block">
            Soatiga daromad
          </div>
          <div className="text-[11px] sm:text-xs font-mono-num font-semibold text-emerald-400 whitespace-nowrap">
            <span className="sm:hidden">Soatiga daromad: </span>+
            {formatCompactCoins(passiveIncomePerHour)} / soat
          </div>
        </div>
      </header>

      {/* MAIN TAB VIEWPORT */}
      <main className="relative flex-1 min-h-0 overflow-hidden z-10">
        {activeTab === 'asosiy' && (
          <HomeTab
            heroStage={heroStage}
            energy={state.energy}
            maxEnergy={maxEnergy}
            tapPower={tapPower}
            totalTaps={state.totalTaps}
            passiveIncomePerHour={passiveIncomePerHour}
            ecoHarmonyActive={ecoHarmony.isActive}
            onTap={handleTap}
            onOpenEvolutionModal={() => setIsEvolutionOpen(true)}
          />
        )}

        {activeTab === 'qoriqxona' && (
          <SanctuaryTab
            coins={state.coins}
            unlockedBiomes={state.unlockedBiomes}
            biomeExpansions={state.biomeExpansions}
            cardLevels={state.cardLevels}
            ecoHarmony={ecoHarmony}
            onUnlockBiome={handleUnlockBiome}
            onExpandBiome={handleExpandBiome}
            onInspectBeast={(b) => setInspectedBeast(b)}
          />
        )}

        {activeTab === 'kartalar' && (
          <CardsTab
            coins={state.coins}
            cardLevels={state.cardLevels}
            referralCount={state.referralCount}
            dailyComboDate={state.dailyComboDate}
            dailyComboUpgradedIds={state.dailyComboUpgradedIds}
            dailyComboClaimed={state.dailyComboClaimed}
            celestialSecondsLeft={celestialSecondsLeft}
            onUpgradeBeast={handleUpgradeBeast}
            onInspectBeast={(b) => setInspectedBeast(b)}
          />
        )}

        {activeTab === 'rivojlanish' && (
          <GrowthTab
            state={state}
            heroStage={heroStage}
            ecoHarmony={ecoHarmony}
            airdrop={airdrop}
            onUpgradeMultitap={handleUpgradeMultitap}
            onUpgradeEnergyLimit={handleUpgradeEnergyLimit}
            onFreeEnergyRefill={handleFreeEnergyRefill}
          />
        )}

        {activeTab === 'dostlar' && (
          <FriendsTab userId={state.userId} referralCount={state.referralCount} />
        )}

        {toastMessage && (
          <div className="pointer-events-none fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl obsidian-card-active text-xs font-semibold text-[#FCE38A] whitespace-nowrap shadow-xl">
            {toastMessage}
          </div>
        )}
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav
        aria-label="Asosiy navigatsiya"
        className="relative z-30 h-[58px] shrink-0 border-t border-[#D4AF37]/20 bg-[#08090D]/95 px-1 sm:px-4 grid grid-cols-5 items-center"
      >
        {NAV_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-[#FCE38A] bg-[#1E180B]'
                  : 'text-[#8C8478] hover:text-[#D7D0C5]'
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-[#F5D061]' : ''}`} />
              <span className="text-[10px] sm:text-[11px] font-medium tracking-tight">
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Modals */}
      <EvolutionModal
        isOpen={isEvolutionOpen}
        onClose={() => setIsEvolutionOpen(false)}
        currentStage={heroStage}
        effectiveCoins={effectiveCoins}
      />

      <BeastDetailModal
        beast={inspectedBeast}
        onClose={() => setInspectedBeast(null)}
        coins={state.coins}
        cardLevels={state.cardLevels}
        referralCount={state.referralCount}
        onUpgradeBeast={handleUpgradeBeast}
      />
    </div>
  );
}
