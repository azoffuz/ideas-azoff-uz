import React, { useEffect, useMemo, useState } from 'react';
import {
  Shield,
  Radio,
  Crosshair,
  Flame,
  Cpu,
  Wrench,
  Layers,
  AlertTriangle,
  Users,
  Rocket,
  ArrowLeft,
  Sparkles,
  Flag,
  Skull,
  ThumbsUp,
  Truck,
  Globe,
  Compass,
} from 'lucide-react';
import {
  IDEAS_POSTS,
  POST_META,
  DESTROYER_SUPPORTER_BUFFS,
  FLEET_MECHANICS,
  CLAN_SYSTEM,
  HELPER_PROFILES,
  STRATAGEMS,
  EXOSUIT_UPGRADES,
  ARMOR_CUSTOMIZATIONS,
  DIFFICULTY_LEVELS,
  NEW_ENEMY_TYPES,
  NEW_BOOSTERS,
  NEW_MISSIONS,
  type StratagemCategory,
  type EnemyType,
} from './data/helldiversConcept';
import { StratagemSvgIcon } from './components/StratagemIcons';
import { StratagemHeroGame } from './components/StratagemHeroGame';
import { LoadoutBuilder } from './components/LoadoutBuilder';
import { UI_TEXT, type Lang } from './data/i18n';

const CATEGORY_COLOR: Record<StratagemCategory, string> = {
  orange: '#F97316',
  red: '#EF4444',
  cyan: '#38BDF8',
  support: '#0EA5E9',
  green: '#22C55E',
};

const ARROW_SYMBOL: Record<string, string> = {
  U: '↑',
  D: '↓',
  L: '←',
  R: '→',
};

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean.toLowerCase();
}

export function App() {
  const [route, setRoute] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    const next = normalizePath(path);
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (route === '/helldivers2') {
    return <HelldiversPost onBack={() => navigate('/')} />;
  }

  return <HomeIdeasPage onOpenPost={(path) => navigate(path)} />;
}

function HomeIdeasPage({ onOpenPost }: { onOpenPost: (path: string) => void }) {
  return (
    <div>
      <header className="topbar">
        <div className="container topbar-inner">
          <a
            href="/"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              onOpenPost('/');
            }}
          >
            <span className="brand-mark">AI</span>
            <span className="brand-text">AZOFF IDEAS</span>
            <span className="brand-domain">ideas.azoff.uz</span>
          </a>
          <span className="tag-chip" style={{ color: 'var(--accent-superearth)' }}>
            {IDEAS_POSTS.length} ta nashr etilgan g‘oya
          </span>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 56, paddingBottom: 72 }}>
        <section style={{ marginBottom: 44 }}>
          <span className="section-kicker">SHAXSIY KONSEPT VA G‘OYALAR ARXIVI</span>
          <h1 style={{ fontSize: 'clamp(30px, 4.5vw, 48px)', marginBottom: 14 }}>
            AZOFF Ideas — O‘yinlar, Mexanikalar va Yangi Konseptlar
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 17, maxWidth: '68ch' }}>
            Bu yerda o‘yinlar, dasturiy mahsulotlar va tizimlar uchun o‘ylab topilgan batafsil g‘oyalar,
            chizmalar va interaktiv konsept hujjatlari jamlanadi.
          </p>
        </section>

        <section className="grid-2">
          {IDEAS_POSTS.map((post) => (
            <article
              key={post.slug}
              className="panel"
              style={{
                borderTop: '3px solid var(--accent-superearth)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}
            >
              <div>
                <div className="meta-strip" style={{ marginBottom: 12 }}>
                  <span className="badge-post">{post.number}</span>
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 style={{ fontSize: 24, marginBottom: 10 }}>{post.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
                  {post.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {post.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="tag-chip"
                      style={{ color: 'var(--accent-cyan)', borderColor: 'rgba(56, 189, 248, 0.35)' }}
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                  ideas.azoff.uz{post.path}
                </span>
                <a
                  href={post.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPost(post.path);
                  }}
                  style={{
                    background: 'var(--accent-superearth)',
                    color: '#0b0e11',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 14,
                    padding: '9px 18px',
                    borderRadius: 4,
                    textDecoration: 'none',
                  }}
                >
                  Konseptni Ochish
                </a>
              </div>
            </article>
          ))}

          <div
            className="panel"
            style={{
              borderStyle: 'dashed',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: 10,
              opacity: 0.78,
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)' }}>
              <Sparkles size={16} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>KEYINGI SLOT · BO‘SH</span>
            </div>
            <h3 style={{ fontSize: 20, color: 'var(--text-secondary)' }}>Yangi g‘oya posti uchun joy</h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Keyingi loyiha yoki o‘yin konseptlari shu yerga alohida sahifa (masalan,{' '}
              <code>ideas.azoff.uz/keyingi-goya</code>) sifatida qo‘shiladi.
            </p>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>
          <Shield size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          AZOFF IDEAS — <strong style={{ color: 'var(--text-primary)' }}>ideas.azoff.uz</strong>
        </span>
        <span>Azizbek (AZOFF) · 2026</span>
      </footer>
    </div>
  );
}

function HelldiversPost({ onBack }: { onBack: () => void }) {
  const [lang, setLang] = useState<Lang>('uz');
  const [supporterActive, setSupporterActive] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<'all' | StratagemCategory>('all');
  const [subMenu, setSubMenu] = useState<'all' | 'exo' | 'orbital' | 'tactical' | 'exclusive' | 'vehicle'>('all');
  const [selectedStratagemId, setSelectedStratagemId] = useState<string>(STRATAGEMS[0].id);
  const [selectedHelperId, setSelectedHelperId] = useState<string>(HELPER_PROFILES[0].id);
  const [selectedExoId, setSelectedExoId] = useState<string>(EXOSUIT_UPGRADES[4].id);
  const [selectedLevel, setSelectedLevel] = useState<11 | 12>(12);
  const [selectedFaction, setSelectedFaction] = useState<'all' | EnemyType['faction']>('all');
  const [upvotes, setUpvotes] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('hd2_upvotes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('hd2_voted');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const t = UI_TEXT[lang];

  const handleUpvote = (id: string) => {
    const already = Boolean(votedIds[id]);
    const nextVoted = { ...votedIds, [id]: !already };
    const nextUpvotes = { ...upvotes, [id]: Math.max(0, (upvotes[id] ?? 12) + (already ? -1 : 1)) };
    setVotedIds(nextVoted);
    setUpvotes(nextUpvotes);
    try {
      localStorage.setItem('hd2_voted', JSON.stringify(nextVoted));
      localStorage.setItem('hd2_upvotes', JSON.stringify(nextUpvotes));
    } catch {
      // Ignore storage errors
    }
  };

  const filteredStratagems = useMemo(() => {
    return STRATAGEMS.filter((item) => {
      if (selectedFilter !== 'all' && item.category !== selectedFilter) return false;
      if (subMenu === 'exo') return item.id.startsWith('exo-');
      if (subMenu === 'vehicle') return item.id.startsWith('veh-');
      if (subMenu === 'orbital') return item.id.startsWith('orbital-') || item.id.startsWith('eagle-');
      if (subMenu === 'tactical') return item.id.startsWith('tac-') || item.id.startsWith('turret-');
      if (subMenu === 'exclusive') return Boolean(item.exclusiveTo);
      return true;
    });
  }, [selectedFilter, subMenu]);

  const activeStratagem =
    STRATAGEMS.find((s) => s.id === selectedStratagemId) ?? filteredStratagems[0] ?? STRATAGEMS[0];

  const activeHelper =
    HELPER_PROFILES.find((h) => h.id === selectedHelperId) ?? HELPER_PROFILES[0];

  const activeExo =
    EXOSUIT_UPGRADES.find((e) => e.id === selectedExoId) ?? EXOSUIT_UPGRADES[0];

  const activeDiff =
    DIFFICULTY_LEVELS.find((d) => d.level === selectedLevel) ?? DIFFICULTY_LEVELS[1];

  const filteredEnemies = useMemo(() => {
    if (selectedFaction === 'all') return NEW_ENEMY_TYPES;
    return NEW_ENEMY_TYPES.filter((e) => e.faction === selectedFaction);
  }, [selectedFaction]);

  const counts = useMemo(
    () => ({
      orange: STRATAGEMS.filter((s) => s.category === 'orange').length,
      support: STRATAGEMS.filter((s) => s.category === 'support').length,
      red: STRATAGEMS.filter((s) => s.category === 'red').length,
      cyan: STRATAGEMS.filter((s) => s.category === 'cyan').length,
      green: STRATAGEMS.filter((s) => s.category === 'green').length,
    }),
    []
  );

  return (
    <div>
      {/* Sticky Archive Header */}
      <header className="topbar">
        <div className="container topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a
              href="/"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
            >
              <span className="brand-mark">AI</span>
              <span className="brand-text">AZOFF IDEAS</span>
            </a>
            <button
              type="button"
              onClick={onBack}
              className="filter-btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px', fontSize: 12 }}
            >
              <ArrowLeft size={13} />
              {t.backHome}
            </button>
          </div>
          <nav className="nav-links" aria-label="Bo‘limlar">
            <a href="#supporter" className="nav-link">{t.nav.supporter}</a>
            <a href="#flotlar" className="nav-link">{t.nav.fleet}</a>
            <a href="#klanlar" className="nav-link">{t.nav.clans}</a>
            <a href="#helpers" className="nav-link">{t.nav.helpers}</a>
            <a href="#stratagems" className="nav-link">{t.nav.stratagems}</a>
            <a href="#hero-game" className="nav-link">{t.nav.heroGame}</a>
            <a href="#loadout" className="nav-link">{t.nav.loadout}</a>
            <a href="#vehicles" className="nav-link">{t.nav.vehicles}</a>
            <a href="#armor" className="nav-link">{t.nav.armor}</a>
            <a href="#level-11" className="nav-link">{t.nav.levels}</a>
            <a href="#dushmanlar" className="nav-link">{t.nav.enemies}</a>
            <a href="#missiyalar" className="nav-link">{t.nav.missions}</a>
          </nav>
          <button
            type="button"
            className="filter-btn active"
            onClick={() => setLang((l) => (l === 'uz' ? 'en' : 'uz'))}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', fontSize: 12, flexShrink: 0 }}
            title="Switch Language / Tilni almashtirish"
          >
            <Globe size={13} />
            {lang === 'uz' ? 'UZ' : 'EN'}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Post Header */}
        <section className="hero">
          <div className="container">
            <div className="meta-strip">
              <span className="badge-post">{POST_META.number}</span>
              <span>{POST_META.domain}</span>
              <span>Muallif: {POST_META.author}</span>
              <span>Sana: {POST_META.publishedAt}</span>
              <span>O‘qish: {POST_META.readTime}</span>
            </div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-subtitle">{t.heroSubtitle}</p>
            <div className="tag-row">
              {POST_META.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 1. Destroyer Supporter */}
        <section id="supporter" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">01 · SUPER DESTROYER COMMAND CENTER</span>
                <h2 className="section-title">Destroyer Supporter Roli</h2>
                <p className="section-desc">
                  Jamoadagi 1 nafar o‘yinchi yerga tushmasdan Super Destroyer ko‘prigida (Command Center) qoladi va
                  yerdagi 3 nafar Helldiverni real vaqtda kuchli orbital, havo va aloqa yordami bilan ta’minlaydi.
                </p>
              </div>
              <div className="mode-toggle" role="group" aria-label="Jamoa rejimini solishtirish">
                <button
                  type="button"
                  className={`mode-btn ${!supporterActive ? 'active' : ''}`}
                  onClick={() => setSupporterActive(false)}
                >
                  Oddiy Jamoa (4 Yerda)
                </button>
                <button
                  type="button"
                  className={`mode-btn ${supporterActive ? 'active' : ''}`}
                  onClick={() => setSupporterActive(true)}
                >
                  Destroyer Supporter Faol
                </button>
              </div>
            </div>

            <div className="grid-4" style={{ marginBottom: 20 }}>
              <div className="panel">
                <div className={`stat-value ${!supporterActive ? 'muted' : ''}`}>
                  {supporterActive ? '12s (-90%)' : '120s'}
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Eagle Rearm Vaqti</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {supporterActive
                    ? 'Angar ekipaji qo‘lda tezlashtiriladi — Eagle-1 deyarli to‘xtovsiz qaytadi.'
                    : 'Standart avtomatik qayta o‘qlash kutish vaqti.'}
                </p>
              </div>
              <div className="panel">
                <div className={`stat-value ${!supporterActive ? 'muted' : ''}`}>
                  {supporterActive ? '6 ta (+2)' : '4 ta'}
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Helldiver Stratagem Sloti</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {supporterActive
                    ? 'Har bir yerdagi Helldiver missiyaga qo‘shimcha 2 ta stratagem olib tusha oladi.'
                    : 'Standart 4 ta stratagem cheklovi.'}
                </p>
              </div>
              <div className="panel">
                <div className={`stat-value ${!supporterActive ? 'muted' : ''}`}>
                  {supporterActive ? '-60% / 2x' : 'Standart'}
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Orbital Tezligi &amp; Soni</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {supporterActive
                    ? 'Orbital to‘plar soni ortadi va cooldown vaqti keskin qisqaradi.'
                    : 'Oddiy yakka kema zaryadlanish tezligi.'}
                </p>
              </div>
              <div className="panel">
                <div className={`stat-value ${!supporterActive ? 'muted' : ''}`}>
                  {supporterActive ? 'Mavjud' : 'Yo‘q'}
                </div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Anti-Jammer Antenna</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  {supporterActive
                    ? 'Jammed hududga yuqoridan antenna tashlab, aloqa va stratagemlarni tiklaydi.'
                    : 'Jammer yo‘q qilinmaguncha stratagem ishlamaydi.'}
                </p>
              </div>
            </div>

            <div className="grid-2">
              {DESTROYER_SUPPORTER_BUFFS.map((buff) => (
                <div key={buff.label} className="panel" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div
                    style={{
                      minWidth: 78,
                      padding: '8px 10px',
                      background: 'rgba(250, 204, 21, 0.1)',
                      border: '1px solid rgba(250, 204, 21, 0.35)',
                      borderRadius: 4,
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: 14,
                      color: 'var(--accent-superearth)',
                      textAlign: 'center',
                    }}
                  >
                    {buff.metric}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 17, marginBottom: 6 }}>{buff.label}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{buff.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Flotlar va SEAF */}
        <section id="flotlar" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">02 · ORBITAL FLOTILLA &amp; SEAF YAXSHILANISHLARI</span>
                <h2 className="section-title">Flotlarga E’tibor: Kema Zanjiri va SEAF Team Reload</h2>
                <p className="section-desc">
                  Orbitadagi Super Destroyerlar endi alohida yakka kemalar emas, balki yagona jangovar Flot sifatida
                  harakatlanadi. Yerdagi SEAF askarlari esa haqiqiy jangovar yordamchiga aylanadi.
                </p>
              </div>
            </div>

            <div className="grid-2">
              {FLEET_MECHANICS.map((fleet, idx) => (
                <article key={fleet.title} className="panel">
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: idx === 0 ? 'var(--accent-cyan)' : 'var(--accent-green)',
                      marginBottom: 10,
                    }}
                  >
                    {idx === 0 ? <Rocket size={15} /> : <Users size={15} />}
                    <span>{fleet.badge}</span>
                  </div>
                  <h3 style={{ fontSize: 21, marginBottom: 10 }}>{fleet.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 14, fontSize: 14 }}>{fleet.description}</p>
                  <ul className="list-clean" style={{ fontSize: 14 }}>
                    {fleet.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 2.5 Klanlar Tizimi */}
        <section id="klanlar" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-superearth)' }}>
                  02.5 · KLANLAR TIZIMI (SAYYORAVIY KOORDINATSIYA)
                </span>
                <h2 className="section-title">{CLAN_SYSTEM.title}</h2>
                <p className="section-desc">{CLAN_SYSTEM.subtitle}</p>
              </div>
            </div>

            <div className="grid-2">
              {CLAN_SYSTEM.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="panel"
                  style={{ borderLeft: '3px solid var(--accent-superearth)' }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: 'var(--accent-superearth)',
                      marginBottom: 8,
                    }}
                  >
                    <Flag size={14} />
                    <span>{pillar.badge}</span>
                  </div>
                  <h3 style={{ fontSize: 19, marginBottom: 8 }}>{pillar.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{pillar.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Super Helperlar & Sabzirang Stratagemlar */}
        <section id="helpers" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-orange)' }}>
                  03 · YANGI SABZIRANG (ORANGE) STRATAGEM TURI
                </span>
                <h2 className="section-title">Super Helperlar — O‘zimizning Shaxsiy Qo‘shinimiz</h2>
                <p className="section-desc">
                  Faqat SEAF bilan cheklanmaymiz: endi har bir Helldiverning o‘z Super Helperlari bor. Ular yonimizda
                  Hellpodda tushadi, biz ularni himoya qilamiz va missiyadan oldin asosiy nishonlarini (Target)
                  o‘rgatamiz (Train). Ular o‘z Support quroli, 1 ta Orbital/Eagle, skill va Boosteri bilan tushadi.
                </p>
              </div>
            </div>

            <div className="stratagem-layout">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--accent-orange)',
                    marginBottom: 4,
                  }}
                >
                  SUPER HELPER TRAINING PROFILINI TANLANG:
                </div>
                {HELPER_PROFILES.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    className={`helper-tab ${selectedHelperId === profile.id ? 'active' : ''}`}
                    onClick={() => setSelectedHelperId(profile.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>
                        {profile.name}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          color: 'var(--accent-orange)',
                        }}
                      >
                        SABZIRANG OTRYAD
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                      Asosiy Target: {profile.targetFocus}
                    </div>
                  </button>
                ))}
              </div>

              <div
                className="panel"
                style={{ borderColor: 'rgba(249, 115, 22, 0.5)', borderTop: '3px solid var(--accent-orange)' }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--accent-orange)',
                    marginBottom: 8,
                  }}
                >
                  TANLANGAN TRAIN PROFILI
                </div>
                <h3 style={{ fontSize: 22, marginBottom: 14 }}>{activeHelper.name}</h3>
                <div style={{ display: 'grid', gap: 12 }}>
                  <div style={{ padding: 12, background: 'var(--bg-elevated)', borderRadius: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Asosiy Target (Train)</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{activeHelper.targetFocus}</div>
                  </div>
                  <div style={{ padding: 12, background: 'var(--bg-elevated)', borderRadius: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Support Weapon &amp; Qurol</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{activeHelper.loadout}</div>
                  </div>
                  <div style={{ padding: 12, background: 'var(--bg-elevated)', borderRadius: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Shaxsiy Orbital / Eagle (1 ta)</div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--accent-red)' }}>
                      {activeHelper.stratagem}
                    </div>
                  </div>
                  <div style={{ padding: 12, background: 'var(--bg-elevated)', borderRadius: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Olib Tushadigan Booster &amp; Skill</div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--accent-superearth)' }}>
                      {activeHelper.booster}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Yangi Stratagemlar, Support Weaponlar, Orbitallar & SVG Ikonlar */}
        <section id="stratagems" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">04 · YANGI STRATAGEMLAR, SUPPORT WEAPONLAR VA SVG IKONLAR</span>
                <h2 className="section-title">Stratagem &amp; Qurol Katalogi ({STRATAGEMS.length} ta)</h2>
                <p className="section-desc">
                  Sabzirang Super Helperlar, yangi Support Weaponlar, Orbital &amp; Eagle zarbalari, 2-kishilik Exosuit
                  va foydali taktik himoya stratagemlari. Istalgan ikon ustiga bosing.
                </p>
              </div>
            </div>

            <div
              className="panel"
              style={{ padding: 14, marginBottom: 22, display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-superearth)' }}>
                STRATAGEM MENYUSI · ASOSIY KATEGORIYALAR
              </div>
              <div className="filter-bar" style={{ marginBottom: 0 }} role="tablist" aria-label="Stratagem turlari">
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('all')}
                >
                  Barchasi ({STRATAGEMS.length})
                </button>
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'orange' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('orange')}
                  style={{ borderLeft: '3px solid var(--accent-orange)' }}
                >
                  Sabzirang · Helper &amp; Klan ({counts.orange})
                </button>
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'support' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('support')}
                  style={{ borderLeft: '3px solid #0EA5E9' }}
                >
                  Support Weaponlar ({counts.support})
                </button>
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'red' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('red')}
                  style={{ borderLeft: '3px solid var(--accent-red)' }}
                >
                  Orbital &amp; Eagle ({counts.red})
                </button>
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'cyan' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('cyan')}
                  style={{ borderLeft: '3px solid var(--accent-cyan)' }}
                >
                  Supporter &amp; Exosuit ({counts.cyan})
                </button>
                <button
                  type="button"
                  className={`filter-btn ${selectedFilter === 'green' ? 'active' : ''}`}
                  onClick={() => setSelectedFilter('green')}
                  style={{ borderLeft: '3px solid var(--accent-green)' }}
                >
                  Foydali &amp; Turel ({counts.green})
                </button>
              </div>

              <div
                className="filter-bar"
                style={{
                  alignItems: 'center',
                  marginBottom: 0,
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                  BO‘LIM BO‘YICHA AJRATISH:
                </span>
                {[
                  { id: 'all', label: 'Hammasi' },
                  { id: 'orbital', label: 'Faqat Orbital / Eagle' },
                  { id: 'exo', label: 'Faqat Exosuitlar' },
                  { id: 'vehicle', label: 'Faqat Transportlar' },
                  { id: 'tactical', label: 'Stealth / Tuzoq / Dron / Turel' },
                  { id: 'exclusive', label: 'Maxsus / Eksklyuziv' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`filter-btn ${subMenu === tab.id ? 'active' : ''}`}
                    style={{ padding: '5px 10px', fontSize: 12 }}
                    onClick={() => setSubMenu(tab.id as typeof subMenu)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredStratagems.length === 0 ? (
              <div className="panel" style={{ textAlign: 'center', padding: 36 }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
                  Tanlangan kategoriya va bo‘lim kombinatsiyasida stratagem topilmadi.
                </p>
                <button
                  type="button"
                  className="filter-btn active"
                  onClick={() => {
                    setSelectedFilter('all');
                    setSubMenu('all');
                  }}
                >
                  Filtrni tozalash
                </button>
              </div>
            ) : (
            <div className="stratagem-layout">
              <div className="stratagem-grid">
                {filteredStratagems.map((item) => {
                  const color = CATEGORY_COLOR[item.category];
                  const isSelected = activeStratagem.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`stratagem-card ${isSelected ? 'selected' : ''}`}
                      style={{ '--strat-color': color } as React.CSSProperties}
                      onClick={() => setSelectedStratagemId(item.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
                        <div className="stratagem-icon-box" style={{ flexShrink: 0 }}>
                          <StratagemSvgIcon id={item.icon} color={color} size={38} />
                        </div>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div className="stratagem-cat">{item.categoryLabel}</div>
                          <div className="stratagem-name">{item.name}</div>
                        </div>
                      </div>
                      <div className="code-arrows">
                        {item.code.map((dir, i) => (
                          <span key={`${item.id}-${i}`} className="arrow-key">
                            {ARROW_SYMBOL[dir]}
                          </span>
                        ))}
                      </div>

                      {isSelected && (
                        <div className="mobile-only-detail">
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                            <span className="tag-chip" style={{ fontSize: 11 }}>CD: {item.cooldown}</span>
                            <span className="tag-chip" style={{ fontSize: 11 }}>{item.uses}</span>
                            {item.exclusiveTo && (
                              <span className="tag-chip" style={{ fontSize: 11, color: 'var(--accent-superearth)' }}>
                                {item.exclusiveTo}
                              </span>
                            )}
                          </div>
                          <p style={{ fontSize: 13, color: 'var(--text-primary)', marginBottom: 8 }}>{item.summary}</p>
                          <ul className="list-clean" style={{ fontSize: 12 }}>
                            {item.mechanics.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Inspector */}
              <aside
                className="inspector-panel"
                style={{ '--strat-color': CATEGORY_COLOR[activeStratagem.category] } as React.CSSProperties}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div className="stratagem-icon-box" style={{ width: 68, height: 68 }}>
                    <StratagemSvgIcon
                      id={activeStratagem.icon}
                      color={CATEGORY_COLOR[activeStratagem.category]}
                      size={50}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: CATEGORY_COLOR[activeStratagem.category],
                        fontWeight: 700,
                      }}
                    >
                      {activeStratagem.categoryLabel}
                    </div>
                    <h3 style={{ fontSize: 20 }}>{activeStratagem.name}</h3>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                  <div className="tag-chip">Cooldown: {activeStratagem.cooldown}</div>
                  <div className="tag-chip">Ishlatish: {activeStratagem.uses}</div>
                  {activeStratagem.exclusiveTo && (
                    <div className="tag-chip" style={{ color: 'var(--accent-superearth)' }}>
                      {activeStratagem.exclusiveTo}
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>CHAKIRISH KODI:</div>
                  <div className="code-arrows">
                    {activeStratagem.code.map((dir, i) => (
                      <span
                        key={`insp-${activeStratagem.id}-${i}`}
                        className="arrow-key"
                        style={{ width: 32, height: 32, fontSize: 15 }}
                      >
                        {ARROW_SYMBOL[dir]}
                      </span>
                    ))}
                  </div>
                </div>

                <p style={{ fontSize: 14, color: 'var(--text-primary)', marginBottom: 14 }}>
                  {activeStratagem.summary}
                </p>

                <ul className="list-clean" style={{ fontSize: 13, marginBottom: 16 }}>
                  {activeStratagem.mechanics.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>

                <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`filter-btn ${votedIds[activeStratagem.id] ? 'active' : ''}`}
                    onClick={() => handleUpvote(activeStratagem.id)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}
                  >
                    <ThumbsUp size={14} />
                    {votedIds[activeStratagem.id] ? t.upvoted : t.upvote} ({upvotes[activeStratagem.id] ?? 12})
                  </button>
                </div>
              </aside>
            </div>
            )}
          </div>
        </section>

        {/* 4.5 Stratagem Hero Mini-Game */}
        <section id="hero-game" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">{t.kicker.heroGame}</span>
                <h2 className="section-title">{t.title.heroGame}</h2>
                <p className="section-desc">
                  {lang === 'uz'
                    ? 'Yangi Sabzirang, Orbital, Support Weapon va Transport stratagemlarining kodlarini klaviatura (WASD / Strelkalar) yoki tugmalar orqali tezkor terib mashq qiling.'
                    : 'Practice entering the new Orange, Orbital, Support Weapon, and Vehicle stratagem codes using your keyboard (WASD / Arrows) or on-screen buttons.'}
                </p>
              </div>
            </div>
            <StratagemHeroGame lang={lang} />
          </div>
        </section>

        {/* 4.6 6-Slot Loadout Builder */}
        <section id="loadout" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">{t.kicker.loadout}</span>
                <h2 className="section-title">{t.title.loadout}</h2>
                <p className="section-desc">
                  {lang === 'uz'
                    ? 'Destroyer Supporter faol bo‘lganda 6 ta stratagem slotidan foydalanib o‘z jamoaviy konsept-build’ingizni tuzing va nusxalab ulashing.'
                    : 'Build your tactical 6-slot loadout with Destroyer Supporter active, pick your Super Helper & Booster, and copy the summary.'}
                </p>
              </div>
            </div>
            <LoadoutBuilder lang={lang} />
          </div>
        </section>

        {/* 5. Turel Reload & Exosuit Upgrades */}
        <section id="turret-exo" className="section">
          <div className="container">
            {/* Turret Ammo Backpack */}
            <div
              className="panel"
              style={{
                borderLeft: '4px solid var(--accent-green)',
                marginBottom: 42,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 20,
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, maxWidth: 740 }}>
                <div className="stratagem-icon-box" style={{ width: 64, height: 64, flexShrink: 0 }}>
                  <StratagemSvgIcon id="turret-ammo-pack" color="#22C55E" size={48} />
                </div>
                <div>
                  <span className="section-kicker" style={{ color: 'var(--accent-green)' }}>
                    05 · TURELLARNI RELOAD QILISH (0 TA STRATAGEM SLOTI)
                  </span>
                  <h3 style={{ fontSize: 22, marginBottom: 6 }}>
                    Turret Ammo Backpack — Har Bir Turel Egasida Avtomatik
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    Endi turel o‘qi tugashi bilan uni tashlab ketish shart emas. Loadoutda kamida 1 ta Sentry/Turel
                    tanlagan har bir o‘yinchiga alohida stratagem sloti egallamaydigan{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>Turret Ammo Backpack</strong> chaqiruvi qo‘shiladi.
                    U bilan Autocannon, Gatling, Rocket va Mortar turellarini 4 martagacha to‘liq reload va qisman
                    ta’mirlash mumkin.
                  </p>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent-green)' }}>
                Slot sarfi: 0 / 4 · Reload: 3 soniya
              </div>
            </div>

            {/* Exosuit Upgrades */}
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-cyan)' }}>
                  06 · EXOSUIT UPGRADE TIZIMI (5 TA EXOSUIT, 1 TASI 2-KISHILIK)
                </span>
                <h2 className="section-title">Exosuitlarni Modifikatsiya Qilish &amp; 2-Kishilik Goliath</h2>
                <p className="section-desc">
                  Endi 5 xil Exosuit mavjud (jumladan 2 ta yangi Exosuit va kattaroq 2-kishilik EXO-75 Goliath). Har
                  birini modifikatsiya qilish va qo‘shimcha modul o‘rnatish mumkin.
                </p>
              </div>
              <div className="mode-toggle" style={{ flexWrap: 'wrap' }} role="tablist" aria-label="Exosuit tanlash">
                {EXOSUIT_UPGRADES.map((exo) => (
                  <button
                    key={exo.id}
                    type="button"
                    className={`mode-btn ${activeExo.id === exo.id ? 'active' : ''}`}
                    onClick={() => setSelectedExoId(exo.id)}
                  >
                    {exo.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel" style={{ borderTop: '3px solid var(--accent-cyan)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h3 style={{ fontSize: 24 }}>{activeExo.name}</h3>
                    <span className="tag-chip" style={{ color: 'var(--accent-superearth)' }}>
                      {activeExo.crewSize}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    {activeExo.role} · Asosiy qurol: {activeExo.baseWeaponry}
                  </div>
                </div>
                <span className="tag-chip" style={{ color: 'var(--accent-cyan)', alignSelf: 'center' }}>
                  <Wrench size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  3 ta Modifikatsiya Sloti
                </span>
              </div>

              {activeExo.crewRoles && (
                <div className="grid-2" style={{ marginBottom: 16 }}>
                  {activeExo.crewRoles.map((seat) => (
                    <div
                      key={seat.seat}
                      style={{
                        padding: 14,
                        background: 'rgba(250, 204, 21, 0.08)',
                        border: '1px solid rgba(250, 204, 21, 0.35)',
                        borderRadius: 5,
                      }}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--accent-superearth)', marginBottom: 4 }}>
                        {seat.seat}
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--text-primary)' }}>{seat.controls}</p>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  padding: 16,
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  borderRadius: 5,
                  marginBottom: 18,
                }}
              >
                <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 4 }}>
                  {activeExo.extraModuleTitle}
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-primary)' }}>{activeExo.extraModuleDesc}</p>
              </div>

              <div className="grid-3">
                {activeExo.upgrades.map((up) => (
                  <div key={up.slot} style={{ padding: 14, background: 'var(--bg-elevated)', borderRadius: 4 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                      {up.slot}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15, margin: '4px 0 6px' }}>{up.title}</div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{up.effect}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6.5 Yangi Transportlar & Boosterlar */}
        <section id="vehicles" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-cyan)' }}>
                  {t.kicker.vehicles}
                </span>
                <h2 className="section-title">{t.title.vehicles}</h2>
              </div>
            </div>

            <div className="grid-3" style={{ marginBottom: 32 }}>
              {STRATAGEMS.filter((s) => s.id.startsWith('veh-')).map((veh) => (
                <article key={veh.id} className="panel" style={{ borderTop: '3px solid var(--accent-cyan)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div className="stratagem-icon-box" style={{ width: 52, height: 52 }}>
                      <StratagemSvgIcon id={veh.icon} color="#38BDF8" size={38} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-cyan)' }}>
                        <Truck size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                        {veh.categoryLabel}
                      </div>
                      <h3 style={{ fontSize: 17 }}>{veh.name}</h3>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 10 }}>{veh.summary}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="tag-chip" style={{ fontSize: 11 }}>CD: {veh.cooldown}</span>
                    <button
                      type="button"
                      className={`filter-btn ${votedIds[veh.id] ? 'active' : ''}`}
                      onClick={() => handleUpvote(veh.id)}
                      style={{ padding: '4px 9px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <ThumbsUp size={12} />
                      {upvotes[veh.id] ?? 12}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent-superearth)', marginBottom: 12 }}>
              {t.kicker.boosters} — {t.title.boosters}
            </div>
            <div className="grid-4">
              {NEW_BOOSTERS.map((b) => (
                <div key={b.id} className="panel" style={{ borderLeft: '3px solid var(--accent-superearth)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent-superearth)', marginBottom: 4 }}>
                    {b.tag}
                  </div>
                  <h4 style={{ fontSize: 16, marginBottom: 6 }}>{b.name}</h4>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{b.effect}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Armor Customizations */}
        <section id="armor" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">07 · ARMOR CUSTOMIZATION</span>
                <h2 className="section-title">Zirh, Shlem HUD va Plash Modifikatsiyalari</h2>
                <p className="section-desc">
                  Endi zirh tashqi ko‘rinishi va passiv perklari bir-biriga qulflanib qolmaydi. Shlemlar ham real
                  taktik HUD funksiyalarini beradi.
                </p>
              </div>
            </div>

            <div className="grid-2">
              {ARMOR_CUSTOMIZATIONS.map((custom) => (
                <div key={custom.slot} className="panel">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                      color: 'var(--accent-superearth)',
                      marginBottom: 6,
                    }}
                  >
                    <Layers size={14} />
                    <span>{custom.slot}</span>
                  </div>
                  <h3 style={{ fontSize: 19, marginBottom: 14 }}>{custom.title}</h3>
                  <div style={{ display: 'grid', gap: 10 }}>
                    {custom.options.map((opt) => (
                      <div
                        key={opt.name}
                        style={{
                          padding: 11,
                          background: 'var(--bg-elevated)',
                          borderRadius: 4,
                          borderLeft: '2px solid var(--border-strong)',
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{opt.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{opt.bonus}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Level 11 & 12 Difficulty */}
        <section id="level-11" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: activeDiff.badgeColor }}>
                  08 · YANGI QIYINLIK DARAJALARI (11 VA 12-LEVEL)
                </span>
                <h2 className="section-title">Galactic Purge (11) &amp; Omega Extinction (12)</h2>
              </div>
              <div className="mode-toggle" role="tablist" aria-label="Qiyinlik darajasi">
                <button
                  type="button"
                  className={`mode-btn ${selectedLevel === 11 ? 'active' : ''}`}
                  onClick={() => setSelectedLevel(11)}
                >
                  Level 11 · Galactic Purge
                </button>
                <button
                  type="button"
                  className={`mode-btn ${selectedLevel === 12 ? 'active' : ''}`}
                  onClick={() => setSelectedLevel(12)}
                >
                  Level 12 · Omega Extinction
                </button>
              </div>
            </div>

            <div
              className="lvl11-banner"
              style={{
                borderColor: `${activeDiff.badgeColor}77`,
                background: `linear-gradient(135deg, ${activeDiff.badgeColor}20, rgba(19, 24, 32, 0.95))`,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: activeDiff.badgeColor,
                    color: '#fff',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 14,
                    padding: '4px 12px',
                    borderRadius: 4,
                  }}
                >
                  <AlertTriangle size={15} />
                  LEVEL {activeDiff.level} · {activeDiff.name}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
                  {activeDiff.uzbekSubtitle}
                </span>
              </div>

              <h3 style={{ fontSize: 'clamp(22px, 3vw, 30px)', marginBottom: 10 }}>
                {activeDiff.level}-Daraja: {activeDiff.name}
              </h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '78ch', marginBottom: 24 }}>
                {activeDiff.description}
              </p>

              <div className="grid-2">
                {activeDiff.changes.map((chg) => (
                  <div
                    key={chg.title}
                    style={{
                      background: 'rgba(11, 14, 17, 0.72)',
                      border: `1px solid ${activeDiff.badgeColor}4d`,
                      borderRadius: 5,
                      padding: 16,
                    }}
                  >
                    <h4 style={{ fontSize: 17, color: '#F8FAFC', marginBottom: 6 }}>{chg.title}</h4>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{chg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. Yangi Dushmanlar Turlari */}
        <section id="dushmanlar" className="section" style={{ borderBottom: 'none' }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-red)' }}>
                  09 · YANGI DUSHMANLAR TURLARI (11–12 DARAJA TAHDIDLARI)
                </span>
                <h2 className="section-title">Yangi Boss va Elita Dushmanlar ({NEW_ENEMY_TYPES.length} ta)</h2>
                <p className="section-desc">
                  Har bir fraksiya (Terminids, Automatons, Illuminate) uchun 11 va 12-darajada chiqadigan yangi
                  dushmanlar va ularga qarshi samarali stratagemlar.
                </p>
              </div>
              <div className="mode-toggle" style={{ flexWrap: 'wrap' }} role="tablist" aria-label="Fraksiya tanlash">
                {[
                  { id: 'all', label: 'Barchasi (9)' },
                  { id: 'Terminids', label: 'Terminids (3)' },
                  { id: 'Automatons', label: 'Automatons (3)' },
                  { id: 'Illuminate', label: 'Illuminate (3)' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`mode-btn ${selectedFaction === f.id ? 'active' : ''}`}
                    onClick={() => setSelectedFaction(f.id as typeof selectedFaction)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3">
              {filteredEnemies.map((enemy) => {
                const fColor =
                  enemy.faction === 'Terminids'
                    ? '#FACC15'
                    : enemy.faction === 'Automatons'
                      ? '#EF4444'
                      : '#A855F7';
                return (
                  <article key={enemy.name} className="panel" style={{ borderTop: `3px solid ${fColor}` }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: fColor, fontWeight: 700 }}>
                        <Skull size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                        {enemy.faction.toUpperCase()}
                      </span>
                      <span className="tag-chip" style={{ fontSize: 11 }}>
                        {enemy.tier}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 18, marginBottom: 6 }}>{enemy.name}</h3>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
                      Zirh: {enemy.armor}
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>{enemy.ability}</p>
                    <div
                      style={{
                        padding: 10,
                        background: 'var(--bg-elevated)',
                        borderRadius: 4,
                        fontSize: 12,
                        color: 'var(--accent-cyan)',
                      }}
                    >
                      <strong>Qarshi chora:</strong> {enemy.counter}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 14. Yangi Missiyalar */}
        <section id="missiyalar" className="section" style={{ borderBottom: 'none' }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker" style={{ color: 'var(--accent-superearth)' }}>
                  {t.kicker.missions}
                </span>
                <h2 className="section-title">{t.title.missions}</h2>
                <p className="section-desc">
                  {lang === 'uz'
                    ? 'Bir xil bayroq ko‘tarish va uya portlatishdan zerikkanlar uchun: kema ichidagi janglar, 3 km karvon kuzatuvi, yer osti g‘orlari va cheksiz to‘lqin rejimlari.'
                    : 'For Helldivers tired of repeating the same objectives: ship boarding, 3km armored convoys, stratagem-free underground hives, and endless siege.'}
                </p>
              </div>
            </div>

            <div className="grid-2">
              {NEW_MISSIONS.map((mis) => (
                <article
                  key={mis.id}
                  className="panel"
                  style={{ borderLeft: '4px solid var(--accent-superearth)', display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        color: 'var(--accent-superearth)',
                        fontWeight: 700,
                      }}
                    >
                      <Compass size={13} />
                      {mis.tag}
                    </span>
                    <span className="tag-chip" style={{ fontSize: 11 }}>{mis.duration}</span>
                  </div>

                  <h3 style={{ fontSize: 19 }}>{mis.name}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{mis.mechanics}</p>

                  <div
                    style={{
                      padding: 10,
                      background: 'var(--bg-elevated)',
                      borderRadius: 4,
                      fontSize: 12,
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    <strong>Tavsiya etilgan Loadout:</strong> {mis.bestLoadout}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className={`filter-btn ${votedIds[mis.id] ? 'active' : ''}`}
                      onClick={() => handleUpvote(mis.id)}
                      style={{ padding: '5px 10px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      <ThumbsUp size={13} />
                      {votedIds[mis.id] ? t.upvoted : t.upvote} ({upvotes[mis.id] ?? 15})
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>
          <Shield size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          AZOFF IDEAS — <strong style={{ color: 'var(--text-primary)' }}>ideas.azoff.uz/helldivers2</strong>
        </span>
        <span>
          <Radio size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          <Crosshair size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          <Flame size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          <Cpu size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Helldivers 2 Fan Konsepti · 2026
        </span>
      </footer>
    </div>
  );
}

export default App;
