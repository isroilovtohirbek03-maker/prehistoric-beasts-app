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
  center: [number, number, number];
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
  palette: [string, string, string];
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
  coins: number;
  peakCoins: number;
  energy: number;
  multitapLevel: number;
  energyLimitLevel: number;
  freeRefillsRemaining: number;
  lastRefillResetDate: string;
  lastEnergyTick: number;
  unlockedBiomes: BiomeId[];
  cardLevels: Record<string, number>;
  referralCount: number;
  dailyComboUpgradedIds: string[];
  dailyComboDate: string;
  dailyComboClaimed: boolean;
  totalTaps: number;
  celestialTimerEnd: number;
}
