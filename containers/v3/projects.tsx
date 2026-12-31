import React from 'react';
import Link from 'next/link';
import useSupabaseBrowser from '@/utils/supabase-browser';
import { getProjectsData } from '@/queries';
import { useQuery } from '@supabase-cache-helpers/postgrest-react-query';
import { useRepoStars } from '@/queries/github';
import { ArrowUpRight, Section, Star } from '@/components/v3';
import { ProjectArt } from '@/components/v3/project-art';
import { cn } from '@/utils/cn';
import { profile } from '@/data/profile';
import { Bone, SkeletonStatus } from '@/components/lab/skeleton';

type Project = {
  id: number;
  name: string | null;
  desc: string | null;
  img: string | null;
  icon: string | null;
  web: string | null;
  github: string | null;
  // Tags shown under the description, from the `tech` column
  tech: string[] | null;
};

// Bento slots. Columns are 4/3/3 on larger screens; on phones there are two,
// where only a pair of small cards shares a row.
//   tall  | wide  wide
//   tall  | art   text
//   wide  wide  | text
type Slot = {
  // Which way the card is laid out
  kind: 'tall' | 'wide' | 'art' | 'text';
  className: string;
};

const TALL: Slot = {
  kind: 'tall',
  className: 'col-span-2 sm:col-span-1 sm:row-span-2'
};
const WIDE: Slot = { kind: 'wide', className: 'col-span-2' };
const FULL: Slot = { kind: 'wide', className: 'col-span-2 sm:col-span-3' };
const ART: Slot = { kind: 'art', className: '' };
const TEXT: Slot = { kind: 'text', className: '' };
const LAST: Slot = { kind: 'text', className: 'col-span-2 sm:col-span-1' };

// Six projects fill the pattern; the shorter ones close the grid without a
// hole when the count isn't a multiple of six.
const PATTERNS: Slot[][] = [
  [],
  [FULL],
  [WIDE, LAST],
  [TALL, WIDE, WIDE],
  [TALL, WIDE, ART, TEXT],
  [TALL, WIDE, ART, TEXT, FULL],
  [TALL, WIDE, ART, TEXT, WIDE, LAST]
];

const slotsFor = (count: number): Slot[] => [
  ...Array.from({ length: Math.floor(count / 6) }, () => PATTERNS[6]).flat(),
  ...PATTERNS[count % 6]
];

// Projects come newest first; these go after the rest, into the smaller slots.
const LESS_PROMINENT = ['fetching-hashnode-posts'];

const isLessProminent = (p: Project) =>
  LESS_PROMINENT.includes(p.name?.trim().toLowerCase() ?? '');

const GRID =
  'grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)]';

const ProjectCard = ({ p, slot }: { p: Project; slot: Slot }) => {
  const { data: stars } = useRepoStars(p.github);
  const href = p.web && p.web !== '#' ? p.web : p.github ?? '#';
  const { kind } = slot;

  const title = (
    <h3 className="font-display text-sm font-normal leading-snug text-[var(--fg)]">
      {p.name}
    </h3>
  );
  const about = (
    <>
      <p className="line-clamp-3 text-[13px] leading-[1.5] text-[var(--fg-muted)]">
        {p.desc}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-1 text-[11px] text-[var(--fg-muted)]">
        {!!stars && (
          <span className="mr-1 flex items-center gap-1 tabular-nums">
            <Star className="text-amber-400" /> {stars.toLocaleString()}
          </span>
        )}
        {!!p.tech?.length && (
          <ul aria-label="Tags" className="contents">
            {p.tech.map((tag) => (
              <li key={tag} className="rounded-sm bg-[var(--bg)] px-1.5 py-0.5">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <ArrowUpRight className="ml-auto shrink-0 transition-[transform,color] duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]" />
      </div>
    </>
  );
  const art = <ProjectArt name={p.name} icon={p.icon} />;

  return (
    <Link
      href={href}
      target="_blank"
      className={cn(
        'group relative flex flex-col rounded-md bg-[var(--card)] transition-transform duration-150 ease-out active:scale-[0.985]',
        slot.className
      )}
    >
      {kind === 'tall' && (
        <>
          <div className="px-4 pt-4">{title}</div>
          <div className="my-4 flex-1 px-3">{art}</div>
          <div className="px-4 pb-4">{about}</div>
        </>
      )}
      {kind === 'wide' && (
        <div className="flex min-h-[204px] flex-1">
          <div className="flex w-[53%] shrink-0 flex-col justify-end gap-1.5 p-4 pr-1">
            {title}
            <div>{about}</div>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-r-md">
            {art}
          </div>
        </div>
      )}
      {kind === 'art' && (
        <>
          <div className="relative h-32 shrink-0">{art}</div>
          <div className="flex flex-1 flex-col justify-end gap-1.5 px-4 pb-4">
            {title}
            <div>{about}</div>
          </div>
        </>
      )}
      {kind === 'text' && (
        <>
          <div className="flex flex-col gap-1.5 px-4 pt-4">
            {title}
            <div>{about}</div>
          </div>
          <div className="relative mt-3 min-h-[116px] flex-1 overflow-hidden rounded-b-md">
            {art}
          </div>
        </>
      )}
    </Link>
  );
};

// Placeholders in the same slots, so the grid keeps its shape as it loads.
const SKELETON_HEIGHTS = {
  tall: 'min-h-[400px]',
  wide: 'min-h-[204px]',
  art: 'min-h-[256px]',
  text: 'min-h-[256px]'
};

const ProjectsSkeleton = () => (
  <SkeletonStatus label="Loading projects">
    <div className={GRID}>
      {PATTERNS[6].map((slot, i) => (
        <div
          key={i}
          className={cn(
            'flex flex-col justify-end gap-2.5 rounded-md bg-[var(--card)] p-4',
            SKELETON_HEIGHTS[slot.kind],
            slot.className
          )}
        >
          <Bone className="h-3.5 w-24" />
          <Bone className="h-2.5 w-full max-w-[160px]" />
          <Bone className="h-2.5 w-2/3 max-w-[110px]" />
        </div>
      ))}
    </div>
  </SkeletonStatus>
);

const Projects = () => {
  const supabase = useSupabaseBrowser();
  const { data, isLoading } = useQuery(getProjectsData(supabase));
  const projects = ([...(data ?? [])] as Project[]).sort(
    (a, b) => Number(isLessProminent(a)) - Number(isLessProminent(b))
  );
  const slots = slotsFor(projects.length);

  return (
    <Section
      id="projects"
      title="projects"
      meta={isLoading ? '··' : String(projects.length).padStart(2, '0')}
      action={{
        label: 'All projects',
        href: `${profile.socials.github}?tab=repositories`
      }}
    >
      {isLoading ? (
        <ProjectsSkeleton />
      ) : (
        <div className={GRID}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} slot={slots[i]} />
          ))}
        </div>
      )}
    </Section>
  );
};

export default Projects;
