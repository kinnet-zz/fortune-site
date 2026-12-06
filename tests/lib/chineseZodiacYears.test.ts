import { describe, expect, it } from 'vitest';
import { getChineseZodiacYears } from '../../lib/chinese-zodiac-years';

describe('calendar-year zodiac sequences', () => {
  it('maps anchor years to canonical animal slugs and advances from reference calendar year', () => {
    expect(getChineseZodiacYears('rat', new Date('2020-06-01T00:00:00Z'))).toMatchObject({
      years: '1924, 1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020', nextYear: 2032,
    });
    expect(getChineseZodiacYears('pig', new Date('2026-01-01T00:00:00Z')).nextYear).toBe(2031);
  });
  it('returns twelve-year sequences and the next matching year from the reference year', () => {
    for (const slug of ['rat','ox','tiger','rabbit','dragon','snake','horse','goat','monkey','rooster','dog','pig']) {
      const result = getChineseZodiacYears(slug, new Date('2026-12-06T00:00:00Z'));
      const years = result.years.split(', ').map(Number);
      expect(years).toHaveLength(9);
      expect(years.every((year, i) => i === 0 || year - years[i - 1] === 12)).toBe(true);
      expect(result.nextYear).toBeGreaterThan(2026);
      expect((result.nextYear - years[0]) % 12).toBe(0);
    }
  });
  it('uses the nearest future year even for dates before the anchor, consistently in KST', () => {
    expect(getChineseZodiacYears('pig', new Date('1900-06-01T00:00:00Z')).nextYear).toBe(1911);
    expect(getChineseZodiacYears('rat', new Date('2031-12-31T16:00:00Z')).nextYear).toBe(2044);
    expect(() => getChineseZodiacYears('toString', new Date())).toThrow();
  });

  it('rejects unknown slugs and invalid reference dates', () => {
    expect(() => getChineseZodiacYears('not-an-animal', new Date('2026-01-01'))).toThrow();
    expect(() => getChineseZodiacYears('rat', new Date('invalid'))).toThrow();
  });
});
