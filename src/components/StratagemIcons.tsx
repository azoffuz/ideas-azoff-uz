import React from 'react';

export type StratagemIconId =
  | 'anti-jammer-antenna'
  | 'orbital-fleet-broadside'
  | 'orbital-ion-overcharge'
  | 'orbital-smoke-corridor'
  | 'orbital-rail-volley'
  | 'eagle-napalm-carpet'
  | 'helper-drop-pod'
  | 'helper-target-mark'
  | 'helper-heavy-squad'
  | 'helper-orbital-sync'
  | 'turret-ammo-pack'
  | 'exo-vanguard';

interface IconProps {
  id: StratagemIconId;
  color: string;
  size?: number;
}

export const StratagemSvgIcon: React.FC<IconProps> = ({ id, color, size = 44 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
  };

  switch (id) {
    case 'anti-jammer-antenna':
      return (
        <svg {...common}>
          <path d="M32 10L24 52H40L32 10Z" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <line x1="27" y1="32" x2="37" y2="32" stroke={color} strokeWidth="2.5" />
          <line x1="25.5" y1="42" x2="38.5" y2="42" stroke={color} strokeWidth="2.5" />
          <circle cx="32" cy="10" r="3.5" fill={color} />
          <path d="M19 19C15 15 15 9 19 5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M45 19C49 15 49 9 45 5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M13 24C7 17 7 7 13 2" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M51 24C57 17 57 7 51 2" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="12" y1="54" x2="52" y2="54" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'orbital-fleet-broadside':
      return (
        <svg {...common}>
          <polygon points="10,12 22,12 18,18 12,18" fill={color} />
          <polygon points="26,8 38,8 34,14 28,14" fill={color} />
          <polygon points="42,12 54,12 50,18 44,18" fill={color} />
          <line x1="16" y1="20" x2="16" y2="48" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="32" y1="16" x2="32" y2="52" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="48" y1="20" x2="48" y2="48" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M8 54H56" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M24 44L32 54L40 44" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'orbital-ion-overcharge':
      return (
        <svg {...common}>
          <circle cx="32" cy="36" r="16" stroke={color} strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="32" cy="36" r="8" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.5" />
          <path d="M34 8L26 26H35L28 44" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="10" y1="54" x2="54" y2="54" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'orbital-smoke-corridor':
      return (
        <svg {...common}>
          <line x1="20" y1="8" x2="20" y2="28" stroke={color} strokeWidth="3" strokeDasharray="4 3" />
          <line x1="32" y1="6" x2="32" y2="26" stroke={color} strokeWidth="3" strokeDasharray="4 3" />
          <line x1="44" y1="8" x2="44" y2="28" stroke={color} strokeWidth="3" strokeDasharray="4 3" />
          <circle cx="20" cy="40" r="9" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.5" />
          <circle cx="32" cy="36" r="11" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="2.5" />
          <circle cx="44" cy="40" r="9" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.5" />
          <line x1="8" y1="54" x2="56" y2="54" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'orbital-rail-volley':
      return (
        <svg {...common}>
          <line x1="22" y1="8" x2="28" y2="48" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="42" y1="8" x2="36" y2="48" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="50" r="7" stroke={color} strokeWidth="2.5" />
          <path d="M16 54H48" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <polygon points="32,20 35,28 29,28" fill={color} />
        </svg>
      );

    case 'eagle-napalm-carpet':
      return (
        <svg {...common}>
          <path d="M8 22L32 10L56 22L44 26L32 20L20 26L8 22Z" fill={color} />
          <path d="M20 38C20 32 25 28 25 28C25 28 28 33 28 38C28 42 25 45 22 45C19 45 20 41 20 38Z" stroke={color} strokeWidth="2.5" />
          <path d="M32 34C32 27 37 23 37 23C37 23 41 29 41 35C41 40 37 44 33 44C30 44 32 39 32 34Z" fill={color} />
          <path d="M44 38C44 32 49 28 49 28C49 28 52 33 52 38C52 42 49 45 46 45C43 45 44 41 44 38Z" stroke={color} strokeWidth="2.5" />
          <line x1="10" y1="53" x2="54" y2="53" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'helper-drop-pod':
      return (
        <svg {...common}>
          <path d="M22 10H42L46 28L32 44L18 28L22 10Z" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <line x1="32" y1="10" x2="32" y2="44" stroke={color} strokeWidth="2" opacity="0.6" />
          <circle cx="24" cy="24" r="2.5" fill={color} />
          <circle cx="40" cy="24" r="2.5" fill={color} />
          <path d="M14 52L32 46L50 52" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 57L32 52L46 57" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case 'helper-target-mark':
      return (
        <svg {...common}>
          <circle cx="32" cy="30" r="16" stroke={color} strokeWidth="3" />
          <circle cx="32" cy="30" r="5" fill={color} />
          <line x1="32" y1="8" x2="32" y2="18" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="42" x2="32" y2="52" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="10" y1="30" x2="20" y2="30" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="44" y1="30" x2="54" y2="30" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M12 56L20 48M52 56L44 48" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'helper-heavy-squad':
      return (
        <svg {...common}>
          <path d="M32 8L48 15V30C48 41 40 49 32 54C24 49 16 41 16 30V15L32 8Z" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <rect x="23" y="25" width="18" height="7" rx="1.5" fill={color} />
          <line x1="41" y1="28.5" x2="52" y2="28.5" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="18" r="3.5" fill={color} />
        </svg>
      );

    case 'helper-orbital-sync':
      return (
        <svg {...common}>
          <path d="M22 24C22 18 26.5 14 32 14C37.5 14 42 18 42 24V34H22V24Z" stroke={color} strokeWidth="3" />
          <line x1="25" y1="25" x2="39" y2="25" stroke={color} strokeWidth="3" />
          <line x1="32" y1="6" x2="32" y2="14" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M14 42H50L44 54H20L14 42Z" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M12 16L18 20M52 16L46 20" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'turret-ammo-pack':
      return (
        <svg {...common}>
          <rect x="16" y="14" width="32" height="36" rx="4" stroke={color} strokeWidth="3" />
          <line x1="23" y1="22" x2="23" y2="42" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="32" y1="22" x2="32" y2="42" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="41" y1="22" x2="41" y2="42" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <path d="M10 30L16 24V36L10 30Z" fill={color} />
          <path d="M54 30L48 24V36L54 30Z" fill={color} />
          <line x1="24" y1="9" x2="40" y2="9" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'exo-vanguard':
      return (
        <svg {...common}>
          <rect x="20" y="14" width="24" height="20" rx="3" stroke={color} strokeWidth="3" />
          <line x1="25" y1="22" x2="39" y2="22" stroke={color} strokeWidth="3" />
          <path d="M10 18H20V30H10V18Z" stroke={color} strokeWidth="2.5" />
          <path d="M44 18H54V30H44V18Z" stroke={color} strokeWidth="2.5" />
          <path d="M24 34L20 52M40 34L44 52" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="15" y1="53" x2="25" y2="53" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="39" y1="53" x2="49" y2="53" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};
