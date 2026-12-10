import {
  BEASTS,
  BIOMES,
  HERO_STAGES,
  getBeastIncomeAtLevel,
  getTodayKey,
} from '../data/gameData';
import { BeastDefinition, BiomeId, GameState, HeroStage } from '../types/game';

export const STORAGE_KEY = 'alp_eco_genesis_state_v1';

export const createInitialGameState = (): GameState => {
  const today = getTodayKey();
  return {
    coins: 5_000,
    peakCoins: 5_000,
    energy: 1_000,
    multitapLevel: 1,
    energyLimitLevel: 1,
    freeRefillsRemaining: 3,
    lastRefillResetDate: today,
    lastEnergyTick: Date.now(),
    unlockedBiomes: ['valley'],
    cardLevels: {},
    referralCount: 0,
    dailyComboUpgradedIds: [],
    dailyComboDate: today,
    dailyComboClaimed: false,
    totalTaps: 0,
    // 29 days 23 hours 59 minutes 59 seconds from initial session start
    celestialTimerEnd: Date.now() + ((29 * 24 * 3600 + 23 * 3600 + 59 * 60 + 59) * 1000),
  };
};

export const loadGameState = (): GameState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialGameState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialGameState();
    const today = getTodayKey();
    const merged: GameState = {
      ...base,
      ...parsed,
      unlockedBiomes:
        Array.isArray(parsed.unlockedBiomes) && parsed.unlockedBiomes.length > 0
          ? (parsed.unlockedBiomes as BiomeId[])
          : ['valley'],
      cardLevels: parsed.cardLevels && typeof parsed.cardLevels === 'object' ? parsed.cardLevels : {},
      dailyComboUpgradedIds: Array.isArray(parsed.dailyComboUpgradedIds)
        ? parsed.dailyComboUpgradedIds
        : [],
    };

    if (merged.lastRefillResetDate !== today) {
      merged.freeRefillsRemaining = 3;
      merged.lastRefillResetDate = today;
    }
    if (merged.dailyComboDate !== today) {
      merged.dailyComboDate = today;
      merged.dailyComboUpgradedIds = [];
      merged.dailyComboClaimed = false;
    }

    // Regenerate offline energy since lastEnergyTick
    const now = Date.now();
    const elapsedSec = Math.max(0, Math.floor((now - (merged.lastEnergyTick || now)) / 1000));
    const maxE = getMaxEnergy(merged);
    merged.energy = Math.min(maxE, (merged.energy ?? maxE) + elapsedSec * 2);
    merged.lastEnergyTick = now;
    if (!merged.celestialTimerEnd || merged.celestialTimerEnd <= now) {
      merged.celestialTimerEnd = now + ((29 * 24 * 3600 + 23 * 3600 + 59 * 60 + 59) * 1000);
    }

    return merged;
  } catch {
    return createInitialGameState();
  }
};

export const saveGameState = (state: GameState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
};

export const getHeroStage = (state: GameState): HeroStage => {
  const effectiveCoins = Math.max(state.coins, state.peakCoins);
  let active = HERO_STAGES[0];
  for (const stage of HERO_STAGES) {
    if (effectiveCoins >= stage.minCoins) {
      active = stage;
    }
  }
  return active;
};

export const getNextHeroStage = (current: HeroStage): HeroStage | null => {
  return HERO_STAGES.find((s) => s.level === current.level + 1) ?? null;
};

export const getMaxEnergy = (state: GameState): number => {
  return 1_000 + (state.energyLimitLevel - 1) * 500;
};

export const getTapPower = (state: GameState): number => {
  const hero = getHeroStage(state);
  const baseTap = state.multitapLevel;
  return Math.max(1, Math.round(baseTap * hero.tapBonusMultiplier));
};

export interface EcoHarmonyInfo {
  herbivores: number;
  predators: number;
  isActive: boolean;
  bonusPercent: number;
}

export const getEcoHarmonyInfo = (state: GameState): EcoHarmonyInfo => {
  let herbivores = 0;
  let predators = 0;

  for (const beast of BEASTS) {
    const lvl = state.cardLevels[beast.id] || 0;
    if (lvl > 0) {
      if (beast.role === 'herbivore') herbivores += 1;
      else predators += 1;
    }
  }

  // Eco-Harmony activates when both roles are present and balanced (diff <= 1 or within 30% parity)
  const diff = Math.abs(herbivores - predators);
  const maxRole = Math.max(herbivores, predators);
  const isActive = herbivores >= 1 && predators >= 1 && (diff <= 1 || diff / maxRole <= 0.35);

  return {
    herbivores,
    predators,
    isActive,
    bonusPercent: isActive ? 50 : 0,
  };
};

export const getPassiveIncomePerHour = (state: GameState): number => {
  let baseHourly = 0;
  for (const beast of BEASTS) {
    const lvl = state.cardLevels[beast.id] || 0;
    if (lvl > 0) {
      baseHourly += getBeastIncomeAtLevel(beast, lvl);
    }
  }
  const hero = getHeroStage(state);
  const eco = getEcoHarmonyInfo(state);
  const ecoMultiplier = eco.isActive ? 1.5 : 1.0;
  return Math.round(baseHourly * hero.incomeBonusMultiplier * ecoMultiplier);
};

export const isBeastSequenceUnlocked = (
  beast: BeastDefinition,
  cardLevels: Record<string, number>
): { unlocked: boolean; prevBeastName?: string } => {
  if (beast.order === 1) return { unlocked: true };
  const prevBeast = BEASTS.find(
    (b) => b.category === beast.category && b.order === beast.order - 1
  );
  if (!prevBeast) return { unlocked: true };
  const prevOwned = (cardLevels[prevBeast.id] || 0) >= 1;
  return {
    unlocked: prevOwned,
    prevBeastName: prevBeast.name,
  };
};

export const isBeastReferralUnlocked = (
  beast: BeastDefinition,
  referralCount: number
): boolean => {
  if (!beast.referralRequired) return true;
  return referralCount >= beast.referralRequired;
};

export interface AirdropBreakdown {
  totalScore: number;
  biomePoints: number;
  ecoPoints: number;
  animalLevelsPoints: number;
  heroRankPoints: number;
  friendPoints: number;
  tierName: string;
  estimatedAllocation: string;
}

export const calculateAirdropRating = (state: GameState): AirdropBreakdown => {
  const hero = getHeroStage(state);
  const eco = getEcoHarmonyInfo(state);
  const totalLevels = Object.values(state.cardLevels).reduce((sum, lvl) => sum + lvl, 0);

  const biomePoints = state.unlockedBiomes.length * 1_500;
  const ecoPoints = eco.isActive ? 2_500 : 0;
  const animalLevelsPoints = totalLevels * 420;
  const heroRankPoints = hero.level * 1_200;
  const friendPoints = state.referralCount * 900;

  const rawTotal = biomePoints + ecoPoints + animalLevelsPoints + heroRankPoints + friendPoints;
  const totalScore = Math.round(rawTotal * hero.airdropMultiplier);

  let tierName = 'Bronza Kuzatuvchi';
  if (totalScore >= 80_000) tierName = 'Kosmik Elita (VIP)';
  else if (totalScore >= 35_000) tierName = 'Oltin Imperator';
  else if (totalScore >= 15_000) tierName = 'Platina Qo‘riqchi';
  else if (totalScore >= 5_000) tierName = 'Kumush Tadqiqotchi';

  const alpTokens = (totalScore * 0.18).toFixed(0);
  const estimatedAllocation = `${Number(alpTokens).toLocaleString('en-US').replace(/,/g, ' ')} $ALP`;

  return {
    totalScore,
    biomePoints,
    ecoPoints,
    animalLevelsPoints,
    heroRankPoints,
    friendPoints,
    tierName,
    estimatedAllocation,
  };
};

export const getMultitapUpgradeCost = (level: number): number => {
  return Math.round(1_000 * Math.pow(1.65, level - 1));
};

export const getEnergyLimitUpgradeCost = (level: number): number => {
  return Math.round(1_200 * Math.pow(1.7, level - 1));
};

export const getBiomeAnimalsCount = (state: GameState, biomeId: BiomeId): number => {
  return BEASTS.filter((b) => b.biome === biomeId && (state.cardLevels[b.id] || 0) > 0).length;
};

export const getUnlockedBiomeNames = (state: GameState): string[] => {
  return BIOMES.filter((b) => state.unlockedBiomes.includes(b.id)).map((b) => b.name);
};
