import { describe, expect, it } from 'vitest';
import { DAILY_PRACTICE, ZODIAC_DEEP } from '@/lib/zodiac-deep';
import { DAILY_ZODIACS, type DailyZodiacSlug } from '@/lib/dailyHoroscope';
import { SITE_COPY } from '@/lib/site-copy';

// The AdSense review flagged starfate.day for low-value content. The sign pages
// already carried a personality summary; these editorial layers add the practical
// part (daily timing, repeated habits, conversation) that a reader cannot get from
// any other sign page. The tests keep a sign from shipping with an empty section.

const SLUGS = DAILY_ZODIACS.map((zodiac) => zodiac.slug);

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

describe('zodiac deep content', () => {
  it('covers every sign in both layers with no missing page', () => {
    expect(Object.keys(ZODIAC_DEEP).sort()).toEqual([...SLUGS].sort());
    expect(Object.keys(DAILY_PRACTICE).sort()).toEqual([...SLUGS].sort());
  });

  it('gives every /zodiac page two deep sections and four FAQ entries', () => {
    for (const slug of SLUGS) {
      const deep = ZODIAC_DEEP[slug as DailyZodiacSlug];
      expect(deep.sections.length, `${slug} sections`).toBeGreaterThanOrEqual(2);
      expect(deep.faq.length, `${slug} faq`).toBeGreaterThanOrEqual(4);
      expect(charCount(deep), `${slug} is too thin`).toBeGreaterThan(800);
      for (const section of deep.sections) {
        expect(section.title.length, `${slug} section title`).toBeGreaterThan(8);
        expect(section.paragraphs.length, `${slug} ${section.title}`).toBeGreaterThanOrEqual(1);
        for (const paragraph of section.paragraphs) {
          expect(paragraph.length, `${slug} ${section.title} paragraph`).toBeGreaterThan(60);
        }
      }
      for (const item of deep.faq) {
        expect(item.a.length, `${slug} answer: ${item.q}`).toBeGreaterThan(30);
      }
    }
  });

  it('gives every /blog/daily page a practical guide and a FAQ', () => {
    for (const slug of SLUGS) {
      const practice = DAILY_PRACTICE[slug as DailyZodiacSlug];
      expect(practice.sections.length, `${slug} sections`).toBeGreaterThanOrEqual(3);
      expect(practice.faq.length, `${slug} faq`).toBeGreaterThanOrEqual(3);
      expect(charCount(practice), `${slug} is too thin`).toBeGreaterThan(800);
      for (const item of practice.faq) {
        expect(item.a.length, `${slug} answer: ${item.q}`).toBeGreaterThan(30);
      }
    }
  });

  it('writes different body copy for every sign', () => {
    for (const layer of [ZODIAC_DEEP, DAILY_PRACTICE]) {
      const paragraphs = SLUGS.flatMap((slug) =>
        layer[slug as DailyZodiacSlug].sections.flatMap((section) => section.paragraphs),
      );
      expect(new Set(paragraphs).size, 'duplicate paragraph between signs').toBe(paragraphs.length);
    }
  });
});

describe('operator disclosure', () => {
  it('states advertising, AI use and correction policy in every language', () => {
    for (const [lang, copy] of Object.entries(SITE_COPY)) {
      expect(copy.about.adsTitle.length, `${lang} adsTitle`).toBeGreaterThan(0);
      expect(copy.about.adsBody, `${lang} adsBody`).toContain('AdSense');
      expect(copy.about.processSteps.length, `${lang} processSteps`).toBeGreaterThanOrEqual(4);
      expect(copy.about.aiBody.length, `${lang} aiBody`).toBeGreaterThan(80);
      expect(copy.about.correctionBody, `${lang} correctionBody`).toContain('dhcho0607@gmail.com');
      expect(copy.adsDisclosure, `${lang} footer disclosure`).toContain('AdSense');
    }
  });
});
