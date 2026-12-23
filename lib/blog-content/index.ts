import type { BlogArticle } from '../blog-articles';
import { BLOG_ARTICLE_LEDGER } from '../content-ledger';
import { BLOG_ARTICLES, getBlogArticle } from '../blog-articles';
import type { BlogArticleContent } from './types';

import { whatIsAstrology, planetsAndSigns } from './astrology-intro';
import { howToReadDailyFortune, dailyHoroscopeHabit } from './fortune-habit';
import { zodiacCompatibilityGuide } from './zodiac-compatibility';
import { chineseVsWestern } from './chinese-vs-western';
import { zodiacCareerGuide, moonSignGuide } from './career-moon';
import { risingSignGuide, chineseZodiacCompatibility } from './rising-chinese-compat';
import { numerologyLuckyNumbers, zodiacBloodType } from './numerology-bloodtype';
import { zodiacMythsFacts, ophiuchus13th } from './myths-ophiuchus';
import { yearlyHoroscope2026, chineseZodiac2026 } from './yearly-2026';
import { barnumEffect } from './barnum';
import { morningFortuneRitual } from './morning-ritual';
import { twinStudy } from './twin-study';
import { saturnReturn, lunarCalendarRule } from './saturn-lunar';
import { ancientEgypt } from './ancient-egypt';
import { medievalArt, starNameEtymology } from './medieval-starnames';
import { islamicLegacy } from './islamic-legacy';
import { myChineseZodiacSign } from './zodiac-sign-check';
import { zodiacSignDates } from './zodiac-sign-dates';
import { sajuTermsGuide } from './saju-terms';

export type { BlogArticleContent } from './types';
export { ARTICLE_UI } from './types';

/** Full article bodies, keyed by URL slug, in every offered language. */
export const BLOG_CONTENT: Record<string, BlogArticleContent> = {
  'what-is-astrology': whatIsAstrology,
  'planets-and-zodiac-signs': planetsAndSigns,
  'zodiac-compatibility-guide': zodiacCompatibilityGuide,
  'chinese-vs-western-zodiac': chineseVsWestern,
  'how-to-read-daily-fortune': howToReadDailyFortune,
  'daily-horoscope-habit': dailyHoroscopeHabit,
  'zodiac-career-guide': zodiacCareerGuide,
  'moon-sign-guide': moonSignGuide,
  'rising-sign-guide': risingSignGuide,
  'chinese-zodiac-compatibility': chineseZodiacCompatibility,
  'numerology-lucky-numbers': numerologyLuckyNumbers,
  'zodiac-blood-type': zodiacBloodType,
  'zodiac-myths-facts': zodiacMythsFacts,
  'nasa-ophiuchus-13th-zodiac': ophiuchus13th,
  '2026-yearly-horoscope': yearlyHoroscope2026,
  'chinese-zodiac-2026': chineseZodiac2026,
  'barnum-effect-astrology': barnumEffect,
  'morning-fortune-ritual': morningFortuneRitual,
  'twin-study-astrology': twinStudy,
  'saturn-return-psychology': saturnReturn,
  'lunar-calendar-rule': lunarCalendarRule,
  'ancient-egypt-astronomy': ancientEgypt,
  'zodiac-in-medieval-art': medievalArt,
  'star-name-etymology': starNameEtymology,
  'islamic-astronomy-legacy': islamicLegacy,
  'my-chinese-zodiac-sign': myChineseZodiacSign,
  'zodiac-sign-dates': zodiacSignDates,
  'saju-terms-guide': sajuTermsGuide,
};

// Articles that are published and in the sitemap but kept out of the /blog
// index, so the index stays at the 24 featured guides.
export const EXTRA_ARTICLES: Record<string, BlogArticle> = {
  'daily-horoscope-habit': {
    slug: 'daily-horoscope-habit',
    date: BLOG_ARTICLE_LEDGER['daily-horoscope-habit'].publishedAt,
    updatedAt: BLOG_ARTICLE_LEDGER['daily-horoscope-habit'].updatedAt,
    minutes: 10,
    emoji: '🌤️',
    title: {
      ko: '가상 사례로 살펴보는 매일 운세 확인 — 습관이 된 운세의 심리학',
      en: 'A hypothetical four-year horoscope habit — an illustrative look at daily readings',
      zh: '以虚构案例探讨每日运势习惯的心理与局限',
      ja: '仮想事例で考える毎日の運勢チェック — 習慣と占いの心理学',
    },
    description: {
      ko: '틀린 예측도 기록해 돌아보는 가상 사례를 통해, 운세 습관의 심리와 예측의 한계를 살펴봅니다.',
      en: 'An explicitly hypothetical four-year daily horoscope habit illustrates how a reading can prompt reflection without being treated as a factual prediction.',
      zh: '以下内容是虚构案例，不是作者的亲身经历。通过记录命中与未命中的预测，探讨每日查看运势的心理与预测的局限。',
      ja: '外れた予測の記録も含む仮想事例から、運勢習慣の心理と予測の限界を考えます。',
    },
    category: {
      ko: '운세 습관',
      en: 'Fortune habits',
      zh: '运势习惯',
      ja: '運勢の習慣',
    },
  },
};

export function getArticle(slug: string): BlogArticle | undefined {
  return getBlogArticle(slug) ?? EXTRA_ARTICLES[slug];
}

export function getArticleContent(slug: string): BlogArticleContent | undefined {
  return BLOG_CONTENT[slug];
}

export function relatedArticles(slug: string): BlogArticle[] {
  const content = BLOG_CONTENT[slug];
  if (!content?.related) return [];
  return content.related
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((article): article is BlogArticle => Boolean(article));
}

/** Slugs in reading order, used by the completeness test. */
export function contentSlugs(): string[] {
  return [...BLOG_ARTICLES.map((a) => a.slug), ...Object.keys(EXTRA_ARTICLES)];
}
