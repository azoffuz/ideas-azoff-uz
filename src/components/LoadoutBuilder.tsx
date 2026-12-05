import React, { useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import {
  STRATAGEMS,
  HELPER_PROFILES,
  NEW_BOOSTERS,
  ARMOR_CUSTOMIZATIONS,
  type StratagemCategory,
} from '../data/helldiversConcept';
import { StratagemSvgIcon } from './StratagemIcons';
import type { Lang } from '../data/i18n';

const CATEGORY_COLOR: Record<StratagemCategory, string> = {
  orange: '#F97316',
  red: '#EF4444',
  cyan: '#38BDF8',
  support: '#0EA5E9',
  green: '#22C55E',
};

export const LoadoutBuilder: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [supporterEnabled, setSupporterEnabled] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'helper-squad-pod',
    'sw-plasma-rail',
    'orbital-fleet-broadside',
    'eagle-napalm-carpet',
    'exo-goliath-2p',
    'tac-shield-dome',
  ]);
  const [helperId, setHelperId] = useState(HELPER_PROFILES[0].id);
  const [boosterId, setBoosterId] = useState(NEW_BOOSTERS[0].id);
  const [visorName, setVisorName] = useState(ARMOR_CUSTOMIZATIONS[2].options[0].name);
  const [copied, setCopied] = useState(false);

  const maxSlots = supporterEnabled ? 6 : 4;
  const activeSlots = selectedIds.slice(0, maxSlots);

  const toggleStratagem = (id: string) => {
    if (activeSlots.includes(id)) {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    } else if (activeSlots.length < maxSlots) {
      setSelectedIds((prev) => [...prev.slice(0, maxSlots - 1), id]);
    } else {
      setSelectedIds((prev) => [...prev.slice(1, maxSlots), id]);
    }
  };

  const helper = HELPER_PROFILES.find((h) => h.id === helperId) ?? HELPER_PROFILES[0];
  const booster = NEW_BOOSTERS.find((b) => b.id === boosterId) ?? NEW_BOOSTERS[0];

  const handleCopy = async () => {
    const names = activeSlots
      .map((id, idx) => `${idx + 1}. ${STRATAGEMS.find((s) => s.id === id)?.name ?? id}`)
      .join('\n');
    const summary = `HELLDIVERS 2 KONSEPT LOADOUT (ideas.azoff.uz/helldivers2)\nDestroyer Supporter: ${
      supporterEnabled ? 'ON (6 slots, -90% Eagle Rearm)' : 'OFF (4 slots)'
    }\n${names}\nSuper Helper: ${helper.name}\nBooster: ${booster.name}\nHelmet HUD: ${visorName}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS or restricted contexts
    }
  };

  return (
    <div className="panel" style={{ borderTop: '3px solid var(--accent-superearth)' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div className="mode-toggle">
          <button
            type="button"
            className={`mode-btn ${!supporterEnabled ? 'active' : ''}`}
            onClick={() => setSupporterEnabled(false)}
          >
            {lang === 'uz' ? 'Oddiy (4 Slot)' : 'Standard (4 Slots)'}
          </button>
          <button
            type="button"
            className={`mode-btn ${supporterEnabled ? 'active' : ''}`}
            onClick={() => setSupporterEnabled(true)}
          >
            {lang === 'uz' ? 'Destroyer Supporter (+2 = 6 Slot)' : 'Destroyer Supporter (+2 = 6 Slots)'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="filter-btn"
            onClick={() => setSelectedIds([])}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Trash2 size={14} />
            {lang === 'uz' ? 'Tozalash' : 'Clear'}
          </button>
          <button
            type="button"
            className="filter-btn active"
            onClick={handleCopy}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? (lang === 'uz' ? 'Nusxalandi!' : 'Copied!') : lang === 'uz' ? 'Loadoutni Nusxalash' : 'Copy Build'}
          </button>
        </div>
      </div>

      {/* Active Slots */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {Array.from({ length: maxSlots }).map((_, idx) => {
          const id = activeSlots[idx];
          const item = STRATAGEMS.find((s) => s.id === id);
          const color = item ? CATEGORY_COLOR[item.category] : 'var(--border-subtle)';
          return (
            <div
              key={`slot-${idx}`}
              style={{
                padding: 12,
                background: 'var(--bg-elevated)',
                border: `1px solid ${item ? color : 'var(--border-subtle)'}`,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minHeight: 68,
              }}
            >
              <div className="stratagem-icon-box" style={{ width: 44, height: 44, flexShrink: 0 }}>
                {item ? <StratagemSvgIcon id={item.icon} color={color} size={32} /> : <span style={{ color: 'var(--text-muted)' }}>{idx + 1}</span>}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                  SLOT {idx + 1} {idx >= 4 ? '· SUPPORTER BONUS' : ''}
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item ? item.name : lang === 'uz' ? 'Bo‘sh slot (pastdan tanlang)' : 'Empty slot (pick below)'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Extra Config */}
      <div className="grid-3" style={{ marginBottom: 18 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Super Helper Training:
          </label>
          <select
            value={helperId}
            onChange={(e) => setHelperId(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 10px',
              background: '#0b0e11',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-strong)',
              borderRadius: 4,
            }}
          >
            {HELPER_PROFILES.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Booster:
          </label>
          <select
            value={boosterId}
            onChange={(e) => setBoosterId(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 10px',
              background: '#0b0e11',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-strong)',
              borderRadius: 4,
            }}
          >
            {NEW_BOOSTERS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
            Helmet HUD:
          </label>
          <select
            value={visorName}
            onChange={(e) => setVisorName(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 10px',
              background: '#0b0e11',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-strong)',
              borderRadius: 4,
            }}
          >
            {ARMOR_CUSTOMIZATIONS[2].options.map((o) => (
              <option key={o.name} value={o.name}>
                {o.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Picker Chips */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
        {lang === 'uz' ? 'STRATAGEM QO‘SHISH / OLISH UCHUN BOSING:' : 'CLICK TO ADD / REMOVE STRATAGEMS:'}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {STRATAGEMS.map((s) => {
          const picked = activeSlots.includes(s.id);
          const c = CATEGORY_COLOR[s.category];
          return (
            <button
              key={`pick-${s.id}`}
              type="button"
              className={`filter-btn ${picked ? 'active' : ''}`}
              style={{
                padding: '5px 10px',
                fontSize: 12,
                borderLeft: `3px solid ${c}`,
              }}
              onClick={() => toggleStratagem(s.id)}
            >
              {picked ? '✓ ' : '+ '}
              {s.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
