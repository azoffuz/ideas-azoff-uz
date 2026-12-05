import React, { useMemo, useState } from 'react';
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
} from 'lucide-react';
import {
  POST_META,
  DESTROYER_SUPPORTER_BUFFS,
  FLEET_MECHANICS,
  HELPER_PROFILES,
  STRATAGEMS,
  EXOSUIT_UPGRADES,
  ARMOR_CUSTOMIZATIONS,
  DIFFICULTY_11,
  type StratagemCategory,
} from './data/helldiversConcept';
import { StratagemSvgIcon } from './components/StratagemIcons';

const CATEGORY_COLOR: Record<StratagemCategory, string> = {
  orange: '#F97316',
  red: '#EF4444',
  cyan: '#38BDF8',
  green: '#22C55E',
};

const ARROW_SYMBOL: Record<string, string> = {
  U: '↑',
  D: '↓',
  L: '←',
  R: '→',
};

export function App() {
  const [supporterActive, setSupporterActive] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<'all' | StratagemCategory>('all');
  const [selectedStratagemId, setSelectedStratagemId] = useState<string>(STRATAGEMS[0].id);
  const [selectedHelperId, setSelectedHelperId] = useState<string>(HELPER_PROFILES[0].id);
  const [selectedExoId, setSelectedExoId] = useState<string>(EXOSUIT_UPGRADES[0].id);

  const filteredStratagems = useMemo(() => {
    if (selectedFilter === 'all') return STRATAGEMS;
    return STRATAGEMS.filter((item) => item.category === selectedFilter);
  }, [selectedFilter]);

  const activeStratagem =
    STRATAGEMS.find((s) => s.id === selectedStratagemId) ?? filteredStratagems[0] ?? STRATAGEMS[0];

  const activeHelper =
    HELPER_PROFILES.find((h) => h.id === selectedHelperId) ?? HELPER_PROFILES[0];

  const activeExo =
    EXOSUIT_UPGRADES.find((e) => e.id === selectedExoId) ?? EXOSUIT_UPGRADES[0];

  return (
    <div>
      {/* Sticky Archive Header */}
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">AI</span>
            <span className="brand-text">AZOFF IDEAS</span>
            <span className="brand-domain">{POST_META.domain}</span>
          </a>
          <nav className="nav-links" aria-label="Bo‘limlar">
            <a href="#supporter" className="nav-link">
              Destroyer Supporter
            </a>
            <a href="#flotlar" className="nav-link">
              Flotlar &amp; SEAF
            </a>
            <a href="#helpers" className="nav-link">
              Super Helperlar
            </a>
            <a href="#stratagems" className="nav-link">
              Stratagemlar
            </a>
            <a href="#turret-exo" className="nav-link">
              Turel &amp; Exosuit
            </a>
            <a href="#armor" className="nav-link">
              Armor
            </a>
            <a href="#level-11" className="nav-link">
              11-Daraja
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Post Header */}
        <section className="hero">
          <div className="container">
            <div className="meta-strip">
              <span className="badge-post">{POST_META.number}</span>
              <span>Muallif: {POST_META.author}</span>
              <span>Sana: {POST_META.publishedAt}</span>
              <span>O‘qish: {POST_META.readTime}</span>
            </div>
            <h1>{POST_META.title}</h1>
            <p className="hero-subtitle">{POST_META.subtitle}</p>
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

        {/* 4. Yangi Stratagemlar, Orbitallar & SVG Ikonlar */}
        <section id="stratagems" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">04 · YANGI STRATAGEMLAR, ORBITALLAR VA CHIZILGAN IKONLAR</span>
                <h2 className="section-title">Stratagem &amp; Orbital Katalogi ({STRATAGEMS.length} ta)</h2>
                <p className="section-desc">
                  Har bir yangi Sabzirang (Super Helper), Orbital, Eagle, Supporter va Turel stratagemi uchun maxsus
                  vektor ikonlar va chaqirish kodlari. Istalgan ikon ustiga bosing.
                </p>
              </div>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Stratagem turlari">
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
                Sabzirang · Super Helper (4)
              </button>
              <button
                type="button"
                className={`filter-btn ${selectedFilter === 'red' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('red')}
                style={{ borderLeft: '3px solid var(--accent-red)' }}
              >
                Orbital &amp; Eagle (5)
              </button>
              <button
                type="button"
                className={`filter-btn ${selectedFilter === 'cyan' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('cyan')}
                style={{ borderLeft: '3px solid var(--accent-cyan)' }}
              >
                Supporter &amp; Exosuit (2)
              </button>
              <button
                type="button"
                className={`filter-btn ${selectedFilter === 'green' ? 'active' : ''}`}
                onClick={() => setSelectedFilter('green')}
                style={{ borderLeft: '3px solid var(--accent-green)' }}
              >
                Turel Reload (1)
              </button>
            </div>

            <div className="stratagem-layout">
              <div className="stratagem-grid">
                {filteredStratagems.map((item) => {
                  const color = CATEGORY_COLOR[item.category];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`stratagem-card ${activeStratagem.id === item.id ? 'selected' : ''}`}
                      style={{ '--strat-color': color } as React.CSSProperties}
                      onClick={() => setSelectedStratagemId(item.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="stratagem-icon-box">
                          <StratagemSvgIcon id={item.icon} color={color} size={40} />
                        </div>
                      </div>
                      <div>
                        <div className="stratagem-cat">{item.categoryLabel}</div>
                        <div className="stratagem-name">{item.name}</div>
                      </div>
                      <div className="code-arrows">
                        {item.code.map((dir, i) => (
                          <span key={`${item.id}-${i}`} className="arrow-key">
                            {ARROW_SYMBOL[dir]}
                          </span>
                        ))}
                      </div>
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

                <ul className="list-clean" style={{ fontSize: 13 }}>
                  {activeStratagem.mechanics.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </aside>
            </div>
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
                  06 · EXOSUIT UPGRADE TIZIMI
                </span>
                <h2 className="section-title">Exosuitlarni Kuchaytirish va Qo‘shimcha Modullar</h2>
                <p className="section-desc">
                  Har bir Exosuitga maxsus qo‘shimcha modul va 3 ta upgrade sloti beriladi — masalan, kabinadan chiqmasdan
                  stratagem otish, avtomatik o‘q-dori ishlab chiqarish yoki Jump-Jet.
                </p>
              </div>
              <div className="mode-toggle" role="tablist" aria-label="Exosuit tanlash">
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
                  <h3 style={{ fontSize: 24 }}>{activeExo.name}</h3>
                  <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    {activeExo.role} · Asosiy qurol: {activeExo.baseWeaponry}
                  </div>
                </div>
                <span className="tag-chip" style={{ color: 'var(--accent-cyan)', alignSelf: 'center' }}>
                  <Wrench size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  3 ta Upgrade Sloti
                </span>
              </div>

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

        {/* 8. Level 11 Difficulty */}
        <section id="level-11" className="section" style={{ borderBottom: 'none' }}>
          <div className="container">
            <div className="lvl11-banner">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'var(--accent-red)',
                    color: '#fff',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 14,
                    padding: '4px 12px',
                    borderRadius: 4,
                  }}
                >
                  <AlertTriangle size={15} />
                  LEVEL {DIFFICULTY_11.level} · {DIFFICULTY_11.name}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>
                  {DIFFICULTY_11.uzbekSubtitle}
                </span>
              </div>

              <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 34px)', marginBottom: 10 }}>
                Yangi Qiyinlik Darajasi: 11-Level ({DIFFICULTY_11.name})
              </h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '78ch', marginBottom: 24 }}>
                {DIFFICULTY_11.description}
              </p>

              <div className="grid-2">
                {DIFFICULTY_11.changes.map((chg) => (
                  <div
                    key={chg.title}
                    style={{
                      background: 'rgba(11, 14, 17, 0.72)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: 5,
                      padding: 16,
                    }}
                  >
                    <h3 style={{ fontSize: 17, color: '#FCA5A5', marginBottom: 6 }}>{chg.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{chg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>
          <Shield size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          AZOFF IDEAS — <strong style={{ color: 'var(--text-primary)' }}>ideas.azoff.uz</strong>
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
