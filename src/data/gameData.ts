import {
  BeastCategoryId,
  BeastDefinition,
  BiomeDefinition,
  BiomeId,
  CategoryDefinition,
  HeroStage,
} from '../types/game';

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
    armorPalette: {
      primary: '#9A7B2C',
      glow: '#D4AF37',
      ringColor: '#C9A227',
      description: "Boshlang'ich obsidian zirh va qahrabo-oltin vizor.",
    },
  },
  {
    level: 2,
    title: 'Field Researcher',
    uzbekTitle: 'Daraja 2: Field Researcher',
    minCoins: 15_000,
    bonusLabel: '+15% Tap',
    tapBonusMultiplier: 1.15,
    incomeBonusMultiplier: 1.0,
    airdropMultiplier: 1.05,
    armorPalette: {
      primary: '#C89E32',
      glow: '#F2C94C',
      ringColor: '#E6B83A',
      description: 'Kuchaytirilgan dala skaneri va oltin yelka qalqonlari.',
    },
  },
  {
    level: 3,
    title: 'Bio-Ranger',
    uzbekTitle: 'Daraja 3: Bio-Ranger',
    minCoins: 50_000,
    bonusLabel: '+30% Income',
    tapBonusMultiplier: 1.15,
    incomeBonusMultiplier: 1.3,
    airdropMultiplier: 1.15,
    armorPalette: {
      primary: '#34D399',
      glow: '#F5D061',
      ringColor: '#34D399',
      description: "Ekotizim rezonatori o'rnatilgan Bio-Ranger zirhi.",
    },
  },
  {
    level: 4,
    title: 'Apex Tracker',
    uzbekTitle: 'Daraja 4: Apex Tracker',
    minCoins: 150_000,
    bonusLabel: '+50% Income',
    tapBonusMultiplier: 1.25,
    incomeBonusMultiplier: 1.5,
    airdropMultiplier: 1.3,
    armorPalette: {
      primary: '#F59E0B',
      glow: '#FDE68A',
      ringColor: '#F59E0B',
      description: "Yirtqichlar izini aniqlovchi golografik vizor va titan qatlam.",
    },
  },
  {
    level: 5,
    title: 'Dino Commander',
    uzbekTitle: 'Daraja 5: Dino Commander',
    minCoins: 500_000,
    bonusLabel: '+75% Income',
    tapBonusMultiplier: 1.35,
    incomeBonusMultiplier: 1.75,
    airdropMultiplier: 1.6,
    armorPalette: {
      primary: '#EA580C',
      glow: '#FBBF24',
      ringColor: '#F97316',
      description: 'Qadimiy ajdarho runalari bilan bezatilgan qo‘mondon zirhi.',
    },
  },
  {
    level: 6,
    title: 'Astral Guardian',
    uzbekTitle: 'Daraja 6: Astral Guardian',
    minCoins: 1_500_000,
    bonusLabel: '+100% Income',
    tapBonusMultiplier: 1.5,
    incomeBonusMultiplier: 2.0,
    airdropMultiplier: 2.0,
    armorPalette: {
      primary: '#60A5FA',
      glow: '#FDE047',
      ringColor: '#93C5FD',
      description: 'Yulduz energiyasi bilan to‘yingan samoviy himoyachi zirhi.',
    },
  },
  {
    level: 7,
    title: 'Cosmic Sovereign',
    uzbekTitle: 'Daraja 7: Cosmic Sovereign',
    minCoins: 5_000_000,
    bonusLabel: '+250% VIP Airdrop',
    tapBonusMultiplier: 2.0,
    incomeBonusMultiplier: 2.5,
    airdropMultiplier: 3.5,
    armorPalette: {
      primary: '#FDE047',
      glow: '#FFF3B0',
      ringColor: '#FCE38A',
      description: 'Mutlaq oltin energiya qanotlari va Kosmik Hukmdor toji.',
    },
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
    center: [-7.5, 0, 5.5],
  },
  {
    id: 'canyon',
    name: 'Yirtqichlar Darasi',
    subtitle: 'Tumanli qoya va qadimiy daralar',
    unlockCost: 10_000,
    roleFocus: 'Yirtqichlar makoni',
    description:
      'Baland obsidian qoyalar, tumanli kanyonlar va yirtqich turlar uchun tabiiy ov hududi.',
    accentHex: '#F59E0B',
    center: [7.5, 0, 5.5],
  },
  {
    id: 'volcano',
    name: 'Dinozavrlar Oroli',
    subtitle: 'Vulkanik o‘rmon va lava oqimlari',
    unlockCost: 50_000,
    roleFocus: 'Dinozavrlar makoni',
    description:
      "Qizigan magma yoriqlari va gigant paporotnik o'rmonlari orasidagi qadimiy orol.",
    accentHex: '#EF4444',
    center: [-6.5, 0, -7.5],
  },
  {
    id: 'sky',
    name: "Samoviy Cho'qqilar",
    subtitle: 'Bulutlar ustidagi kristall orollar',
    unlockCost: 250_000,
    roleFocus: 'Samoviy mavjudotlar',
    description:
      'Qutb yog‘dusi va oltin energiya oqimlari bilan o‘ralgan muallaq kristall tog‘lar.',
    accentHex: '#38BDF8',
    center: [6.5, 3.8, -7.5],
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
    baseIncome: 180,
    imageUrl: '/src/assets/images/beast_snow_leopard_1796855893396.jpg',
    palette: ['#D6DCE5', '#475569', '#F5D061'],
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
    baseIncome: 460,
    palette: ['#EA580C', '#1C1917', '#FDE047'],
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
    baseIncome: 1_100,
    palette: ['#94A3B8', '#334155', '#E2C067'],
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
    baseIncome: 2_500,
    referralRequired: 2,
    palette: ['#3F3F46', '#18181B', '#34D399'],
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
    baseIncome: 4_800,
    palette: ['#C2410C', '#451A03', '#FBBF24'],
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
    baseIncome: 9_200,
    palette: ['#E2E8F0', '#475569', '#38BDF8'],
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
    baseIncome: 17_500,
    palette: ['#1D4ED8', '#0F172A', '#93C5FD'],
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
    baseIncome: 34_000,
    palette: ['#78716C', '#292524', '#D4AF37'],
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
    baseIncome: 340,
    imageUrl: '/src/assets/images/beast_woolly_mammoth_1796855893252.jpg',
    palette: ['#78350F', '#271911', '#FDE68A'],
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
    baseIncome: 820,
    palette: ['#D97706', '#292524', '#FDE047'],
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
    baseIncome: 1_950,
    palette: ['#64748B', '#1E293B', '#FBBF24'],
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
    baseIncome: 4_200,
    referralRequired: 4,
    palette: ['#92400E', '#1C1917', '#A3E635'],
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
    baseIncome: 8_100,
    palette: ['#713F12', '#1C1917', '#E2E8F0'],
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
    baseIncome: 15_500,
    palette: ['#334155', '#090D16', '#38BDF8'],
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
    baseIncome: 29_000,
    palette: ['#A16207', '#1C1917', '#34D399'],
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
    baseIncome: 56_000,
    palette: ['#B45309', '#18181B', '#FDE68A'],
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
    baseIncome: 950,
    imageUrl: '/src/assets/images/beast_triceratops_1796855893387.jpg',
    palette: ['#78350F', '#1F2937', '#F97316'],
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
    baseIncome: 2_600,
    palette: ['#991B1B', '#18181B', '#F59E0B'],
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
    baseIncome: 5_800,
    palette: ['#0F766E', '#111827', '#FB923C'],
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
    baseIncome: 12_000,
    referralRequired: 6,
    palette: ['#3F6212', '#1C1917', '#FACC15'],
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
    baseIncome: 22_500,
    palette: ['#B45309', '#111827', '#EF4444'],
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
    baseIncome: 44_000,
    palette: ['#4338CA', '#0F172A', '#FBBF24'],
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
    baseIncome: 84_000,
    palette: ['#57534E', '#1C1917', '#FB923C'],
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
    baseIncome: 155_000,
    palette: ['#15803D', '#18181B', '#F59E0B'],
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
    baseIncome: 5_500,
    imageUrl: '/src/assets/images/beast_solar_phoenix_1796855893240.jpg',
    palette: ['#F59E0B', '#451A03', '#FEF08A'],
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
    baseIncome: 16_500,
    palette: ['#38BDF8', '#0C1428', '#FDE047'],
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
    baseIncome: 38_000,
    palette: ['#6366F1', '#0F172A', '#E0F2FE'],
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
    baseIncome: 82_000,
    referralRequired: 10,
    palette: ['#D4AF37', '#1E1B18', '#FEF08A'],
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
    baseIncome: 160_000,
    palette: ['#0284C7', '#082F49', '#FDE047'],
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
    baseIncome: 310_000,
    palette: ['#06B6D4', '#083344', '#E0F2FE'],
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
    baseIncome: 590_000,
    palette: ['#EA580C', '#431407', '#FEF08A'],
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
    baseIncome: 1_150_000,
    palette: ['#A78BFA', '#1E1B4B', '#F5D061'],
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

export const getBeastUpgradeCost = (beast: BeastDefinition, currentLevel: number): number => {
  return Math.round(beast.baseCost * Math.pow(1.45, currentLevel));
};

export const getBeastIncomeAtLevel = (beast: BeastDefinition, level: number): number => {
  if (level <= 0) return 0;
  return Math.round(beast.baseIncome * level * Math.pow(1.12, level - 1));
};

export const formatCompactCoins = (value: number): string => {
  const abs = Math.floor(value);
  if (abs >= 1_000_000_000) return `${(abs / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 10_000) return `${(abs / 1_000).toFixed(1)}K`;
  return abs.toLocaleString('en-US').replace(/,/g, ' ');
};
