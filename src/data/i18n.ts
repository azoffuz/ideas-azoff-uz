export type Lang = 'uz' | 'en';

export const UI_TEXT: Record<
  Lang,
  {
    backHome: string;
    heroTitle: string;
    heroSubtitle: string;
    nav: {
      supporter: string;
      fleet: string;
      clans: string;
      helpers: string;
      stratagems: string;
      heroGame: string;
      loadout: string;
      vehicles: string;
      armor: string;
      levels: string;
      enemies: string;
      missions: string;
    };
    kicker: {
      supporter: string;
      fleet: string;
      clans: string;
      helpers: string;
      stratagems: string;
      heroGame: string;
      loadout: string;
      turret: string;
      exo: string;
      vehicles: string;
      boosters: string;
      armor: string;
      levels: string;
      enemies: string;
      missions: string;
    };
    title: {
      supporter: string;
      fleet: string;
      clans: string;
      helpers: string;
      stratagems: string;
      heroGame: string;
      loadout: string;
      vehicles: string;
      boosters: string;
      armor: string;
      levels: string;
      enemies: string;
      missions: string;
    };
    upvote: string;
    upvoted: string;
  }
> = {
  uz: {
    backHome: 'Bosh sahifa',
    heroTitle: 'HELLDIVERS 2: Destroyer Supporter, Flotlar, Super Helperlar va 11–12 Daraja',
    heroSubtitle:
      'Super Destroyer Command Center roli (-90% Eagle Rearm, +2 stratagem), Flotlar va Klanlar tizimi, Sabzirang Super Helperlar, Support Weaponlar, 2-kishilik Goliath Exosuit, Transportlar, Stratagem Hero mini-o‘yini va 11–12 darajalar.',
    nav: {
      supporter: 'Supporter',
      fleet: 'Flotlar',
      clans: 'Klanlar',
      helpers: 'Helperlar',
      stratagems: 'Stratagemlar',
      heroGame: 'Mini-O‘yin',
      loadout: 'Loadout',
      vehicles: 'Transport',
      armor: 'Armor',
      levels: '11–12 Daraja',
      enemies: 'Dushmanlar',
      missions: 'Missiyalar',
    },
    kicker: {
      supporter: '01 · SUPER DESTROYER COMMAND CENTER',
      fleet: '02 · ORBITAL FLOTILLA & SEAF YAXSHILANISHLARI',
      clans: '03 · KLANLAR TIZIMI (SAYYORAVIY KOORDINATSIYA)',
      helpers: '04 · YANGI SABZIRANG (ORANGE) STRATAGEM TURI',
      stratagems: '05 · YANGI STRATAGEMLAR, SUPPORT WEAPONLAR VA SVG IKONLAR',
      heroGame: '06 · STRATAGEM HERO MINI-O‘YINI',
      loadout: '07 · 6-SLOTLI TAKTIK LOADOUT KONSTRUKTORI',
      turret: '08 · TURELLARNI RELOAD QILISH (0 TA STRATAGEM SLOTI)',
      exo: '09 · EXOSUIT UPGRADE TIZIMI (5 TA EXOSUIT, 1 TASI 2-KISHILIK)',
      vehicles: '10 · YANGI TRANSPORTLAR (VEHICLES) VA BOOSTERLAR',
      boosters: 'YANGI BOOSTERLAR',
      armor: '11 · ARMOR CUSTOMIZATION',
      levels: '12 · YANGI QIYINLIK DARAJALARI (11 VA 12-LEVEL)',
      enemies: '13 · YANGI DUSHMANLAR TURLARI (11–12 DARAJA TAHDIDLARI)',
      missions: '14 · YANGI MISSIYALAR (ZERIKMASLIK UCHUN 6 TA YANGI REJIM)',
    },
    title: {
      supporter: 'Destroyer Supporter Roli',
      fleet: 'Flotlarga E’tibor: Kema Zanjiri va SEAF Team Reload',
      clans: 'Klanlar Tizimi — Helldiverlarni Bitta Sayyoraga Yig‘ish',
      helpers: 'Super Helperlar — O‘zimizning Shaxsiy Qo‘shinimiz',
      stratagems: 'Menyuli Stratagem & Qurol Katalogi',
      heroGame: 'Stratagem Kodlarini Tezkor Terish O‘yini',
      loadout: 'O‘z Taktik Loadoutingizni Yig‘ing',
      vehicles: 'Zirhli Transportlar (APC, Titan Tank, Hover-Bayk)',
      boosters: 'Flot va Jamoa Uchun Yangi Boosterlar',
      armor: 'Zirh, Shlem HUD va Plash Modifikatsiyalari',
      levels: 'Galactic Purge (11) & Omega Extinction (12)',
      enemies: 'Yangi Boss va Elita Dushmanlar',
      missions: 'Zerikmaslik Uchun 6 ta Yangi Missiya Rejimi',
    },
    upvote: 'Ovoz berish',
    upvoted: 'Ovoz berildi',
  },
  en: {
    backHome: 'Home',
    heroTitle: 'HELLDIVERS 2: Destroyer Supporter, Fleets, Super Helpers & Difficulty 11–12',
    heroSubtitle:
      'Super Destroyer Command Center role (-90% Eagle Rearm, +2 stratagem slots), Fleet & Clan planetary coordination, Orange Super Helpers, new Support Weapons, 2-player Goliath Exosuit, Vehicles, Stratagem Hero mini-game & Difficulty 11–12.',
    nav: {
      supporter: 'Supporter',
      fleet: 'Fleets',
      clans: 'Clans',
      helpers: 'Helpers',
      stratagems: 'Stratagems',
      heroGame: 'Mini-Game',
      loadout: 'Loadout',
      vehicles: 'Vehicles',
      armor: 'Armor',
      levels: 'Lvl 11–12',
      enemies: 'Enemies',
      missions: 'Missions',
    },
    kicker: {
      supporter: '01 · SUPER DESTROYER COMMAND CENTER',
      fleet: '02 · ORBITAL FLOTILLA & SEAF IMPROVEMENTS',
      clans: '03 · CLAN SYSTEM (PLANETARY COORDINATION)',
      helpers: '04 · NEW ORANGE STRATAGEM CATEGORY',
      stratagems: '05 · NEW STRATAGEMS, SUPPORT WEAPONS & CUSTOM SVG ICONS',
      heroGame: '06 · STRATAGEM HERO MINI-GAME',
      loadout: '07 · 6-SLOT TACTICAL LOADOUT BUILDER',
      turret: '08 · TURRET RELOAD SYSTEM (0 STRATAGEM SLOTS)',
      exo: '09 · EXOSUIT UPGRADES (5 MECHS, INCLUDING 2-PLAYER GOLIATH)',
      vehicles: '10 · NEW VEHICLES & BOOSTERS',
      boosters: 'NEW BOOSTERS',
      armor: '11 · ARMOR CUSTOMIZATION',
      levels: '12 · NEW DIFFICULTY TIERS (LEVEL 11 & 12)',
      enemies: '13 · NEW ENEMY TYPES & APEX BOSSES',
      missions: '14 · NEW MISSION TYPES (6 FRESH GAME MODES)',
    },
    title: {
      supporter: 'Destroyer Supporter Role',
      fleet: 'Fleet Mechanics & SEAF Team Reload',
      clans: 'Clan System — Uniting Helldivers on Target Planets',
      helpers: 'Super Helpers — Personal Trained Squads',
      stratagems: 'Categorized Stratagem & Weapon Catalog',
      heroGame: 'Stratagem Input Trainer',
      loadout: 'Build Your Tactical Loadout',
      vehicles: 'Armored Vehicles (APC, Titan Tank, Hover-Bike)',
      boosters: 'New Fleet & Squad Boosters',
      armor: 'Modular Armor, Helmet HUD & Cape Perks',
      levels: 'Galactic Purge (11) & Omega Extinction (12)',
      enemies: 'New Apex Bosses & Elite Enemies',
      missions: '6 New Mission Types (Ship Boarding, Convoy, Endless & More)',
    },
    upvote: 'Upvote',
    upvoted: 'Upvoted',
  },
};
