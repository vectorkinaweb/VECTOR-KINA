/**
 * Central site configuration for Vector Kina.
 * Update WHATSAPP_NUMBER or any entry inside SOCIAL_LINKS here
 * and every page, button, and footer icon updates automatically.
 */

// Change this single constant to update WhatsApp links across the entire site.
export const WHATSAPP_LOCAL_NUMBER = '9958578841';
export const WHATSAPP_COUNTRY_CODE = '91';
export const WHATSAPP_NUMBER = `${WHATSAPP_COUNTRY_CODE}${WHATSAPP_LOCAL_NUMBER}`;
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const STUDIO_EMAIL = 'vectorkina.web@gmail.com';
export const STUDIO_CITY = 'Delhi, India';
export const STUDIO_FOUNDER = 'Vinay Kumar';
export const STUDIO_NAME = 'Vector Kina';

export type SocialPlatform =
  | 'whatsapp'
  | 'instagram'
  | 'youtube'
  | 'email'
  | 'website'
  | 'facebook'
  | 'linkedin'
  | 'x';

/**
 * Footer social icons are generated dynamically from this object.
 * Any link left empty or containing a placeholder (e.g. "YOUR_CHANNEL")
 * stays automatically hidden until you replace it with a real URL.
 */
export const SOCIAL_LINKS: Record<SocialPlatform, string> = {
  whatsapp: WHATSAPP_BASE_URL,
  instagram: 'https://instagram.com/vectorkina',
  youtube: 'https://youtube.com/@YOUR_CHANNEL',
  email: `mailto:${STUDIO_EMAIL}`,
  website: 'https://ais-pre-itsnqe25kry2bhj7tf4mf7-69344460910.asia-east1.run.app',
  // Add real URLs below to show additional icons in the footer automatically:
  facebook: '',
  linkedin: '',
  x: '',
};

export const SOCIAL_LABELS: Record<SocialPlatform, string> = {
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  youtube: 'YouTube',
  email: 'Email',
  website: 'Website',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  x: 'X',
};

export const BUSINESS_TYPES = [
  'Makeup artist',
  'Nail artist',
  'Salon',
  'Spa',
  'Creator',
  'Other',
] as const;

export type BusinessType = (typeof BUSINESS_TYPES)[number];
