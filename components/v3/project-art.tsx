import React from 'react';
import { cn } from '@/utils/cn';

// Drawings for the project bento, one per project, made from flat shapes in
// the theme's colours plus the project's own. Each fills its (relative) slot
// and shifts slightly while the card (`group`) is hovered.

const EASE = 'transition-transform duration-500 ease-out';
const SHEET =
  'rounded bg-[var(--bg)] shadow-[0_6px_16px_-6px_rgb(0_0_0/0.3)] ring-1 ring-[var(--line)]';

const Line = ({ className }: { className?: string }) => (
  <span
    className={cn('block h-1 rounded-full bg-[var(--line-strong)]', className)}
  />
);

const Logo = ({ src, className }: { src: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" className={className} />
);

// Recloom: a recorded window, and its clip on a timeline that overhangs the
// card's left edge.
const WAVE = [5, 9, 14, 8, 17, 12, 20, 15, 9, 13, 18, 11, 6, 10, 16, 9, 5, 8];

const RecloomArt = () => (
  <div className="relative h-full min-h-[236px]">
    <div className="absolute inset-x-0 bottom-14 top-0 m-auto h-[168px] w-[218px] sm:scale-105">
      <span
        className={cn(
          'absolute right-0 top-2 h-[118px] w-[150px] rotate-[8deg] rounded bg-[#0a66ff]',
          EASE,
          'motion-safe:group-hover:rotate-[10deg]'
        )}
      />
      <span
        className={cn(
          SHEET,
          'absolute left-0 top-8 flex h-[124px] w-[164px] -rotate-[5deg] flex-col',
          EASE,
          'motion-safe:group-hover:-rotate-[3deg]'
        )}
      >
        <span className="flex gap-1 p-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-[var(--line-strong)]"
            />
          ))}
        </span>
        <span className="grid flex-1 place-items-center pb-4">
          <Logo src="/project-icons/recloom.png" className="h-12 w-12" />
        </span>
      </span>
    </div>
    <span
      className={cn(
        SHEET,
        'absolute -left-5 bottom-1 right-1 flex h-12 items-center px-2'
      )}
    >
      <span className="relative flex h-8 flex-1 items-center justify-between rounded-sm bg-[color-mix(in_srgb,#0a66ff_14%,transparent)] px-3 ring-1 ring-inset ring-[#0a66ff]">
        {WAVE.map((h, i) => (
          <span
            key={i}
            className="w-0.5 rounded-full bg-[#0a66ff]"
            style={{ height: h }}
          />
        ))}
        <span
          className={cn(
            'absolute -inset-y-1.5 left-1/3 w-0.5 rounded-full bg-[var(--fg)]',
            EASE,
            'motion-safe:group-hover:translate-x-5'
          )}
        />
      </span>
    </span>
  </div>
);

// OpenMRS 3: a frontend assembled from many small modules, in the four
// colours of its logo.
const MODULES = [
  '#ef6a35',
  '',
  '#009384',
  '',
  'logo',
  '#5b57a6',
  '#eea616',
  '',
  '',
  '',
  '#009384',
  '#ef6a35'
];

const OpenMrsArt = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div
      className={cn(
        'absolute -top-6 left-3 grid w-[270px] -rotate-[12deg] grid-cols-3 gap-2',
        EASE,
        'motion-safe:group-hover:-translate-x-1.5'
      )}
    >
      {MODULES.map((m, i) =>
        m && m !== 'logo' ? (
          <span key={i} className="h-16 rounded" style={{ background: m }} />
        ) : (
          <span
            key={i}
            className={cn(
              SHEET,
              'flex h-16 flex-col justify-center gap-1.5 p-2.5'
            )}
          >
            {m ? (
              <Logo
                src="/logos/openmrs.png"
                className="mx-auto h-10 w-10 rounded-sm"
              />
            ) : (
              <>
                <Line className="w-1/2 bg-[var(--fg-subtle)]" />
                <Line />
                <Line className="w-3/4" />
              </>
            )}
          </span>
        )
      )}
    </div>
  </div>
);

// Metadata Export: records gathered into one stacked package.
const MetadataArt = () => (
  <div className="relative mx-auto h-full w-[136px]">
    {[
      [
        'bg-[#5b57a6]',
        'top-3 rotate-[7deg]',
        'motion-safe:group-hover:-translate-y-1'
      ],
      [
        'bg-[#eea616]',
        'top-5 -rotate-[4deg]',
        'motion-safe:group-hover:-translate-y-0.5'
      ]
    ].map(([bg, at, hover]) => (
      <span
        key={bg}
        className={cn('absolute inset-x-1 h-16 rounded', bg, at, EASE, hover)}
      />
    ))}
    <span
      className={cn(
        SHEET,
        'absolute inset-x-0 top-9 flex h-[72px] items-center gap-3 px-3'
      )}
    >
      <Logo src="/logos/openmrs.png" className="h-9 w-9 shrink-0 rounded-sm" />
      <span className="flex-1 space-y-1.5">
        <Line className="w-2/3 bg-[var(--fg-subtle)]" />
        <Line />
        <Line className="w-4/5" />
      </span>
    </span>
  </div>
);

// Anything Magnifier: a lens over a field of dots.
const MagnifierArt = () => (
  <svg
    viewBox="0 0 188 112"
    // The dots spill past the viewBox to fill the slot; the lens keeps its size
    className="absolute inset-0 h-full w-full overflow-visible"
    aria-hidden
  >
    <defs>
      <pattern id="mag-s" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.5" fill="var(--fg-subtle)" />
      </pattern>
      <pattern
        id="mag-l"
        x="89"
        y="43"
        width="26"
        height="26"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="13" cy="13" r="5" fill="#38bdf8" />
      </pattern>
    </defs>
    <rect x="-300" y="-300" width="800" height="700" fill="url(#mag-s)" />
    <g className={cn(EASE, 'motion-safe:group-hover:-translate-x-2')}>
      <path
        d="M127 83l24 24"
        stroke="var(--fg)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="102" cy="56" r="37" fill="var(--bg)" />
      <circle
        cx="102"
        cy="56"
        r="37"
        fill="url(#mag-l)"
        stroke="var(--fg)"
        strokeWidth="5"
      />
    </g>
  </svg>
);

// Fetching Hashnode posts: a feed of articles running off the card.
const PostsArt = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div
      className={cn(
        'absolute -top-10 left-4 grid w-[270px] rotate-[10deg] grid-cols-2 gap-2.5',
        EASE,
        'motion-safe:group-hover:-translate-y-1.5'
      )}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <span
          key={i}
          className={cn(
            SHEET,
            'block space-y-1.5 p-2',
            i % 2 && 'translate-y-6'
          )}
        >
          <span
            className={cn(
              'mb-2 block h-8 rounded-sm',
              i % 3 === 0 ? 'bg-[#818cf8]' : 'bg-[var(--card-hover)]'
            )}
          />
          <Line className="w-4/5 bg-[var(--fg-subtle)]" />
          <Line />
          <Line className="w-2/3" />
        </span>
      ))}
    </div>
  </div>
);

// Lumoz: a 3D object standing on a scanned floor, held in an AR tracking frame.
const LumozArt = () => (
  <svg
    viewBox="34 4 120 116"
    className="absolute inset-0 h-full w-full overflow-visible"
    aria-hidden
  >
    <defs>
      <pattern
        id="lumoz-floor"
        x="78"
        y="78"
        width="32"
        height="16"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M0 8l16-8 16 8-16 8z"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="0.75"
        />
      </pattern>
    </defs>
    <rect x="-300" y="-300" width="800" height="700" fill="url(#lumoz-floor)" />
    <path
      d="M44 30V14h16M128 14h16v16M144 94v16h-16M60 110H44V94"
      fill="none"
      stroke="var(--fg)"
      strokeWidth="3"
    />
    <path d="M94 62l32 16-32 16-32-16z" fill="var(--fg-subtle)" />
    <g className={cn(EASE, 'motion-safe:group-hover:-translate-y-1.5')}>
      <path d="M94 24l32 16-32 16-32-16z" fill="#fcd34d" />
      <path d="M62 40l32 16v38L62 78z" fill="#f59e0b" />
      <path d="M126 40L94 56v38l32-16z" fill="#b45309" />
    </g>
  </svg>
);

const ART: Record<string, () => JSX.Element> = {
  recloom: RecloomArt,
  'openmrs 3.x': OpenMrsArt,
  'openmrs metadata export': MetadataArt,
  'anything magnifier': MagnifierArt,
  'fetching-hashnode-posts': PostsArt,
  'lumoz studio': LumozArt
};

// Projects without a drawing show their icon, large.
export const ProjectArt = ({
  name,
  icon
}: {
  name: string | null;
  icon: string | null;
}) => {
  const Art = ART[name?.trim().toLowerCase() ?? ''];
  if (Art) return <Art />;
  return (
    <span className="absolute inset-0 grid place-items-center font-display text-5xl text-[var(--fg-subtle)]">
      {icon ? (
        <Logo src={icon} className="h-16 w-16 rounded object-cover" />
      ) : (
        name?.charAt(0)
      )}
    </span>
  );
};
