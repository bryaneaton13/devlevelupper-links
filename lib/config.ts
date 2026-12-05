export const MainChannelName = 'devlevelupper';

export const Channel = {
  name: 'DevLevelUpper',
  handle: '@DevLevelUpper',
  tagline: 'Practical TypeScript, Next.js, and AI coding workflows.',
  subscribeUrl: 'https://www.youtube.com/@DevLevelUpper?sub_confirmation=1',
} as const;

export const Socials = {
  twitter: 'https://twitter.com/devlevelupper',
  youtube: 'https://www.youtube.com/@DevLevelUpper',
  tiktok: 'https://www.tiktok.com/@devlevelupper',
  instagram: 'https://www.instagram.com/devlevelupper',
  github: 'https://github.com/bryaneaton13',
} as const;

export type SocialType = keyof typeof Socials;

export interface SocialLinkItem {
  id: 'youtube' | 'github' | 'tiktok' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export const SocialLinks: SocialLinkItem[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@DevLevelUpper',
    href: Socials.youtube,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'bryaneaton13',
    href: Socials.github,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@devlevelupper',
    href: Socials.tiktok,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@devlevelupper',
    href: Socials.instagram,
  },
];

export interface FeaturedVideoItem {
  title: string;
  meta: string;
  tag: string;
  href: string;
}

export const FeaturedVideos: FeaturedVideoItem[] = [
  {
    title: 'Design Better UI Themes (TweakCN)',
    meta: '2:50 · 1.5K views · Tailwind + shadcn',
    tag: 'UI',
    href: 'https://www.youtube.com/watch?v=f-QNuXFlGd8',
  },
  {
    title: 'Intro to Inngest within Next.js',
    meta: '9:31 · 1.4K views · + GitHub repo',
    tag: 'Backend',
    href: 'https://www.youtube.com/watch?v=ZO3FxqHlqsg',
  },
  {
    title: 'Vercel AI Elements — AI Chat UI',
    meta: '7:03 · 732 views · Vercel AI SDK',
    tag: 'AI',
    href: 'https://www.youtube.com/watch?v=DTacZqTg4tk',
  },
];

export interface ResourceLinkItem {
  label: string;
  meta: string;
  href: string;
}

export const ResourceLinks: ResourceLinkItem[] = [
  {
    label: 'devlevelupper-inngest-guide',
    meta: 'repo',
    href: 'https://github.com/bryaneaton13/devlevelupper-inngest-guide',
  },
  {
    label: 'Web Dev & AI Playlist',
    meta: '6 videos',
    href: 'https://www.youtube.com/playlist?list=PLIQ6VR3c4M4NqhldP2GW5PvT3PNLD1v2i',
  },
  {
    label: 'Inngest Serverless Workflows',
    meta: '3 videos',
    href: 'https://www.youtube.com/playlist?list=PLIQ6VR3c4M4MXYWWNzoqNZfQfsMf0Y6oY',
  },
  {
    label: 'VSCode & Cursor Shortcuts',
    meta: '11 videos',
    href: 'https://www.youtube.com/playlist?list=PLIQ6VR3c4M4NZhc2tOBPnzkTjyukbZwsm',
  },
];

export const Affiliates = {
  nuphy: 'https://nuphy.com?sca_ref=6910595.FHI02nrbfY',
  screenStudio: 'https://screen.studio/@rv4Xg',
} as const;

export type AffiliateType = keyof typeof Affiliates;

export interface SetupItem {
  id: AffiliateType;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const SetupItems: SetupItem[] = [
  {
    id: 'nuphy',
    title: 'NuPhy Mechanical Keyboards',
    description: 'Daily driver desk hardware',
    image: '/assets/nuphy_new2.webp',
    href: Affiliates.nuphy,
  },
  {
    id: 'screenStudio',
    title: 'Screen Studio',
    description: 'Smooth screen recording for tutorials',
    image: '/assets/screenstudio_logo.png',
    href: Affiliates.screenStudio,
  },
];
