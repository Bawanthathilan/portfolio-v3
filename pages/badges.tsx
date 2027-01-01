import React, { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Card, Reveal } from '@/components/v3';
import { eventBadges } from '@/data/profile';
import { useReducedMotion } from '@/utils/use-reduced-motion';
import { getSmoothScroll } from '@/utils/smooth-scroll';
import { cn } from '@/utils/cn';

// three.js and the physics engine load only on this page, in the browser.
const BadgeStage = dynamic(() => import('@/components/v3/badge-stage'), {
  ssr: false
});

// Wide enough to hang all of them side by side; below this, one at a time.
const WIDE = '(min-width: 1000px)';

const hasWebGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
};

const Badges = () => {
  const still = useReducedMotion();
  // Both unknown until the browser has been asked
  const [wide, setWide] = useState<boolean | null>(null);
  const [supported, setSupported] = useState(true);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(eventBadges[0].id);
  const [spins, setSpins] = useState<Record<string, number>>({});
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    setSupported(hasWebGL());
    const media = window.matchMedia(WIDE);
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const shown = wide
    ? eventBadges
    : eventBadges.filter((b) => b.id === selected);

  const onPick = (id: string) => {
    if (wide || id === selected)
      setSpins((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
    setSelected(id);
    // The list sits below the badges, so bring them back into view.
    if (window.scrollY > 80) {
      const scroll = getSmoothScroll();
      if (scroll && !still) scroll.scrollTo(0);
      else window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <Head>
        <title>Event badges · Bawantha Thilan</title>
        <meta
          name="description"
          key="description"
          content="Badges from the developer events I've mentored at, organised and volunteered for, hanging in 3D."
        />
      </Head>

      {/* Hangs from the navbar, wider than the text column */}
      <div
        className="relative left-1/2 h-[460px] w-[min(1240px,calc(100vw-24px))] -translate-x-1/2 min-[1000px]:h-[min(620px,72vh,50vw)]"
        role="img"
        aria-label={`Event badges hanging on lanyards: ${eventBadges
          .map((b) => b.event)
          .join(', ')}`}
      >
        {supported ? (
          <>
            <p
              className={cn(
                'absolute inset-0 grid place-items-center font-mono text-xs text-[var(--fg-subtle)] transition-opacity duration-200 ease-out',
                ready && 'opacity-0'
              )}
            >
              hanging up the badges…
            </p>
            <div
              className={cn(
                'absolute inset-0 opacity-0 transition-opacity duration-300 ease-out',
                ready && 'opacity-100'
              )}
            >
              {wide !== null && (
                <BadgeStage
                  badges={shown}
                  still={still}
                  spins={spins}
                  onReady={onReady}
                />
              )}
            </div>
          </>
        ) : (
          // No WebGL: the same badges, flat
          <div className="flex h-full items-center justify-center gap-6">
            {shown.map((b) => (
              <Image
                key={b.id}
                src={b.image}
                alt=""
                width={200}
                height={Math.round(200 * b.ratio)}
                className="rounded"
              />
            ))}
          </div>
        )}
      </div>

      <section className="pt-8">
        <Reveal>
          <Link
            href="/#community"
            className="group mb-6 inline-flex items-center gap-1 text-[13px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowRight className="rotate-180 transition-transform duration-200 ease-out group-hover:-translate-x-0.5" />
            Back to community
          </Link>
          <h1 className="font-display text-[26px] font-normal tracking-[-0.01em] text-[var(--fg)]">
            Event badges
          </h1>
          <p className="mt-2 text-sm leading-[1.6] text-[var(--fg-muted)]">
            The ones I kept from events I mentored at, organised or volunteered
            for. Drag a badge to swing it, or tap it for a spin.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <Card className="p-1.5">
            <ul>
              {eventBadges.map((b) => (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => onPick(b.id)}
                    aria-pressed={wide ? undefined : b.id === selected}
                    className={cn(
                      'flex w-full items-center gap-3 rounded px-2.5 py-2 text-left transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--card-hover)] active:scale-[0.985]',
                      wide === false &&
                        b.id === selected &&
                        'bg-[var(--card-hover)]'
                    )}
                  >
                    <span className="grid h-10 w-8 shrink-0 place-items-center">
                      <Image
                        src={b.image}
                        alt=""
                        width={28}
                        height={Math.round(28 * b.ratio)}
                        sizes="56px"
                        className="rounded-sm shadow-[0_0_0_1px_var(--line-strong)]"
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <span className="text-[13px] text-[var(--fg)]">
                        {b.event}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--fg-muted)]">
                        {b.role}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </section>
    </>
  );
};

export default Badges;
