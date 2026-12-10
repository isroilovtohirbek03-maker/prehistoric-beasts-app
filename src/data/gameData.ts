import {
  BeastCategoryId,
  BeastDefinition,
  BiomeDefinition,
  CategoryDefinition,
  HeroStage,
  LandExpansionTier,
} from '../types/game';

const HERO_IMG_1 = '/assets/aistudio/1796917534317_7fb1a984.jpg';
const HERO_IMG_2 = '/assets/aistudio/1796917563072_a2e6ac7e.jpg';
const HERO_IMG_3 = '/assets/aistudio/1796917579873_fc7eb9d2.jpg';
const HERO_IMG_4 = '/assets/aistudio/1796917592117_83fb95c6.jpg';
const HERO_IMG_5 = '/assets/aistudio/1796917602676_5391520a.jpg';
const HERO_IMG_6 = '/assets/aistudio/1796917623954_fb1faed4.jpg';
const HERO_IMG_7 = '/assets/aistudio/1796917640211_5120cebb.jpg';

export const HERO_STAGES: HeroStage[] = [
  {
    level: 1,
    title: 'Rookie Explorer',
    uzbekTitle: 'Daraja 1: Rookie Explorer',
    minCoins: 0,
    bonusLabel: '+5% Tap',
    tapBonusMultiplier: 1.05,
    incomeBonusMultiplier: 1.0,
    airdropMultiplier: 1.0,
    portraitUrl: HERO_IMG_1,
    visorTint: 'rgba(245, 176, 65, 0.14)',
    armorOverlayClass: 'contrast-105 saturate-105',
    armorPalette: {
      primary: '#F5B041',
      glow: '#FCE38A',
      ringColor: '#F5B041',
      description: 'Alp Coin ekotizimi bo‘ylab ilk qadam: klassik ko‘k diplomatik kostyum.',
    },
  },
  {
    level: 2,
    title: 'Field Researcher',
    uzbekTitle: 'Daraja 2: Field Researcher',
    minCoins: 25_000,
    bonusLabel: '+15% Tap',
    tapBonusMultiplier: 1.15,
    incomeBonusMultiplier: 1.0,
    airdropMultiplier: 1.05,
    portraitUrl: HERO_IMG_2,
    visorTint: 'rgba(0, 210, 211, 0.16)',
    armorOverlayClass: 'contrast-105 saturate-105',
    armorPalette: {
      primary: '#F5B041',
      glow: '#00E5FF',
      ringColor: '#F5B041',
      description: 'Yosh diplomat darajasi: xizmat kepkasi va dala tadqiqot daftari.',
    },
  },
  {
    level: 3,
    title: 'Bio-Ranger',
    uzbekTitle: 'Daraja 3: Bio-Ranger',
    minCoins: 150_000,
    bonusLabel: '+30% Income',
    tapBonusMultiplier: 1.15,
    incomeBonusMultiplier: 1.3,
    airdropMultiplier: 1.15,
    portraitUrl: HERO_IMG_3,
    visorTint: 'rgba(0, 229, 255, 0.16)',
    armorOverlayClass: 'contrast-105 saturate-105',
    armorPalette: {
      primary: '#00E5FF',
      glow: '#F5B041',
      ringColor: '#F5B041',
      description: 'Diplomat: oltin gerbli kepka, ko‘krak nishoni va rasmiy sayohat portfeli.',
    },
  },
  {
    level: 4,
    title: 'Apex Tracker',
    uzbekTitle: 'Daraja 4: Apex Tracker',
    minCoins: 1_000_000,
    bonusLabel: '+50% Income',
    tapBonusMultiplier: 1.25,
    incomeBonusMultiplier: 1.5,
    airdropMultiplier: 1.3,
    portraitUrl: HERO_IMG_4,
    visorTint: 'rgba(245, 176, 65, 0.16)',
    armorOverlayClass: 'contrast-105 saturate-105',
    armorPalette: {
      primary: '#F5B041',
      glow: '#00E5FF',
      ringColor: '#00E5FF',
      description: 'Oltin dafna yaprog‘i tikilgan kepka, kashtali yenglar va kiber-portfel.',
    },
  },
  {
    level: 5,
    title: 'Dino Commander',
    uzbekTitle: 'Daraja 5: Dino Commander',
    minCoins: 5_000_000,
    bonusLabel: '+75% Income',
    tapBonusMultiplier: 1.35,
    incomeBonusMultiplier: 1.75,
    airdropMultiplier: 1.6,
    portraitUrl: HERO_IMG_5,
    visorTint: 'rgba(245, 176, 65, 0.18)',
    armorOverlayClass: 'contrast-105 saturate-105',
    armorPalette: {
      primary: '#F5B041',
      glow: '#FCE38A',
      ringColor: '#F5B041',
      description: 'Oltin epoletlar, naqshli shohona yopinchiq va yorqin energiya hoshiyasi.',
    },
  },
  {
    level: 6,
    title: 'Astral Guardian',
    uzbekTitle: 'Daraja 6: Astral Guardian',
    minCoins: 25_000_000,
    bonusLabel: '+100% Income',
    tapBonusMultiplier: 1.5,
    incomeBonusMultiplier: 2.0,
    airdropMultiplier: 2.0,
    portraitUrl: HERO_IMG_6,
    visorTint: 'rgba(0, 229, 255, 0.18)',
    armorOverlayClass: 'contrast-105 saturate-110',
    armorPalette: {
      primary: '#00E5FF',
      glow: '#F5B041',
      ringColor: '#F5B041',
      description: 'Grand Chancellor: golografik orbital halqa, oliy ordenlar va shohona mantiya.',
    },
  },
  {
    level: 7,
    title: 'Cosmic Sovereign',
    uzbekTitle: 'Daraja 7: Cosmic Sovereign',
    minCoins: 100_000_000,
    bonusLabel: '+250% VIP Airdrop',
    tapBonusMultiplier: 2.0,
    incomeBonusMultiplier: 2.5,
    airdropMultiplier: 3.5,
    portraitUrl: HERO_IMG_7,
    visorTint: 'rgba(0, 229, 255, 0.2)',
    armorOverlayClass: 'contrast-105 saturate-110',
    armorPalette: {
      primary: '#FCE38A',
      glow: '#00E5FF',
      ringColor: '#FCE38A',
      description: 'Supreme Diplomat: golografik qalqonlar, chaqmoq aurasi va VIP Airdrop toji.',
    },
  },
];

export const SANCTUARY_MASTER_MAP_URL =
  '/assets/aistudio/photorealistic-cinematic-aerial-view-of-a-fantasy-_d4e3ed48.jpg';

export const SANCTUARY_LOCK_CREST_URL =
  '/assets/aistudio/swirling-dark-storm-clouds-with-flashes-of-lightni_04705730.png';

export const LAND_EXPANSION_TIERS: LandExpansionTier[] = [
  {
    tier: 1,
    name: '1-bosqich',
    hectaresLabel: '100 Gektar',
    hectaresValue: 100,
    upgradeCost: 0,
    maxAnimals: 3,
    roamRadiusScale: 0.54,
    airdropBonusMultiplier: 1.0,
  },
  {
    tier: 2,
    name: '2-bosqich',
    hectaresLabel: '500 Gektar',
    hectaresValue: 500,
    upgradeCost: 15_000,
    maxAnimals: 5,
    roamRadiusScale: 0.72,
    airdropBonusMultiplier: 1.1,
  },
  {
    tier: 3,
    name: '3-bosqich',
    hectaresLabel: '2,000 Gektar',
    hectaresValue: 2_000,
    upgradeCost: 75_000,
    maxAnimals: 8,
    roamRadiusScale: 0.9,
    airdropBonusMultiplier: 1.25,
  },
  {
    tier: 4,
    name: '4-bosqich',
    hectaresLabel: '10,000 Gektar',
    hectaresValue: 10_000,
    upgradeCost: 300_000,
    maxAnimals: 12,
    roamRadiusScale: 1.08,
    airdropBonusMultiplier: 1.45,
  },
  {
    tier: 5,
    name: '5-bosqich',
    hectaresLabel: 'Mega Biosfera',
    hectaresValue: 50_000,
    upgradeCost: 1_500_000,
    maxAnimals: 20,
    roamRadiusScale: 1.28,
    airdropBonusMultiplier: 1.75,
  },
];

export const BIOMES: BiomeDefinition[] = [
  {
    id: 'valley',
    name: "O'txo'rlar Vodiysi",
    subtitle: 'Zumrad vodiylar va sharsharalar',
    unlockCost: 0,
    roleFocus: "O'txo'rlar makoni",
    description:
      "Tabiiy sharsharalar, yashil o'tloqlar va tinch daryolar bilan qoplangan boshlang'ich ekotizim.",
    accentHex: '#34D399',
    aerialImageUrl: '/assets/aistudio/photorealistic-aerial-view-of-a-lush-emerald-green_5da30749.png',
    center: [-7.2, 0, 5.8],
    mapPos: { x: 26, y: 73 }, // Bottom-left
  },
  {
    id: 'canyon',
    name: 'Yirtqichlar Darasi',
    subtitle: 'Tumanli qoya va qadimiy daralar',
    unlockCost: 10_000,
    roleFocus: 'Yirtqichlar makoni',
    description:
      'Baland tosh qoyalar, ko‘prikli kanyonlar va yirtqich turlar uchun tabiiy ov hududi.',
    accentHex: '#F59E0B',
    aerialImageUrl: '/assets/aistudio/photorealistic-aerial-view-of-a-dramatic-dark-rock_2c0e8609.png',
    center: [-7.2, 0, -6.2],
    mapPos: { x: 74, y: 73 }, // Bottom-right
  },
  {
    id: 'volcano',
    name: 'Dinozavrlar Oroli',
    subtitle: "Vulkanik o'rmon va lava oqimlari",
    unlockCost: 50_000,
    roleFocus: 'Dinozavrlar makoni',
    description:
      "Qizigan magma yoriqlari va gigant paporotnik o'rmonlari orasidagi qadimiy orol.",
    accentHex: '#EF4444',
    aerialImageUrl: '/assets/aistudio/photorealistic-aerial-view-of-a-prehistoric-volcan_3bae4472.png',
    center: [7.2, 0, 5.8],
    mapPos: { x: 26, y: 27 }, // Top-left
  },
  {
    id: 'sky',
    name: "Samoviy Cho'qqilar",
    subtitle: 'Bulutlar ustidagi kristall orollar',
    unlockCost: 250_000,
    roleFocus: 'Samoviy mavjudotlar',
    description:
      "Qutb yog'dusi va oltin energiya oqimlari bilan o'ralgan muallaq kristall tog'lar.",
    accentHex: '#38BDF8',
    aerialImageUrl: '/assets/aistudio/photorealistic-majestic-floating-crystalline-sky-i_2f08a791.png',
    center: [7.2, 4.2, -6.2],
    mapPos: { x: 74, y: 27 }, // Top-right
  },
];

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'endangered',
    title: "Yo'qolish arafasida",
    subtitle: 'Sayyoramizning noyob qo‘riqlanadigan turlari',
    accentHex: '#34D399',
  },
  {
    id: 'extinct',
    title: "Yo'qolganlar",
    subtitle: 'Muzlik davri va qadimiy gigantlar',
    accentHex: '#E5B84B',
  },
  {
    id: 'dinosaurs',
    title: 'Dinozavrlar',
    subtitle: 'Mezozoy davrining ulkan hukmdorlari',
    accentHex: '#F97316',
  },
  {
    id: 'celestial',
    title: 'Samoviy',
    subtitle: 'Kosmik energiyadan yaralgan afsonaviy turlar',
    accentHex: '#38BDF8',
  },
];

export const BEASTS: BeastDefinition[] = [
  // ==========================================
  // 1. YO'QOLISH ARAFASIDA (Endangered - 8)
  // ==========================================
  {
    id: 'qor_qoploni',
    order: 1,
    name: 'Qor Qoploni',
    latinName: 'Panthera uncia',
    category: 'endangered',
    biome: 'canyon',
    role: 'predator',
    baseCost: 800,
    baseIncome: 72, // -60%
    imageUrl: '/src/assets/images/beast_snow_leopard_1796855893396.jpg',
    wikiTitle: 'Snow_leopard',
    palette: ['#E2E8F0', '#334155', '#F5D061'],
    sceneMood: 'snow_peak',
    silhouetteType: 'bigcat',
    habitatNote: "Markaziy Osiyo baland tog' tizmalari",
    ecoFact:
      "O'zbekiston Qizil Kitobiga kiritilgan Qor Qoplonidan dunyoda atigi 4000–6500 dona qolgan. Ular tog' ekotizimi muvozanatining asosiy ko'rsatkichidir.",
  },
  {
    id: 'amur_yolbarsi',
    order: 2,
    name: "Amur Yo'lbarsi",
    latinName: 'Panthera tigris altaica',
    category: 'endangered',
    biome: 'canyon',
    role: 'predator',
    baseCost: 2_400,
    baseIncome: 184, // -60%
    imageUrl: '/src/assets/images/beast_amur_tiger_clean_1796906176693.jpg',
    wikiTitle: 'Siberian_tiger',
    palette: ['#F97316', '#292524', '#FDE047'],
    sceneMood: 'winter_forest',
    silhouetteType: 'bigcat',
    habitatNote: "Uzoq Sharq tayga o'rmonlari",
    ecoFact:
      "Brakonyerlik va o'rmonlarning kesilishi sababli Amur yo'lbarslari soni keskin kamaygan. Har bir yirtqich o'rmondagi yirik tuyoqlilar sonini sog'lom darajada ushlab turadi.",
  },
  {
    id: 'oq_karkidon',
    order: 3,
    name: 'Oq Karkidon',
    latinName: 'Ceratotherium simum',
    category: 'endangered',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 6_200,
    baseIncome: 440,
    imageUrl: '/src/assets/images/white_rhino_portrait_1796927649542.jpg',
    palette: ['#D6CFC2', '#44403C', '#F59E0B'],
    sceneMood: 'savannah',
    silhouetteType: 'rhino',
    habitatNote: 'Afrika savannalari va qo‘riqxonalar',
    ecoFact:
      "Shimoliy Oq Karkidonning dunyoda bor-yo'g'i 2 ta urg'ochisi qolgan. Qonuniy qo'riqxonalar va DNK saqlash dasturlari bu turni butunlay yo'qolib ketishdan asramoqda.",
  },
  {
    id: 'tog_gorillasi',
    order: 4,
    name: "Tog' Gorillasi",
    latinName: 'Gorilla beringei beringei',
    category: 'endangered',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 14_000,
    baseIncome: 1_000,
    referralRequired: 2,
    wikiTitle: 'Mountain_gorilla',
    palette: ['#71717A', '#1E293B', '#34D399'],
    sceneMood: 'misty_jungle',
    silhouetteType: 'gorilla',
    habitatNote: "Virunga vulkanik tog' o'rmonlari",
    ecoFact:
      "Tog' gorillalari DNKsi insonnikiga 98% mos keladi. Ekoturizm va mahalliy jamoalarning hamkorligi tufayli ularning soni asta-sekin tiklanmoqda.",
  },
  {
    id: 'qizil_panda',
    order: 5,
    name: 'Qizil Panda',
    latinName: 'Ailurus fulgens',
    category: 'endangered',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 28_000,
    baseIncome: 1_920,
    wikiTitle: 'Red_panda',
    palette: ['#EA580C', '#14532D', '#FBBF24'],
    sceneMood: 'mossy_branch',
    silhouetteType: 'panda',
    habitatNote: "Himolay bambuk o'rmonlari",
    ecoFact:
      "Qizil pandalar kuniga 13 soatgacha bambuk izlab o'tkazadi. Bambukzorlarni asrash yuzlab boshqa noyob tog' hayvonlarining ham uyini saqlab qoladi.",
  },
  {
    id: 'oq_ayiq',
    order: 6,
    name: 'Oq Ayiq',
    latinName: 'Ursus maritimus',
    category: 'endangered',
    biome: 'canyon',
    role: 'predator',
    baseCost: 55_000,
    baseIncome: 3_680,
    wikiTitle: 'Polar_bear',
    palette: ['#F8FAFC', '#0E7490', '#67E8F9'],
    sceneMood: 'arctic_aurora',
    silhouetteType: 'bear',
    habitatNote: 'Arktika muzliklari va sohillari',
    ecoFact:
      "Global isish tufayli Arktika muzlari erishi oq ayiqlarning yashash maydonini qisqartirmoqda. Uglerod chiqindilarini kamaytirish ularning kelajagini himoya qiladi.",
  },
  {
    id: 'moviy_kit',
    order: 7,
    name: 'Moviy Kit',
    latinName: 'Balaenoptera musculus',
    category: 'endangered',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 110_000,
    baseIncome: 7_000,
    wikiTitle: 'Blue_whale',
    palette: ['#38BDF8', '#0C4A6E', '#BAE6FD'],
    sceneMood: 'deep_ocean',
    silhouetteType: 'whale',
    habitatNote: 'Dunyo okeanlari chuqurliklari',
    ecoFact:
      "Yer yuzida yashagan eng ulkan jonzot bo'lgan Moviy Kit okeanlarda fitoplankton ko'payishiga yordam berib, sayyoramiz kislorodining katta qismini ta'minlaydi.",
  },
  {
    id: 'sumatran_fil',
    order: 8,
    name: 'Sumatran Fil',
    latinName: 'Elephas maximus sumatranus',
    category: 'endangered',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 220_000,
    baseIncome: 13_600,
    wikiTitle: 'Sumatran_elephant',
    palette: ['#A8A29E', '#14532D', '#FBBF24'],
    sceneMood: 'rainforest',
    silhouetteType: 'elephant',
    habitatNote: "Sumatra tropik o'rmonlari",
    ecoFact:
      "Sumatra fillari o'rmon bog'bonlari hisoblanadi — ular yurgan yo'llarida yuzlab daraxt turlarining urug'larini tarqatib, tropik o'rmonlarni yangilaydi.",
  },

  // ==========================================
  // 2. YO'QOLGANLAR (Extinct - 8)
  // ==========================================
  {
    id: 'yungli_mamont',
    order: 1,
    name: 'Yungli Mamont',
    latinName: 'Mammuthus primigenius',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 1_500,
    baseIncome: 136,
    imageUrl: '/src/assets/images/beast_woolly_mammoth_1796855893252.jpg',
    palette: ['#92400E', '#1E293B', '#FDE68A'],
    sceneMood: 'ice_blizzard',
    silhouetteType: 'mammoth',
    habitatNote: 'Pleistotsen davri muz tundrasi',
    ecoFact:
      "Yungli mamontlar qor qatlamini bosib o'tib, abadiy muzliklarni sovuq holda saqlagan. Bugungi olimlar ularning ekotizimdagi o'rnini o'rganib, iqlim o'zgarishini tushunmoqda.",
  },
  {
    id: 'smilodon',
    order: 2,
    name: 'Smilodon',
    latinName: 'Smilodon fatalis',
    category: 'extinct',
    biome: 'canyon',
    role: 'predator',
    baseCost: 4_500,
    baseIncome: 328,
    imageUrl: '/src/assets/images/beast_smilodon_1796903299573.jpg',
    palette: ['#D97706', '#292524', '#FDE047'],
    sceneMood: 'ice_canyon',
    silhouetteType: 'sabertooth',
    habitatNote: 'Qadimiy Amerika tekisliklari',
    ecoFact:
      "Qilich tishli yo'lbars nomi bilan mashhur Smilodon 11 ming yil avval yo'qolgan. Iqlim keskin o'zgarganda yirik yirtqichlar birinchi bo'lib xavf ostida qoladi.",
  },
  {
    id: 'dodo_qushi',
    order: 3,
    name: 'Dodo Qushi',
    latinName: 'Raphus cucullatus',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 11_000,
    baseIncome: 780,
    photoPrompt:
      'single living prehistoric Dodo bird Raphus cucullatus standing on tropical Mauritius island beach with lush green ferns, soft grey plumage, curved beak, national geographic wildlife photography 8k photorealistic',
    palette: ['#94A3B8', '#065F46', '#FBBF24'],
    sceneMood: 'tropical_isle',
    silhouetteType: 'dodo',
    habitatNote: 'Mavrikiy oroli sohillari',
    ecoFact:
      "Dodo qushi inson faoliyati va begona yirtqichlarning orolga keltirilishi oqibatida atigi bir asr ichida butunlay yo'qoldi — bu tabiatni muhofaza qilishning ilk achchiq sabog'idir.",
  },
  {
    id: 'megateriy',
    order: 4,
    name: 'Megateriy',
    latinName: 'Megatherium americanum',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 24_000,
    baseIncome: 1_680,
    referralRequired: 4,
    photoPrompt:
      'single living giant prehistoric ground sloth Megatherium standing in misty South American ancient forest, thick brown shaggy fur, huge claws, national geographic wildlife render 8k photorealistic',
    palette: ['#B45309', '#14532D', '#A3E635'],
    sceneMood: 'ancient_forest',
    silhouetteType: 'sloth',
    habitatNote: 'Janubiy Amerika savannalari',
    ecoFact:
      "Fil kattaligidagi gigant yalqov Megateriy avokado kabi yirik mevali daraxtlarning urug'ini tarqatgan. U yo'qolgach, ko'plab o'simlik turlari ham kamayib ketgan.",
  },
  {
    id: 'junli_karkidon',
    order: 5,
    name: 'Junli Karkidon',
    latinName: 'Coelodonta antiquitatis',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 48_000,
    baseIncome: 3_240,
    photoPrompt:
      'single living ice age Woolly Rhinoceros Coelodonta antiquitatis walking through snowy Siberian steppe, thick reddish-brown fur, long curved front horn, anatomically accurate, photorealistic wildlife photography 8k',
    palette: ['#A16207', '#334155', '#E2E8F0'],
    sceneMood: 'tundra_snow',
    silhouetteType: 'rhino',
    habitatNote: 'Yevroosiyo sovuq dashtlari',
    ecoFact:
      "Qalin jun qoplamasi va ulkan shoxiga ega Junli Karkidon qadimiy g'or suratlarida ko'p tasvirlangan. Ular dasht o'simliklarining xilma-xilligini saqlashda muhim rol o'ynagan.",
  },
  {
    id: 'megalodon',
    order: 6,
    name: 'Megalodon',
    latinName: 'Otodus megalodon',
    category: 'extinct',
    biome: 'canyon',
    role: 'predator',
    baseCost: 95_000,
    baseIncome: 6_200,
    photoPrompt:
      'single colossal prehistoric Megalodon shark swimming underwater in sunlit deep blue ocean rays, massive jaws, realistic marine wildlife photography 8k',
    palette: ['#475569', '#082F49', '#38BDF8'],
    sceneMood: 'abyss_ocean',
    silhouetteType: 'shark',
    habitatNote: 'Qadimiy iliq okeanlar',
    ecoFact:
      "Uzunligi 18 metrgacha yetgan Megalodon okean harorati pasayishi bilan ozuqa zanjirini yo'qotib qirilib ketgan. Bugun akulalarni asrash okeanlar salomatligi uchun zarur.",
  },
  {
    id: 'katta_moa',
    order: 7,
    name: 'Katta Moa',
    latinName: 'Dinornis robustus',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 185_000,
    baseIncome: 11_600,
    photoPrompt:
      'single living Giant Moa prehistoric flightless bird standing in lush emerald New Zealand fern forest, long feathered neck, national geographic wildlife photography 8k photorealistic',
    palette: ['#CA8A04', '#064E3B', '#34D399'],
    sceneMood: 'valley_meadow',
    silhouetteType: 'moa',
    habitatNote: "Yangi Zelandiya o'rmonlari",
    ecoFact:
      "Qanotsiz, bo'yi 3.6 metrgacha yetgan Katta Moa qushlari nazoratsiz ov tufayli yo'qolgan. Zamonaviy ov kvotalari va qo'riqxonalar shunday fojialarning oldini oladi.",
  },
  {
    id: 'megalotseros',
    order: 8,
    name: 'Megalotseros',
    latinName: 'Megaloceros giganteus',
    category: 'extinct',
    biome: 'valley',
    role: 'herbivore',
    baseCost: 360_000,
    baseIncome: 22_400,
    photoPrompt:
      'single majestic Megaloceros Irish Elk giant prehistoric stag with massive wide antlers standing in golden morning mist meadow, anatomically accurate, photorealistic wildlife photography 8k',
    palette: ['#D97706', '#292524', '#FDE68A'],
    sceneMood: 'golden_mist',
    silhouetteType: 'elk',
    habitatNote: 'Qadimiy Irlandiya va Yevroosiyo dashtlari',
    ecoFact:
      "Shoxlarining kengligi 3.5 metrgacha yetgan ulkan bug'u Megalotseros muzlik davri tugab, zich o'rmonlar ko'payganda yashash muhitiga moslasha olmagan.",
  },

  // ==========================================
  // 3. DINOZAVRLAR (Dinosaurs - 8)
  // ==========================================
  {
    id: 'triceratops',
    order: 1,
    name: 'Triceratops',
    latinName: 'Triceratops horridus',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'herbivore',
    baseCost: 4_000,
    baseIncome: 380,
    imageUrl: '/src/assets/images/beast_triceratops_1796855893387.jpg',
    palette: ['#B45309', '#1F2937', '#F97316'],
    sceneMood: 'volcano_jungle',
    silhouetteType: 'triceratops',
    habitatNote: 'Bo‘r davri paporotnik vodiylari',
    ecoFact:
      "Uch shoxli qalqoni bilan mashhur Triceratops poda bo'lib yashagan o'txo'r dinozavr edi. Tabiatda jamoaviy himoya zaif turlarning omon qolish kalitidir.",
  },
  {
    id: 'tirannozavr_rex',
    order: 2,
    name: 'Tirannozavr Rex',
    latinName: 'Tyrannosaurus rex',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'predator',
    baseCost: 12_000,
    baseIncome: 1_040,
    imageUrl: '/src/assets/images/beast_trex_volcano_1796903300497.jpg',
    palette: ['#DC2626', '#18181B', '#F59E0B'],
    sceneMood: 'lava_peak',
    silhouetteType: 'trex',
    habitatNote: 'Mezozoy davri vulkanik o‘rmonlari',
    ecoFact:
      "T-Rex kabi oliy yirtqichlar o'txo'rlar populyatsiyasini tartibga solib, o'simlik qoplamining haddan tashqari yeyilib ketishini to'xtatgan.",
  },
  {
    id: 'spinozavr',
    order: 3,
    name: 'Spinozavr',
    latinName: 'Spinosaurus aegyptiacus',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'predator',
    baseCost: 30_000,
    baseIncome: 2_320,
    photoPrompt:
      'single living prehistoric Spinosaurus dinosaur with tall dorsal sail standing in misty prehistoric river jungle, scaled skin, anatomically accurate, unreal engine 5 cinematic 8k photorealistic',
    palette: ['#14B8A6', '#0F172A', '#FB923C'],
    sceneMood: 'prehistoric_river',
    silhouetteType: 'spino',
    habitatNote: 'Qadimiy botqoqlik va daryo deltalari',
    ecoFact:
      "Suvda ham, quruqlikda ham yashagan Spinozavr daryo ekotizimlarining qanchalik nozik va o'zaro bog'liq ekanini eslatadi. Daryolarni toza saqlash hayot manbaidir.",
  },
  {
    id: 'brahiozavr',
    order: 4,
    name: 'Brahiozavr',
    latinName: 'Brachiosaurus altithorax',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'herbivore',
    baseCost: 65_000,
    baseIncome: 4_800,
    referralRequired: 6,
    photoPrompt:
      'single living Brachiosaurus sauropod dinosaur towering among sunlit jurassic pine trees with golden rays, realistic textured skin, 8k photorealistic paleoart',
    palette: ['#65A30D', '#14532D', '#FACC15'],
    sceneMood: 'misty_canopy',
    silhouetteType: 'brachio',
    habitatNote: 'Yura davri baland ignabargli o‘rmonlari',
    ecoFact:
      "13 metr balandlikdagi daraxt uchlaridan oziqlangan Brahiozavr qadimiy o'rmonlarning yuqori qatlamini quyosh nuri bilan ta'minlab turgan.",
  },
  {
    id: 'velosiraptor',
    order: 5,
    name: 'Velosiraptor',
    latinName: 'Velociraptor mongoliensis',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'predator',
    baseCost: 130_000,
    baseIncome: 9_000,
    photoPrompt:
      'single living Velociraptor predator dinosaur crouched in dark prehistoric fern jungle, sharp golden eyes, detailed scales and subtle feathers, 8k photorealistic cinematic render',
    palette: ['#D97706', '#064E3B', '#EF4444'],
    sceneMood: 'dark_ferns',
    silhouetteType: 'raptor',
    habitatNote: 'Gobi cho‘li qadimiy qumliklari',
    ecoFact:
      "Patli va o'ta tezkor Velosiraptorlar qushlarning qadimiy ajdodlari bilan yaqin qarindosh bo'lib, evolyutsiya zanjirining tirik tarixini ko'rsatadi.",
  },
  {
    id: 'pterodaktil',
    order: 6,
    name: 'Pterodaktil',
    latinName: 'Pteranodon longiceps',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'predator',
    baseCost: 260_000,
    baseIncome: 17_600,
    photoPrompt:
      'single living Pteranodon pterosaur soaring with wide wings above volcanic coastal cliffs at sunset, sharp crest, 8k photorealistic cinematic paleoart',
    palette: ['#6366F1', '#431407', '#FBBF24'],
    sceneMood: 'lava_cliffs',
    silhouetteType: 'ptero',
    habitatNote: 'Qadimiy dengiz qoyalari',
    ecoFact:
      "Qanotlari kengligi 7 metrgacha yetgan uchar sudralib yuruvchilar qirg'oq ekotizimlarida baliqlar muvozanatini saqlagan. Bugun dengiz qushlari xuddi shu vazifani bajaradi.",
  },
  {
    id: 'ankilozavr',
    order: 7,
    name: 'Ankilozavr',
    latinName: 'Ankylosaurus magniventris',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'herbivore',
    baseCost: 520_000,
    baseIncome: 33_600,
    photoPrompt:
      'single living heavily armored Ankylosaurus dinosaur with spiked shell and tail club walking across rocky volcanic canyon, 8k photorealistic paleoart',
    palette: ['#78716C', '#292524', '#FB923C'],
    sceneMood: 'rocky_canyon',
    silhouetteType: 'ankylo',
    habitatNote: 'Toshloq vulqon etaklari',
    ecoFact:
      "Toshdek mustahkam zirhi va og'ir dum to'qmog'iga ega Ankilozavr tinch o'txo'r bo'lsa-da, o'z hududini mardonavor himoya qilgan.",
  },
  {
    id: 'stegozavr',
    order: 8,
    name: 'Stegozavr',
    latinName: 'Stegosaurus stenops',
    category: 'dinosaurs',
    biome: 'volcano',
    role: 'herbivore',
    baseCost: 980_000,
    baseIncome: 62_000,
    photoPrompt:
      'single living Stegosaurus dinosaur with amber dorsal armor plates in lush sunlit prehistoric valley, detailed skin texture, 8k photorealistic paleoart',
    palette: ['#22C55E', '#18181B', '#F59E0B'],
    sceneMood: 'dorsal_glow',
    silhouetteType: 'stego',
    habitatNote: 'Yura davri yashil vodiylari',
    ecoFact:
      "Orqasidagi suyak plastinkalari tana haroratini boshqarishga xizmat qilgan Stegozavr iqlim barqarorligi barcha jonzotlar uchun hayotiy ekanini ko'rsatadi.",
  },

  // ==========================================
  // 4. SAMOVIY (Celestial - 8)
  // ==========================================
  {
    id: 'olovli_feniks',
    order: 1,
    name: 'Olovli Feniks',
    latinName: 'Ignis avis aetheria',
    category: 'celestial',
    biome: 'sky',
    role: 'predator',
    baseCost: 25_000,
    baseIncome: 2_200,
    imageUrl: '/src/assets/images/beast_solar_phoenix_1796855893240.jpg',
    palette: ['#F59E0B', '#451A03', '#FEF08A'],
    sceneMood: 'solar_flames',
    silhouetteType: 'phoenix',
    habitatNote: 'Quyosh nurlari bilan to‘yingan samoviy cho‘qqilar',
    ecoFact:
      "Kuldan qayta tug'iluvchi Feniks ramzi — o'rmon yong'inlaridan keyin ham tabiatni qayta tiklash va millionlab yangi ko'chatlar ekish kuchini ifodalaydi.",
  },
  {
    id: 'kosmik_ajdarho',
    order: 2,
    name: 'Kosmik Ajdarho',
    latinName: 'Draco stellaris',
    category: 'celestial',
    biome: 'sky',
    role: 'predator',
    baseCost: 85_000,
    baseIncome: 6_600,
    imageUrl: '/src/assets/images/beast_cosmic_dragon_1796903301615.jpg',
    palette: ['#38BDF8', '#0C1428', '#FDE047'],
    sceneMood: 'cosmic_nebula',
    silhouetteType: 'dragon',
    habitatNote: 'Muallaq kristall qoyalar orbitasi',
    ecoFact:
      "Yulduz changidan yaralgan Kosmik Ajdarho sayyora atmosferasini quyosh bo'ronlaridan himoya qiluvchi magnit maydon timsolidir.",
  },
  {
    id: 'yulduzli_bori',
    order: 3,
    name: "Yulduzli Bo'ri",
    latinName: 'Lupus nebularis',
    category: 'celestial',
    biome: 'sky',
    role: 'predator',
    baseCost: 210_000,
    baseIncome: 15_200,
    photoPrompt:
      'single majestic celestial silver timber wolf with glowing astral blue nebula fur standing on crystal mountain cliff under aurora borealis, single head, anatomically accurate, unreal engine 5 hyperrealistic wildlife render',
    palette: ['#60A5FA', '#0F172A', '#BAE6FD'],
    sceneMood: 'astral_blue',
    silhouetteType: 'wolf',
    habitatNote: 'Qutb yog‘dusi vodiylari',
    ecoFact:
      "Bo'rilar tabiatda kuchsiz va kasal jonivorlarni saralab, butun o'rmon populyatsiyasini sog'lomlashtiradi. Yulduzli bo'ri bu abadiy tartib qo'riqchisidir.",
  },
  {
    id: 'samoviy_grifon',
    order: 4,
    name: 'Samoviy Grifon',
    latinName: 'Gryphus caelestis',
    category: 'celestial',
    biome: 'sky',
    role: 'herbivore',
    baseCost: 480_000,
    baseIncome: 32_800,
    referralRequired: 10,
    photoPrompt:
      'single regal golden eagle and lion griffin perched above sunlit clouds, golden feathers, single head, anatomically accurate, photorealistic cinematic 8k dark fantasy wildlife portrait',
    palette: ['#EAB308', '#1E1B18', '#FEF08A'],
    sceneMood: 'celestial_gold',
    silhouetteType: 'griffin',
    habitatNote: 'Oltin bulutlar ustidagi qadimiy minora',
    ecoFact:
      "Burgut nigohi va sher jasoratiga ega Samoviy Grifon qadimiy xazina — toza havo va yashil tog'larni qo'riqlovchi afsonaviy posbondir.",
  },
  {
    id: 'chaqmoq_pegas',
    order: 5,
    name: 'Chaqmoq Pegas',
    latinName: 'Pegasus fulminis',
    category: 'celestial',
    biome: 'sky',
    role: 'herbivore',
    baseCost: 950_000,
    baseIncome: 64_000,
    photoPrompt:
      'single luminous sapphire white winged horse pegasus soaring through storm clouds with cyan lightning sparks, anatomically accurate, 8k photorealistic fantasy render',
    palette: ['#38BDF8', '#082F49', '#FDE047'],
    sceneMood: 'thunder_storm',
    silhouetteType: 'pegasus',
    habitatNote: 'Momaqaldiroq bulutlari cho‘qqisi',
    ecoFact:
      "Qanotli tulpor Pegas yomg'ir bulutlarini qurg'oqchil hududlarga yetkazib, cho'llanishga qarshi kurashuvchi toza suv energiyasini anglatadi.",
  },
  {
    id: 'muzli_leviatan',
    order: 6,
    name: 'Muzli Leviatan',
    latinName: 'Leviathan glacialis',
    category: 'celestial',
    biome: 'sky',
    role: 'predator',
    baseCost: 1_850_000,
    baseIncome: 124_000,
    photoPrompt:
      'single colossal crystalline ice dragon whale leviathan glowing cyan gliding beside arctic glaciers, anatomically accurate, hyperrealistic cinematic 8k artwork',
    palette: ['#22D3EE', '#083344', '#E0F2FE'],
    sceneMood: 'crystal_ice',
    silhouetteType: 'leviathan',
    habitatNote: 'Samoviy muz kristallari dengizi',
    ecoFact:
      "Koinot muzliklaridan suzib yuruvchi Leviatan sayyoramiz qutblaridagi chuchuk suv zaxiralarini asrash qanchalik muhimligini eslatadi.",
  },
  {
    id: 'quyosh_arsloni',
    order: 7,
    name: 'Quyosh Arsloni',
    latinName: 'Leo solaris',
    category: 'celestial',
    biome: 'sky',
    role: 'predator',
    baseCost: 3_600_000,
    baseIncome: 236_000,
    photoPrompt:
      'single noble lion with radiant molten gold mane standing on obsidian mountain peak at sunset, single head, anatomically accurate, national geographic photorealistic 8k',
    palette: ['#FB923C', '#431407', '#FEF08A'],
    sceneMood: 'solar_corona',
    silhouetteType: 'lion',
    habitatNote: 'Oltin nurli samoviy taxt',
    ecoFact:
      "Quyosh energiyasi sayyoramizdagi barcha o'simlik va hayvonot olamining asosiy manbaidir. Qayta tiklanuvchi energiyaga o'tish tabiat bilan uyg'unlik garovidir.",
  },
  {
    id: 'oy_qoploni',
    order: 8,
    name: 'Oy Qoploni',
    latinName: 'Panthera lunaris',
    category: 'celestial',
    biome: 'sky',
    role: 'herbivore',
    baseCost: 7_200_000,
    baseIncome: 460_000,
    photoPrompt:
      'single sleek mystical silver violet panther leopard under glowing crescent moon and starry sky, single head, anatomically accurate, photorealistic wildlife photography 8k',
    palette: ['#C4B5FD', '#1E1B4B', '#F5D061'],
    sceneMood: 'crescent_moon',
    silhouetteType: 'bigcat',
    habitatNote: 'Tungi yulduzlar va oy nuri bog‘i',
    ecoFact:
      "Tungi ekotizimlar yorug'lik ifloslanishidan himoyalanganda tungi qushlar, hasharotlar va noyob mushuksimonlar tabiiy maromda yashay oladi.",
  },
];

export const DAILY_COMBO_POOL: [string, string, string][] = [
  ['qor_qoploni', 'yungli_mamont', 'triceratops'],
  ['amur_yolbarsi', 'smilodon', 'tirannozavr_rex'],
  ['oq_karkidon', 'dodo_qushi', 'spinozavr'],
  ['qor_qoploni', 'triceratops', 'olovli_feniks'],
];

export const getTodayKey = () => {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
};

export const getDailyComboTargetIds = (dateKey: string): [string, string, string] => {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % 100000;
  }
  return DAILY_COMBO_POOL[hash % DAILY_COMBO_POOL.length];
};

// Challenging 1.85x upgrade cost multiplier per level
export const getBeastUpgradeCost = (beast: BeastDefinition, currentLevel: number): number => {
  return Math.round(beast.baseCost * Math.pow(1.85, currentLevel));
};

export const getBeastIncomeAtLevel = (beast: BeastDefinition, level: number): number => {
  if (level <= 0) return 0;
  return Math.round(beast.baseIncome * level * Math.pow(1.12, level - 1));
};

export const formatCompactCoins = (value: number): string => {
  const abs = Math.floor(value);
  if (abs >= 1_000_000_000) return `${Number((abs / 1_000_000_000).toFixed(2))}B`;
  if (abs >= 1_000_000) return `${Number((abs / 1_000_000).toFixed(2))}M`;
  if (abs >= 10_000) return `${Number((abs / 1_000).toFixed(1))}K`;
  if (abs >= 1_000) return `${Number((abs / 1_000).toFixed(2))}K`;
  return abs.toLocaleString('en-US').replace(/,/g, ' ');
};
