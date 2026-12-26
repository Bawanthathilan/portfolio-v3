import React, { useId } from 'react';

// macOS-style folders for the section titles: a back flap with a tab, a couple
// of papers peeking out, and a glossy front with the section's symbol pressed
// into it (like a Finder folder with a symbol applied).

type Tint = { back: string; top: string; bottom: string; glyph: string };

const TINTS = {
  blue: {
    back: '#3b8fd9',
    top: '#8ccaf7',
    bottom: '#5fb0ef',
    glyph: '#2f7cc4'
  },
  green: {
    back: '#4ea53a',
    top: '#a3de80',
    bottom: '#6cc24f',
    glyph: '#3e8a2c'
  },
  pink: {
    back: '#d9578f',
    top: '#f9a3c7',
    bottom: '#ef78aa',
    glyph: '#c2457b'
  },
  amber: {
    back: '#d9971a',
    top: '#fcd772',
    bottom: '#f6bf3c',
    glyph: '#bf830f'
  },
  purple: {
    back: '#8a5ad6',
    top: '#c8a6f7',
    bottom: '#a87ff0',
    glyph: '#7448bf'
  },
  orange: {
    back: '#e07a2c',
    top: '#fbbf86',
    bottom: '#f59a52',
    glyph: '#c4651e'
  },
  teal: {
    back: '#2aa39a',
    top: '#84ddd2',
    bottom: '#4cc4b8',
    glyph: '#1f8a82'
  },
  graphite: {
    back: '#7c8592',
    top: '#d2d8df',
    bottom: '#aab3be',
    glyph: '#687080'
  },
  indigo: {
    back: '#5560d6',
    top: '#adb3f7',
    bottom: '#7f89ef',
    glyph: '#4650bf'
  },
  sky: {
    back: '#1f9fc4',
    top: '#8fe0f5',
    bottom: '#4cc3e6',
    glyph: '#17829f'
  },
  lime: {
    back: '#7a9e1f',
    top: '#cfe98a',
    bottom: '#a6cc45',
    glyph: '#66851a'
  },
  red: { back: '#d94b4b', top: '#f8a3a3', bottom: '#ef7070', glyph: '#bf3d3d' }
} satisfies Record<string, Tint>;

// Symbols drawn in a 10×10 box centred on the folder front (20, 20.5).
const STROKE = {
  fill: 'none',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
} as const;

const GLYPHS = {
  briefcase: (c: string) => (
    <g stroke={c} {...STROKE}>
      <rect x="15" y="17.5" width="10" height="7" rx="1.3" />
      <path d="M18 17.5v-1a.9.9 0 0 1 .9-.9h2.2a.9.9 0 0 1 .9.9v1" />
    </g>
  ),
  heart: (c: string) => (
    <path
      fill={c}
      d="M20 25s-4.6-2.7-4.6-5.7a2.35 2.35 0 0 1 4.6-.9 2.35 2.35 0 0 1 4.6.9C24.6 22.3 20 25 20 25Z"
    />
  ),
  code: (c: string) => (
    <path
      stroke={c}
      {...STROKE}
      d="M17.6 17.2 15 20.5l2.6 3.3M22.4 17.2l2.6 3.3-2.6 3.3"
    />
  ),
  star: (c: string) => (
    <path
      fill={c}
      d="m20 15.6 1.45 3 3.25.42-2.38 2.25.6 3.23L20 22.93l-2.92 1.57.6-3.23-2.38-2.25 3.25-.42Z"
    />
  ),
  medal: (c: string) => (
    <g stroke={c} {...STROKE}>
      <circle cx="20" cy="19" r="3" />
      <path d="m18.4 21.6-.8 3.4 2.4-1.2 2.4 1.2-.8-3.4" />
    </g>
  ),
  branch: (c: string) => (
    <g stroke={c} {...STROKE}>
      <circle cx="17.3" cy="16.8" r="1.2" />
      <circle cx="17.3" cy="24.2" r="1.2" />
      <circle cx="22.9" cy="18.4" r="1.2" />
      <path d="M17.3 18v5M22.9 19.6c0 2.2-5.6 1.4-5.6 3.4" />
    </g>
  ),
  people: (c: string) => (
    <g stroke={c} {...STROKE}>
      <circle cx="18" cy="18.4" r="1.7" />
      <circle cx="22.6" cy="18.9" r="1.4" />
      <path d="M15 24.6c.3-1.9 1.5-2.9 3-2.9s2.7 1 3 2.9M21.9 22.1c1.5-.2 2.8.6 3.1 2.5" />
    </g>
  ),
  mic: (c: string) => (
    <g stroke={c} {...STROKE}>
      <rect x="18.3" y="15.4" width="3.4" height="6" rx="1.7" />
      <path d="M16.4 20.2a3.6 3.6 0 0 0 7.2 0M20 23.8v1.6" />
    </g>
  ),
  pencil: (c: string) => (
    <path
      stroke={c}
      {...STROKE}
      d="m16 25 .6-2.7 6.2-6.2a1.35 1.35 0 0 1 1.9 1.9l-6.2 6.2Z"
    />
  ),
  moon: (c: string) => (
    <path
      fill={c}
      d="M23.9 22.3a4.7 4.7 0 0 1-5.6-6.6 4.7 4.7 0 1 0 5.6 6.6Z"
    />
  ),
  grid: (c: string) => (
    <g fill={c}>
      <rect x="15.6" y="16.1" width="3.6" height="3.6" rx=".7" />
      <rect x="20.8" y="16.1" width="3.6" height="3.6" rx=".7" opacity=".55" />
      <rect x="15.6" y="21.3" width="3.6" height="3.6" rx=".7" opacity=".55" />
      <rect x="20.8" y="21.3" width="3.6" height="3.6" rx=".7" />
    </g>
  ),
  book: (c: string) => (
    <path
      stroke={c}
      {...STROKE}
      d="M15.4 16.8c1.6-.6 3.3-.5 4.6.4 1.3-.9 3-1 4.6-.4v7.4c-1.6-.6-3.3-.5-4.6.4-1.3-.9-3-1-4.6-.4ZM20 17.2v7.4"
    />
  )
};

type Folder = { tint: keyof typeof TINTS; glyph: keyof typeof GLYPHS };

// Keyed by the <Section> id.
export const SECTION_FOLDERS: Record<string, Folder> = {
  work: { tint: 'blue', glyph: 'briefcase' },
  'kind-words': { tint: 'pink', glyph: 'heart' },
  projects: { tint: 'green', glyph: 'code' },
  highlights: { tint: 'amber', glyph: 'star' },
  certifications: { tint: 'purple', glyph: 'medal' },
  'open-source': { tint: 'orange', glyph: 'branch' },
  community: { tint: 'sky', glyph: 'people' },
  talks: { tint: 'lime', glyph: 'mic' },
  writing: { tint: 'graphite', glyph: 'pencil' },
  'off-the-clock': { tint: 'indigo', glyph: 'moon' },
  contributions: { tint: 'teal', glyph: 'grid' },
  guestbook: { tint: 'red', glyph: 'book' }
};

export function FolderIcon({
  tint,
  glyph,
  className
}: Folder & { className?: string }) {
  // useId gives ":r1:", which isn't safe inside url(#…)
  const id = useId().replace(/:/g, '');
  const t = TINTS[tint];
  const draw = GLYPHS[glyph];

  return (
    <svg
      aria-hidden
      viewBox="0 0 40 32"
      width="28"
      height="22"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.top} />
          <stop offset="1" stopColor={t.bottom} />
        </linearGradient>
      </defs>
      {/* Back flap with the tab */}
      <path
        fill={t.back}
        d="M2 7.5A3.5 3.5 0 0 1 5.5 4h8.3c.95 0 1.85.4 2.5 1.1L18 7h16.5A3.5 3.5 0 0 1 38 10.5V26a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z"
      />
      {/* Papers tucked inside */}
      <rect
        x="7"
        y="5.8"
        width="24"
        height="14"
        rx="1.5"
        fill="#e9e9ec"
        transform="rotate(-4 19 14)"
      />
      <rect
        x="9"
        y="6.6"
        width="23"
        height="14"
        rx="1.5"
        fill="#fff"
        transform="rotate(3 20 15)"
      />
      {/* Front panel */}
      <path
        fill={`url(#${id}-front)`}
        d="M2 14.8a2.8 2.8 0 0 1 2.8-2.8h30.4a2.8 2.8 0 0 1 2.8 2.8V26a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z"
      />
      <path
        d="M4.6 12.45h30.8"
        stroke="#fff"
        strokeOpacity=".55"
        strokeWidth=".7"
        strokeLinecap="round"
      />
      {/* Pressed-in symbol: a light edge below, the tinted shape on top */}
      <g opacity=".35" transform="translate(0 1.4)">
        {draw('#fff')}
      </g>
      <g opacity=".8" transform="translate(0 .8)">
        {draw(t.glyph)}
      </g>
    </svg>
  );
}
