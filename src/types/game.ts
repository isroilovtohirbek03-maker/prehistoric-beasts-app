export type TabId = 'asosiy' | 'qoriqxona' | 'kartalar' | 'rivojlanish' | 'dostlar';

export type BeastCategoryId = 'endangered' | 'extinct' | 'dinosaurs' | 'celestial';

export type BiomeId = 'valley' | 'canyon' | 'volcano' | 'sky';

export type EcologicalRole = 'herbivore' | 'predator';

export interface HeroStage {
  level: number;
  title: string;
  uzbekTitle: string;
  minCoins: number;
  bonusLabel: string;
  tapBonusMultiplier: number;
  incomeBonusMultiplier: number;
  airdropMultiplier: number;
  portraitUrl: string;
  visorTint: string;
  armorOverlayClass: string;
  armorPalette: {
    primary: string;
    glow: string;
    ringColor: string;
    description: string;
  };
}

export interface BiomeDefinition {
  id: BiomeId;
  name: string;
  subtitle: string;
  unlockCost: number;
  roleFocus: string;
  description: string;
  accentHex: string;
  aerialImageUrl: string;
  center: [number, number, number];
  mapPos: { x: number; y: number }; // percentage (0-100) on 2.5D satellite world map
}

export interface LandExpansionTier {
  tier: number;
  name: string;
  hectaresLabel: string;
  hectaresValue: number;
  upgradeCost: number;
  maxAnimals: number;
  roamRadiusScale: number;
  airdropBonusMultiplier: number;
}

export interface BeastDefinition {
  id: string;
  order: number; // 1 to 8 within category
  name: string;
  latinName: string;
  category: BeastCategoryId;
  biome: BiomeId;
  role: EcologicalRole;
  baseCost: number;
  baseIncome: number; // coins per hour at level 1
  referralRequired?: number;
  imageUrl?: string; // Set for generated photorealistic assets
  wikiTitle?: string; // Wikipedia / Wikimedia title for live wildlife imagery
  photoPrompt?: string; // Photorealistic wildlife/fantasy render prompt for dynamic fallback
  palette: [string, string, string];
  sceneMood:
    | 'snow_peak'
    | 'winter_forest'
    | 'savannah'
    | 'misty_jungle'
    | 'mossy_branch'
    | 'arctic_aurora'
    | 'deep_ocean'
    | 'rainforest'
    | 'ice_blizzard'
    | 'ice_canyon'
    | 'tropical_isle'
    | 'ancient_forest'
    | 'tundra_snow'
    | 'abyss_ocean'
    | 'valley_meadow'
    | 'golden_mist'
    | 'volcano_jungle'
    | 'lava_peak'
    | 'prehistoric_river'
    | 'misty_canopy'
    | 'dark_ferns'
    | 'lava_cliffs'
    | 'rocky_canyon'
    | 'dorsal_glow'
    | 'solar_flames'
    | 'cosmic_nebula'
    | 'astral_blue'
    | 'celestial_gold'
    | 'thunder_storm'
    | 'crystal_ice'
    | 'solar_corona'
    | 'crescent_moon';
  silhouetteType:
    | 'bigcat'
    | 'rhino'
    | 'gorilla'
    | 'panda'
    | 'bear'
    | 'whale'
    | 'elephant'
    | 'mammoth'
    | 'sabertooth'
    | 'dodo'
    | 'sloth'
    | 'shark'
    | 'moa'
    | 'elk'
    | 'triceratops'
    | 'trex'
    | 'spino'
    | 'brachio'
    | 'raptor'
    | 'ptero'
    | 'ankylo'
    | 'stego'
    | 'phoenix'
    | 'dragon'
    | 'wolf'
    | 'griffin'
    | 'pegasus'
    | 'leviathan'
    | 'lion';
  ecoFact: string;
  habitatNote: string;
}

export interface CategoryDefinition {
  id: BeastCategoryId;
  title: string;
  subtitle: string;
  accentHex: string;
}

export interface FloatingTapNumber {
  id: number;
  x: number;
  y: number;
  amount: number;
}

export interface GameState {
  userId: string;
  coins: number;
  peakCoins: number;
  energy: number;
  multitapLevel: number;
  energyLimitLevel: number;
  freeRefillsRemaining: number;
  lastRefillResetDate: string;
  lastEnergyTick: number;
  unlockedBiomes: BiomeId[];
  biomeExpansions: Record<BiomeId, number>;
  cardLevels: Record<string, number>;
  referralCount: number;
  verifiedReferralIds: string[];
  dailyComboUpgradedIds: string[];
  dailyComboDate: string;
  dailyComboClaimed: boolean;
  totalTaps: number;
  celestialTimerEnd: number;
}
