import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({ lang: 'ko' as 'ko' | 'en' | 'zh' | 'ja' }));

vi.mock('@/lib/useLang', () => ({ useLang: () => ({ lang: state.lang, setLang: vi.fn() }) }));
vi.mock('next/link', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ href, children, ...rest }: { href: string; children?: React.ReactNode }) =>
      ReactModule.createElement('a', { href, ...rest }, children),
  };
});

import sitemap from '../../app/sitemap';
import {
  ARTICLE_RELATED,
  GUIDE_RELATED,
  TOOL_RELATED,
  AUX_RELATED,
  zodiacRelated,
  animalRelated,
  type RelatedLink,
} from '@/lib/internal-links';
import { contentSlugs } from '@/lib/blog-content';
import { GUIDES } from '@/lib/guide-data';
import { DAILY_ZODIACS } from '@/lib/dailyHoroscope';
import { INFO_COPY } from '@/lib/info-copy';
import { VALID_LANGS, t, type Lang } from '@/lib/i18n';
import { LeaderboardInfo, ZodiacMemoryInfo, TarotInfo, PastLifeInfo, NumerologyInfo, IdolAgencyInfo } from '@/components/InfoSections';
import ContactPage from '../../app/contact/page';
import TermsPage from '../../app/terms/page';
import PrivacyPage from '../../app/privacy/page';

// tsconfig uses `jsx: preserve`; Vitest's classic JSX transform expects a global React.
(globalThis as unknown as { React: typeof React }).React = React;

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
const SIGNS = DAILY_ZODIACS.map((zodiac) => zodiac.slug);

// Every URL a reader can legitimately reach: the sitemap pages plus the
// noindexed leaderboard and suspended idol notice that stay live.
const KNOWN_PATHS = new Set([
  ...sitemap().map((entry) => new URL(entry.url).pathname),
  '/number-game/leaderboard',
  '/idol', // P0-5: noindex excludes search indexing, not live internal-link access.
]);

function assertResolvable(links: RelatedLink[], where: string, selfPath?: string) {
  expect(links.length, `${where} has no contextual links`).toBeGreaterThanOrEqual(2);
  const hrefs = links.map((link) => link.href);
  expect(new Set(hrefs).size, `${where} repeats a link`).toBe(hrefs.length);
  for (const link of links) {
    const path = link.href.split('#')[0].split('?')[0];
    expect(KNOWN_PATHS.has(path), `${where}: ${link.href} is not a real page`).toBe(true);
    if (selfPath) expect(path, `${where} links to itself`).not.toBe(selfPath);
    for (const lang of VALID_LANGS) {
      expect(link.label[lang]?.trim().length ?? 0, `${where}: ${link.href} ${lang} label`).toBeGreaterThan(0);
    }
  }
}

describe('P0-4 contextual internal links', () => {
  it('maps every blog article to resolvable pages that fit the topic', () => {
    for (const slug of contentSlugs()) {
      assertResolvable(ARTICLE_RELATED[slug] ?? [], `article ${slug}`, `/blog/${slug}`);
    }
    expect(Object.keys(ARTICLE_RELATED).sort()).toEqual([...contentSlugs()].sort());
  });

  it('maps every guide to a matching tool, article or sign hub', () => {
    for (const guide of GUIDES) {
      assertResolvable(GUIDE_RELATED[guide.slug] ?? [], `guide ${guide.slug}`, `/guide/${guide.slug}`);
    }
  });

  it('gives every sign page and animal page its own related links', () => {
    for (const slug of SIGNS) {
      const links = zodiacRelated(slug, { ko: '별자리', en: 'Sign', ja: '星座', zh: '星座' });
      assertResolvable(links, `zodiac ${slug}`, `/zodiac/${slug}`);
      expect(links[0].href, `zodiac ${slug} should lead with its own daily horoscope`).toBe(`/blog/daily/${slug}`);
    }
    for (const slug of ANIMALS) {
      assertResolvable(animalRelated(slug, { ko: '띠', en: 'Sign', ja: '干支', zh: '生肖' }), `animal ${slug}`, `/chinese-zodiac/${slug}`);
    }
  });

  it('keeps sign and animal link labels distinct across each group (P0-3 dedup)', () => {
    const namesAt = (getter: (lang: Lang) => string[], index: number): Record<Lang, string> => ({
      ko: getter('ko')[index],
      en: getter('en')[index],
      ja: getter('ja')[index],
      zh: getter('zh')[index],
    });
    for (const lang of VALID_LANGS) {
      const signPages = SIGNS.map((slug, index) =>
        zodiacRelated(slug, namesAt((l) => t(l).zodiacSigns, index)).map((link) => link.label[lang]),
      );
      const animalPages = ANIMALS.map((slug, index) =>
        animalRelated(slug, namesAt((l) => t(l).chineseZodiacAnimals, index)).map((link) => link.label[lang]),
      );
      for (const labels of [signPages, animalPages]) {
        const counts = new Map<string, number>();
        for (const page of labels) for (const label of Array.from(new Set(page))) counts.set(label, (counts.get(label) ?? 0) + 1);
        expect(Array.from(counts.values()).every((count) => count === 1), `${lang} repeated link label in a sign group`).toBe(true);
      }
    }
  });

  it('connects the tool pages and the auxiliary pages to their neighbours', () => {
    assertResolvable(TOOL_RELATED.cardDraw, 'card-draw', '/card-draw');
    assertResolvable(TOOL_RELATED.pastLife, 'past-life', '/past-life');
    assertResolvable(TOOL_RELATED.numberGame, 'number-game', '/number-game');
    assertResolvable(TOOL_RELATED.zodiacMemory, 'zodiac-memory', '/zodiac-memory');
    assertResolvable(TOOL_RELATED.idol, 'idol', '/idol');
    assertResolvable(AUX_RELATED.privacy, 'privacy', '/privacy');
    assertResolvable(AUX_RELATED.terms, 'terms', '/terms');
    assertResolvable(AUX_RELATED.contact, 'contact', '/contact');
    assertResolvable(AUX_RELATED.about, 'about', '/about');
    // The pages that had no in-body inbound link before P0-4 now have one.
    expect(TOOL_RELATED.zodiacMemory.map((l) => l.href)).toContain('/zodiac');
    expect(AUX_RELATED.privacy.map((l) => l.href)).toContain('/terms');
    expect(AUX_RELATED.terms.map((l) => l.href)).toContain('/privacy');
    expect(AUX_RELATED.contact.map((l) => l.href)).toContain('/privacy');
  });
});

describe('P0-4 thin and auxiliary pages', () => {
  it('keeps the leaderboard reachable but noindexed and out of the sitemap', () => {
    const source = readFileSync(join(ROOT, 'app', 'number-game', 'leaderboard', 'page.tsx'), 'utf8');
    expect(source).toMatch(/robots:\s*\{\s*index:\s*false,\s*follow:\s*true\s*\}/);
    expect(source).toContain('LeaderboardInfo');
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths).not.toContain('/number-game/leaderboard');
    expect(paths).toContain('/number-game');
    expect(paths).toContain('/zodiac-memory');
    const memoryPage = readFileSync(join(ROOT, 'app', 'zodiac-memory', 'page.tsx'), 'utf8');
    expect(memoryPage).toContain('ZodiacMemoryInfo');
  });

  it('documents the leaderboard and the zodiac memory game in every language', () => {
    for (const lang of VALID_LANGS) {
      const leaderboard = INFO_COPY[lang].leaderboard;
      expect(leaderboard.title.length, `${lang} leaderboard title`).toBeGreaterThan(5);
      expect(leaderboard.paragraphs.length, `${lang} leaderboard paragraphs`).toBeGreaterThanOrEqual(2);
      expect(leaderboard.how.length, `${lang} leaderboard rules`).toBeGreaterThanOrEqual(3);
      expect(leaderboard.cta.length, `${lang} leaderboard cta`).toBeGreaterThan(3);
      const memory = INFO_COPY[lang].zodiacMemory;
      expect(memory.paragraphs.length, `${lang} memory paragraphs`).toBeGreaterThanOrEqual(2);
      expect(memory.levels, `${lang} memory levels`).toHaveLength(7);
      expect(memory.tips.length, `${lang} memory tips`).toBeGreaterThanOrEqual(3);
    }
    // Facts on the page must mirror the game code (7 levels, last one 12 pairs / 60s).
    expect(INFO_COPY.ko.zodiacMemory.levels[6]).toContain('12쌍');
    expect(INFO_COPY.ko.zodiacMemory.levels[6]).toContain('60초');
    expect(INFO_COPY.ko.zodiacMemory.scoreParagraph).toContain('5초');
  });

  it('renders the new sections with working internal links', () => {
    state.lang = 'ko';
    const leaderboard = renderToStaticMarkup(React.createElement(LeaderboardInfo));
    expect(leaderboard).toContain('href="/number-game"');
    expect(leaderboard).toContain('href="/guide/numerology"');
    const memory = renderToStaticMarkup(React.createElement(ZodiacMemoryInfo));
    expect(memory).toContain('href="/zodiac"');
    expect(memory).toContain('Lv.7');

    for (const [name, Component, href] of [
      ['card-draw', TarotInfo, '/guide/tarot-guide'],
      ['past-life', PastLifeInfo, '/guide/past-life-culture'],
      ['number-game', NumerologyInfo, '/guide/numerology'],
      ['idol', IdolAgencyInfo, '/zodiac'],
    ] as const) {
      const html = renderToStaticMarkup(React.createElement(Component));
      expect(html, `${name} related links`).toContain(`href="${href}"`);
    }

    expect(renderToStaticMarkup(React.createElement(ContactPage))).toContain('href="/privacy"');
    const terms = renderToStaticMarkup(React.createElement(TermsPage));
    expect(terms).toContain('href="/privacy"');
    expect(terms).toContain('href="/contact"');
    expect(terms).toContain('2026년 12월 25일');
    const privacy = renderToStaticMarkup(React.createElement(PrivacyPage));
    expect(privacy).toContain('href="/terms"');
    expect(privacy).toContain('href="/contact"');
    state.lang = 'ko';
  });
});
