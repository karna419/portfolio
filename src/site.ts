// Everything personal lives here. Edit this file first.
export type IconName = 'upwork' | 'fiverr' | 'linkedin' | 'github' | 'apple' | 'googleplay' | 'mail' | 'pin';

// One place I've worked, for the Experience timeline.
export type Job = {
  years: string;
  company: string;
  href?: string; // the company's website
  logo?: string; // square image in /public
  // Freelance platforms, by their label in `links`: their icons stand in for a logo and their
  // names link to my profiles.
  platforms?: string[];
  role: string;
  where?: string;
  text: string;
  problems?: string[];
  apps?: string[];
};

export const site = {
  name: 'Karunagaran',
  // Your title, shown under the name and in the browser tab. Leave empty to hide.
  role: 'High-Agency Builder',
  // One plain sentence: what you do and for whom.
  intro: 'I ship web and mobile apps end to end: the app, the back end and the pipeline that releases it. Seven years in, with apps live on the App Store and Google Play.',
  location: 'Chennai, India', // leave empty to hide
  // How search engines and AI assistants should describe you, in the third person. Not shown on
  // the page; it goes into the structured data (JSON-LD) on the home page.
  summary: 'Karunagaran is a software engineer in Chennai, India, who has built web and mobile apps since 2019 and takes them from a rough idea to production, including the back end and the build and release pipeline. Also helps engineering teams modernise existing apps, set up internal software factories and bring AI agents into their everyday work.',
  // The broad areas you work in, for the same structured data.
  expertise: [
    'Web development',
    'Mobile app development',
    'Full-stack development',
    'Internal software factories',
    'AI agents',
    'Workflow automation',
    'App modernisation',
    'CI/CD and release pipelines',
  ],
  // true shows the green "Available for new work" badge and the lines that go with it.
  // Set to false when you're booked.
  available: true,
  // true shows the "Shipping lately" block (commit calendar and feed) under the work list.
  // It is built but switched off. Its data is still made up (src/data/activity.ts), and made-up
  // data never shows on the live site even when this is true.
  showActivity: false,
  // What I do: shown as cards under the work list. With an odd number, the first one spans the
  // full width. Leave the list empty to hide the section.
  services: [
    { title: 'Internal software factories', text: 'A company\'s own setup for producing software: agents, conventions and pipelines in one place, so internal teams get the tools they need built quickly and to the same standard.' },
    { title: 'Automating internal work', text: 'The repetitive jobs a team does by hand, such as reports, data entry and hand-offs, turned into tools and agents that run on their own.' },
    { title: 'App revamps and overhauls', text: 'An ageing app reworked or rebuilt: a fresh design and current frameworks, with the same data and users carried across.' },
    { title: 'Agent-ready codebases', text: 'Old code migrated into a shape AI agents can work in: clear structure, written-down conventions and checks that catch mistakes.' },
    { title: 'From design to live, in one flow', text: 'Your design, testing, preview and release tools connected end to end, so every change is checked, previewed and shipped without anyone carrying it from one tool to the next.' },
  ],
  // About me: one string per paragraph.
  about: [
    "I've been building web and mobile apps for a living since February 2019: hybrid ones with Ionic and Cordova, React Native, native Android, and the web side in React and Next.js. I like to take a project from the first rough idea all the way to production, and to look after it as if it were my own. Right now I'm building an intelligence platform for general contractors at a company in New York.",
    'That means more than a first version. I write the back end the app depends on, usually PHP or Python APIs on top of MySQL or Postgres, and set up the build pipeline that carries every change safely to production. Existing apps get the same care as new ones.',
    'When something stands in the way, such as technical debt, a spec that is still taking shape or a tight deadline, I look for a practical way forward: a quick prototype to settle the open question, a sensible workaround where one is needed, and progress you can measure every week.',
    'Claude is part of how I plan, write and ship code every day, and more of my work now puts it to use for others: building internal software factories, automating everyday work and getting codebases ready for AI agents.',
  ],
  // What I work with, grouped and in the order shown.
  stack: [
    { group: 'AI', items: ['Claude', 'AI agents', 'Workflow automation'] },
    { group: 'Mobile', items: ['React Native', 'Ionic', 'Cordova', 'Native Android (Android Studio)'] },
    { group: 'Web', items: ['React', 'Next.js'] },
    { group: 'Back end', items: ['Node.js', 'PHP', 'Python', 'GraphQL'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL'] },
    { group: 'Shipping', items: ['AWS', 'EAS', 'GitHub', 'GitLab', 'Jenkins'] },
  ],
  // Where I've worked, newest first. An app named like a project under Selected work links to it.
  // Leave the list empty to hide the section.
  experience: [
    {
      years: '2021 – Nov 2026',
      company: 'Axploit LLC',
      href: 'https://axploit.io/',
      logo: '/experience/axploit.png',
      role: 'Full-Stack & Mobile Engineer',
      where: 'Remote',
      text: "I built and shipped the company's own app, examinatr, and the apps it delivered for clients in Europe and the US, from design through App Store and Play Store release and production support.",
      problems: [
        'Upgraded Expo from SDK 48 to 55, including React 19 and the New Architecture, without a rewrite.',
        'Wrote a native module in Swift and Kotlin that watermarks video on the phone before upload.',
        'Fixed data leaking between requests on the Next.js site.',
        "Fixed over-the-air updates that weren't reaching installed apps.",
        'Made slow apps fast and usable offline by showing cached data first and making fewer API calls.',
      ],
      apps: ['examinatr', 'SNOWMANIA', 'haushaut Visualizer'],
    },
    {
      years: '2020 – 2021',
      company: 'Fiverr & Upwork',
      platforms: ['Fiverr', 'Upwork'],
      role: 'Freelance Full-Stack Developer',
      text: 'I built web, mobile and backend projects directly for clients, often taking over existing codebases, using React, Next.js and Node.js on AWS.',
    },
    {
      years: '2019 – 2020',
      company: 'Pheonix Solutions',
      href: 'https://pheonixsolutions.com/',
      logo: '/experience/pheonix-solutions.png',
      role: 'Mobile App Developer',
      text: 'I built an Android app for supermarket store management, its Node.js services, and the admin tool the content team used daily.',
      problems: ['Built location-based news using MongoDB geospatial queries.'],
    },
  ] satisfies Job[],
  email: 'contact@karunagaran.com', // leave empty to hide the email link
  // Shown as icons under the intro, in this order (after email).
  links: [
    { label: 'Upwork', icon: 'upwork', href: 'https://www.upwork.com/freelancers/~016aef5a26f06d2ddf' },
    { label: 'Fiverr', icon: 'fiverr', href: 'https://www.fiverr.com/karunagaran' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/karuna-garan-584422141' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/karna419' },
  ] satisfies { label: string; icon: IconName; href: string }[],
  // Freelance profiles get their own buttons in the contact block.
  hire: ['Upwork', 'Fiverr'],
  // Path in /public, e.g. '/karunagaran-cv.pdf'. Leave empty to hide.
  cv: '',
  // This site's source code, linked from the footer. Leave empty to hide the link.
  source: 'https://github.com/karna419/portfolio',
};
