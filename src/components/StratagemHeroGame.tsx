import React, { useCallback, useEffect, useState } from 'react';
import { Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import { STRATAGEMS, type StratagemCategory } from '../data/helldiversConcept';
import { StratagemSvgIcon } from './StratagemIcons';
import type { Lang } from '../data/i18n';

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

const KEY_TO_DIR: Record<string, 'U' | 'D' | 'L' | 'R'> = {
  ArrowUp: 'U',
  KeyW: 'U',
  w: 'U',
  W: 'U',
  ArrowDown: 'D',
  KeyS: 'D',
  s: 'D',
  S: 'D',
  ArrowLeft: 'L',
  KeyA: 'L',
  a: 'L',
  A: 'L',
  ArrowRight: 'R',
  KeyD: 'R',
  d: 'R',
  D: 'R',
};

export const StratagemHeroGame: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [errorFlash, setErrorFlash] = useState(false);
  const [startTime, setStartTime] = useState<number>(() => Date.now());
  const [lastTimeMs, setLastTimeMs] = useState<number | null>(null);

  const current = STRATAGEMS[index % STRATAGEMS.length];
  const color = CATEGORY_COLOR[current.category];

  const nextRandom = useCallback(() => {
    const nextIdx = Math.floor(Math.random() * STRATAGEMS.length);
    setIndex(nextIdx);
    setStep(0);
    setStartTime(Date.now());
  }, []);

  const handleInput = useCallback(
    (dir: 'U' | 'D' | 'L' | 'R') => {
      if (!playing) setPlaying(true);
      const expected = current.code[step];
      if (dir === expected) {
        const nextStep = step + 1;
        if (nextStep >= current.code.length) {
          const elapsed = Date.now() - startTime;
          setLastTimeMs(elapsed);
          setStreak((prev) => {
            const updated = prev + 1;
            setBestStreak((b) => Math.max(b, updated));
            return updated;
          });
          nextRandom();
        } else {
          setStep(nextStep);
        }
      } else {
        setStep(0);
        setStreak(0);
        setErrorFlash(true);
        window.setTimeout(() => setErrorFlash(false), 260);
      }
    },
    [current.code, nextRandom, playing, startTime, step]
  );

  useEffect(() => {
    if (!playing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const dir = KEY_TO_DIR[e.code] ?? KEY_TO_DIR[e.key];
      if (!dir) return;
      e.preventDefault();
      handleInput(dir);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInput, playing]);

  return (
    <div
      className="panel"
      style={{
        borderTop: `3px solid ${errorFlash ? '#EF4444' : color}`,
        background: errorFlash ? 'rgba(239, 68, 68, 0.08)' : 'var(--bg-surface)',
        transition: 'background-color 0.15s ease',
      }}
    >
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <span className="tag-chip" style={{ color: 'var(--accent-superearth)' }}>
            <Zap size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Streak: {streak}
          </span>
          <span className="tag-chip" style={{ color: 'var(--accent-cyan)' }}>
            <Trophy size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Best: {bestStreak}
          </span>
          {lastTimeMs !== null && (
            <span className="tag-chip" style={{ color: 'var(--accent-green)' }}>
              {(lastTimeMs / 1000).toFixed(2)}s
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`filter-btn ${playing ? 'active' : ''}`}
            onClick={() => {
              if (!playing) setStartTime(Date.now());
              setPlaying((p) => !p);
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Play size={14} />
            {playing
              ? lang === 'uz'
                ? 'Klaviatura Faol (Pause)'
                : 'Keyboard Active (Pause)'
              : lang === 'uz'
                ? 'Klaviatura Bilan O‘ynash'
                : 'Play with Keyboard'}
          </button>
          <button
            type="button"
            className="filter-btn"
            onClick={() => {
              setStreak(0);
              nextRandom();
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <RotateCcw size={14} />
            {lang === 'uz' ? 'Keyingisi' : 'Next'}
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="stratagem-icon-box" style={{ width: 76, height: 76, flexShrink: 0 }}>
            <StratagemSvgIcon id={current.icon} color={color} size={54} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color }}>{current.categoryLabel}</div>
            <h3 style={{ fontSize: 22, marginBottom: 10 }}>{current.name}</h3>
            <div className="code-arrows">
              {current.code.map((dir, i) => {
                const done = i < step;
                const active = i === step;
                return (
                  <span
                    key={`${current.id}-g-${i}`}
                    className="arrow-key"
                    style={{
                      width: 34,
                      height: 34,
                      fontSize: 16,
                      background: done ? '#22C55E' : active ? 'rgba(250, 204, 21, 0.18)' : '#0b0e11',
                      color: done ? '#0b0e11' : active ? '#FACC15' : '#94A3B8',
                      borderColor: done ? '#22C55E' : active ? '#FACC15' : 'var(--border-strong)',
                    }}
                  >
                    {ARROW_SYMBOL[dir]}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
            {lang === 'uz'
              ? 'BOSING YOKI KLAVIATURADA (W A S D / STRELKA) TERING'
              : 'TAP ARROWS OR USE KEYBOARD (WASD / ARROWS)'}
          </div>
          <button
            type="button"
            className="arrow-key"
            style={{ width: 52, height: 44, fontSize: 20 }}
            onClick={() => handleInput('U')}
            aria-label="Up"
          >
            ↑
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="arrow-key"
              style={{ width: 52, height: 44, fontSize: 20 }}
              onClick={() => handleInput('L')}
              aria-label="Left"
            >
              ←
            </button>
            <button
              type="button"
              className="arrow-key"
              style={{ width: 52, height: 44, fontSize: 20 }}
              onClick={() => handleInput('D')}
              aria-label="Down"
            >
              ↓
            </button>
            <button
              type="button"
              className="arrow-key"
              style={{ width: 52, height: 44, fontSize: 20 }}
              onClick={() => handleInput('R')}
              aria-label="Right"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
