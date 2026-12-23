import { SIGN_FALLBACK_COPY } from './dailyHoroscopeFallback';

// Languages that daily horoscopes are generated, cached and served in.
// `zh` dictionary data is kept elsewhere, but daily content is ko/en/ja only.
export const HOROSCOPE_LANGS = ['ko', 'en', 'ja'] as const;
export type HoroscopeLang = (typeof HOROSCOPE_LANGS)[number];
export const DEFAULT_HOROSCOPE_LANG: HoroscopeLang = 'ko';

export function isHoroscopeLang(value: unknown): value is HoroscopeLang {
  return typeof value === 'string' && (HOROSCOPE_LANGS as readonly string[]).includes(value);
}

/**
 * Resolves a requested daily-horoscope language. Retired languages (such as
 * `zh`) resolve to English and anything unknown to Korean, so a stale link or
 * cached client never asks for content that is not generated.
 */
export function normalizeHoroscopeLang(value: unknown): HoroscopeLang {
  if (isHoroscopeLang(value)) return value;
  if (typeof value === 'string' && value.toLowerCase().startsWith('zh')) return 'en';
  return DEFAULT_HOROSCOPE_LANG;
}

export type Localized = Record<HoroscopeLang, string>;

export const DAILY_ZODIACS = [
  { slug: 'aries', emoji: '♈', dateRange: '3/21~4/19', name: { ko: '양자리', en: 'Aries', ja: 'おひつじ座' }, element: { ko: '불', en: 'fire', ja: '火' }, planet: { ko: '화성', en: 'Mars', ja: '火星' } },
  { slug: 'taurus', emoji: '♉', dateRange: '4/20~5/20', name: { ko: '황소자리', en: 'Taurus', ja: 'おうし座' }, element: { ko: '흙', en: 'earth', ja: '地' }, planet: { ko: '금성', en: 'Venus', ja: '金星' } },
  { slug: 'gemini', emoji: '♊', dateRange: '5/21~6/21', name: { ko: '쌍둥이자리', en: 'Gemini', ja: 'ふたご座' }, element: { ko: '공기', en: 'air', ja: '風' }, planet: { ko: '수성', en: 'Mercury', ja: '水星' } },
  { slug: 'cancer', emoji: '♋', dateRange: '6/22~7/22', name: { ko: '게자리', en: 'Cancer', ja: 'かに座' }, element: { ko: '물', en: 'water', ja: '水' }, planet: { ko: '달', en: 'the Moon', ja: '月' } },
  { slug: 'leo', emoji: '♌', dateRange: '7/23~8/22', name: { ko: '사자자리', en: 'Leo', ja: 'しし座' }, element: { ko: '불', en: 'fire', ja: '火' }, planet: { ko: '태양', en: 'the Sun', ja: '太陽' } },
  { slug: 'virgo', emoji: '♍', dateRange: '8/23~9/22', name: { ko: '처녀자리', en: 'Virgo', ja: 'おとめ座' }, element: { ko: '흙', en: 'earth', ja: '地' }, planet: { ko: '수성', en: 'Mercury', ja: '水星' } },
  { slug: 'libra', emoji: '♎', dateRange: '9/23~10/23', name: { ko: '천칭자리', en: 'Libra', ja: 'てんびん座' }, element: { ko: '공기', en: 'air', ja: '風' }, planet: { ko: '금성', en: 'Venus', ja: '金星' } },
  { slug: 'scorpio', emoji: '♏', dateRange: '10/24~11/22', name: { ko: '전갈자리', en: 'Scorpio', ja: 'さそり座' }, element: { ko: '물', en: 'water', ja: '水' }, planet: { ko: '명왕성', en: 'Pluto', ja: '冥王星' } },
  { slug: 'sagittarius', emoji: '♐', dateRange: '11/23~12/21', name: { ko: '사수자리', en: 'Sagittarius', ja: 'いて座' }, element: { ko: '불', en: 'fire', ja: '火' }, planet: { ko: '목성', en: 'Jupiter', ja: '木星' } },
  { slug: 'capricorn', emoji: '♑', dateRange: '12/22~1/19', name: { ko: '염소자리', en: 'Capricorn', ja: 'やぎ座' }, element: { ko: '흙', en: 'earth', ja: '地' }, planet: { ko: '토성', en: 'Saturn', ja: '土星' } },
  { slug: 'aquarius', emoji: '♒', dateRange: '1/20~2/18', name: { ko: '물병자리', en: 'Aquarius', ja: 'みずがめ座' }, element: { ko: '공기', en: 'air', ja: '風' }, planet: { ko: '천왕성', en: 'Uranus', ja: '天王星' } },
  { slug: 'pisces', emoji: '♓', dateRange: '2/19~3/20', name: { ko: '물고기자리', en: 'Pisces', ja: 'うお座' }, element: { ko: '물', en: 'water', ja: '水' }, planet: { ko: '해왕성', en: 'Neptune', ja: '海王星' } },
] as const;

export type DailyZodiacSlug = (typeof DAILY_ZODIACS)[number]['slug'];

export interface DailyHoroscope {
  zodiac: DailyZodiacSlug;
  /** Korean name, kept so existing surfaces and cached records stay readable. */
  zodiacKo: string;
  /** Name in the language the record was generated for. */
  zodiacName: string;
  lang: HoroscopeLang;
  date: string;
  emoji: string;
  score: number;
  summary: string;
  overall: string;
  love: string;
  money: string;
  work: string;
  health: string;
  luckyColor: string;
  luckyNumber: number;
  luckyItem: string;
  advice: string;
  generatedAt: string;
}

export function getDailyZodiac(value: string) {
  return DAILY_ZODIACS.find((zodiac) => zodiac.slug === value);
}

export function zodiacName(slug: DailyZodiacSlug, lang: HoroscopeLang): string {
  const zodiac = getDailyZodiac(slug);
  return zodiac ? zodiac.name[lang] : slug;
}

export function getTodayKST(now = new Date()): string {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10);
}

export function isValidDailyDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function formatKoreanDate(dateString: string): string {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  return `${year}년 ${month}월 ${day}일 (${weekdays[date.getUTCDay()]}요일)`;
}

function hashText(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function buildFallbackHoroscope(
  zodiacSlug: DailyZodiacSlug,
  date: string,
  lang: HoroscopeLang = DEFAULT_HOROSCOPE_LANG,
): DailyHoroscope {
  const zodiac = getDailyZodiac(zodiacSlug);
  if (!zodiac) throw new Error('Invalid zodiac sign');

  const copy = SIGN_FALLBACK_COPY[lang][zodiacSlug];
  const seed = hashText(`${date}:${zodiacSlug}:${lang}`);
  const pick = <T,>(items: readonly T[], offset: number) => items[(seed + offset) % items.length];
  const name = zodiac.name[lang];

  return {
    zodiac: zodiacSlug,
    zodiacKo: zodiac.name.ko,
    zodiacName: name,
    lang,
    date,
    emoji: zodiac.emoji,
    score: 55 + (seed % 41),
    summary: copy.summary,
    overall: copy.overall,
    love: copy.love,
    money: copy.money,
    work: copy.work,
    health: copy.health,
    luckyColor: pick(copy.luckyColors, 5),
    luckyNumber: 1 + ((seed + 6) % 99),
    luckyItem: pick(copy.luckyItems, 7),
    advice: copy.advice,
    // Fallback text is derived from the issue date, so its modification
    // instant is the issue instant rather than the moment of each request.
    generatedAt: new Date(`${date}T00:00:00+09:00`).toISOString(),
  };
}

function cleanText(value: unknown, fallback: string, maxLength: number): string {
  if (typeof value !== 'string') return fallback;
  const chars = Array.from(value.trim());
  if (chars.length <= maxLength) return chars.join('') || fallback;
  // An over-long answer is cut at the last finished sentence, so a short sign
  // or a long English sentence never leaves the reader with half a word.
  const sliced = chars.slice(0, maxLength).join('');
  const lastStop = Math.max(
    sliced.lastIndexOf('. '),
    sliced.lastIndexOf('。'),
    sliced.lastIndexOf('! '),
    sliced.lastIndexOf('? '),
    sliced.lastIndexOf('다. '),
    sliced.lastIndexOf('요. '),
  );
  if (lastStop > maxLength * 0.5) return sliced.slice(0, lastStop + 1).trim();
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim() || fallback;
}

function parseFiniteNumber(value: unknown): number | undefined {
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function cleanGeneratedAt(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === value
    ? value
    : fallback;
}

export function normalizeDailyHoroscope(
  value: unknown,
  zodiacSlug: DailyZodiacSlug,
  date: string,
  options: { preserveGeneratedAt?: boolean; lang?: HoroscopeLang } = {},
): DailyHoroscope {
  const lang = options.lang ?? DEFAULT_HOROSCOPE_LANG;
  // The caps keep a card readable. Korean and Japanese say the same thing in
  // far fewer characters than English, so the English limits are wider.
  const limits = lang === 'en'
    ? { summary: 180, overall: 900, section: 700, advice: 220 }
    : { summary: 90, overall: 500, section: 350, advice: 120 };
  const fallback = buildFallbackHoroscope(zodiacSlug, date, lang);
  if (typeof value !== 'object' || value === null) return fallback;

  const candidate = value as Record<string, unknown>;
  const score = parseFiniteNumber(candidate.score);
  const luckyNumber = parseFiniteNumber(candidate.luckyNumber);

  return {
    ...fallback,
    score: score !== undefined ? Math.max(55, Math.min(95, Math.round(score))) : fallback.score,
    summary: cleanText(candidate.summary, fallback.summary, limits.summary),
    overall: cleanText(candidate.overall, fallback.overall, limits.overall),
    love: cleanText(candidate.love, fallback.love, limits.section),
    money: cleanText(candidate.money, fallback.money, limits.section),
    work: cleanText(candidate.work, fallback.work, limits.section),
    health: cleanText(candidate.health, fallback.health, limits.section),
    luckyColor: cleanText(candidate.luckyColor, fallback.luckyColor, 20),
    luckyNumber: luckyNumber !== undefined
      ? Math.max(1, Math.min(99, Math.round(luckyNumber)))
      : fallback.luckyNumber,
    luckyItem: cleanText(candidate.luckyItem, fallback.luckyItem, 30),
    advice: cleanText(candidate.advice, fallback.advice, limits.advice),
    generatedAt: options.preserveGeneratedAt
      ? cleanGeneratedAt(candidate.generatedAt, fallback.generatedAt)
      : fallback.generatedAt,
  };
}
