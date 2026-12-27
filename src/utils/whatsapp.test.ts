import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterPortfolioItems,
  formatWhatsAppMessage,
  getVisibleSocialLinks,
  isPlaceholderLink,
  normalizePhoneDigits,
  validateContactForm,
  type ContactFormValues,
} from './whatsapp';
import { PORTFOLIO_ITEMS } from '../data/work';

const VALID_FORM: ContactFormValues = {
  name: 'Priya Malhotra',
  phone: '+91 98111 22334',
  businessName: 'Malhotra Bridal Studio',
  service: 'Reel editing',
  businessType: 'Makeup artist',
  area: 'Rajouri Garden',
  message: 'Looking for weekly bridal reels and website updates.',
};

test('normalizePhoneDigits strips spaces, plus and punctuation', () => {
  assert.equal(normalizePhoneDigits('+91 (995) 857-8841'), '919958578841');
  assert.equal(normalizePhoneDigits('99585 78841'), '9958578841');
});

test('validateContactForm flags missing required fields', () => {
  const errors = validateContactForm({
    name: '',
    phone: '12345',
    businessName: '',
    service: '',
    businessType: '',
    area: '',
    message: 'Hi',
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.businessType);
  assert.ok(errors.message);
  assert.equal(errors.businessName, undefined);
  assert.equal(errors.area, undefined);
});

test('validateContactForm accepts valid input with optional fields blank', () => {
  const errors = validateContactForm({
    ...VALID_FORM,
    businessName: '',
    area: '',
  });
  assert.deepEqual(errors, {});
});

test('formatWhatsAppMessage includes all provided fields cleanly', () => {
  const msg = formatWhatsAppMessage(VALID_FORM);
  assert.match(msg, /Name: Priya Malhotra/);
  assert.match(msg, /Phone: \+91 98111 22334/);
  assert.match(msg, /Business: Malhotra Bridal Studio/);
  assert.match(msg, /Service: Reel editing/);
  assert.match(msg, /Business type: Makeup artist/);
  assert.match(msg, /Area: Rajouri Garden/);
  assert.match(msg, /Message: Looking for weekly bridal reels/);
});

test('formatWhatsAppMessage omits empty optional fields', () => {
  const msg = formatWhatsAppMessage({
    ...VALID_FORM,
    businessName: '   ',
    area: '',
  });
  assert.doesNotMatch(msg, /Business:/);
  assert.doesNotMatch(msg, /Area:/);
});

test('buildWhatsAppUrl targets wa.me/919958578841 with URL-encoded text', () => {
  const url = buildWhatsAppUrl(VALID_FORM, '919958578841');
  assert.ok(url.startsWith('https://wa.me/919958578841?text='));
  const encodedPart = url.split('?text=')[1];
  const decoded = decodeURIComponent(encodedPart);
  assert.equal(decoded, formatWhatsAppMessage(VALID_FORM));
});

test('isPlaceholderLink hides empty and placeholder social URLs', () => {
  assert.equal(isPlaceholderLink(''), true);
  assert.equal(isPlaceholderLink('   '), true);
  assert.equal(isPlaceholderLink('https://youtube.com/@YOUR_CHANNEL'), true);
  assert.equal(isPlaceholderLink('https://example.com/page'), true);
  assert.equal(isPlaceholderLink('https://instagram.com/vectorkina'), false);
  assert.equal(isPlaceholderLink('mailto:vectorkina.web@gmail.com'), false);
  assert.equal(isPlaceholderLink('https://wa.me/919958578841'), false);
});

test('getVisibleSocialLinks filters out placeholders preserving order', () => {
  const visible = getVisibleSocialLinks({
    whatsapp: 'https://wa.me/919958578841',
    instagram: 'https://instagram.com/vectorkina',
    youtube: 'https://youtube.com/@YOUR_CHANNEL',
    email: 'mailto:vectorkina.web@gmail.com',
    facebook: '',
    linkedin: 'https://linkedin.com/in/YOUR_PROFILE',
  });
  assert.deepEqual(
    visible.map((item) => item.platform),
    ['whatsapp', 'instagram', 'email']
  );
});

test('filterPortfolioItems returns full list for All and subsets by category', () => {
  assert.equal(filterPortfolioItems(PORTFOLIO_ITEMS, 'All').length, 6);
  const beauty = filterPortfolioItems(PORTFOLIO_ITEMS, 'Beauty & Salons');
  assert.ok(beauty.length > 0);
  assert.ok(beauty.every((item) => item.category === 'Beauty & Salons'));
  const search = filterPortfolioItems(PORTFOLIO_ITEMS, 'Search & Growth');
  assert.ok(search.length > 0);
  assert.ok(search.every((item) => item.category === 'Search & Growth'));
});
