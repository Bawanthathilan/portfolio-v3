import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Card, Section } from '@/components/v3';
import { community, eventBadges } from '@/data/profile';

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-2 font-mono text-[11px] lowercase text-[var(--fg-subtle)]">
    {children}
  </p>
);

const Community = () => (
  <Section
    id="community"
    title="community"
    meta={String(community.now.length + community.before.length).padStart(
      2,
      '0'
    )}
  >
    <p className="mb-5 text-sm leading-[1.6] text-[var(--fg-muted)]">
      I like giving back to the communities that taught me. Right now that means
      leading squads at OpenMRS; before that, it meant running events for
      developers in Sri Lanka.
    </p>

    <Label>leading now</Label>
    <Card className="p-1.5">
      <ul>
        {community.now.map((c) => (
          <li key={c.name}>
            <Link
              href={c.href ?? '#'}
              target="_blank"
              className="group block rounded px-2.5 py-2.5"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="flex items-center gap-1 text-[13px] text-[var(--fg)] transition-colors duration-150 group-hover:text-[var(--fg-muted)]">
                  {c.name}
                  <ArrowUpRight className="text-[var(--fg-muted)] transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="shrink-0 font-mono text-[11px] text-[var(--fg-muted)]">
                  {c.role}, {c.org}
                </span>
              </span>
              <span className="mt-0.5 block text-[13px] leading-[1.55] text-[var(--fg-muted)]">
                {c.desc}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>

    <div className="mt-6">
      <Label>organised and volunteered</Label>
      <ul className="flex flex-wrap gap-2">
        {community.before.map((c) => (
          <li
            key={c.name}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5 text-[13px] text-[var(--fg)]"
          >
            {c.href ? (
              <Link
                href={c.href}
                target="_blank"
                className="underline decoration-[var(--line-strong)] underline-offset-[3px] transition-[text-decoration-color] duration-150 hover:decoration-[var(--fg)]"
              >
                {c.name}
              </Link>
            ) : (
              c.name
            )}
            {c.years?.map((y) => (
              <Link
                key={y.label}
                href={y.href}
                target="_blank"
                aria-label={`${c.name} ${y.label}`}
                className="font-mono text-[11px] text-[var(--fg)] underline decoration-[var(--line-strong)] underline-offset-[3px] transition-[text-decoration-color] duration-150 hover:decoration-[var(--fg)]"
              >
                {y.label}
              </Link>
            ))}
            <span className="font-mono text-[11px] text-[var(--fg-muted)]">
              {c.role}
            </span>
          </li>
        ))}
      </ul>
    </div>

    <Link
      href="/badges"
      className="group mt-6 flex items-center justify-between gap-4 rounded-md bg-[var(--card)] px-4 py-3 transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--card-hover)] active:scale-[0.985]"
    >
      <span className="flex items-center gap-1 text-[13px] text-[var(--fg)]">
        Event badges
        <ArrowRight className="text-[var(--fg-muted)] transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
      </span>
      {/* The badges themselves, as a small fanned stack */}
      <span className="flex items-center pr-1" aria-hidden>
        {eventBadges.map((badge, i) => (
          <Image
            key={badge.id}
            src={badge.image}
            alt=""
            width={28}
            height={Math.round(28 * badge.ratio)}
            sizes="56px"
            className="-ml-2 rounded-sm shadow-[0_0_0_1px_var(--line-strong)] transition-transform duration-200 ease-out first:ml-0 motion-safe:group-hover:-translate-y-0.5"
            style={{ rotate: `${(i - 1.5) * 5}deg` }}
          />
        ))}
      </span>
    </Link>
  </Section>
);

export default Community;
