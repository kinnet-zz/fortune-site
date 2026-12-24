import { describe, expect, it } from 'vitest';
import sitemap from '../../app/sitemap';
import { BLOG_ARTICLES, getBlogArticle } from '@/lib/blog-articles';
import { EXTRA_ARTICLES } from '@/lib/blog-content';
import {
  BLOG_ARTICLE_LEDGER,
  SIGN_CONTENT_BASIS_DATE,
  dailyIssueInstant,
  dailyModifiedInstant,
  ledgerDateToSitemapDate,
} from '@/lib/content-ledger';
import { buildFallbackHoroscope, getTodayKST } from '@/lib/dailyHoroscope';

// P0-2 regression guard: every date a page or sitemap shows must come from the
// content ledger (git-backed dates). The old 2025-* blog dates had no source in
// the repository, and the sitemap carried a build-frozen lastmod on the 12
// daily pages (e.g. 2026-12-12T15:00:00.000Z).

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const REPO_FIRST_COMMIT = '2026-03-03';

describe('content date ledger', () => {
  it('records a git-backed publication and update date for all 28 articles', () => {
    const slugs = [...BLOG_ARTICLES.map((a) => a.slug), ...Object.keys(EXTRA_ARTICLES)];
    expect(slugs).toHaveLength(28);
    expect(Object.keys(BLOG_ARTICLE_LEDGER).sort()).toEqual([...slugs].sort());
    for (const slug of slugs) {
      const entry = BLOG_ARTICLE_LEDGER[slug];
      expect(entry.publishedAt, `${slug} publishedAt format`).toMatch(ISO_DATE);
      expect(entry.updatedAt, `${slug} updatedAt format`).toMatch(ISO_DATE);
      expect(entry.publishedAt >= REPO_FIRST_COMMIT, `${slug} published before repo start`).toBe(true);
      expect(entry.updatedAt >= entry.publishedAt, `${slug} updated before published`).toBe(true);
      expect(entry.publishedCommit, `${slug} publishedCommit`).toMatch(/^[0-9a-f]{7,}$/);
      expect(entry.updatedCommit, `${slug} updatedCommit`).toMatch(/^[0-9a-f]{7,}$/);
      expect(entry.publishedAt.startsWith('2025-'), `${slug} still claims 2025`).toBe(false);
    }
  });

  it('surfaces the ledger dates on the article objects used by the page and JSON-LD', () => {
    for (const article of [...BLOG_ARTICLES, ...Object.values(EXTRA_ARTICLES)]) {
      const entry = BLOG_ARTICLE_LEDGER[article.slug];
      expect(article.date, `${article.slug} date`).toBe(entry.publishedAt);
      expect(article.updatedAt, `${article.slug} updatedAt`).toBe(entry.updatedAt);
      if (getBlogArticle(article.slug)) expect(getBlogArticle(article.slug)?.updatedAt).toBe(entry.updatedAt);
    }
  });

  it('agrees with the signed sign-page basis date', () => {
    expect(SIGN_CONTENT_BASIS_DATE).toMatch(ISO_DATE);
    expect(SIGN_CONTENT_BASIS_DATE >= REPO_FIRST_COMMIT).toBe(true);
  });
});

describe('sitemap lastmod honesty', () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));

  it('keeps 83 canonical URLs excluding the noindexed leaderboard and suspended idol', () => {
    expect(entries).toHaveLength(83);
    expect(new Set(entries.map((e) => e.url)).size).toBe(83);
    expect(entries.map((e) => e.url)).not.toContain('https://starfate.day/idol');
    // P0-4: the live leaderboard is served with noindex and kept out of the sitemap.
    expect(entries.map((e) => e.url)).not.toContain('https://starfate.day/number-game/leaderboard');
  });

  it('emits the ledger update date for every blog article', () => {
    for (const [slug, ledger] of Object.entries(BLOG_ARTICLE_LEDGER)) {
      const entry = byUrl.get(`https://starfate.day/blog/${slug}`);
      expect(entry, `${slug} missing from sitemap`).toBeDefined();
      expect(entry?.lastModified, `${slug} lastModified`).toBeInstanceOf(Date);
      expect(new Date(entry!.lastModified as Date).getTime()).toBe(ledgerDateToSitemapDate(ledger.updatedAt).getTime());
    }
  });

  it('no longer stamps a frozen lastmod on the 12 daily horoscope pages', () => {
    for (const entry of entries.filter((e) => e.url.startsWith('https://starfate.day/blog/daily/'))) {
      expect(entry.lastModified, `${entry.url} still has a frozen lastmod`).toBeUndefined();
      expect(entry.changeFrequency).toBe('daily');
    }
  });

  it('stamps the revised sign pages with the content basis date and leaves others undated', () => {
    const signEntries = entries.filter((e) => /\/zodiac\/[a-z]+$/.test(e.url) || /\/chinese-zodiac\/[a-z]+$/.test(e.url));
    expect(signEntries).toHaveLength(24);
    for (const entry of signEntries) {
      expect(new Date(entry.lastModified as Date).getTime()).toBe(ledgerDateToSitemapDate(SIGN_CONTENT_BASIS_DATE).getTime());
    }
    const undated = entries.filter((e) => !e.url.startsWith('https://starfate.day/blog/') && !signEntries.includes(e));
    for (const entry of undated) expect(entry.lastModified, `${entry.url} unexpected lastmod`).toBeUndefined();
  });
});

describe('daily horoscope date rule', () => {
  it('uses KST midnight for datePublished and never lets dateModified precede it', () => {
    expect(dailyIssueInstant('2026-12-24')).toBe('2026-12-24T00:00:00+09:00');
    expect(dailyModifiedInstant('2026-12-24', '2026-12-23T20:37:17.727Z')).toBe('2026-12-23T20:37:17.727Z');
    expect(dailyModifiedInstant('2026-12-24', '2026-12-23T14:30:00.000Z')).toBe('2026-12-24T00:00:00+09:00');
    expect(dailyModifiedInstant('2026-12-24', 'not-a-date')).toBe('2026-12-24T00:00:00+09:00');
    expect(dailyModifiedInstant('2026-12-24')).toBe('2026-12-24T00:00:00+09:00');
    expect(Date.parse(dailyModifiedInstant('2026-12-24', '2026-12-23T20:37:17.727Z')))
      .toBeGreaterThanOrEqual(Date.parse(dailyIssueInstant('2026-12-24')));
  });

  it('stamps the deterministic fallback with the issue instant, not the request time', () => {
    const reading = buildFallbackHoroscope('aries', '2026-12-24');
    expect(reading.generatedAt).toBe(new Date('2026-12-24T00:00:00+09:00').toISOString());
    expect(reading.generatedAt.slice(0, 10)).toBe('2026-12-23');
    expect(getTodayKST(new Date('2026-12-24T00:05:00+09:00'))).toBe('2026-12-24');
  });
});
