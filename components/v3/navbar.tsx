import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { profile } from '@/data/profile';
import { ThemeToggle } from '@/components/lab/theme-toggle';
import { getSmoothScroll } from '@/utils/smooth-scroll';
import { cn } from '@/utils/cn';

// Section links. Narrow screens drop the last ones first; the dock still
// reaches every section.
const LINKS = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'talks', label: 'Talks', href: '/#talks' },
  {
    id: 'writing',
    label: 'Writing',
    href: '/#writing',
    className: '[@media(max-width:374px)]:hidden'
  },
  {
    id: 'guestbook',
    label: 'Guestbook',
    href: '/guestbook',
    className: 'hidden sm:block'
  }
];

// Id of the linked section the visitor is reading: the one at a line
// just under where a clicked link lands (`scroll-mt-20`), so short sections
// count too. Null in a section without a link. Looks sections up as it goes,
// since some only mount once their data arrives.
const READING_LINE = 120;

function useCurrentSection(pathname: string) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== '/') return setCurrent(null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const link = LINKS.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= READING_LINE && box.bottom > READING_LINE;
      });
      setCurrent(link?.id ?? null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return pathname === '/guestbook' ? 'guestbook' : current;
}

// The new theme grows out of the toggle as a circle until it covers the page.
const REVEAL_MS = 750;
const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

function switchTheme(
  next: boolean,
  apply: (next: boolean) => void,
  from: HTMLElement
) {
  const root = document.documentElement;
  const commit = () => {
    // Set the class straight away so the snapshot of the new page is already
    // in the new theme; next-themes then stores the choice.
    root.classList.toggle('dark', next);
    root.style.colorScheme = next ? 'dark' : 'light';
    flushSync(() => apply(next));
  };

  // No View Transitions support: switch instantly.
  if (!document.startViewTransition) return commit();

  // Reduced motion: keep the browser's default crossfade, drop the circle.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(commit);
    return;
  }

  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  // Far enough to reach the corner furthest from the toggle.
  const r = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  );

  root.dataset.themeReveal = '';
  const transition = document.startViewTransition(commit);
  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${r}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: REVEAL_MS,
        easing: EASE_IN_OUT,
        pseudoElement: '::view-transition-new(root)'
      }
    );
  });
  transition.finished.finally(() => delete root.dataset.themeReveal);
}

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setMounted(true), []);

  const dark = resolvedTheme === 'dark';
  const { pathname } = useRouter();
  const current = useCurrentSection(pathname);

  // On the home page, glide to the section like the dock does; from other
  // pages the link navigates as usual.
  const onLinkClick = (e: React.MouseEvent, id: string, href: string) => {
    if (pathname !== '/' || !href.includes('#')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const lenis = getSmoothScroll();
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView();
    window.history.replaceState(window.history.state, '', href);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[672px] items-center px-4"
      >
        <Link
          href="/"
          className="font-display text-sm text-[var(--fg)] transition-opacity duration-150 hover:opacity-70"
        >
          {profile.handle}
        </Link>
        <ul className="ml-auto mr-2 flex h-full gap-3.5 sm:mr-3 sm:gap-5">
          {LINKS.map(({ id, label, href, className }) => {
            const active = current === id;
            return (
              <li key={id} className={className}>
                <Link
                  href={href}
                  onClick={(e) => onLinkClick(e, id, href)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'relative flex h-full items-center text-[13px] transition-colors duration-150 hover:text-[var(--fg)]',
                    active ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]'
                  )}
                >
                  {label}
                  {/* Marks the current section on the navbar's own rule */}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-x-0 -bottom-px h-0.5 bg-[var(--fg)] transition-[opacity,transform] duration-200 ease-out',
                      active
                        ? 'opacity-100'
                        : 'opacity-0 motion-safe:scale-x-50'
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        {/* Same-size placeholder until the theme is known on the client */}
        {mounted ? (
          <ThemeToggle
            ref={toggle}
            size="sm"
            dark={dark}
            onChange={(next) =>
              switchTheme(
                next,
                (d) => setTheme(d ? 'dark' : 'light'),
                toggle.current!
              )
            }
            label="Dark mode"
            className="-mr-2 rounded"
          />
        ) : (
          <span className="-mr-2 h-8 w-8" aria-hidden />
        )}
      </nav>
    </header>
  );
};

export default Navbar;
