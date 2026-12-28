import React from 'react';
import Link from 'next/link';
import { Card, Section } from '@/components/v3';
import { talks } from '@/data/profile';

// 16:9 thumbnail: a photo from the talk, or the video's YouTube frame.
const Thumb = ({ src }: { src?: string }) => (
  <span className="relative block aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-[var(--line)] sm:w-32">
    {src && (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    )}
  </span>
);

const Talks = () => (
  <Section
    id="talks"
    title="talks & podcasts"
    meta={String(talks.length).padStart(2, '0')}
  >
    <Card className="p-1.5">
      <ul>
        {talks.map((t) => {
          const src =
            t.image ??
            (t.video
              ? `https://i.ytimg.com/vi/${t.video}/mqdefault.jpg`
              : undefined);
          const body = (
            <>
              <Thumb src={src} />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[13px] text-[var(--fg)] transition-colors duration-150 group-hover:text-[var(--fg-muted)]">
                  {t.title}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[11px] text-[var(--fg-muted)]">
                  {t.event}
                </span>
              </span>
            </>
          );
          const row = 'group flex items-center gap-3 rounded-xl px-2 py-2';

          return (
            <li key={t.title}>
              {t.href ? (
                <Link href={t.href} target="_blank" className={row}>
                  {body}
                </Link>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  </Section>
);

export default Talks;
