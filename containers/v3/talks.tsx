import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Section } from '@/components/v3';
import { talks } from '@/data/profile';

type Talk = (typeof talks)[number];

// A talk given on stage leads the section with its photo, linked to its slides
// when `href` is set. The video podcasts are listed beside it.
const stage = talks.find((t) => t.image && !t.video);
const episodes = talks.filter((t) => t !== stage);

const StageTalk = ({ talk }: { talk: Talk }) => {
  const body = (
    <>
      <div className="relative aspect-square flex-1 overflow-hidden rounded-md bg-[var(--card)] sm:aspect-auto sm:min-h-[300px]">
        <Image
          src={talk.image!}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 250px"
          // Keeps the speaker and the slide in frame
          className="object-cover object-[50%_48%] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <span className="block pt-3">
        <span className="block font-display text-sm leading-snug text-[var(--fg)]">
          {talk.title}
        </span>
        <span className="mt-1.5 block font-mono text-[11px] leading-[1.5] text-[var(--fg-muted)]">
          {talk.event}
        </span>
        {talk.href && (
          <span className="mt-2 inline-flex items-center gap-1 text-[13px] text-[var(--fg)] underline decoration-[var(--line-strong)] underline-offset-4 transition-[text-decoration-color] duration-150 group-hover:decoration-[var(--fg)]">
            View slides
            <ArrowUpRight className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </span>
    </>
  );
  const layout = 'group flex flex-col';

  return talk.href ? (
    <Link href={talk.href} target="_blank" className={layout}>
      {body}
    </Link>
  ) : (
    <div className={layout}>{body}</div>
  );
};

const Episode = ({ talk }: { talk: Talk }) => (
  <Link
    href={talk.href ?? '#'}
    target="_blank"
    className="group flex h-full items-center gap-4 py-4"
  >
    <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded bg-[var(--card)] sm:w-[152px]">
      {talk.video && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://i.ytimg.com/vi/${talk.video}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      )}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-medium leading-snug text-[var(--fg)] [text-wrap:pretty]">
        {talk.title}
      </span>
      <span className="mt-1.5 block font-mono text-[11px] leading-[1.5] text-[var(--fg-muted)]">
        <svg
          width="6"
          height="8"
          viewBox="0 0 8 10"
          className="mr-1.5 inline-block text-[var(--fg)]"
          aria-hidden
        >
          <path d="M0 0l8 5-8 5z" fill="currentColor" />
        </svg>
        {talk.event}
      </span>
    </span>
  </Link>
);

const Talks = () => (
  <Section
    id="talks"
    title="talks & podcasts"
    meta={String(talks.length).padStart(2, '0')}
  >
    <div className="grid gap-x-6 gap-y-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {stage && <StageTalk talk={stage} />}
      <ul className="dim-siblings flex flex-col divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {episodes.map((t) => (
          <li key={t.title} className="flex-1">
            <Episode talk={t} />
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Talks;
