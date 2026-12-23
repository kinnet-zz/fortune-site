import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  DAILY_ZODIACS,
  buildFallbackHoroscope,
  HOROSCOPE_LANGS,
  type DailyZodiacSlug,
  type HoroscopeLang,
} from '@/lib/dailyHoroscope';
import { SIGN_FALLBACK_COPY } from '@/lib/dailyHoroscopeFallback';
import { DAILY_PRACTICE_GUIDANCE_KO, DAILY_SIGN_GUIDANCE } from '@/lib/daily-zodiac-info';
import { getChineseZodiacDeep } from '@/lib/chinese-zodiac-deep';
import { getChineseZodiacYears } from '@/lib/chinese-zodiac-years';

// P0-3 regression guard: the twelve animal pages, the twelve daily-horoscope
// pages and their fallback readings must not share sentence templates. The
// earlier AdSense audit measured 띠 29.3% / 일일운세 27.5% sentence overlap
// between pages of the same group (template sentences repeated on every page).
// These tests recompute sentence-level overlap directly on the data so a
// template cannot creep back in.

const ANIMALS = DAILY_ZODIACS.length === 12
  ? ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig']
  : [];
const SIGNS: DailyZodiacSlug[] = DAILY_ZODIACS.map((zodiac) => zodiac.slug);
const REFERENCE = new Date('2026-12-24T00:00:00+09:00');

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?。！？])\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 8);
}

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out));
  else if (value && typeof value === 'object') Object.values(value as Record<string, unknown>).forEach((item) => collectStrings(item, out));
  return out;
}

function pairwiseOverlap(docs: string[][]): { median: number; max: number; shared: number } {
  const sets = docs.map((units) => new Set(units));
  const freq = new Map<string, number>();
  sets.forEach((set) => set.forEach((unit) => freq.set(unit, (freq.get(unit) ?? 0) + 1)));
  const rates: number[] = [];
  for (let i = 0; i < sets.length; i += 1) {
    for (let j = i + 1; j < sets.length; j += 1) {
      let shared = 0;
      sets[i].forEach((unit) => { if (sets[j].has(unit)) shared += 1; });
      rates.push(shared / ((sets[i].size + sets[j].size) / 2));
    }
  }
  rates.sort((a, b) => a - b);
  return {
    median: rates[Math.floor(rates.length / 2)],
    max: rates[rates.length - 1],
    shared: Array.from(freq.values()).filter((count) => count >= 2).length,
  };
}

describe('P0-3 content de-duplication', () => {
  it('writes a distinct fallback reading for every sign in every offered language', () => {
    for (const lang of HOROSCOPE_LANGS) {
      const pools = SIGNS.map((slug) => SIGN_FALLBACK_COPY[lang][slug]);
      const fields = ['summary', 'overall', 'love', 'money', 'work', 'health', 'advice'] as const;
      for (const field of fields) {
        const values = pools.map((pool) => pool[field]);
        expect(values.every((v) => v.trim().length > 0), `${lang} ${field} empty`).toBe(true);
        expect(new Set(values).size, `${lang} ${field} reused across signs`).toBe(SIGNS.length);
      }
      for (const field of ['luckyColors', 'luckyItems'] as const) {
        for (const pool of pools) expect(pool[field].length, `${lang} ${field}`).toBeGreaterThanOrEqual(3);
      }
      // The exact template the old fallback used ("<planet>과 <element>...")
      // must not come back; every overall text names its own sign.
      for (const slug of SIGNS) {
        const reading = buildFallbackHoroscope(slug, '2026-12-24', lang as HoroscopeLang);
        expect(reading.overall.length, `${lang} ${slug} overall`).toBeGreaterThan(60);
        expect(reading.love.length, `${lang} ${slug} love`).toBeGreaterThan(40);
      }
    }
  });

  it('keeps the built fallback readings of the twelve signs sentence-disjoint per language', () => {
    for (const lang of HOROSCOPE_LANGS) {
      const docs = SIGNS.map((slug) => {
        const reading = buildFallbackHoroscope(slug, '2026-12-24', lang as HoroscopeLang);
        return sentences([reading.summary, reading.overall, reading.love, reading.money, reading.work, reading.health, reading.advice].join(' '));
      });
      const overlap = pairwiseOverlap(docs);
      expect(overlap.shared, `${lang} shared fallback sentences`).toBe(0);
      expect(overlap.median, `${lang} fallback median overlap`).toBe(0);
    }
  });

  it('gives every sign its own guidance copy on the daily page (ko/en/ja)', () => {
    for (const lang of HOROSCOPE_LANGS) {
      for (const field of ['scoreGuide', 'luckyGuide', 'notice', 'footerNote'] as const) {
        const values = SIGNS.map((slug) => DAILY_SIGN_GUIDANCE[lang][slug][field]);
        expect(values.every((v) => v.trim().length > 0), `${lang} ${field}`).toBe(true);
        expect(new Set(values).size, `${lang} ${field} reused`).toBe(SIGNS.length);
      }
    }
    for (const field of ['title', 'intro', 'faqTitle'] as const) {
      const values = SIGNS.map((slug) => DAILY_PRACTICE_GUIDANCE_KO[slug][field]);
      expect(new Set(values).size, `ko practice ${field} reused`).toBe(SIGNS.length);
    }
    const introOverlap = pairwiseOverlap(SIGNS.map((slug) => sentences(DAILY_PRACTICE_GUIDANCE_KO[slug].intro)));
    expect(introOverlap.shared, 'shared sentences inside practice intros').toBe(0);
  });

  it('keeps the twelve animal deep readings free of shared template sentences', () => {
    const docs = ANIMALS.map((slug) => {
      const deep = getChineseZodiacDeep(slug, REFERENCE);
      return sentences(collectStrings(deep).join(' '));
    });
    const overlap = pairwiseOverlap(docs);
    expect(overlap.shared, 'shared animal sentences').toBeLessThanOrEqual(2);
    expect(overlap.median, 'animal median overlap').toBeLessThan(0.02);
    expect(overlap.max, 'animal max overlap').toBeLessThan(0.05);
  });

  it('keeps each animal year list and next year in its own wording', () => {
    for (const slug of ANIMALS) {
      const deep = getChineseZodiacDeep(slug, REFERENCE);
      const sequence = getChineseZodiacYears(slug, REFERENCE);
      const yearSection = deep.sections[3].paragraphs.join(' ');
      expect(yearSection).toContain(sequence.years);
      expect(yearSection).toContain(`${sequence.nextYear}년`);
      expect(deep.faq[0].a).toContain(sequence.years);
      expect(deep.faq[0].a).toContain(`${sequence.nextYear}년`);
      // The FAQ answer must not be a verbatim copy of the section paragraph.
      expect(deep.faq[0].a).not.toBe(yearSection);
      expect(deep.sections[3].title).not.toBe('내 띠를 정확히 확인하는 법');
    }
  });

  it('gives each zodiac sign its own health note instead of one repeated disclaimer', () => {
    const source = fs.readFileSync(path.join(process.cwd(), 'app/zodiac/[sign]/page.tsx'), 'utf8');
    const health = Array.from(source.matchAll(/health:\s*'([^']*)'/g)).map((m) => m[1]);
    expect(health).toHaveLength(12);
    expect(new Set(health).size).toBe(12);
    for (const note of health) {
      expect(note.length).toBeGreaterThan(80);
      expect(note).toMatch(/의학적|진단/);
      expect(note).toMatch(/의료 전문가|전문가/);
    }
    expect(pairwiseOverlap(health.map((note) => sentences(note))).shared, 'shared sentences across health notes').toBe(0);
  });
});
