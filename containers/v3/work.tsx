import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import useSupabaseBrowser from '@/utils/supabase-browser';
import { getWorkData } from '@/queries';
import { useQuery } from '@supabase-cache-helpers/postgrest-react-query';
import { Chevron, Section } from '@/components/v3';
import { cn } from '@/utils/cn';
import { Bone, SkeletonStatus } from '@/components/lab/skeleton';

// Company logos in /public/logos, keyed by lowercase `Company_name`.
const LOGOS: Record<string, string> = {
  'orel it': '/logos/orel-it.png',
  openmrs: '/logos/openmrs.png',
  'apium innovations': '/logos/apium.jpg'
};

const isCurrent = (end: string | null) =>
  !end || ['current', 'now', 'present'].includes(end.toLowerCase());

// Timeline rule from one logo down to the next, with a 4px gap at each end.
// It belongs to the upper row, so it stretches as that row opens. Rows are 4px
// apart; a logo starts 10px into its row, or 14px where it is centred beside
// the two-line text (`sm` and up, loaded rows only).
const Rail = ({ className }: { className?: string }) => (
  <span
    aria-hidden
    className={cn(
      'pointer-events-none absolute -bottom-2.5 left-4 top-[46px] w-px -translate-x-1/2 bg-[var(--line-strong)]',
      className
    )}
  />
);

// Placeholder rows shaped like the real ones (logo, company, role and the
// dates on the right), so nothing shifts when the data arrives.
const SKELETON_ROWS = [
  { title: 'w-20', role: 'w-36' },
  { title: 'w-24', role: 'w-48' },
  { title: 'w-20', role: 'w-32' },
  { title: 'w-28', role: 'w-40' }
];

const WorkSkeleton = () => (
  <SkeletonStatus label="Loading work experience">
    <ul className="space-y-1">
      {SKELETON_ROWS.map((row, i) => (
        <li key={i} className="relative flex items-center gap-3 py-2.5">
          {i < SKELETON_ROWS.length - 1 && <Rail />}
          <Bone className="h-8 w-8 shrink-0 rounded" />
          <span className="flex-1 space-y-2">
            <Bone className={`h-3 ${row.title}`} />
            <Bone className={`h-2.5 ${row.role}`} />
          </span>
          <Bone className="hidden h-2.5 w-24 shrink-0 sm:block" />
        </li>
      ))}
    </ul>
  </SkeletonStatus>
);

const Work = () => {
  const supabase = useSupabaseBrowser();
  const { data, isLoading } = useQuery(getWorkData(supabase));
  // `undefined` until the visitor picks a row: then the first row with a
  // description starts open, like the reference site.
  const [picked, setPicked] = useState<number | null>();

  const items = data ?? [];
  const firstExpandable = items.findIndex((w) => !!w.description?.length);
  const open = picked === undefined ? firstExpandable : picked;

  return (
    <Section
      id="work"
      title="work"
      meta={isLoading ? '··' : String(items.length).padStart(2, '0')}
    >
      {isLoading ? (
        <WorkSkeleton />
      ) : (
        <ul className="space-y-1">
          {items.map((w, i) => {
            // `Desc` is the job title; `description` holds the bullet points.
            const expandable = !!w.description?.length;
            const expanded = expandable && open === i;
            const name = w.Company_name ?? '';
            const period = `${w.startYear ?? ''} – ${
              isCurrent(w.endYear) ? 'Present' : w.endYear
            }`;
            return (
              <li key={w.id} className="relative">
                {i < items.length - 1 && (
                  <Rail className="sm:-bottom-3.5 sm:top-[50px]" />
                )}
                <button
                  type="button"
                  onClick={() => expandable && setPicked(expanded ? null : i)}
                  aria-expanded={expandable ? expanded : undefined}
                  className="group -mx-2 flex w-[calc(100%+1rem)] items-start gap-3 rounded px-2 py-2.5 text-left sm:items-center"
                >
                  <span className="relative shrink-0">
                    <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded bg-[var(--card-hover)] text-[13px] font-semibold text-[var(--fg)] ring-1 ring-inset ring-[var(--line)]">
                      {LOGOS[name.trim().toLowerCase()] ? (
                        <Image
                          src={LOGOS[name.trim().toLowerCase()]}
                          alt=""
                          width={32}
                          height={32}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        name.charAt(0)
                      )}
                    </span>
                    {/* Pinging green dot on the current role */}
                    {isCurrent(w.endYear) && (
                      <span
                        className="sonar absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[var(--status-available)] text-[var(--status-available)] ring-2 ring-[var(--bg)]"
                        title="Current role"
                      >
                        <span className="sr-only">Current role</span>
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-[var(--fg)]">
                      {name}
                    </span>
                    {/* Phones: the dates move under the title and it wraps
                      instead of truncating, so nothing gets cut off */}
                    <span className="block text-[13px] text-[var(--fg-muted)] sm:truncate">
                      {w.Desc}
                      <span className="tabular-nums sm:hidden">
                        {w.Desc && ' · '}
                        {period}
                      </span>
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-xs tabular-nums text-[var(--fg-muted)] sm:block">
                    {period}
                  </span>
                  <Chevron
                    className={cn(
                      'shrink-0 text-[var(--fg-muted)] transition-[transform,color] duration-[250ms] ease-out group-hover:text-[var(--fg)]',
                      expanded && 'rotate-180',
                      !expandable && 'invisible'
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      // Height morphs on screen (ease-in-out); opacity leads on
                      // enter and finishes early on the faster exit.
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: {
                          height: { duration: 0.25, ease: [0.77, 0, 0.175, 1] },
                          opacity: {
                            duration: 0.2,
                            delay: 0.05,
                            ease: 'easeOut'
                          }
                        }
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.2, ease: [0.77, 0, 0.175, 1] },
                          opacity: { duration: 0.1 }
                        }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 pb-4 pl-11 pt-1 text-sm leading-[1.65] text-[var(--fg-muted)]">
                        {w.description?.map((line) => <p key={line}>{line}</p>)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
};

export default Work;
