import { describe, it, expect } from 'vitest';
import { getChineseZodiacYears } from '@/lib/chinese-zodiac-years';
import { CHINESE_ZODIAC_DEEP, getChineseZodiacDeep } from '@/lib/chinese-zodiac-deep';

describe('reference-date animal editorial data', () => {
  it('uses exactly the helper sequence in every deep year section and FAQ', () => {
    const date = new Date('2026-12-06T00:00:00+09:00');
    for (const slug of Object.keys(CHINESE_ZODIAC_DEEP)) {
      const years = getChineseZodiacYears(slug, date);
      const deep = getChineseZodiacDeep(slug, date);
      expect(deep.sections[3].paragraphs.join(' ')).toContain(years.years);
      expect(deep.sections[3].paragraphs.join(' ')).toContain(`${years.nextYear}년`);
      expect(deep.faq[0].a).toContain(years.years);
      expect(deep.faq[0].a).toContain(`${years.nextYear}년`);
      expect(JSON.stringify(deep)).not.toContain('30분부터');
    }
    expect(getChineseZodiacDeep('pig', date).faq[0].a).toContain('2031년');
    expect(getChineseZodiacDeep('pig', date).faq[0].a).not.toContain('2043년');
  });
  it('only enriches the four approved animals with sourced boundary tables', () => {
    for (const slug of Object.keys(CHINESE_ZODIAC_DEEP)) {
      const deep = getChineseZodiacDeep(slug, new Date('2026-12-06'));
      if (['monkey','rooster','dog','pig'].includes(slug)) {
        expect(deep.boundaryTable?.rows.length).toBeGreaterThanOrEqual(3);
        expect(deep.boundaryTable?.source).toMatch(/^https:\/\/www.hko.gov.hk\//);
        expect(deep.sections.length).toBeGreaterThan(4);
      } else expect(deep.boundaryTable).toBeUndefined();
    }
  });
});
