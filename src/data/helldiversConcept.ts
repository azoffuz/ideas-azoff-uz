import type { StratagemIconId } from '../components/StratagemIcons';

export type StratagemCategory = 'orange' | 'red' | 'cyan' | 'green';

export interface StratagemItem {
  id: string;
  name: string;
  category: StratagemCategory;
  categoryLabel: string;
  icon: StratagemIconId;
  code: string[]; // 'U' | 'D' | 'L' | 'R'
  cooldown: string;
  uses: string;
  summary: string;
  mechanics: string[];
  exclusiveTo?: string;
}

export interface ExosuitUpgrade {
  id: string;
  name: string;
  role: string;
  baseWeaponry: string;
  extraModuleTitle: string;
  extraModuleDesc: string;
  upgrades: {
    slot: string;
    title: string;
    effect: string;
  }[];
}

export interface ArmorCustomSlot {
  slot: string;
  title: string;
  options: { name: string; bonus: string }[];
}

export interface HelperTrainingProfile {
  id: string;
  name: string;
  targetFocus: string;
  loadout: string;
  stratagem: string;
  booster: string;
}

export const POST_META = {
  id: 'helldivers-2-super-fleet-concept',
  number: 'KONSEPT #01',
  domain: 'ideas.azoff.uz',
  title: 'HELLDIVERS 2: Destroyer Supporter, Flotlar, Super Helperlar va 11-Daraja',
  subtitle:
    'Super Destroyer Command Center roli, 90% tezlashgan Eagle Rearm, Sabzirang (Orange) shaxsiy qo‘shin stratagemlari, Exosuit & Armor customizatsiyasi, Turel reload va 11-qiyinlik darajasi uchun to‘liq g‘oya hujjati.',
  author: 'Azizbek (AZOFF)',
  publishedAt: '2026-12-05',
  readTime: '7 daqiqa',
  tags: ['Helldivers 2', 'Game Design', 'Super Destroyer', 'Flotlar', 'Level 11'],
};

export const DESTROYER_SUPPORTER_BUFFS = [
  {
    metric: '-90%',
    label: 'Eagle Rearm Vaqti',
    detail:
      'Command Centerdagi Supporter angar ekipajini to‘g‘ridan-to‘g‘ri boshqaradi — Eagle-1 qaytib o‘q-dori to‘ldirishi deyarli zumda (12–15 soniyada) tugaydi.',
  },
  {
    metric: '2x / -60%',
    label: 'Orbitallar Soni va Cooldown',
    detail:
      'Super Destroyer to‘plari qo‘lda nishonga olingani va zaryadlangani uchun Orbital zarbalar soni oshadi, qayta zaryadlanish vaqti keskin qisqaradi.',
  },
  {
    metric: '+2 ta',
    label: 'Har Bir Helldiverga Qo‘shimcha Stratagem',
    detail:
      'Supporter yerda jang qilmaydi, lekin uning boshqaruv quvvati hisobiga yerdagi har bir Helldiver 4 ta o‘rniga 6 ta stratagem bilan tusha oladi.',
  },
  {
    metric: 'Anti-Jam',
    label: 'Maxsus Anti-Jammer Antenna',
    detail:
      'Stratagem Jammer ishlayotgan hududlarga faqat Supporter yuqoridan maxsus Signal Antenna tashlay oladi — u jammed radiusini kesib, aloqani tiklaydi.',
  },
];

export const FLEET_MECHANICS = [
  {
    title: 'Flotilla Sinxronizatsiyasi (4-Kema Zanjiri)',
    badge: 'FLOT MEXANIKASI',
    description:
      'Har bir missiyada orbitadagi barcha o‘yinchilarning Super Destroyerlari bitta Flotilla sifatida bog‘lanadi. Supporter ularning o‘t ochish navbatini muvofiqlashtiradi.',
    points: [
      'Bir vaqtning o‘zida 3–4 ta Super Destroyerdan kengaytirilgan Orbital Broadside berish imkoniyati.',
      'Flot zaxirasi (Fleet Reserve): bitta kema cooldown bo‘lganda, ikkinchi kema quroli navbatni oladi.',
      'Flot darajasiga qarab (Fleet Tier) kemalarga qo‘shimcha qanot-korvetlar va ta’minot dronlari biriktiriladi.',
    ],
  },
  {
    title: 'SEAF va Flot Logistikasi',
    badge: 'TA’MINOT VA SEAF',
    description:
      'Yerdagi SEAF bo‘linmalari endi passiv dekoratsiya emas — ular flot bilan aloqada bo‘lib, Helldiverlarga amalda yordam beradi.',
    points: [
      'SEAF askarlari Recoilless Rifle, Autocannon, Spear va Airburst kabi qurollarda Team Reload qila oladi.',
      'Flotdan tushgan Resupply kapsulalari yaqinidagi SEAF va Super Helperlar ham avtomatik o‘q-dori oladi.',
      'Flot radar skaneri dushman patrullari va Jammer markazlarini xaritada oldindan belgilab beradi.',
    ],
  },
];

export const HELPER_PROFILES: HelperTrainingProfile[] = [
  {
    id: 'heavy-hunter',
    name: 'Tank-Ovchi (Anti-Armor)',
    targetFocus: 'Bile Titan, Charger, Hulks, Factory Strider',
    loadout: 'Recoilless Rifle / Quasar + Thermite granata',
    stratagem: 'Orbital Railcannon (1 ta shaxsiy orbital)',
    booster: 'Muscle Enhancement',
  },
  {
    id: 'chaff-clear',
    name: 'To‘da Tozalovchi (Crowd Control)',
    targetFocus: 'Hunter, Berserker, Voteless va kichik to‘dalar',
    loadout: 'Stalwart / Flamethrower + Guard Dog',
    stratagem: 'Eagle Cluster Bomb (1 ta shaxsiy eagle)',
    booster: 'Stamina Enhancement',
  },
  {
    id: 'reload-engineer',
    name: 'Team-Reload va Turel Muhandisi',
    targetFocus: 'O‘yinchi yonida yurish, Team Reload va Turel himoyasi',
    loadout: 'Supply Pack + Breaker + Ta’mirlash asbobi',
    stratagem: 'EMS Mortar / Shield Generator',
    booster: 'Hellpod Space Optimization',
  },
  {
    id: 'obj-guardian',
    name: 'Nuqta Himoyachisi (Objective Guard)',
    targetFocus: 'Terminal, Flag va Evakuatsiya hududini ushlab turish',
    loadout: 'Heavy Machine Gun + Ballistic Shield',
    stratagem: 'Orbital Gas Strike (hudud yopish)',
    booster: 'Vitality Enhancement',
  },
];

export const STRATAGEMS: StratagemItem[] = [
  {
    id: 'helper-squad-pod',
    name: 'SH-01 Super Helper Hellpod',
    category: 'orange',
    categoryLabel: 'Sabzirang · Super Helper',
    icon: 'helper-drop-pod',
    code: ['U', 'R', 'D', 'D', 'R'],
    cooldown: '180s',
    uses: 'Cheksiz (1 ta faol otryad)',
    exclusiveTo: 'Barcha Helldiverlar',
    summary:
      'Sizning shaxsiy o‘qitilgan Super Helper askarlaringiz (2 nafar elita jangchi) to‘g‘ridan-to‘g‘ri yoningizga Hellpodda tushadi. Ularni himoya qilishingiz shart.',
    mechanics: [
      'O‘zlari bilan Support Weapon, 1 ta shaxsiy Orbital yoki Eagle, passiv skill va Booster olib tushadi.',
      'Tushishdan oldin Kema terminalida ularga asosiy nishon (Train Target) biriktiriladi.',
    ],
  },
  {
    id: 'helper-target-train',
    name: 'SH-02 Taktik Nishon Buyrug‘i',
    category: 'orange',
    categoryLabel: 'Sabzirang · Super Helper',
    icon: 'helper-target-mark',
    code: ['U', 'U', 'L', 'R'],
    cooldown: '25s',
    uses: 'Cheksiz',
    summary:
      'Super Helperlarning jang maydonidagi asosiy fokusini real vaqtda o‘zgartiradi: og‘ir texnikaga hujum, o‘yinchiga Team Reload yoki hududni qo‘riqlash.',
    mechanics: [
      'Belgilangan dushman yoki terminalga ustuvorlik beradi.',
      'Helperlar tirik qolgan har bir missiyadan keyin tajriba (Skill XP) to‘plab, aniqligi oshadi.',
    ],
  },
  {
    id: 'helper-heavy-team',
    name: 'SH-03 Og‘ir Qo‘llab-Quvvatlash Juftligi',
    category: 'orange',
    categoryLabel: 'Sabzirang · Super Helper',
    icon: 'helper-heavy-squad',
    code: ['D', 'R', 'U', 'L', 'D'],
    cooldown: '240s',
    uses: '2 marta',
    summary:
      'Anti-tank quroli va ryukzaki bilan qurollangan maxsus Super Helper juftligi tushadi; buyruq berilsa darhol sizning qurolingizga Team Reload qiladi.',
    mechanics: [
      'Sizning orqangizdan yurib, Recoilless/Autocannon o‘qlaringizni to‘xtovsiz uzatadi.',
      'O‘zining shaxsiy Boost sifatida portlashdan himoya qiluvchi aura beradi.',
    ],
  },
  {
    id: 'helper-orbital-link',
    name: 'SH-04 Helper Orbital Sinxroni',
    category: 'orange',
    categoryLabel: 'Sabzirang · Super Helper',
    icon: 'helper-orbital-sync',
    code: ['R', 'U', 'D', 'R'],
    cooldown: '110s',
    uses: 'Cheksiz',
    summary:
      'Super Helperlar o‘zlari olib kelgan shaxsiy 1 ta Orbital yoki Eagle zarbasini siz belgilagan koordinataga mustaqil chaqiradi.',
    mechanics: [
      'O‘yinchi band bo‘lganda ham Helperlar alohida burchakdan havo/orbital zarba bera oladi.',
      'Agar Destroyer Supporter jamoada bo‘lsa, bu zarba ham -60% tezroq qayta tiklanadi.',
    ],
  },
  {
    id: 'anti-jammer-antenna',
    name: 'SD-09 Anti-Jammer Signal Antenna',
    category: 'cyan',
    categoryLabel: 'Supporter · Flot Aloqasi',
    icon: 'anti-jammer-antenna',
    code: ['U', 'L', 'U', 'R', 'D'],
    cooldown: '95s',
    uses: 'Cheksiz',
    exclusiveTo: 'Faqat Destroyer Supporter',
    summary:
      'Automaton Stratagem Jammer yoki Ion Storm hududiga yuqoridan tashlanadigan mustahkamlangan signal minorasi. Jammed ta’sirini keskin kamaytiradi.',
    mechanics: [
      'Tushgan joyidan 65m radiusda stratagem chaqirishni tiklaydi (yoki cooldown jarimasini olib tashlaydi).',
      'Dushmanlar antennani nishonga oladi — yerdagi jamoa uni himoya qilishi kerak.',
    ],
  },
  {
    id: 'orbital-fleet-broadside',
    name: 'Orbital Flot Broadside (4-Kema Salvos)',
    category: 'red',
    categoryLabel: 'Orbital · Flot Zarbasi',
    icon: 'orbital-fleet-broadside',
    code: ['R', 'D', 'R', 'D', 'U', 'U'],
    cooldown: '210s (Supporter bilan 85s)',
    uses: '3 marta',
    summary:
      'Orbitadagi butun Flotilla kemalari bir chiziq bo‘ylab navbatma-navbat 380mm va 120mm sinxron zarba beradi.',
    mechanics: [
      'Destroyer Supporter boshqarsa, zarba tarqalishi torayadi va aniqligi 2 barobar oshadi.',
      '11-darajadagi gigant qal’alar va Bosslarni yo‘q qilish uchun mo‘ljallangan.',
    ],
  },
  {
    id: 'orbital-ion-overcharge',
    name: 'Orbital Ion Overcharge (EMP + Plazma)',
    category: 'red',
    categoryLabel: 'Orbital · Taktik Zarba',
    icon: 'orbital-ion-overcharge',
    code: ['R', 'R', 'D', 'L'],
    cooldown: '90s (Supporter bilan 36s)',
    uses: 'Cheksiz',
    summary:
      'Keng hududda barcha robot va illuminate qalqonlarini o‘chiradigan kuchli EMP impuls va ortidan plazma portlashi.',
    mechanics: [
      'Factory Strider va Harvester qalqonlarini bir zarbada tushiradi.',
      'Turellarga zarar yetkazmaydi, aksincha qisqa muddat tezligini oshiradi.',
    ],
  },
  {
    id: 'orbital-smoke-corridor',
    name: 'Orbital Tutun Koridori',
    category: 'red',
    categoryLabel: 'Orbital · Himoya Devori',
    icon: 'orbital-smoke-corridor',
    code: ['R', 'D', 'L', 'U'],
    cooldown: '75s (Supporter bilan 30s)',
    uses: 'Cheksiz',
    summary:
      'Jamoa harakat yo‘nalishi bo‘ylab 80 metrlik uzun termik tutun devorini hosil qiladi.',
    mechanics: [
      'Dushman lazer va snayper nishonini butunlay uzadi.',
      'Super Helperlar va SEAF askarlari tutun ichidan chiqib flank hujumi qila oladi.',
    ],
  },
  {
    id: 'orbital-rail-volley',
    name: 'Orbital Twin Railcannon Volley',
    category: 'red',
    categoryLabel: 'Orbital · Flot Zarbasi',
    icon: 'orbital-rail-volley',
    code: ['R', 'U', 'D', 'D', 'R'],
    cooldown: '140s (Supporter bilan 58s)',
    uses: 'Cheksiz',
    summary:
      'Ikkita qo‘shni Super Destroyerdan bir soniya farq bilan eng yirik ikkita nishonga avtomatik railgun o‘qi uriladi.',
    mechanics: [
      'Bir vaqtning o‘zida 2 ta Bile Titan yoki 2 ta Hulkni yo‘q qilishga qodir.',
    ],
  },
  {
    id: 'eagle-napalm-carpet',
    name: 'Eagle-1 Termobaric Gilam Bombasi',
    category: 'red',
    categoryLabel: 'Eagle · Havo Zarbasi',
    icon: 'eagle-napalm-carpet',
    code: ['U', 'R', 'D', 'D', 'R'],
    cooldown: 'Rearm: 120s (Supporter bilan 12s!)',
    uses: '3 ta reys',
    summary:
      'Eagle-1 uzun yo‘lak bo‘ylab yuqori haroratli termobaric bombalar tashlaydi va dushman to‘lqinini olov devori bilan to‘xtatadi.',
    mechanics: [
      'Destroyer Supporter bilan Eagle Rearm 90% tezlashgani bois deyarli uzluksiz havo yordami beriladi.',
    ],
  },
  {
    id: 'turret-ammo-backpack',
    name: 'TA-01 Turret Ammo Backpack',
    category: 'green',
    categoryLabel: 'Turel Bonus · Slot Egallamaydi',
    icon: 'turret-ammo-pack',
    code: ['D', 'D', 'U', 'R'],
    cooldown: '90s',
    uses: 'Har turel egasida o‘rnatilgan',
    exclusiveTo: 'Turel (Sentry) olgan o‘yinchi',
    summary:
      'Alohida stratagem sloti egallamaydi! Har qanday Sentry/Turel tanlagan o‘yinchida avtomatik paydo bo‘ladigan maxsus o‘q-dori ryukzagi.',
    mechanics: [
      'Bo‘shab qolgan Autocannon, Rocket, Gatling yoki Mortar turellarini 3 soniyada to‘liq reload qiladi.',
      'Bir ryukzakda 4 ta to‘liq qayta zaryadlash (reload) zaxirasi bor va turelni qisman ta’mirlaydi.',
    ],
  },
  {
    id: 'exo-vanguard-mech',
    name: 'EXO-52 "Vanguard" Flot Exosuiti',
    category: 'cyan',
    categoryLabel: 'Exosuit · Yangi Avlod',
    icon: 'exo-vanguard',
    code: ['L', 'D', 'R', 'U', 'L', 'D', 'D'],
    cooldown: '420s',
    uses: '2 marta',
    summary:
      'Og‘ir plazma to‘pi va yelkada o‘rnatilgan stratagem otish moslamasiga ega yangi avlod Exosuit.',
    mechanics: [
      'Kabina ichidan chiqmasdan turib yelkadan stratagem mayog‘ini otish mumkin.',
      'Qisqa masofaga sakrash uchun Jump-Jet booster bilan jihozlangan.',
    ],
  },
];

export const EXOSUIT_UPGRADES: ExosuitUpgrade[] = [
  {
    id: 'patriot',
    name: 'EXO-45 Patriot',
    role: 'Piyodalar va O‘rta Texnika Yo‘q Qiluvchi',
    baseWeaponry: 'Og‘ir Minigun + 14 ta Raketa Pod',
    extraModuleTitle: 'Qo‘shimcha Modul: Boshqariladigan Mikro-Raketalar + Tutun Flares',
    extraModuleDesc:
      'O‘q-dori tugashiga yaqin avtomatik issiqlik tutunini chiqaradi va raketalar nishonni kuzatib boradi (Homing Micro-Pods).',
    upgrades: [
      {
        slot: '1-Slot (Kabina)',
        title: 'Stratagem Launcher',
        effect: 'Exosuitdan tushmasdan turib orbital va eagle mayog‘ini 35 metrga otish imkoni.',
      },
      {
        slot: '2-Slot (O‘q-dori)',
        title: 'Dual-Feed Drum',
        effect: 'Minigun sig‘imi +40% oshadi, qizib ketish tezligi kamayadi.',
      },
      {
        slot: '3-Slot (Zirh)',
        title: 'Nanite Field Repair',
        effect: 'Jangdan tashqarida 15 soniya turganda korpusning 25% qismini tiklaydi.',
      },
    ],
  },
  {
    id: 'emancipator',
    name: 'EXO-49 Emancipator',
    role: 'Og‘ir Zirh va Qal’a Buzuvchi',
    baseWeaponry: 'Qo‘sh Autocannon (Twin AC)',
    extraModuleTitle: 'Qo‘shimcha Modul: APHE / Flak O‘q Rejimi + Reaktiv Zirh',
    extraModuleDesc:
      'Bir tugma bilan zirh teshuvchi (APHE) va havodagi Shrieker/Gunshiplarni uradigan Flak snaryadlarga o‘tish imkoni.',
    upgrades: [
      {
        slot: '1-Slot (Qurol)',
        title: 'Cooldown Ammo Fabricator',
        effect: 'Har 45 soniyada zaxira barabaniga +20 ta autocannon snaryadi ishlab chiqaradi.',
      },
      {
        slot: '2-Slot (Zirh)',
        title: 'ERA Reactive Plates',
        effect: 'Birinchi Charger zarbasi yoki Cannon minorasi o‘qini 100% yutib qoladi.',
      },
      {
        slot: '3-Slot (Harakat)',
        title: 'Kinetic Ram',
        effect: 'Sprint paytida kichik va o‘rta dushmanlarni ezib o‘tishda shikast olmaydi.',
      },
    ],
  },
  {
    id: 'vanguard',
    name: 'EXO-52 Vanguard (Yangi)',
    role: '11-Daraja Flot Hujum Mexi',
    baseWeaponry: 'Plazma Cannon + Yelka Lazer',
    extraModuleTitle: 'Qo‘shimcha Modul: Jump-Jet Thruster + Energiya Qalqoni',
    extraModuleDesc:
      'Qoyalardan sakrab o‘tish uchun Jump-Jet va old tomondan 5 soniya lazer/plazmani to‘sadigan energiya qalqoni.',
    upgrades: [
      {
        slot: '1-Slot (Energiya)',
        title: 'Overcharge Core',
        effect: 'Destroyer Supporter yaqinida bo‘lsa qurollar 25% tezroq soviydi.',
      },
      {
        slot: '2-Slot (Kabina)',
        title: 'Ejector Seat + Hellbomb',
        effect: 'Mech portlashidan 1 soniya oldin uchuvchini yuqoriga otadi va o‘zini portlatadi.',
      },
      {
        slot: '3-Slot (Aloqa)',
        title: 'Built-in Beacon Uplink',
        effect: 'Jammer zonasiga chidamlilik +50%.',
      },
    ],
  },
];

export const ARMOR_CUSTOMIZATIONS: ArmorCustomSlot[] = [
  {
    slot: 'Zirh Rangi & Kamo',
    title: 'Taktik Qoplama va Material',
    options: [
      { name: 'Super Earth Classic (Qora / Sariq)', bonus: 'Standart rasmiy ko‘rinish' },
      { name: 'Desert / Jungle / Arctic Adaptive', bonus: 'Mos sayyoralarda patrul ko‘rish masofasini -15% qisqartiradi' },
      { name: 'Obsidian Fleet Spec-Ops', bonus: 'Tungi missiyalarda yashirinish (Stealth) bonusi' },
    ],
  },
  {
    slot: 'Modulli Passiv Perk',
    title: 'Zirhga Alohida Perk O‘rnatish',
    options: [
      { name: 'Servo-Assisted + Med-Kit', bonus: 'Uzoqqa otish (+30%) va +2 ta Stim' },
      { name: 'Fortified + Extra Padding', bonus: 'Portlashdan -50% zarar va +50 Armor reyting' },
      { name: 'Super Helper Command Link', bonus: 'Yoningizdagi Super Helperlarning HP va aniqligini +20% oshiradi' },
    ],
  },
  {
    slot: 'Shlem HUD & Vizor',
    title: 'Shlemlar Endi Funktsional!',
    options: [
      { name: 'Thermal / Smoke Piercing Visor', bonus: 'Tutun, spora va bo‘ron ichida dushman konturini ko‘rsatadi' },
      { name: 'Stratagem Predictor HUD', bonus: 'Bomba va orbital tushish radiusini yerda aniq chizib beradi' },
      { name: 'Trajectory & Weakpoint Scanner', bonus: 'Og‘ir dushmanlarning zaif nuqtalarini rang bilan ajratadi' },
    ],
  },
  {
    slot: 'Plash (Cape) Modifikatsiyasi',
    title: 'Yengil Taktik Bonuslar',
    options: [
      { name: 'Fire-Retardant Weave', bonus: 'Olovdan yonish vaqtini 40% qisqartiradi' },
      { name: 'Quick-Release Clasp', bonus: 'Stalker yoki Hunter ushlab olganda tezroq qutulish' },
    ],
  },
];

export const DIFFICULTY_11 = {
  level: 11,
  name: 'GALACTIC PURGE',
  uzbekSubtitle: '11-Daraja: Super Flot va Qahramonlar Sinovi',
  description:
    '10-daraja (Super Helldive) endi chegara emas. 11-darajada dushmanlar nafaqat son jihatdan ko‘payadi, balki ularning o‘zi ham "Super Jammer"lar, orbital mudofaa tizimlari va gigant Bosslar bilan chiqadi. Bu darajada Destroyer Supporter va Flotilla sinxronizatsiyasi g‘alabaning kalitiga aylanadi.',
  changes: [
    {
      title: 'Dual-Jammer & Ion Interference',
      detail:
        'Bir-birini qoplaydigan ikkita Stratagem Jammer va tez-tez bo‘ladigan Ion Storm. Supporter tashlaydigan Anti-Jammer Antenna bu yerda hayotiy zarurat.',
    },
    {
      title: 'Apex Boss Uchrashuvlari',
      detail:
        'Missiya davomida Hive Lord (Terminid), Siege Automaton Walker yoki Illuminate Leviathan kabi mini-bosslar paydo bo‘ladi — ularni yengish uchun Flot Broadside kerak.',
    },
    {
      title: 'Aqlli Dushman Taktikasi',
      detail:
        'Dushmanlar birinchi navbatda sizning Turellaringiz va Super Helperlaringizni nishonga oladi — shuning uchun Turret Ammo Backpack va Helper himoyasi muhim.',
    },
    {
      title: '11-Daraja Mukofotlari',
      detail:
        'Yangi "Fleet Commendation" medallari, Super Uranium namunalarining 2x bonusi va Exosuit/Armor customizatsiyasi uchun noyob chizmalar (Blueprints).',
    },
  ],
};
