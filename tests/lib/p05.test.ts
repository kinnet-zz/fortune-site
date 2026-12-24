import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import sitemap from '../../app/sitemap';

// Metadata is exercised directly; client UI imports are outside this test's scope.
vi.mock('@/components/IdolClient', () => ({ default: () => null }));
vi.mock('@/components/InfoSections', () => ({ IdolAgencyInfo: () => null }));
import { generateMetadata } from '../../app/idol/page';

function luminance(hex: string): number {
  const channels = hex.slice(1).match(/../g)!.map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(a: string, b: string): number {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

describe('P0-5 suspended idol SEO', () => {
  it('keeps 83 sitemap URLs and excludes the live noindex idol and leaderboard', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(83);
    expect(new Set(urls).size).toBe(83);
    expect(urls).not.toContain('https://starfate.day/idol');
    expect(urls).not.toContain('https://starfate.day/number-game/leaderboard');
  });

  it.each(['ko', 'en'] as const)('returns paused, noindex metadata with consistent social and canonical fields (%s)', async (lang) => {
    const metadata = await generateMetadata({ searchParams: Promise.resolve({ lang }) });
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.title).toBe(lang === 'ko'
      ? 'K-Pop 소속사 테스트 일시 중단 안내 | StarFate'
      : 'K-Pop Agency Test Temporarily Paused | StarFate');
    expect(metadata.description).toContain(lang === 'ko' ? '2026년 12월 24일' : 'December 24, 2026');
    expect(metadata.description).toContain(lang === 'ko' ? '개인정보 보호 기준 정비' : 'privacy safeguards');
    expect(metadata.description).toContain(lang === 'ko' ? '현재 사진을 수집하지 않습니다' : 'not currently collecting photos');
    expect(`${metadata.title} ${metadata.description}`).not.toMatch(/나는 어느 소속사 스타일|Which K-Pop Agency Fits Your Face/);
    expect(metadata.openGraph).toMatchObject({ title: metadata.title, description: metadata.description, type: 'website', siteName: 'StarFate' });
    expect(metadata.twitter).toMatchObject({ title: metadata.title, description: metadata.description, card: 'summary_large_image' });
    const canonical = `https://starfate.day/idol${lang === 'en' ? '?lang=en' : ''}`;
    expect(metadata.openGraph).toMatchObject({ url: canonical, images: [expect.objectContaining({ url: 'https://starfate.day/og-image.png', alt: metadata.title })] });
    expect(metadata.alternates).toEqual({ canonical, languages: { ko: 'https://starfate.day/idol', en: 'https://starfate.day/idol?lang=en' } });
  });

  it('defaults to Korean paused metadata', async () => {
    expect(await generateMetadata({ searchParams: Promise.resolve({}) }))
      .toEqual(await generateMetadata({ searchParams: Promise.resolve({ lang: 'ko' }) }));
  });
});

describe('P0-5 leaderboard button contrast', () => {
  const source = readFileSync(fileURLToPath(new URL('../../components/LeaderboardClient.tsx', import.meta.url)), 'utf8');
  const buttons = Array.from(source.matchAll(/<Link\b[\s\S]*?<\/Link>/g))
    .map((match) => match[0])
    .filter((block) => block.includes('linear-gradient(135deg, #f4f8fd, #c9d8ea)'));

  it('targets exactly the two game CTAs without changing their labels or destinations', () => {
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toContain('{t.startGame}');
    expect(buttons[1]).toContain('{t.challenge}');
    for (const button of buttons) expect(button).toContain('href="/number-game"');
    expect(source).toContain('text-2xl font-bold text-[#f2f0ea]');
  });

  it.each([0, 1])('keeps gradient CTA %i text at WCAG AA contrast against both endpoints', (index) => {
    const color = buttons[index]?.match(/\btext-\[(#[0-9a-f]{6})\]/i)?.[1];
    expect(color).toBe('#101620');
    for (const background of ['#f4f8fd', '#c9d8ea']) {
      expect(contrast(color!, background)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
