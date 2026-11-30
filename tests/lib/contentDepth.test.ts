import { describe, expect, it } from 'vitest';
import sitemap from '../../app/sitemap';
import { CHINESE_ZODIAC_DEEP } from '@/lib/chinese-zodiac-deep';
import { GUIDES } from '@/lib/guide-data';
import { BLOG_CONTENT, contentSlugs } from '@/lib/blog-content';

// The AdSense review flagged starfate.day for low-value content: the animal-sign
// pages rendered around 1,000 characters and the six guides below 1,700. These
// tests keep the depth work from eroding again, and catch an article that is
// published but missing from the sitemap.

const ANIMALS = [
  'rat',
  'ox',
  'tiger',
  'rabbit',
  'dragon',
  'snake',
  'horse',
  'goat',
  'monkey',
  'rooster',
  'dog',
  'pig',
];

const NEW_GUIDE_ARTICLES = ['my-chinese-zodiac-sign', 'zodiac-sign-dates', 'saju-terms-guide'];

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === 'object') {
    Object.values(value as Record<string, unknown>).forEach((item) => collectStrings(item, out));
  }
  return out;
}

function charCount(value: unknown): number {
  return collectStrings(value).join('').length;
}

describe('thin content guard', () => {
  it('gives every animal sign a deep section set and an FAQ', () => {
    for (const slug of ANIMALS) {
      const deep = CHINESE_ZODIAC_DEEP[slug];
      expect(deep, `${slug} has no deep content`).toBeDefined();
      expect(deep.sections.length, `${slug} sections`).toBeGreaterThanOrEqual(4);
      expect(deep.faq.length, `${slug} faq`).toBeGreaterThanOrEqual(4);
      expect(charCount(deep), `${slug} is too thin`).toBeGreaterThan(1_300);
      for (const section of deep.sections) {
        expect(section.paragraphs.length, `${slug} ${section.title}`).toBeGreaterThanOrEqual(1);
      }
      for (const item of deep.faq) {
        expect(item.a.length, `${slug} answer: ${item.q}`).toBeGreaterThan(30);
      }
    }
    expect(Object.keys(CHINESE_ZODIAC_DEEP).sort()).toEqual([...ANIMALS].sort());
  });

  it('keeps every guide at five or more Korean sections', () => {
    for (const guide of GUIDES) {
      expect(guide.ko.sections.length, `${guide.slug} ko sections`).toBeGreaterThanOrEqual(5);
      expect(charCount(guide.ko), `${guide.slug} ko is too thin`).toBeGreaterThan(1_800);
    }
  });

  it('publishes every guide article with a Korean body over 2,500 characters', () => {
    for (const slug of NEW_GUIDE_ARTICLES) {
      const body = BLOG_CONTENT[slug];
      expect(body, `${slug} has no body`).toBeDefined();
      expect(charCount(body.ko), `${slug} Korean body`).toBeGreaterThan(2_500);
    }
  });

  it('lists every published article in the sitemap', () => {
    const urls = new Set(sitemap().map((entry) => entry.url));
    for (const slug of contentSlugs()) {
      expect(urls, `${slug} is missing from the sitemap`).toContain(`https://starfate.day/blog/${slug}`);
    }
  });
});
