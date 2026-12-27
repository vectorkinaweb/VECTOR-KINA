import { SocialPlatform, WHATSAPP_NUMBER } from '../config/siteConfig';
import type { PortfolioCategory, PortfolioItem } from '../data/work';

export interface ContactFormValues {
  name: string;
  phone: string;
  businessName: string;
  service: string;
  businessType: string;
  area: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = normalizePhoneDigits(values.phone);
  if (!digits) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit phone number (with optional country code).';
  }

  if (!values.service.trim()) {
    errors.service = 'Please pick a service or choose "Not sure yet".';
  }

  if (!values.businessType.trim()) {
    errors.businessType = 'Please select your business type.';
  }

  if (!values.message.trim() || values.message.trim().length < 8) {
    errors.message = 'Share a quick note about your goals (at least 8 characters).';
  }

  return errors;
}

export function formatWhatsAppMessage(values: ContactFormValues): string {
  const lines: string[] = [
    'Hi Vinay, I would like to connect with Vector Kina.',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];

  if (values.businessName.trim()) {
    lines.push(`Business: ${values.businessName.trim()}`);
  }

  lines.push(`Service: ${values.service.trim()}`);
  lines.push(`Business type: ${values.businessType.trim()}`);

  if (values.area.trim()) {
    lines.push(`Area: ${values.area.trim()}`);
  }

  lines.push('');
  lines.push(`Message: ${values.message.trim()}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  values: ContactFormValues,
  recipientNumber: string = WHATSAPP_NUMBER
): string {
  const digits = normalizePhoneDigits(recipientNumber);
  const message = formatWhatsAppMessage(values);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

const PLACEHOLDER_TOKENS = [
  'YOUR_CHANNEL',
  'YOUR_HANDLE',
  'YOUR_PAGE',
  'YOUR_PROFILE',
  'YOUR_LINK',
  'YOUR_URL',
  'PLACEHOLDER',
  'TODO',
  'example.com',
];

export function isPlaceholderLink(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  const upper = trimmed.toUpperCase();
  return PLACEHOLDER_TOKENS.some((token) => upper.includes(token.toUpperCase()));
}

export interface VisibleSocialLink {
  platform: SocialPlatform;
  url: string;
}

export function getVisibleSocialLinks(
  links: Partial<Record<SocialPlatform, string>>
): VisibleSocialLink[] {
  return (Object.entries(links) as Array<[SocialPlatform, string | undefined]>)
    .filter((entry): entry is [SocialPlatform, string] => {
      const value = entry[1];
      return typeof value === 'string' && !isPlaceholderLink(value);
    })
    .map(([platform, url]) => ({ platform, url: url.trim() }));
}

export function filterPortfolioItems(
  items: PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
