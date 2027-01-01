import React from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Section } from '@/components/v3';
import { profile } from '@/data/profile';

interface MediumPost {
  title: string;
  link: string;
  pubDate: string;
  description?: string;
}

// rss2json leaves `thumbnail` empty for Medium, so take the post's first image
// from its HTML. Matching the CDN host skips Medium's 1px tracking image.
const getThumbnail = (post: MediumPost) =>
  post.description?.match(
    /<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/
  )?.[1];

const fetchPosts = async (): Promise<MediumPost[]> => {
  const res = await fetch(
    `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${profile.medium}`
  );
  const data = await res.json();
  return data.items || [];
};

const Writing = () => {
  const { data: posts = [], isLoading } = useQuery<MediumPost[]>({
    queryKey: ['medium-posts'],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 10
  });

  // The heading shows while posts load, so links to the section have somewhere
  // to land.
  if (!posts.length && !isLoading) return null;

  return (
    <Section
      id="writing"
      title="writing"
      meta={isLoading ? undefined : String(posts.length).padStart(2, '0')}
      action={{ label: 'All writing', href: profile.socials.medium }}
    >
      <ul className="dim-siblings">
        {posts.slice(0, 5).map((post, i) => {
          // rss2json returns "YYYY-MM-DD HH:mm:ss"; make it ISO-parsable.
          const date = new Date(post.pubDate.replace(' ', 'T'));
          // Only the latest post shows its thumbnail.
          const thumbnail = i === 0 ? getThumbnail(post) : undefined;
          return (
            <li key={post.link}>
              <Link
                href={post.link}
                target="_blank"
                className="group block py-2"
              >
                <span className="flex items-baseline gap-6">
                  <span className="w-14 shrink-0 font-mono text-[11px] text-[var(--fg-subtle)] transition-colors duration-150 group-hover:text-[var(--fg-muted)]">
                    {date.toLocaleDateString('en-US', { month: 'short' })}{' '}
                    &apos;
                    {String(date.getFullYear()).slice(2)}
                  </span>
                  <span className="text-sm text-[var(--fg)] underline decoration-transparent underline-offset-[5px] transition-[text-decoration-color] duration-150 group-hover:decoration-[var(--line-strong)]">
                    {post.title}
                  </span>
                </span>
                {thumbnail && (
                  // Plain img: Medium's CDN blocks server requests, which is
                  // how next/image would fetch it.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumbnail}
                    alt=""
                    loading="lazy"
                    className="mt-3 block h-auto w-full rounded"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};

export default Writing;
