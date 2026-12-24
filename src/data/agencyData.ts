import type { CreatorProfile } from '../utils/agency';

export interface AgencyMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface AgencyService {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  outcome: string;
  featured?: boolean;
}

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export const HERO_STUDIO_IMAGE =
  '/src/assets/images/hero_editorial_studio_1798130578462.jpg';

export const ABOUT_CAMPAIGN_IMAGE =
  '/src/assets/images/about_editorial_campaign_1798130577049.jpg';

export const AGENCY_METRICS: AgencyMetric[] = [
  {
    id: 'reach',
    value: '85M+',
    label: 'Monthly Organic Views',
    detail: 'Across YouTube, Instagram & TikTok',
  },
  {
    id: 'deals',
    value: '$12M+',
    label: 'Partner Deal Volume',
    detail: 'Negotiated over the past 24 months',
  },
  {
    id: 'creators',
    value: '40+',
    label: 'Exclusive Creators',
    detail: 'Tech, lifestyle & culture talent',
  },
  {
    id: 'retention',
    value: '94%',
    label: 'Partner Renewal Rate',
    detail: 'Multi-quarter brand collaborations',
  },
];

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: 'sponsorships',
    index: '01.',
    title: 'Brand Sponsorships',
    description:
      'We negotiate long-term, high-value brand deals, structure clear usage rights, manage invoicing, and protect your creative voice across every campaign.',
    deliverables: [
      'Rate card architecture & usage rights',
      'Direct brand outreach & multi-quarter retainers',
      'Contract redlining & automated collections',
    ],
    outcome: 'Average 2.4x increase in per-integration revenue within 6 months.',
    featured: true,
  },
  {
    id: 'production',
    index: '02.',
    title: 'Production & Editing',
    description:
      'Dedicated scriptwriters, thumbnail designers, and senior video editors focused on retention, editorial pacing, and cross-platform growth.',
    deliverables: [
      'Storyboarding & creative direction',
      'Long-form editing & vertical cutdowns',
      'Packaging & audience retention audits',
    ],
    outcome: 'Consistent cinema-grade output without founder burnout.',
  },
  {
    id: 'strategy',
    index: '03.',
    title: 'Brand Strategy & IP',
    description:
      'From limited capsule drops and digital products to flagship podcasts and live salons, we turn audience trust into durable businesses beyond ad revenue.',
    deliverables: [
      'Product positioning & launch calendars',
      'Capsule merch & digital goods',
      'Media kits & executive press relations',
    ],
    outcome: 'Equity-building revenue streams owned outright by talent.',
  },
];

export const CREATOR_ROSTER: CreatorProfile[] = [
  {
    id: 'aarav',
    name: 'Aarav Kapoor',
    niche: 'Tech & Design',
    followersLabel: '1.4M+ Subs',
    platforms: 'YouTube · Instagram',
    location: 'Mumbai & London',
    summary:
      'Deep-dive gear reviews, architectural desk setups, and creator workflow films trusted by an engaged global audience.',
    bio: 'Aarav blends industrial design critique with calm, cinema-grade filmmaking. His honest hardware essays routinely outperform benchmark launch windows and drive measurable direct-to-consumer conversions for flagship design and audio houses.',
    imageUrl: '/src/assets/images/creator_aarav_kapoor_1798130576641.jpg',
    imageAlt: 'Editorial portrait of Aarav Kapoor, Tech and Design creator, seated at a walnut desk',
    engagementRate: '6.4%',
    avgCampaignViews: '480K',
    partners: ['Leica', 'Sonos', 'Nothing', 'Herman Miller'],
    specialties: ['Flagship Product Launches', 'Studio Setup Films', 'Long-Form Integration'],
  },
  {
    id: 'maya',
    name: 'Maya Sen',
    niche: 'Lifestyle & Travel',
    followersLabel: '890K+ Followers',
    platforms: 'Instagram · YouTube',
    location: 'Paris & New Delhi',
    summary:
      'Cinematic travel essays, visual storytelling, and luxury fashion partnerships crafted across Instagram and YouTube.',
    bio: 'Known for poised art direction and warm, sunlit destination diaries, Maya curates aspirational yet grounded brand worlds for hospitality, skincare, and ready-to-wear labels seeking editorial credibility with high-intent audiences.',
    imageUrl: '/src/assets/images/creator_maya_sen_1798130577209.jpg',
    imageAlt: 'Editorial portrait of Maya Sen, Lifestyle and Travel creator, standing by a sunlit French window',
    engagementRate: '5.9%',
    avgCampaignViews: '340K',
    partners: ['Maison Margiela', 'Four Seasons', 'Dior Beauty', 'Rimowa'],
    specialties: ['Hospitality Residencies', 'Editorial Lookbooks', 'Beauty Storytelling'],
  },
  {
    id: 'rohan',
    name: 'Rohan Das',
    niche: 'Gaming & Culture',
    followersLabel: '2.1M+ Followers',
    platforms: 'YouTube · TikTok',
    location: 'Bengaluru & Singapore',
    summary:
      'High-energy livestreams, esports commentary, and sharp short-form culture clips built for next-generation audiences.',
    bio: 'Rohan bridges competitive gaming with streetwear, audio, and youth culture. His live tournament broadcasts and rapid-fire vertical series deliver unmatched watch time and authentic community participation at global scale.',
    imageUrl: '/src/assets/images/creator_rohan_das_1798130577863.jpg',
    imageAlt: 'Editorial portrait of Rohan Das, Gaming and Culture creator, in a bright modern gallery studio',
    engagementRate: '7.2%',
    avgCampaignViews: '910K',
    partners: ['PlayStation', 'Samsung', 'Nike', 'Red Bull'],
    specialties: ['Live Broadcast Hosting', 'Esports Brand Activations', 'Viral Short-Form Series'],
  },
];

export const NICHE_FILTERS = [
  'All',
  'Tech & Design',
  'Lifestyle & Travel',
  'Gaming & Culture',
] as const;

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: 'I.',
    title: 'Selective Representation',
    description:
      'We keep our roster deliberately small so every creator works directly with a senior agent, producer, and partnership strategist.',
  },
  {
    index: 'II.',
    title: 'Editorial Standards',
    description:
      'Every sponsored campaign is framed like a magazine feature—preserving audience trust and commanding enduring brand equity.',
  },
  {
    index: 'III.',
    title: 'Transparent Economics',
    description:
      'Clear contract visibility, timely remittance, and long-range financial structuring built to outlast single-platform algorithm shifts.',
  },
];

export const TESTIMONIAL = {
  quote:
    'Vanguard brought calm precision to our biggest creator launch of the year. From creative treatment to final usage rights, every deliverable felt like an editorial campaign rather than an ad buy.',
  author: 'Ananya Mehta',
  role: 'VP of Brand Partnerships, Atelier Lumière',
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Talent', href: '#talent' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
