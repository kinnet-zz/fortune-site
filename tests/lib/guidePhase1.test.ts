import { describe, expect, it } from 'vitest';
import { GUIDES } from '../../lib/guide-data';

describe('Japanese guide information parity', () => {
  it('distinguishes birth-date life path from name-based expression numbers in both languages', () => {
    const guide = GUIDES.find((g) => g.slug === 'numerology')!;
    expect(JSON.stringify(guide.ko)).not.toContain('둘 다 생년월일');
    expect(JSON.stringify(guide.ja)).not.toContain('どちらも生年月日');
  });
  it('does not present unsourced compatibility percentages or attributed quotations as measurements', () => {
    const compatibility = GUIDES.find((g) => g.slug === 'zodiac-compatibility')!;
    const history = GUIDES.find((g) => g.slug === 'horoscope-history')!;
    for (const lang of ['ko','en','ja'] as const) {
      expect(JSON.stringify(compatibility[lang])).not.toMatch(/\d+%/);
      expect(JSON.stringify(history[lang])).not.toMatch(/수백만|millions|数百万人/);
    }
  });

  it('matches each Korean section and item in order with meaningful Japanese copy', () => {
    for (const guide of GUIDES.filter(({ slug }) => ['zodiac-compatibility', 'horoscope-history', 'tarot-guide', 'numerology', 'past-life-culture', 'fortune-tips'].includes(slug))) {
      expect(guide.ja.sections.length, guide.slug).toBe(guide.ko.sections.length);
      expect(JSON.stringify(guide.ja)).not.toMatch(/[가-힣]/);
      for (let si = 0; si < guide.ko.sections.length; si++) {
        const ko = guide.ko.sections[si];
        const ja = guide.ja.sections[si];
        if (ko.body.trim()) expect(ja.body, `${guide.slug} section ${si} body`).toBeTruthy();
        expect(ja.items?.length ?? 0, `${guide.slug} section ${si} items`).toBe(ko.items?.length ?? 0);
        expect(ja.h2).toBeTruthy();
        for (let ii = 0; ii < (ko.items?.length ?? 0); ii++) {
          expect(ja.items?.[ii].desc, `${guide.slug} section ${si} item ${ii}`).toBeTruthy();
        }
      }
    }
  });
});

describe('accessible guide diagrams', () => {
  it('provides localized unique captions and complete table rows for every guide', async () => {
    const { guideDiagramData } = await import('../../lib/guide-diagrams');
    expect(Object.keys(guideDiagramData).sort()).toEqual(['fortune-tips', 'horoscope-history', 'numerology', 'past-life-culture', 'tarot-guide', 'zodiac-compatibility'].sort());
    for (const [slug, langs] of Object.entries(guideDiagramData)) {
      for (const lang of ['ko', 'en', 'ja'] as const) {
        expect(langs[lang].caption, `${slug} ${lang} caption`).toBeTruthy();
        expect(langs[lang].headers.length).toBeGreaterThan(1);
        expect(langs[lang].rows.length).toBeGreaterThan(0);
        expect(new Set(langs[lang].headers).size).toBe(langs[lang].headers.length);
      }
    }
  });
});
