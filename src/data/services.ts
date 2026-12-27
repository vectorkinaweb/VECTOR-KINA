export type ServiceIconName =
  | 'film'
  | 'clapperboard'
  | 'youtube'
  | 'search'
  | 'instagram'
  | 'globe'
  | 'smartphone'
  | 'briefcase';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortBenefit: string;
  description: string;
  included: string[];
  idealFor: string;
  turnaround: string;
  icon: ServiceIconName;
  featuredSpan?: 'wide' | 'normal';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'reel-editing',
    index: '01',
    title: 'Reel editing',
    shortBenefit: 'Short, punchy Instagram & Shorts reels built with hooks, captions and beat-synced cuts.',
    description:
      'People decide whether to watch or scroll in under two seconds. We turn raw phone clips from your studio or shoot into crisp, high-retention Instagram Reels and YouTube Shorts engineered for saves, shares and DM enquiries.',
    included: [
      'Scroll-stopping opening hooks and pacing tailored to your niche',
      'Clean kinetic captions styled to match your brand palette',
      'Music sync, subtle sound design and smooth speed ramps',
      'Skin-tone friendly colour polish for beauty and makeup work',
      'Ready-to-post 9:16 exports with custom cover frame text',
    ],
    idealFor: 'Makeup artists · Nail studios · Salons · Creators',
    turnaround: '24–48 hrs per reel',
    icon: 'film',
    featuredSpan: 'wide',
  },
  {
    id: 'video-editing',
    index: '02',
    title: 'Video editing',
    shortBenefit: 'Long-form videos, ads and brand promos with colour grading and seamless storytelling.',
    description:
      'From YouTube tutorials and bridal highlight films to high-converting paid ad creatives, we cut long-form footage into tight, engaging stories that hold attention and build trust before a client ever messages you.',
    included: [
      'Narrative cuts, B-roll layering and clean scene transitions',
      'Balanced colour grading and crisp dialogue audio cleanup',
      'Branded lower-thirds, titles and subtle motion graphics',
      'Ad cutdowns formatted for Instagram, YouTube and WhatsApp Status',
      'Two focused revision rounds included on every edit',
    ],
    idealFor: 'YouTube creators · Beauty academies · Local brands',
    turnaround: '3–5 days per video',
    icon: 'clapperboard',
  },
  {
    id: 'youtube-seo',
    index: '03',
    title: 'YouTube SEO',
    shortBenefit: 'Titles, tags, thumbnails and channel optimisation that rank your videos in search.',
    description:
      'Great videos stay invisible when YouTube cannot understand who should watch them. We research what your audience searches for, package your titles and thumbnails for clicks, and structure your channel for long-term discovery.',
    included: [
      'Keyword and topic research around high-intent viewer searches',
      'Click-worthy title variations and clear description frameworks',
      'Thumbnail direction and high-contrast mobile-readable layouts',
      'Playlist structure, cards, end screens and channel metadata',
      'Monthly retention and click-through-rate review notes',
    ],
    idealFor: 'Educators · Vloggers · Studio channels',
    turnaround: 'Weekly or per upload',
    icon: 'youtube',
  },
  {
    id: 'google-seo',
    index: '04',
    title: 'Google SEO',
    shortBenefit: 'Local and website ranking so nearby customers find you first on Google and Maps.',
    description:
      'When someone in Rajouri Garden, Janakpuri or South Delhi searches for a bridal makeup artist or spa near them, the top three results get the calls. We tune your website and Google Business Profile so you show up where ready buyers look.',
    included: [
      'Google Business Profile setup, categories, services and photo plan',
      'Local Delhi keyword mapping and on-page metadata tuning',
      'Technical speed checks, mobile usability and clean schema markup',
      'Review-request templates that steadily build five-star proof',
      'Clear monthly ranking snapshots without confusing jargon',
    ],
    idealFor: 'Salons · Spas · Clinics · Local service businesses',
    turnaround: 'Ongoing monthly growth',
    icon: 'search',
  },
  {
    id: 'instagram-seo',
    index: '05',
    title: 'Instagram SEO',
    shortBenefit: 'Profile keywords, hashtags and content strategy that bring real reach and DM leads.',
    description:
      'Instagram now works like a search engine. We align your bio, display name, highlights, captions and topic clusters so local clients searching for your service discover your profile and immediately know how to book.',
    included: [
      'Keyword-rich bio, handle positioning and highlight cover structure',
      'Targeted hashtag sets and caption SEO frameworks per post',
      '30-day content calendar balanced for reach, trust and bookings',
      'Clear DM keyword prompts that turn comments into enquiries',
      'Weekly check-ins on profile visits, saves and link clicks',
    ],
    idealFor: 'Makeup artists · Nail technicians · Personal brands',
    turnaround: '7-day audit + monthly plan',
    icon: 'instagram',
  },
  {
    id: 'website-building',
    index: '06',
    title: 'Website building',
    shortBenefit: 'Fast, mobile-first websites designed to turn curious visitors into booked clients.',
    description:
      'A link in your bio should feel as refined as your studio. We design and build responsive, quick-loading websites with clear pricing cues, galleries, instant WhatsApp booking flows and search-ready structure.',
    included: [
      'Custom responsive design tailored for phones, tablets and desktops',
      'Service menus, proof galleries, FAQs and instant WhatsApp booking',
      'Clean SEO metadata, Open Graph cards and fast asset loading',
      'Contact forms wired directly to your WhatsApp or email inbox',
      'Post-launch walkthrough so updates stay simple and stress-free',
    ],
    idealFor: 'Beauty brands · Freelancers · Growing local businesses',
    turnaround: '7–14 days to launch',
    icon: 'globe',
    featuredSpan: 'wide',
  },
  {
    id: 'app-building',
    index: '07',
    title: 'App building',
    shortBenefit: 'Custom Android & iOS apps for smooth bookings, orders, loyalty and client care.',
    description:
      'When repeat bookings and orders outgrow DMs and spreadsheets, a dedicated mobile app keeps your brand one tap away. We craft intuitive Android and iOS experiences built around how your customers actually book and buy.',
    included: [
      'UX flows, clickable prototypes and polished dark or light UI',
      'Appointment booking, order tracking, service catalogues and alerts',
      'Admin panel to manage slots, staff schedules and client history',
      'Payment-ready and WhatsApp notification integration options',
      'Store submission guidance and launch support on Android & iOS',
    ],
    idealFor: 'Multi-chair salons · Spa chains · D2C & service startups',
    turnaround: '4–8 weeks by scope',
    icon: 'smartphone',
  },
  {
    id: 'business-management',
    index: '08',
    title: 'Business management',
    shortBenefit: 'Daily handling of social media, enquiries, bookings and ops so you stay on your craft.',
    description:
      'Running the floor and replying to 60 messages a night leads straight to missed bookings. We step in as your quiet digital operations partner — keeping content moving, leads answered fast and schedules organised every day.',
    included: [
      'Daily inbox, comment and WhatsApp enquiry sorting and follow-ups',
      'Booking calendar coordination and appointment reminder workflows',
      'Consistent reel, story and Google profile posting schedules',
      'Simple weekly summary of enquiries, bookings and top content',
      'Direct communication with Vinay Kumar — no agency runaround',
    ],
    idealFor: 'Busy founders · Solo artists · Expanding studios',
    turnaround: 'Dedicated monthly retainer',
    icon: 'briefcase',
  },
];

export const SERVICE_TITLES: string[] = [
  ...SERVICES.map((s) => s.title),
  'Not sure yet',
];
