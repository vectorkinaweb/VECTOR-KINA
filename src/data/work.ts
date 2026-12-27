export type PortfolioCategory = 'All' | 'Beauty & Salons' | 'Search & Growth' | 'Apps & Video';

export type MockFrameType = 'browser' | 'phone';

export type MockVariant =
  | 'makeup-website'
  | 'nail-reel'
  | 'spa-landing'
  | 'youtube-dashboard'
  | 'salon-app'
  | 'google-rankings';

export interface PortfolioItem {
  id: string;
  title: string;
  clientType: string;
  category: Exclude<PortfolioCategory, 'All'>;
  frame: MockFrameType;
  variant: MockVariant;
  summary: string;
  outcome: string;
  serviceId: string;
  location: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Beauty & Salons',
  'Search & Growth',
  'Apps & Video',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'makeup-artist-site',
    title: 'Mehak Verma Bridal Artistry',
    clientType: 'Makeup Artist Website',
    category: 'Beauty & Salons',
    frame: 'browser',
    variant: 'makeup-website',
    summary:
      'A sleek, mobile-first portfolio website with package previews, date-availability prompts and instant WhatsApp bridal enquiries.',
    outcome: '3.1× more bridal trial bookings within 60 days',
    serviceId: 'website-building',
    location: 'Rajouri Garden, Delhi',
  },
  {
    id: 'nail-studio-reel',
    title: 'Velvet Tips Studio',
    clientType: 'Nail Studio Instagram Reel',
    category: 'Apps & Video',
    frame: 'phone',
    variant: 'nail-reel',
    summary:
      'Fast-paced 22-second reel edit with macro gel-art transitions, crisp kinetic captions, beat-matched audio and a booking hook.',
    outcome: '48K local views · 92 DM enquiries in one week',
    serviceId: 'reel-editing',
    location: 'Janakpuri, Delhi',
  },
  {
    id: 'spa-landing-page',
    title: 'Svara Botanical Day Spa',
    clientType: 'Spa Landing Page',
    category: 'Beauty & Salons',
    frame: 'browser',
    variant: 'spa-landing',
    summary:
      'Calm, conversion-focused landing page featuring treatment menus, transparent session pricing and one-tap weekday slot booking.',
    outcome: '41% lift in weekday appointment fill rate',
    serviceId: 'website-building',
    location: 'Punjabi Bagh, Delhi',
  },
  {
    id: 'youtube-channel-dashboard',
    title: 'Glow Academy Channel Growth',
    clientType: 'YouTube Channel Dashboard',
    category: 'Search & Growth',
    frame: 'browser',
    variant: 'youtube-dashboard',
    summary:
      'Full YouTube SEO overhaul covering keyword-led tutorial titles, custom thumbnail direction, playlists and retention-focused edits.',
    outcome: '+140% organic views in 90 days · 8.4% avg CTR',
    serviceId: 'youtube-seo',
    location: 'West Delhi',
  },
  {
    id: 'salon-booking-app',
    title: 'Kala Hair & Lounge App',
    clientType: 'Salon Booking App',
    category: 'Apps & Video',
    frame: 'phone',
    variant: 'salon-app',
    summary:
      'Custom iOS & Android booking companion letting regulars pick stylists, lock time slots and receive instant WhatsApp reminders.',
    outcome: '68% of repeat clients book directly in-app',
    serviceId: 'app-building',
    location: 'Vikaspuri, Delhi',
  },
  {
    id: 'google-rankings-report',
    title: 'West Delhi Local Search Pack',
    clientType: 'Google Rankings Report',
    category: 'Search & Growth',
    frame: 'browser',
    variant: 'google-rankings',
    summary:
      'Google Business Profile optimisation, local landing pages and review workflows pushing a multi-service salon into the top Maps pack.',
    outcome: '#1–#3 Maps rankings across 14 local keywords',
    serviceId: 'google-seo',
    location: 'Rajouri Garden · Janakpuri',
  },
];

export interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export const STATS: StatItem[] = [
  {
    value: 3,
    suffix: '×',
    label: 'more enquiries',
    detail: 'Avg. lift from clearer funnels & local SEO',
  },
  {
    value: 7,
    suffix: ' days',
    label: 'to launch',
    detail: 'From kick-off call to live site or content sprint',
  },
  {
    value: 100,
    suffix: '%',
    label: 'mobile first',
    detail: 'Built for how Delhi clients scroll and book',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'lead capture',
    detail: 'Instant WhatsApp hand-off even after hours',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We audit your current Instagram, Google listing, website and content so we know exactly where enquiries are slipping away.',
    deliverable: '15-min call & quick growth roadmap',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We craft the visual direction, scripts, page layouts or app flows built to earn immediate trust and guide visitors to message you.',
    deliverable: 'Interactive preview & clear approval step',
  },
  {
    number: '03',
    title: 'Launch',
    description:
      'Your website goes live, reels start rolling out, SEO metadata is locked in and WhatsApp booking links connect seamlessly.',
    deliverable: 'Live rollout, speed checks & tracking setup',
  },
  {
    number: '04',
    title: 'Grow',
    description:
      'We review what drives real calls and DMs every month, refining edits, keywords and pages so your calendar stays steadily booked.',
    deliverable: 'Monthly insights & steady optimisation',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  business: string;
  location: string;
  result: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'priya-malhotra',
    quote:
      'Before Vector Kina, our bridal inquiries were scattered across missed DMs and old posts. Within two weeks of launching our new website and reel edits, brides were arriving straight on WhatsApp with dates ready.',
    author: 'Priya Malhotra',
    role: 'Founder',
    business: 'Malhotra Bridal Studio',
    location: 'Rajouri Garden',
    result: '3× bridal trial requests',
  },
  {
    id: 'neha-kapoor',
    quote:
      'Vinay handled our Instagram SEO, captions and weekly nail reels while I stayed focused on clients. We started showing up in local searches and weekday slots filled up faster than ever.',
    author: 'Neha Kapoor',
    role: 'Owner',
    business: 'Gloss & Nail Co.',
    location: 'Janakpuri',
    result: '90+ monthly DM leads',
  },
  {
    id: 'ritika-sharma',
    quote:
      'Our Google Maps visibility changed completely after their local SEO work. Almost every new spa guest now tells us they found us first on Google and booked in two taps from their phone.',
    author: 'Ritika Sharma',
    role: 'Director',
    business: 'Aaroha Day Spa',
    location: 'Rajouri Garden',
    result: 'Top 3 Maps ranking',
  },
];
