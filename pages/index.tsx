import React from 'react';
import Hero from '@/containers/v3/hero';
import Work from '@/containers/v3/work';
import KindWords from '@/containers/v3/kind-words';
import Projects from '@/containers/v3/projects';
import Highlights from '@/containers/v3/highlights';
import Certifications from '@/containers/v3/certifications';
import OpenSource from '@/containers/v3/open-source';
import Community from '@/containers/v3/community';
import Talks from '@/containers/v3/talks';
import Writing from '@/containers/v3/writing';
import OffTheClock from '@/containers/v3/off-the-clock';
import Contributions from '@/containers/v3/contributions';
import Guestbook from '@/containers/v3/guestbook';

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Projects />
      <Highlights />
      <Certifications />
      <OpenSource />
      <Community />
      <Talks />
      <Writing />
      <OffTheClock />
      <KindWords />
      <Contributions />
      <Guestbook />
    </>
  );
}
