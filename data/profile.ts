// Static profile content for the v3 home page. Dynamic content (work,
// projects, highlights, guestbook) still comes from Supabase.

export const profile = {
  name: 'Bawantha Thilan',
  handle: 'bawantha',
  role: 'Senior Software Engineer | OpenSource Contributor',
  location: 'Belihuloya, Sri Lanka',
  city: 'Belihuloya',
  timeZone: 'Asia/Colombo',
  timeZoneLabel: 'Sri Lanka',
  // Hours (local, 24h) when I'm usually around to reply.
  hours: { start: 9, end: 23 },
  email: 'bawantharathnayaka@gmail.com',
  github: 'Bawanthathilan',
  medium: 'bawantharathnayaka',
  // OpenMRS developer stage and community forum profile
  openmrsStage: '/dev/3',
  openmrsStageName: 'Skilled',
  // One line on what the stage means (OpenMRS developer stages)
  openmrsStageSummary:
    'Trusted with code review, CI, leading sprints and pushing to modules.',
  openmrsTalk: 'https://talk.openmrs.org/u/bawanthathilan/summary',
  // Which repo the open-source avatar shows for an organisation. Orgs not
  // listed fall back to the repo with the most of my recent merged PRs.
  featuredRepos: {
    openmrs: 'openmrs-esm-admin-tools'
  } as Record<string, string>,
  resume:
    'https://drive.google.com/drive/folders/191j6y4c-BGXbQJD_Lp5nZW7JnGIe2NDS?usp=sharing',
  socials: {
    github: 'https://github.com/Bawanthathilan',
    x: 'https://twitter.com/ThilanBawantha',
    linkedin: 'https://www.linkedin.com/in/bawanthathilan/',
    medium: 'https://medium.com/@bawantharathnayaka'
  }
};

// LinkedIn recommendation shown in the "kind words" section. `highlight`
// must appear in `quote` exactly as written.
export const recommendation = {
  quote:
    "I've had a fantastic time working with Bawantha on OpenMRS. He's been a real asset to our community over the years, building several key projects, most recently a metadata extraction tool. Bawantha is easy to work with and goes above and beyond what is asked of him. He is thoughtful, careful and does excellent work. Bawantha would be a real asset to any team lucky enough to have him on it.",
  highlight: 'goes above and beyond what is asked of him',
  name: 'Ian Bacher',
  role: 'Engineering Lead, OpenMRS',
  avatar: '/people/ian.jpg',
  profile: 'https://www.linkedin.com/in/ian-bacher-933598176/',
  link: 'https://www.linkedin.com/in/bawanthathilan/details/recommendations/'
};

// Community work outside of code: what I lead now and the events I've helped run.
export const community: {
  now: {
    name: string;
    org: string;
    role: string;
    desc: string;
    href?: string;
  }[];
  before: {
    name: string;
    role: string;
    href?: string;
    years?: { label: string; href: string }[];
  }[];
} = {
  now: [
    {
      name: 'Calendar enhancement',
      org: 'OpenMRS',
      role: 'Squad lead',
      desc: 'Leading the squad improving scheduling and calendar views in the OpenMRS 3 frontend.',
      href: 'https://openmrs.atlassian.net/jira/polaris/projects/OMRS/ideas/view/87e4773e-f5d7-4bae-8cf8-777194dd1b09?selectedIssue=OMRS-378'
    },
    {
      name: 'Metadata export tool',
      org: 'OpenMRS',
      role: 'Squad lead',
      desc: 'Leading the squad building a tool to export and move OpenMRS metadata between servers.',
      href: 'https://openmrs.atlassian.net/jira/polaris/projects/OMRS/ideas/view/87e4773e-f5d7-4bae-8cf8-777194dd1b09?selectedIssue=OMRS-382'
    }
  ],
  before: [
    {
      name: 'KCD Sri Lanka',
      role: 'Organiser',
      years: [
        {
          label: '2022',
          href: 'https://community2.cncf.io/events/details/cncf-kcd-sri-lanka-presents-kcd-sri-lanka-2022/'
        },
        {
          label: '2023',
          href: 'https://community2.cncf.io/events/details/cncf-kcd-sri-lanka-presents-kcd-sri-lanka-2023/'
        }
      ]
    },
    {
      name: 'GitHub Field Day',
      role: 'Organiser and designer',
      href: 'https://x.com/GHFieldDaySL'
    },
    {
      name: 'SLIIT FOSS Community',
      role: 'Vice president, 2020',
      href: 'https://www.sliitfoss.org/'
    },
    { name: 'Google DevFest', role: 'Volunteer' }
  ]
};

// Badges from events I've been part of, shown in 3D on /badges. The artwork is
// cleaned up from photos of the real badges; `holder` ones hang in a clear
// plastic sleeve, the rest are punched straight through.
export type EventBadge = {
  id: string;
  event: string;
  role: string;
  image: string;
  // Card width in scene units, and the artwork's height / width
  width: number;
  ratio: number;
  // Corner radius of the card itself
  radius: number;
  holder?: boolean;
  lanyard: {
    color: string;
    width: number;
    text?: string;
    stripe?: string[];
  };
  clip: 'steel' | 'black';
};

export const eventBadges: EventBadge[] = [
  {
    id: 'gsoc-mentor-summit',
    event: 'GSoC Mentor Summit 2025',
    role: 'Mentor, OpenMRS',
    image: '/badges/gsoc-mentor-summit.webp',
    width: 1.5,
    ratio: 1.48,
    radius: 0.02,
    holder: true,
    lanyard: { color: '#2c3a9e', width: 0.3, text: 'Google Summer of Code' },
    clip: 'steel'
  },
  {
    id: 'google-io-extended',
    event: 'Google I/O Extended Sri Lanka',
    role: 'Volunteer',
    image: '/badges/google-io-extended.webp',
    width: 1.75,
    ratio: 1290 / 1100,
    radius: 0.02,
    lanyard: { color: '#1f9d55', width: 0.2 },
    clip: 'steel'
  },
  {
    id: 'github-universe',
    event: 'GitHub Universe 2022 Watch Party',
    role: 'Volunteer',
    image: '/badges/github-universe.webp',
    width: 1.35,
    ratio: 1.4,
    radius: 0.02,
    holder: true,
    lanyard: {
      color: '#26262b',
      width: 0.22,
      stripe: ['#7f8ff0', '#f2d94e', '#ee6b2f']
    },
    clip: 'steel'
  },
  {
    id: 'github-field-day',
    event: 'GitHub Field Day',
    role: 'Organiser and designer',
    image: '/badges/github-field-day.webp',
    width: 1.55,
    ratio: 1.5,
    radius: 0.11,
    lanyard: { color: '#3a413f', width: 0.2 },
    clip: 'black'
  }
];

// The talk I gave, then video podcasts I've been on. `video` is a YouTube id; the thumbnail comes from it.
export const talks: {
  title: string;
  event: string;
  href?: string;
  video?: string;
  image?: string;
}[] = [
  {
    title: 'Performance Testing Enhancement Project',
    event: 'Lightning talk, GSoC Mentor Summit 2025, Germany',
    href: 'https://docs.google.com/presentation/d/1YlmlE5DQKObDSL2sn1ludKKraUYFnZxVMCnpOeOiqSQ/edit?usp=sharing',
    image: '/talks/gsoc-mentor-summit.jpg'
  },
  {
    title: 'GSoC 2026: Appointments Calendar Project',
    event: 'Video podcast, OpenMRS',
    href: 'https://www.youtube.com/watch?v=5s6nDwmcST0&t=72s',
    video: '5s6nDwmcST0'
  },
  {
    title: 'From First Contribution to GSoC Mentor',
    event: 'Video podcast, Manpreet Talks',
    href: 'https://www.youtube.com/watch?v=glIBz9cI6gI&t=31s',
    video: 'glIBz9cI6gI'
  },
  {
    title: "From GSoC Student to Mentor: Ganesh's OpenMRS Journey",
    event: 'Video podcast, OpenMRS',
    href: 'https://www.youtube.com/watch?v=1XpIWM_O1lM&t=17s',
    video: '1XpIWM_O1lM'
  }
];

// Each section id doubles as a dock command target.
export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'open-source', label: 'Open source' },
  { id: 'community', label: 'Community' },
  { id: 'talks', label: 'Talks & podcasts' },
  { id: 'writing', label: 'Writing' },
  { id: 'off-the-clock', label: 'Off the clock' },
  { id: 'kind-words', label: 'Kind words' },
  { id: 'guestbook', label: 'Guestbook' }
];
