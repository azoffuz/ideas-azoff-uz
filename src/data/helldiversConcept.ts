import type { StratagemIconId } from '../components/StratagemIcons';

export type StratagemCategory = 'orange' | 'red' | 'cyan' | 'green' | 'support';

export interface IdeaPostSummary {
  slug: string;
  path: string;
  number: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: string;
  highlights: string[];
  tags: string[];
}

export interface StratagemItem {
  id: string;
  name: string;
  category: StratagemCategory;
  categoryLabel: string;
  icon: StratagemIconId;
  code: string[];
  cooldown: string;
  uses: string;
  summary: string;
  mechanics: string[];
  exclusiveTo?: string;
}

export interface ExosuitUpgrade {
  id: string;
  name: string;
  crewSize: string;
  role: string;
  baseWeaponry: string;
  extraModuleTitle: string;
  extraModuleDesc: string;
  crewRoles?: {
    seat: string;
    controls: string;
  }[];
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

export const IDEAS_POSTS: IdeaPostSummary[] = [
  {
    slug: 'helldivers2',
    path: '/helldivers2',
    number: 'KONSEPT #01',
    title: 'HELLDIVERS 2: Destroyer Supporter, Flotlar, Super Helperlar va 11-Daraja',
    summary:
      'Super Destroyer Command Center roli (-90% Eagle Rearm, +2 stratagem, Anti-Jammer Antenna), Flotilla mexanikasi, Sabzirang Super Helperlar, yangi Support Weaponlar, 2-kishilik Goliath Exosuiti, Turel Ammo Backpack va 11-qiyinlik darajasi.',
    category: 'O‘yin Dizayni · Helldivers 2',
    date: '2026-12-05',
    readTime: '9 daqiqa',
    highlights: ['26 ta Stratagem & SVG ikon', 'Klanlar Tizimi', 'Level 11 & 12 + Yangi Dushmanlar'],
    tags: ['Helldivers 2', 'Klanlar', 'Flotlar', 'Support Weapons', 'Level 12'],
  },
];

export const POST_META = {
  id: 'helldivers-2-super-fleet-concept',
  number: 'KONSEPT #01',
  domain: 'ideas.azoff.uz/helldivers2',
  title: 'HELLDIVERS 2: Destroyer Supporter, Flotlar, Super Helperlar va 11-Daraja',
  subtitle:
    'Super Destroyer Command Center roli, 90% tezlashgan Eagle Rearm, Sabzirang (Orange) shaxsiy qo‘shin stratagemlari, yangi Support Weaponlar, 2-kishilik Goliath Exosuit, Armor customizatsiyasi, Turel reload va 11-qiyinlik darajasi.',
  author: 'Azizbek (AZOFF)',
  publishedAt: '2026-12-05',
  readTime: '9 daqiqa',
  tags: ['Helldivers 2', 'Game Design', 'Super Destroyer', 'Flotlar', 'Support Weapons', 'Level 11'],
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
  // Sabzirang (Orange) — Super Helpers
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

  // Support Weapons (Ko'k)
  {
    id: 'sw-plasma-rail',
    name: 'PL-90 Siege Plasma Railgun',
    category: 'support',
    categoryLabel: 'Support Weapon · Anti-Tank',
    icon: 'sw-plasma-rail',
    code: ['D', 'R', 'D', 'U', 'L', 'R'],
    cooldown: '360s',
    uses: '1 ta (Qayta chaqirish mumkin)',
    summary:
      'Qizdirilgan plazma va elektromagnit relsni birlashtirgan og‘ir miltiq. To‘liq zaryadda Factory Strider va Bile Titan zirhini teshib o‘tadi.',
    mechanics: [
      'Xavfsiz rejimda o‘rta zirhni yorib o‘tadi; Overcharge rejimida esa 2 soniyada maksimal zarar beradi.',
      'Ortiqcha qizib ketmasligi uchun ryukzakdagi suyuq sovutgich bilan ishlaydi.',
    ],
  },
  {
    id: 'sw-arc-cannon',
    name: 'ARC-X4 Zanjirli Tesla To‘pi',
    category: 'support',
    categoryLabel: 'Support Weapon · Elektr',
    icon: 'sw-arc-cannon',
    code: ['D', 'R', 'D', 'U', 'L', 'L'],
    cooldown: '320s',
    uses: 'Cheksiz o‘q',
    summary:
      'Oddiy Arc Thrower’ning og‘ir flot versiyasi: bir zarbada 7 tagacha dushmanga sakraydigan yuqori voltli zanjir chiqaradi va robotlarni 2 soniyaga falaj qiladi.',
    mechanics: [
      'Do‘stona nishonlardan (Helldiver va Super Helperlardan) sakramaslik uchun IFF chipi bilan jihozlangan.',
      'Turellarni qisqa muddatga zaryadlab, tezligini oshirishga ham ishlatish mumkin.',
    ],
  },
  {
    id: 'sw-cryo-thrower',
    name: 'CR-12 Kriyo-Muzlatuvchi (Cryo-Thrower)',
    category: 'support',
    categoryLabel: 'Support Weapon · Nazorat',
    icon: 'sw-cryo-thrower',
    code: ['D', 'L', 'U', 'D', 'R'],
    cooldown: '300s',
    uses: '4 ta ballon',
    summary:
      'Suyuq azot purkab dushmanlarni joyida muzlatadi va zirhini mo‘rt qiladi — muzlagan dushman barcha qurollardan +50% ko‘p zarar oladi.',
    mechanics: [
      'Charger va Hulkning old zirhini mo‘rtlashtirib, oddiy miltiq bilan ham yo‘q qilishga yo‘l ochadi.',
      'Qizib ketgan lazer qurollari va Exosuitlarni sovutishda ham foydali.',
    ],
  },
  {
    id: 'sw-smart-missile',
    name: 'SM-6 "Swarm" Mikro-Raketa',
    category: 'support',
    categoryLabel: 'Support Weapon · Aqlli',
    icon: 'sw-smart-missile',
    code: ['D', 'D', 'U', 'L', 'R'],
    cooldown: '340s',
    uses: 'Ryukzak + 24 ta raketa',
    summary:
      'Bir vaqtning o‘zida 6 ta nishonni (masalan, Shrieker, Gunship yoki Rocket Devastatorlarni) belgilab, bitta bosishda 6 ta aqlli mikro-raketa uchiradi.',
    mechanics: [
      'Havodagi dushmanlarga qarshi ideal yechim.',
      'SEAF yoki Super Helper bilan Team Reload rejimida to‘xtovsiz salvolar beradi.',
    ],
  },

  // Orbitals & Eagles (Qizil)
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
    id: 'orbital-gravity-well',
    name: 'Orbital Gravitatsion Quduq',
    category: 'red',
    categoryLabel: 'Orbital · Nazorat + Zarba',
    icon: 'orbital-gravity-well',
    code: ['R', 'L', 'D', 'U', 'R'],
    cooldown: '130s (Supporter bilan 52s)',
    uses: 'Cheksiz',
    summary:
      'Tushgan nuqtada 6 soniya davomida kuchli tortishish maydoni hosil qilib, atrofdagi barcha dushmanlarni markazga yig‘adi va oxirida siqib portlatadi.',
    mechanics: [
      '500kg bomba yoki Eagle napalm bilan kombinatsiya qilish uchun eng zo‘r vosita.',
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
    mechanics: ['Bir vaqtning o‘zida 2 ta Bile Titan yoki 2 ta Hulkni yo‘q qilishga qodir.'],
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
    mechanics: ['Destroyer Supporter bilan Eagle Rearm 90% tezlashgani bois deyarli uzluksiz havo yordami beriladi.'],
  },

  // Supporter, Fleet & Exosuits (Cyan)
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
      'Tushgan joyidan 65m radiusda stratagem chaqirishni tiklaydi.',
      'Dushmanlar antennani nishonga oladi — yerdagi jamoa uni himoya qilishi kerak.',
    ],
  },
  {
    id: 'exo-vanguard-mech',
    name: 'EXO-52 "Vanguard" Flot Exosuiti',
    category: 'cyan',
    categoryLabel: 'Exosuit · 1-Kishilik',
    icon: 'exo-vanguard',
    code: ['L', 'D', 'R', 'U', 'L', 'D', 'D'],
    cooldown: '420s',
    uses: '2 marta',
    summary:
      'Og‘ir plazma to‘pi va yelkada o‘rnatilgan stratagem otish moslamasiga ega yangi avlod Exosuit.',
    mechanics: ['Kabina ichidan chiqmasdan yelkadan stratagem otish + Jump-Jet booster.'],
  },
  {
    id: 'exo-pyroclast-mech',
    name: 'EXO-60 "Pyroclast" Qamal Exosuiti',
    category: 'cyan',
    categoryLabel: 'Exosuit · 1-Kishilik',
    icon: 'exo-pyroclast',
    code: ['L', 'D', 'R', 'U', 'L', 'U', 'R'],
    cooldown: '420s',
    uses: '2 marta',
    summary:
      'Ikki qo‘lida Termobaric Flamethrower va Napalm Mortar bilan jihozlangan olovga to‘liq chidamli Exosuit.',
    mechanics: ['Terminid uyalari va kichik-o‘rta qo‘shinlarni kulga aylantiradi.'],
  },
  {
    id: 'exo-goliath-2p',
    name: 'EXO-75 "Goliath" (2-Kishilik Og‘ir Mech)',
    category: 'cyan',
    categoryLabel: 'Exosuit · 2-Kishilik Kattaroq',
    icon: 'exo-goliath-2p',
    code: ['L', 'D', 'R', 'U', 'R', 'D', 'D'],
    cooldown: '480s',
    uses: '1–2 marta',
    exclusiveTo: '2 ta o‘yinchi boshqaradi',
    summary:
      'Oddiy Exosuitlardan 40% kattaroq, ikki o‘rinli og‘ir qal’a-mech. 1-o‘yinchi harakat va bosh to‘plarni, 2-o‘yinchi esa 360° yuqori minora va raketa podini boshqaradi.',
    mechanics: [
      'Orqa platformada o‘q-dori qutisi va favqulodda ta’mirlash tizimi mavjud.',
      '11-darajadagi Apex Bosslarga qarshi jamoaviy tank vazifasini bajaradi.',
    ],
  },

  // Foydali Mudofaa & Turel (Green)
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
      'Bir ryukzakda 4 ta reload zaxirasi bor va turelni qisman ta’mirlaydi.',
    ],
  },
  {
    id: 'tac-repair-drone',
    name: 'RD-04 Ta’mirlash & Tibbiy Dron Bazasi',
    category: 'green',
    categoryLabel: 'Foydali · Dron Yordami',
    icon: 'tac-repair-drone',
    code: ['D', 'U', 'L', 'R', 'D'],
    cooldown: '150s',
    uses: 'Cheksiz',
    summary:
      'Yerga tushgach 3 ta avtonom dron uchiradi: ular 30 metr radiusdagi Helldiverlarning jonini, Super Helperlarni va Exosuit/Turellarni avtomatik ta’mirlaydi.',
    mechanics: [
      'Stim tugagan paytda jamoani saqlab qolish va Exosuit umrini uzaytirish uchun ideal.',
    ],
  },
  {
    id: 'tac-shield-dome',
    name: 'SD-15 Qal’a Qalqon Gumbazi',
    category: 'green',
    categoryLabel: 'Foydali · Himoya',
    icon: 'tac-shield-dome',
    code: ['D', 'D', 'L', 'R', 'L', 'R'],
    cooldown: '110s',
    uses: 'Cheksiz',
    summary:
      'Oddiy Shield Generator’dan 2x mustahkamroq gumbaz: ichkaridan tashqariga o‘q o‘tadi, tashqaridan esa hatto Factory Strider lazeri va meteorlarni ham to‘sadi.',
    mechanics: [
      'Evakuatsiya va geologik burg‘ulash missiyalarida jamoa uchun xavfsiz qal’a yaratadi.',
    ],
  },
  {
    id: 'tac-bunker-pod',
    name: 'SD-12 Mobil Bunker Drop-Pod',
    category: 'green',
    categoryLabel: 'Foydali · Taktik Qal’a',
    icon: 'tac-bunker-pod',
    code: ['D', 'R', 'U', 'D', 'L'],
    cooldown: '160s',
    uses: '3 marta',
    summary:
      'Yerga zirhli 4-tomonlama o‘t ochish teshiklariga ega po‘lat bunker tushiradi. Ichida 1 ta Resupply qutisi va statsionar HMG bilan birga keladi.',
    mechanics: [
      'Ochiq tekislikda panoh yo‘q paytda darhol mustahkam mudofaa nuqtasi yaratadi.',
    ],
  },
  {
    id: 'clan-planet-beacon',
    name: 'CL-01 Klan Bayrog‘i & Rally Beacon',
    category: 'orange',
    categoryLabel: 'Klan · Sayyora Bonusi',
    icon: 'clan-planet-beacon',
    code: ['U', 'U', 'D', 'R', 'L'],
    cooldown: '240s',
    uses: '2 marta',
    exclusiveTo: 'Klan Target Sayyorasida +Bonus',
    summary:
      'Klan bayrog‘ini yerga qadaydi: 50m radiusda barcha Helldiverlar va Super Helperlar +20% tezlik, +15% o‘q otish tezligi va qo‘shimcha Liberation XP oladi.',
    mechanics: [
      'Klan belgilagan sayyorada ishlatilsa, missiya yakunida sayyorani ozod qilish foizi qo‘shimcha oshadi.',
    ],
  },
  {
    id: 'tac-holo-decoy',
    name: 'HD-08 Gologramma Chalg‘ituvchi',
    category: 'green',
    categoryLabel: 'Foydali · Stealth & Tuzoq',
    icon: 'tac-holo-decoy',
    code: ['L', 'R', 'U', 'D'],
    cooldown: '65s',
    uses: 'Cheksiz',
    summary:
      'Yerga 4 nafar soxta Helldiver gologrammasi va soxta o‘q tovushini chiqaruvchi mayoq tushiradi — barcha dushman patrullari va Chargerlar o‘sha tomonga yuguradi.',
    mechanics: [
      'Qamaldan chiqish, terminalni tinch bajarish yoki dushmanni 500kg bomba ostiga yig‘ish uchun zo‘r tuzoq.',
    ],
  },
  {
    id: 'orbital-laser-web',
    name: 'Orbital Lazer To‘ri (3-Nurli Kesish)',
    category: 'red',
    categoryLabel: 'Orbital · Flot Zarbasi',
    icon: 'orbital-laser-web',
    code: ['R', 'D', 'U', 'R', 'D'],
    cooldown: '220s (Supporter bilan 90s)',
    uses: '3 marta',
    summary:
      'Uchta Super Destroyerdan bir vaqtda uchta lazer nuri tushib, 12 soniya davomida belgilangan hududni uchburchak shaklida kesib tozalaydi.',
    mechanics: [
      '12-darajadagi gigant dushman to‘lqinlarini va qal’a devorlarini bir zumda eritib yuboradi.',
    ],
  },
  {
    id: 'tac-mine-drone',
    name: 'MD-14 Avtonom Mina-Dron To‘dasi',
    category: 'green',
    categoryLabel: 'Foydali · Aqlli Mina',
    icon: 'tac-mine-drone',
    code: ['D', 'L', 'R', 'U', 'D'],
    cooldown: '105s',
    uses: 'Cheksiz',
    summary:
      'Oddiy minalardan farqli o‘laroq, bu minalar kichik dronlarda uchib turadi va faqat og‘ir dushman (Charger, Hulk, Bile Titan) yaqinlashganda unga yopishib portlaydi.',
    mechanics: [
      'Helldiverlar va Super Helperlarga tegmaydi — do‘stona olov (friendly fire) xavfi 0%.',
    ],
  },
  {
    id: 'veh-apc-bastion',
    name: 'APC-80 "Bastion" (4-Kishilik Transport)',
    category: 'cyan',
    categoryLabel: 'Transport · 4 Kishi',
    icon: 'veh-apc-bastion',
    code: ['L', 'D', 'R', 'U', 'D', 'R'],
    cooldown: '450s',
    uses: '2 marta',
    exclusiveTo: '4 kishilik jamoa uchun',
    summary:
      'Zirhli 6-g‘ildirakli transport: haydovchi, yuqori Autocannon minorachi va yon tuynuklardan o‘t ochadigan 2 nafar yo‘lovchi.',
    mechanics: [
      'Ichida 2 ta zaxira Resupply qutisi va Super Helperlarni olib yurish joyi bor.',
    ],
  },
  {
    id: 'veh-titan-tank',
    name: 'TD-110 "Titan" Og‘ir Tank (2–3 Kishi)',
    category: 'cyan',
    categoryLabel: 'Transport · Og‘ir Tank',
    icon: 'veh-titan-tank',
    code: ['L', 'D', 'R', 'U', 'R', 'R', 'D'],
    cooldown: '500s',
    uses: '1–2 marta',
    exclusiveTo: '2–3 kishilik ekipaj',
    summary:
      '120mm zirh teshuvchi bosh to‘p, koaksial pulemyot va qo‘mondon lazer belgilagichiga ega og‘ir gusenitsali tank.',
    mechanics: [
      'Bile Titan va Factory Striderlarni 2 ta aniq zarbada yo‘q qiladi; minalar va kichik zarbalarga chidamli.',
    ],
  },
  {
    id: 'veh-hover-bike',
    name: 'RV-9 "Valkyrie" Razvedka Hover-Bayk',
    category: 'cyan',
    categoryLabel: 'Transport · Tezkor',
    icon: 'veh-hover-bike',
    code: ['L', 'U', 'R', 'D', 'L'],
    cooldown: '180s',
    uses: '3 marta',
    summary:
      'Suv, botqoq va kislota ko‘llari ustidan uchib o‘ta oladigan yengil 1–2 kishilik havo mototsikli.',
    mechanics: [
      'Xaritada Sample yig‘ish va Jammer tomon tezkor yorib kirish uchun ideal.',
    ],
  },
];

export const EXOSUIT_UPGRADES: ExosuitUpgrade[] = [
  {
    id: 'patriot',
    name: 'EXO-45 Patriot',
    crewSize: '1 Kishi',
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
    crewSize: '1 Kishi',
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
    name: 'EXO-52 Vanguard',
    crewSize: '1 Kishi',
    role: 'Tezkor Flot Hujum Mexi',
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
  {
    id: 'pyroclast',
    name: 'EXO-60 Pyroclast (Yangi)',
    crewSize: '1 Kishi',
    role: 'Olovli Qamal va Uya Yo‘q Qiluvchi',
    baseWeaponry: 'Twin Heavy Flamer + Napalm Mortar',
    extraModuleTitle: 'Qo‘shimcha Modul: Termik Zirh + Olovli Halqa (Ring Purge)',
    extraModuleDesc:
      'Atrofni o‘rab olgan dushmanlarni itarib yuboradigan 360° olovli portlash chiqaradi; kabina olov va kislotadan 95% himoyalangan.',
    upgrades: [
      {
        slot: '1-Slot (Yoqilg‘i)',
        title: 'Pressurized Napalm Tanks',
        effect: 'Olov purkash masofasi +45% va yonish davomiyligi 2 barobar ortadi.',
      },
      {
        slot: '2-Slot (Mortar)',
        title: 'Incendiary Cluster Shell',
        effect: 'Yelka mortari uyalar va bot zavodlarini uzoqdan yopish uchun keng olov sochadi.',
      },
      {
        slot: '3-Slot (Sovutish)',
        title: 'Cryo-Vent Emergency',
        effect: 'Zirh qiziganda atrofdagi kislota va gaz bulutini bir zumda tozalaydi.',
      },
    ],
  },
  {
    id: 'goliath',
    name: 'EXO-75 Goliath (2-Kishilik)',
    crewSize: '2 Kishi (Kattaroq Shassi)',
    role: 'Ikki O‘rinli Og‘ir Qal’a & Boss Ovchisi',
    baseWeaponry: 'Twin Heavy Rail-Plasma + 360° Yuqori Autocannon Minora',
    extraModuleTitle: 'Qo‘shimcha Modul: 2-Kishilik Sinxron Boshqaruv + Orqa Ta’minot Platformasi',
    extraModuleDesc:
      'Oddiy Exosuitlardan 40% kattaroq va 2.5x mustahkamroq. Haydovchi oldingi og‘ir qurollarni, ikkinchi o‘yinchi esa yuqori aylanuvchi minorani va stratagemlarni boshqaradi.',
    crewRoles: [
      {
        seat: '1-O‘rin: Haydovchi (Pilot)',
        controls: 'Harakat, Kinetic Ram, oldingi Energiya Qalqoni va Twin Heavy Rail-Plasma to‘plari.',
      },
      {
        seat: '2-O‘rin: Gunner (Qo‘mondon)',
        controls: '360° aylanuvchi Autocannon/Minigun minorasi, 16x Mikro-Raketa podi, Stratagem Launcher va Overdrive tugmasi.',
      },
    ],
    upgrades: [
      {
        slot: '1-Slot (Sinxron)',
        title: 'Dual-Pilot Link',
        effect: 'Ikkala o‘yinchi bir nishonga o‘t ochganda zarar +30% oshadi va qurol sovishi tezlashadi.',
      },
      {
        slot: '2-Slot (Zirh)',
        title: 'Titan-Class Composite Hull',
        effect: 'Bile Titan kislotasi va Tank o‘qiga chidamlilik +40%, oyoqlar uzilishdan himoyalangan.',
      },
      {
        slot: '3-Slot (Logistika)',
        title: 'Squad Resupply Rack',
        effect: 'Goliath orqasida yerdagi jamoadoshlar va Super Helperlar uchun 2 ta o‘rnatilgan Ammo qutisi bo‘ladi.',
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

export const CLAN_SYSTEM = {
  title: 'Klanlar Tizimi — Helldiverlarni Bitta Sayyoraga Yig‘ish',
  subtitle:
    'Klanlar shunchaki chat guruhi emas: ular minglab Helldiverlarni galaktik xaritadagi bitta muhim sayyoraga (1 nuqtaga) jamlab, haqiqiy harbiy kuchni yo‘naltirish tizimidir.',
  pillars: [
    {
      badge: '1-NUQTA · SAYYORA FOKUSI',
      title: 'Klan Target Sayyorasi (+15% Liberation)',
      desc: 'Klan qo‘mondoni xaritada bitta sayyorani "Klan Kampaniyasi" deb belgilaydi. Barcha klan a’zolari kirganida o‘sha sayyoraga tezkor sakrash tugmasi chiqadi va jamoaviy ozod qilish tezligi +15% oshadi.',
    },
    {
      badge: 'KLAN BAZASI · MOTHERSHIP',
      title: 'Klan Flagship (Umumiy Kema)',
      desc: 'Klan a’zolari ortiqcha Requisition va Sample’larni Klan Flagship’iga topshiradi. Buning evaziga butun klan uchun qo‘shimcha Orbital Strike, arzonroq Exosuit yoki bepul Booster kunlik aktiv bo‘ladi.',
    },
    {
      badge: 'CHIRAY VA IDENTIFIKATSIYA',
      title: 'Klan Emblemasi, Plashi va Kodlar',
      desc: 'Har bir klan o‘z ramzi, maxsus plash (Cape) rangi va Super Destroyer nomiga ega bo‘ladi. Jangda Klan Bayrog‘i (CL-01) stratagemini chaqirish mumkin.',
    },
    {
      badge: 'KLAN MAJOR ORDERLARI',
      title: 'Haftalik Klan Musobaqalari',
      desc: 'Masalan: "48 soat ichida 50 000 ta Bile Titan yo‘q qilish" yoki "12-darajada 100 ta operatsiyani yutish". G‘olib klanlar sayyorada o‘z nomini yodgorlik sifatida qoldiradi.',
    },
  ],
};

export interface DifficultyLevel {
  level: number;
  name: string;
  uzbekSubtitle: string;
  badgeColor: string;
  description: string;
  changes: { title: string; detail: string }[];
}

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  {
    level: 11,
    name: 'GALACTIC PURGE',
    uzbekSubtitle: '11-Daraja: Super Flot va Qahramonlar Sinovi',
    badgeColor: '#EF4444',
    description:
      '10-daraja (Super Helldive) endi chegara emas. 11-darajada dushmanlar nafaqat son jihatdan ko‘payadi, balki ularning o‘zi ham "Super Jammer"lar, orbital mudofaa tizimlari va gigant Bosslar bilan chiqadi. Destroyer Supporter va 2-kishilik Goliath Exosuit g‘alabaning kalitiga aylanadi.',
    changes: [
      {
        title: 'Dual-Jammer & Ion Interference',
        detail:
          'Bir-birini qoplaydigan ikkita Stratagem Jammer va tez-tez bo‘ladigan Ion Storm. Supporter tashlaydigan Anti-Jammer Antenna bu yerda hayotiy zarurat.',
      },
      {
        title: 'Apex Boss Uchrashuvlari',
        detail:
          'Missiya davomida Hive Lord, Siege Automaton Walker yoki Illuminate Leviathan kabi mini-bosslar paydo bo‘ladi — ularni yengish uchun Flot Broadside va EXO-75 Goliath kerak.',
      },
      {
        title: 'Aqlli Dushman Taktikasi',
        detail:
          'Dushmanlar birinchi navbatda sizning Turellaringiz va Super Helperlaringizni nishonga oladi — shuning uchun Turret Ammo Backpack va Helper himoyasi muhim.',
      },
      {
        title: '11-Daraja Mukofotlari',
        detail:
          'Yangi "Fleet Commendation" medallari, Super Uranium namunalarining 2x bonusi va Exosuit/Armor customizatsiyasi uchun noyob chizmalar.',
      },
    ],
  },
  {
    level: 12,
    name: 'OMEGA EXTINCTION',
    uzbekSubtitle: '12-Daraja: To‘liq Qiyomat (Klan + Flot + Supporter Majburiy)',
    badgeColor: '#A855F7',
    description:
      'O‘yindagi eng ekstremal qiyinlik darajasi. Bu yerda oddiy jamoa bilan omon qolish deyarli imkonsiz: dushmanlar bir vaqtda ikki tomondan o‘rab oladi, xaritada 3 ta Jammer/Warp minorasi ishlaydi va yangi Elita/Boss dushman turlari to‘xtovsiz tushadi. Faqat Destroyer Supporter, 2-kishilik Goliath va Klan bonuslari bilan yutish mumkin.',
    changes: [
      {
        title: 'Triple-Jammer & Orbital Mudofaa To‘plari',
        detail:
          'Dushman qal’alarida Super Destroyerlarga qarata o‘t ochadigan Anti-Orbital to‘plar bo‘ladi — ularni yo‘q qilmaguncha orbital zarba aniqligi pasayadi.',
      },
      {
        title: 'Yangi Elita Dushman To‘dalari',
        detail:
          'Oddiy patrol o‘rniga zirhli Bile Matriarch, Obsidian Berserkerlar va Phase Assassinlar guruh bo‘lib hujum qiladi.',
      },
      {
        title: 'Vaqt Bosimi va Evakuatsiya Qamali',
        detail:
          'Evakuatsiya vaqtida 360° qamal bo‘ladi — Mobil Bunker, Shield Dome, Turel Reload va Super Helperlar barcha 4 tomondan ushlab turishi shart.',
      },
      {
        title: '12-Daraja Afsonaviy Mukofotlari',
        detail:
          'Klan Flagship uchun "Omega Core" resursi, 3x Super Sample va faqat 12-darajadan o‘tganlar uchun maxsus "Omega Cape" hamda oltin Exosuit skini.',
      },
    ],
  },
];

export interface EnemyType {
  faction: 'Terminids' | 'Automatons' | 'Illuminate';
  name: string;
  tier: string;
  armor: string;
  ability: string;
  counter: string;
}

export const NEW_ENEMY_TYPES: EnemyType[] = [
  {
    faction: 'Terminids',
    name: 'Hive Lord (Yer Osti Giganti)',
    tier: 'Apex Boss · 11–12 Daraja',
    armor: 'Og‘ir Titan Zirhi',
    ability: 'Yer ostidan chiqib butun jamoani sochib yuboradi va kislota favvorasini otadi.',
    counter: 'EXO-75 Goliath + Orbital Flot Broadside + PL-90 Plasma Railgun.',
  },
  {
    faction: 'Terminids',
    name: 'Bile Matriarch (Kislota Onasi)',
    tier: 'Elita · 12-Daraja',
    armor: 'O‘rta / Og‘ir',
    ability: 'Orqasidan doimiy ravishda Hunter va Spewerlar chiqarib turadi, o‘lganda kislota portlashi beradi.',
    counter: 'CR-12 Cryo-Thrower bilan muzlatib, Eagle Napalm bilan yo‘q qilish.',
  },
  {
    faction: 'Terminids',
    name: 'Shadow Stalker Pack',
    tier: 'Yashirin Ovchi',
    armor: 'Yengil',
    ability: '3–4 tasi birga ko‘rinmas bo‘lib, avval Super Helperlar va Turellarni orqadan buzishga harakat qiladi.',
    counter: 'HD-08 Gologramma Tuzoq va Shlem Thermal Vizor HUD.',
  },
  {
    faction: 'Automatons',
    name: 'Siege Dreadnought Walker',
    tier: 'Apex Boss · 11–12 Daraja',
    armor: 'Super Og‘ir Reaktiv Zirh',
    ability: 'Orqasida o‘rnatilgan Stratagem Jammer va oldida qo‘sh lazer to‘piga ega gigant yuruvchi qal’a.',
    counter: 'Orbital Ion Overcharge (qalqonni o‘chirish) + Twin Railcannon Volley.',
  },
  {
    faction: 'Automatons',
    name: 'Jammer Drone Carrier',
    tier: 'Elita Havo Kemasi',
    armor: 'O‘rta Zirh',
    ability: 'Havoda uchib yurib, 50m radiusda stratagemlarni vaqtincha bloklaydi va Gunship chiqaradi.',
    counter: 'SM-6 "Swarm" Aqlli Mikro-Raketa yoki Anti-Jammer Antenna.',
  },
  {
    faction: 'Automatons',
    name: 'Obsidian Berserker Squad',
    tier: 'Elita Piyoda · 12-Daraja',
    armor: 'O‘rta-Og‘ir',
    ability: 'Olovga va oddiy o‘qlarga chidamli arra-qo‘lli robotlar — Shield Dome ichiga yorib kirishga urinadi.',
    counter: 'ARC-X4 Zanjirli Tesla To‘pi bilan falaj qilish.',
  },
  {
    faction: 'Illuminate',
    name: 'Leviathan Void-Ship',
    tier: 'Apex Boss · 11–12 Daraja',
    armor: 'Energiya Qalqon + Og‘ir Korpus',
    ability: 'Osmonda suzib yurib yerga plazma nurlari otadi va pastdagi qo‘shinlarni teleport qiladi.',
    counter: 'Orbital Lazer To‘ri + Destroyer Supporter koordinatsiyasi.',
  },
  {
    faction: 'Illuminate',
    name: 'Mind-Control Obelisk',
    tier: 'Elita Inshoot / Dron',
    armor: 'Qalqonli',
    ability: 'Boshqaruv to‘lqinini tarqatib, SEAF va Super Helperlarni qisqa muddatga chalg‘itadi (invert controls).',
    counter: 'Anti-Jammer Antenna signali uni neytrallaydi.',
  },
  {
    faction: 'Illuminate',
    name: 'Phase Assassin',
    tier: 'Elita Ovchi · 12-Daraja',
    armor: 'Yengil + Teleport',
    ability: 'Qisqa masofaga chaqmoqdek teleport bo‘lib, snayper va Support o‘yinchilarga hujum qiladi.',
    counter: 'MD-14 Avtonom Mina-Dron To‘dasi va Cryo-Thrower.',
  },
];

export interface BoosterIdea {
  id: string;
  name: string;
  tag: string;
  effect: string;
}

export const NEW_BOOSTERS: BoosterIdea[] = [
  {
    id: 'helper-shielding',
    name: 'Super Helper Energiya Qalqoni',
    tag: 'SUPER HELPER',
    effect: 'Yoningizdagi Super Helperlar va SEAF askarlariga +50% HP hamda engil energiya qalqoni beradi.',
  },
  {
    id: 'instant-extract',
    name: 'Tezkor Evakuatsiya Mayog‘i',
    tag: 'EVAKUATSIYA',
    effect: 'Pelican-1 qo‘nish vaqtini 45 soniyaga qisqartiradi va qo‘nish zonasini avtomatik tutun bilan yopadi.',
  },
  {
    id: 'fleet-radar',
    name: 'Flot Orbital Skaneri',
    tag: 'FLOT · RAZVEDKA',
    effect: 'Missiya boshidayoq barcha Jammer, Stalker uyalari va Super Sample nuqtalarini xaritada ko‘rsatadi.',
  },
  {
    id: 'turret-overclock',
    name: 'Turel Overclock Moduli',
    tag: 'TURELLAR',
    effect: 'Barcha Sentry turellarning o‘q otish tezligini +20%, o‘q sig‘imini esa +35% oshiradi.',
  },
];

export interface MissionIdea {
  id: string;
  name: string;
  tag: string;
  duration: string;
  mechanics: string;
  bestLoadout: string;
}

export const NEW_MISSIONS: MissionIdea[] = [
  {
    id: 'mis-boarding',
    name: 'Super Destroyer Qamalda (Ship Boarding)',
    tag: 'ORBITAL JANG · YANGI',
    duration: '20–30 daqiqa',
    mechanics:
      'Dushmanlar orbitadagi Super Destroyer yoki Klan Flagship angariga desant tashlaydi! Jamoa kema ichidagi reaktor va ko‘prikni himoya qiladi, Supporter esa qo‘shni kemadan korpusga yopishgan dushmanlarni tozalaydi.',
    bestLoadout: 'Super Helperlar, Mobil Bunker, Arc-X4 Tesla, Shotguns',
  },
  {
    id: 'mis-convoy',
    name: 'Mega-Karvon Kuzatuvi (Armored Convoy)',
    tag: 'HARAKATLI · 3 KM YO‘L',
    duration: '25–35 daqiqa',
    mechanics:
      'Yadroviy reaktor ortilgan gigant SEAF karvonini 3 km masofadagi evakuatsiya bazasigacha olib o‘tish. Yo‘lda Jammerlarni buzib, karvon shikastlanganda ta’mirlash dronlari bilan tuzatib borish kerak.',
    bestLoadout: 'EXO-75 Goliath (2-kishilik), APC-80 Bastion, RD-04 Ta’mirlash Droni',
  },
  {
    id: 'mis-underground',
    name: 'Yer Osti G‘orlari & Deep Core Tozalash',
    tag: 'STRATEGEMSIZ HUDUD',
    duration: '30–40 daqiqa',
    mechanics:
      'Orbitadan bomba tushmaydigan chuqur yer osti tunnellari va bot bunkerlariga tushish! Faqat kirishda olib tushilgan Support qurollar, Turel Ammo Backpack va Super Helperlarga tayanib jang qilinadi.',
    bestLoadout: 'Turret Ammo Backpack, Cryo-Thrower, Super Helperlar, EXO-60 Pyroclast',
  },
  {
    id: 'mis-titan-hunt',
    name: 'Apex Boss Ovi (3x Titan Blitz)',
    tag: 'BOSS RUSH · 11–12 DARAJA',
    duration: '25 daqiqa',
    mechanics:
      'Xaritada yurgan 3 ta gigant Bossni (*Hive Lord*, *Siege Dreadnought*, *Leviathan*) topib yo‘q qilish. Har bir Bossda shaxsiy Jammer bor — avval Anti-Jammer Antenna, keyin Flot Broadside ishlatiladi.',
    bestLoadout: 'Destroyer Supporter, Orbital Flot Broadside, PL-90 Plasma Railgun',
  },
  {
    id: 'mis-endless',
    name: 'Oxirgi Qal’a: Cheksiz To‘lqin (Endless Siege)',
    tag: 'SURVIVAL · REKORD',
    duration: 'Cheksiz (har 3 to‘lqinda chiqish)',
    mechanics:
      '4 tomondan tobora kuchayib keladigan dushman to‘lqinlariga qarshi kichik qal’ani ushlab turish. Har 3 to‘lqinda evakuatsiya chaqirish yoki kattaroq mukofot uchun davom etish mumkin.',
    bestLoadout: 'SD-15 Shield Dome, Mobil Bunker, Turel Ammo Backpack, Klan Bayrog‘i',
  },
  {
    id: 'mis-orbital-lift',
    name: 'Kosmik Lift Himoyasi (Orbital Elevator)',
    tag: 'KLAN & SEAF · MASSIVE',
    duration: '30 daqiqa',
    mechanics:
      'Sayyoradan minglab fuqarolar va resurslarni orbitaga olib chiqadigan gigant Kosmik Lift ustunlarini himoya qilish va yoqilg‘i vagonlarini yetkazish. SEAF askarlari sizga Team Reload qiladi.',
    bestLoadout: 'RV-9 Hover-Bayk, HD-08 Gologramma Tuzoq, Twin Railcannon Volley',
  },
];

export const DIFFICULTY_11 = DIFFICULTY_LEVELS[0];
