import { MetadataRoute } from 'next';
import { DAILY_ZODIACS } from '@/lib/dailyHoroscope';
import {
  BLOG_ARTICLE_LEDGER,
  SIGN_CONTENT_BASIS_DATE,
  ledgerDateToSitemapDate,
} from '@/lib/content-ledger';

const CHINESE_ZODIAC_SLUGS = [
  'rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake',
  'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig',
];

const BLOG_SLUGS = [
  'what-is-astrology',
  'zodiac-compatibility-guide',
  'chinese-vs-western-zodiac',
  'how-to-read-daily-fortune',
  'planets-and-zodiac-signs',
  'zodiac-career-guide',
  'moon-sign-guide',
  'rising-sign-guide',
  'chinese-zodiac-compatibility',
  'numerology-lucky-numbers',
  'zodiac-blood-type',
  'zodiac-myths-facts',
  'chinese-zodiac-2026',
  '2026-yearly-horoscope',
  'barnum-effect-astrology',
  'morning-fortune-ritual',
  'daily-horoscope-habit',
  'nasa-ophiuchus-13th-zodiac',
  'twin-study-astrology',
  'ancient-egypt-astronomy',
  'zodiac-in-medieval-art',
  'lunar-calendar-rule',
  'saturn-return-psychology',
  'star-name-etymology',
  'islamic-astronomy-legacy',
  'my-chinese-zodiac-sign',
  'zodiac-sign-dates',
  'saju-terms-guide',
];

const GUIDE_SLUGS = [
  'zodiac-compatibility',
  'horoscope-history',
  'tarot-guide',
  'numerology',
  'past-life-culture',
  'fortune-tips',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://starfate.day';
  // lastModified is only emitted where the content ledger records a real
  // modification date: the 28 blog articles (lib/content-ledger.ts)
  // and the 24 sign pages revised on 2026-12-24. The 12 daily readings change
  // every day after midnight KST, but a static sitemap would freeze the build
  // date on them (the old fixed 2026-12-12T15:00:00.000Z value), so they carry
  // changefreq=daily without a lastModified claim. Their Article JSON-LD does
  // carry the real datePublished/dateModified. Pages without a recorded date
  // omit lastModified entirely.

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/blog/daily`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/zodiac`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/chinese-zodiac`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/card-draw`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/past-life`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/number-game`, changeFrequency: 'monthly', priority: 0.6 },
    // P0-4: /number-game/leaderboard is a live ranking list with no standalone
    // search value; it is served with noindex and kept out of the sitemap.
    { url: `${baseUrl}/zodiac-memory`, changeFrequency: 'monthly', priority: 0.6 },
    // P0-5: /idol is temporarily suspended and noindexed; keep the URL live,
    // but exclude it from the sitemap while photo analysis is paused.
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const signLastModified = ledgerDateToSitemapDate(SIGN_CONTENT_BASIS_DATE);

  const blogPages: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => {
    const ledger = BLOG_ARTICLE_LEDGER[slug];
    return {
      url: `${baseUrl}/blog/${slug}`,
      ...(ledger ? { lastModified: ledgerDateToSitemapDate(ledger.updatedAt) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    };
  });

  const zodiacPages: MetadataRoute.Sitemap = DAILY_ZODIACS.map((zodiac) => ({
    url: `${baseUrl}/zodiac/${zodiac.slug}`,
    lastModified: signLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const dailyHoroscopePages: MetadataRoute.Sitemap = DAILY_ZODIACS.map((zodiac) => ({
    url: `${baseUrl}/blog/daily/${zodiac.slug}`,
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  const chineseZodiacPages: MetadataRoute.Sitemap = CHINESE_ZODIAC_SLUGS.map((slug) => ({
    url: `${baseUrl}/chinese-zodiac/${slug}`,
    lastModified: signLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const guidePages: MetadataRoute.Sitemap = GUIDE_SLUGS.map((slug) => ({
    url: `${baseUrl}/guide/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...dailyHoroscopePages,
    ...blogPages,
    ...zodiacPages,
    ...chineseZodiacPages,
    ...guidePages,
  ];
}
