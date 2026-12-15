import type { SVGProps } from 'react';

/** Icônes SVG maison (aucune dépendance externe), dessinées d'après la maquette. */
type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({ viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, ...p });
const stroke = { stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Triangle tricolore stylisé façon maquette. */
export const DriveLogo = (p: P) => (
  <svg viewBox="0 0 100 88" aria-hidden {...p}>
    <polygon points="33,0 50,29 17,87 0,58" fill="#1fa84a" />
    <polygon points="33,0 67,0 100,58 66,58" fill="#ffc21a" />
    <polygon points="17,87 34,58 80,58 63,87" fill="#2f7cf6" />
    <polygon points="63,87 80,58 100,58 83,87" fill="#ea4335" />
  </svg>
);

export const HomeIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 11.2 12 3l9.5 8.2" {...stroke} strokeWidth={2.4} />
    <path d="M5 10v10.5h5v-6h4v6h5V10" fill="currentColor" />
  </svg>
);
export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10" cy="10" r="6.5" {...stroke} strokeWidth={2.4} />
    <path d="m15 15 6 6" {...stroke} strokeWidth={2.8} />
  </svg>
);
export const WandIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m3 21 10-10" {...stroke} strokeWidth={2.4} />
    <path d="M15.5 2.5 16.6 6l3.4 1.1-3.4 1.1-1.1 3.4-1.1-3.4L11 7.1 14.4 6z" fill="#ffd21f" />
    <path d="m7.5 3 .6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6zM20 13l.5 1.3 1.3.5-1.3.5L20 16.6l-.5-1.3-1.3-.5 1.3-.5z" fill="#ffd21f" />
  </svg>
);
export const FoldersIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 16V5.5h5l1.5 1.5H15V9" {...stroke} />
    <rect x="6" y="9" width="15" height="11" rx="1.8" {...stroke} />
    <path d="M10 14.5h7" {...stroke} />
  </svg>
);
export const ShieldCheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.5 20 5.5v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10v-6z" {...stroke} />
    <path d="m8.3 12 2.6 2.6 5-5" {...stroke} />
  </svg>
);
export const GearIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="3" {...stroke} />
    <path
      d="M12 2.5v2.6M12 18.9v2.6M21.5 12h-2.6M5.1 12H2.5M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8M18.7 18.7l-1.8-1.8M7.1 7.1 5.3 5.3"
      {...stroke}
      strokeWidth={2.6}
    />
    <circle cx="12" cy="12" r="6.6" {...stroke} />
  </svg>
);
export const BarsIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="13" width="4.4" height="8" rx="1" fill="currentColor" />
    <rect x="9.8" y="8" width="4.4" height="13" rx="1" fill="currentColor" />
    <rect x="16.6" y="3" width="4.4" height="18" rx="1" fill="currentColor" />
  </svg>
);
export const BellIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 2H4.2z" {...stroke} />
    <path d="M10 20.5a2.2 2.2 0 0 0 4 0M12 3v2" {...stroke} />
  </svg>
);
export const BriefcaseIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="7" width="18" height="13" rx="2" {...stroke} />
    <path d="M9 7V5h6v2M3 12.5h18M11 12.5v2h2v-2" {...stroke} />
  </svg>
);
export const HouseFilledIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 11.5 12 3l9.5 8.5" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 10.5V21h5v-6h4v6h5V10.5L12 4.3z" fill="currentColor" />
  </svg>
);
export const DatabaseIcon = (p: P) => (
  <svg {...base(p)}>
    <ellipse cx="12" cy="5.5" rx="8" ry="3" {...stroke} />
    <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" {...stroke} />
  </svg>
);
export const FolderIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 19V5h6.5l2 2.5h10.5V19z" {...stroke} />
  </svg>
);
export const CopyIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="8" width="12" height="12" rx="2" {...stroke} />
    <path d="M8 8V5a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 21 5v10a1.5 1.5 0 0 1-1.5 1.5H15" {...stroke} />
  </svg>
);
export const WarningIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.5 23 21.5H1z" fill="#ffc21a" />
    <path d="M12 9v6" stroke="#1a1300" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx="12" cy="18.2" r="1.3" fill="#1a1300" />
  </svg>
);
export const CheckBadgeIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="11" fill="url(#chk)" />
    <defs>
      <radialGradient id="chk" cx="40%" cy="30%" r="80%">
        <stop offset="0" stopColor="#3fbf3a" />
        <stop offset="1" stopColor="#11761b" />
      </radialGradient>
    </defs>
    <path d="m6.8 12.3 3.4 3.4 7-7" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const ChevronRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const ChevronDownIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 9 7 7 7-7" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M21 3C9 3 3 9 4.5 19.5 15 21 21 15 21 3z" fill="#7ed321" />
    <path d="M3 21 15.5 8.5M9.5 14.5h4.5M7 17.5V13" stroke="#0b3a0a" strokeWidth={1.4} strokeLinecap="round" />
  </svg>
);
export const SparklesIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m10 3 1.9 5.6L17.5 10.5l-5.6 1.9L10 18l-1.9-5.6L2.5 10.5l5.6-1.9z" fill="currentColor" />
    <path d="m18.5 2 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9zM18.5 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" />
  </svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" {...stroke} />
    <path d="M3 10h18M8 3v4M16 3v4" {...stroke} />
    <path d="m9 15.5 2 2 4-4" {...stroke} />
  </svg>
);
export const PlayIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth={1.8} />
    <path d="M9.5 7.5v9l7.5-4.5z" fill="currentColor" />
  </svg>
);
export const RobotIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="7" width="16" height="12" rx="4" fill="currentColor" />
    <path d="M12 3v4" stroke="currentColor" strokeWidth={2} />
    <circle cx="12" cy="3" r="1.6" fill="currentColor" />
    <rect x="1.5" y="11" width="2.5" height="5" rx="1" fill="currentColor" />
    <rect x="20" y="11" width="2.5" height="5" rx="1" fill="currentColor" />
    <circle cx="9" cy="12.5" r="1.6" fill="#2b1866" />
    <circle cx="15" cy="12.5" r="1.6" fill="#2b1866" />
    <path d="M9.5 15.8h5" stroke="#2b1866" strokeWidth={1.4} strokeLinecap="round" />
  </svg>
);
export const FolderFilledIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2 6.5A1.5 1.5 0 0 1 3.5 5H9l2 2h9.5A1.5 1.5 0 0 1 22 8.5V9H2z" fill="#f5c400" />
    <path d="M2 9h20l-1 10a1.5 1.5 0 0 1-1.5 1.4h-15A1.5 1.5 0 0 1 3 19z" fill="#ffe15a" />
  </svg>
);
export const ShieldFilledIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 1.8 20.5 5v6.5c0 5.3-3.6 9.3-8.5 10.7-4.9-1.4-8.5-5.4-8.5-10.7V5z" fill="#ffd6d6" />
    <path d="M12 4.5 18 7v4.6c0 3.8-2.5 6.7-6 7.8-3.5-1.1-6-4-6-7.8V7z" fill="#e3434b" />
    <path d="m8.8 12 2.3 2.3 4.3-4.6" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const ImageIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="2.5" y="4" width="19" height="16" rx="2" stroke="#e9f6ff" strokeWidth={1.8} />
    <path d="m3.5 18 5.5-6 4 4 3-3 4.5 5" stroke="#e9f6ff" strokeWidth={1.8} strokeLinejoin="round" />
    <circle cx="16.5" cy="8.5" r="1.8" fill="#e9f6ff" />
  </svg>
);
export const DocIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 2.5h9.5L20 8v13.5H5z" fill="#23d2e6" />
    <path d="M14.5 2.5V8H20" fill="#9cf1fa" />
    <path d="M8 12h8M8 15h8M8 18h5" stroke="#05535c" strokeWidth={1.5} strokeLinecap="round" />
  </svg>
);
export const VideoIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="2" y="6" width="14" height="12" rx="2" fill="#f2453d" />
    <path d="m16 10.5 6-3.5v10l-6-3.5z" fill="#f2453d" />
  </svg>
);
export const ArchiveIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 9h18v11.5H3z" fill="#b9a2f5" />
    <path d="M4.5 4.5h15L21 9H3z" fill="#d9ccff" />
    <path d="M9 13h6" stroke="#4a2f9a" strokeWidth={1.8} strokeLinecap="round" />
  </svg>
);
export const DotsIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="5" cy="12" r="2" fill="#e9f6ff" />
    <circle cx="12" cy="12" r="2" fill="#e9f6ff" />
    <circle cx="19" cy="12" r="2" fill="#e9f6ff" />
  </svg>
);
