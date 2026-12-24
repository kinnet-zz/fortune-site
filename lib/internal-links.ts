import type { Lang } from './i18n';
import { BLOG_ARTICLES } from './blog-articles';

// P0-4: contextual internal links.
//
// The AdSense review asked for thin pages to be cleaned up and for pages to
// connect to each other by context rather than only through the header and
// footer. Everything here points at a page that exists on the site; the
// p0-4 test checks every href against the real route list.

export interface RelatedLink {
  href: string;
  label: Record<Lang, string>;
}

const L = (ko: string, en: string, ja: string, zh = en): Record<Lang, string> => ({ ko, en, ja, zh });

export const RELATED_HEADING: Record<Lang, string> = L('함께 보기', 'Related', 'あわせて読む', '延伸阅读');

// ---------------------------------------------------------------------------
// Guides (titles mirror lib/guide-data.ts)
// ---------------------------------------------------------------------------

const GUIDE_TITLES: Record<string, Record<Lang, string>> = {
  'zodiac-compatibility': L('별자리 궁합 완벽 가이드', 'Zodiac compatibility guide', '星座相性 完全ガイド', '星座配对完全指南'),
  'horoscope-history': L('운세와 점성술의 역사', 'History of horoscopes and astrology', '占いと占星術の歴史', '运势与占星术的历史'),
  'tarot-guide': L('타로 카드 완벽 가이드', 'Tarot card guide', 'タロットカード完全ガイド', '塔罗牌完全指南'),
  numerology: L('수비학: 숫자의 신비', 'Numerology: the meaning of numbers', '数秘術：数字の神秘', '数秘术：数字的奥秘'),
  'past-life-culture': L('전생과 윤회: 동서양의 관점', 'Past lives and reincarnation: East and West', '前世と輪廻：東西の視点', '前世与轮回：东西方视角'),
  'fortune-tips': L('운세 더 잘 활용하는 방법', 'How to get more out of a fortune', '占いを上手に活かす方法', '如何更好地运用运势'),
};

function guideLink(slug: keyof typeof GUIDE_TITLES): RelatedLink {
  return { href: `/guide/${slug}`, label: GUIDE_TITLES[slug] };
}

// ---------------------------------------------------------------------------
// Hubs and tools
// ---------------------------------------------------------------------------

const TOOL_LABELS = {
  home: L('오늘의 운세 보기', "Today's fortune", '今日の運勢を見る', '查看今日运势'),
  zodiac: L('12별자리 백과', 'The twelve zodiac signs', '12星座の事典', '十二星座百科'),
  chinese: L('12지(띠) 백과', 'The twelve animal signs', '十二支の事典', '十二生肖百科'),
  daily: L('오늘의 별자리 운세', "Today's horoscope by sign", '今日の星座運勢', '今日星座运势'),
  cardDraw: L('오늘의 타로 카드', "Today's tarot card", '今日のタロットカード', '今日塔罗牌'),
  numberGame: L('숫자 순서 게임', 'Number order game', '数字順ゲーム', '数字顺序游戏'),
  zodiacMemory: L('별자리 기억 게임', 'Zodiac memory game', '星座記憶ゲーム', '星座记忆游戏'),
  pastLife: L('전생 테스트', 'Past life test', '前世テスト', '前世测试'),
  idol: L('소속사 스타일 테스트', 'K-pop agency style test', '事務所スタイル診断', '经纪公司风格测试'),
  blog: L('운세 가이드 블로그', 'Fortune guide blog', '運勢ガイドブログ', '运势指南博客'),
} satisfies Record<string, Record<Lang, string>>;

const tools = {
  home: (): RelatedLink => ({ href: '/', label: TOOL_LABELS.home }),
  zodiac: (): RelatedLink => ({ href: '/zodiac', label: TOOL_LABELS.zodiac }),
  chinese: (): RelatedLink => ({ href: '/chinese-zodiac', label: TOOL_LABELS.chinese }),
  daily: (): RelatedLink => ({ href: '/blog/daily', label: TOOL_LABELS.daily }),
  cardDraw: (): RelatedLink => ({ href: '/card-draw', label: TOOL_LABELS.cardDraw }),
  numberGame: (): RelatedLink => ({ href: '/number-game', label: TOOL_LABELS.numberGame }),
  zodiacMemory: (): RelatedLink => ({ href: '/zodiac-memory', label: TOOL_LABELS.zodiacMemory }),
  pastLife: (): RelatedLink => ({ href: '/past-life', label: TOOL_LABELS.pastLife }),
  idol: (): RelatedLink => ({ href: '/idol', label: TOOL_LABELS.idol }),
  blog: (): RelatedLink => ({ href: '/blog', label: TOOL_LABELS.blog }),
};

// ---------------------------------------------------------------------------
// Blog articles -> hub, tool or guide that fits the topic
// ---------------------------------------------------------------------------

const EXTRA_ARTICLE_TITLES: Record<string, Record<Lang, string>> = {
  'daily-horoscope-habit': L(
    '가상 사례로 살펴보는 매일 운세 확인 — 습관이 된 운세의 심리학',
    'A hypothetical four-year horoscope habit — an illustrative look at daily readings',
    '仮想事例で考える毎日の運勢チェック — 習慣と占いの心理学',
    '以虚构案例探讨每日运势习惯的心理与局限',
  ),
};

/** Display label for an article slug (title only; bodies stay out of this bundle). */
export function blogLabel(slug: string): Record<Lang, string> {
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);
  return article ? article.title : EXTRA_ARTICLE_TITLES[slug];
}

const blogLink = (slug: string): RelatedLink => ({ href: `/blog/${slug}`, label: blogLabel(slug) });

export const ARTICLE_RELATED: Record<string, RelatedLink[]> = {
  'what-is-astrology': [tools.zodiac(), guideLink('horoscope-history'), blogLink('zodiac-sign-dates')],
  'zodiac-compatibility-guide': [guideLink('zodiac-compatibility'), tools.zodiac(), blogLink('chinese-zodiac-compatibility')],
  'chinese-vs-western-zodiac': [tools.chinese(), tools.zodiac(), blogLink('my-chinese-zodiac-sign')],
  'how-to-read-daily-fortune': [tools.daily(), guideLink('fortune-tips'), tools.home()],
  'planets-and-zodiac-signs': [tools.zodiac(), guideLink('horoscope-history'), blogLink('zodiac-sign-dates')],
  'zodiac-career-guide': [tools.zodiac(), blogLink('zodiac-sign-dates'), guideLink('fortune-tips')],
  'moon-sign-guide': [tools.zodiac(), guideLink('horoscope-history'), blogLink('zodiac-sign-dates')],
  'rising-sign-guide': [tools.zodiac(), guideLink('horoscope-history'), blogLink('zodiac-sign-dates')],
  'chinese-zodiac-compatibility': [tools.chinese(), guideLink('zodiac-compatibility'), blogLink('my-chinese-zodiac-sign')],
  'numerology-lucky-numbers': [tools.numberGame(), guideLink('numerology'), guideLink('fortune-tips')],
  'zodiac-blood-type': [tools.zodiac(), guideLink('fortune-tips'), blogLink('barnum-effect-astrology')],
  'barnum-effect-astrology': [guideLink('fortune-tips'), tools.zodiac(), blogLink('twin-study-astrology'), tools.cardDraw()],
  'zodiac-myths-facts': [tools.zodiac(), guideLink('horoscope-history'), tools.cardDraw()],
  'chinese-zodiac-2026': [tools.chinese(), blogLink('my-chinese-zodiac-sign'), blogLink('lunar-calendar-rule')],
  '2026-yearly-horoscope': [tools.zodiac(), tools.daily(), tools.home()],
  'morning-fortune-ritual': [tools.cardDraw(), guideLink('fortune-tips'), tools.home()],
  'nasa-ophiuchus-13th-zodiac': [tools.zodiac(), blogLink('zodiac-sign-dates'), guideLink('horoscope-history')],
  'twin-study-astrology': [tools.zodiac(), guideLink('fortune-tips'), blogLink('barnum-effect-astrology')],
  'ancient-egypt-astronomy': [guideLink('horoscope-history'), tools.zodiac(), blogLink('zodiac-in-medieval-art')],
  'zodiac-in-medieval-art': [guideLink('horoscope-history'), tools.zodiac(), blogLink('star-name-etymology')],
  'lunar-calendar-rule': [tools.chinese(), blogLink('my-chinese-zodiac-sign'), blogLink('chinese-zodiac-2026')],
  'saturn-return-psychology': [tools.zodiac(), guideLink('fortune-tips'), blogLink('twin-study-astrology')],
  'star-name-etymology': [tools.zodiac(), guideLink('horoscope-history'), blogLink('zodiac-in-medieval-art')],
  'islamic-astronomy-legacy': [guideLink('horoscope-history'), tools.zodiac(), blogLink('ancient-egypt-astronomy')],
  'my-chinese-zodiac-sign': [tools.chinese(), blogLink('chinese-zodiac-2026'), blogLink('lunar-calendar-rule')],
  'zodiac-sign-dates': [tools.zodiac(), tools.daily(), guideLink('zodiac-compatibility')],
  'saju-terms-guide': [tools.chinese(), guideLink('fortune-tips'), blogLink('my-chinese-zodiac-sign')],
  'daily-horoscope-habit': [tools.daily(), guideLink('fortune-tips'), tools.home()],
};

// ---------------------------------------------------------------------------
// Guides -> matching tool, article or sign hub
// ---------------------------------------------------------------------------

export const GUIDE_RELATED: Record<string, RelatedLink[]> = {
  'zodiac-compatibility': [tools.zodiac(), blogLink('zodiac-compatibility-guide'), blogLink('chinese-zodiac-compatibility')],
  'horoscope-history': [blogLink('what-is-astrology'), blogLink('ancient-egypt-astronomy'), blogLink('zodiac-in-medieval-art')],
  'tarot-guide': [tools.cardDraw(), blogLink('morning-fortune-ritual'), blogLink('barnum-effect-astrology')],
  numerology: [tools.numberGame(), blogLink('numerology-lucky-numbers'), guideLink('fortune-tips')],
  'past-life-culture': [tools.pastLife(), blogLink('twin-study-astrology'), blogLink('barnum-effect-astrology')],
  'fortune-tips': [blogLink('how-to-read-daily-fortune'), blogLink('morning-fortune-ritual'), tools.cardDraw(), tools.home()],
};

// ---------------------------------------------------------------------------
// Sign pages -> the sign's own pages first
//
// The anchor text carries the sign/animal name on purpose: P0-3 measured
// sentence overlap between the twelve pages of each group, and identical
// link labels across all twelve would read as shared template copy there.
// ---------------------------------------------------------------------------

export function zodiacRelated(slug: string, name: Record<Lang, string>): RelatedLink[] {
  return [
    {
      href: `/blog/daily/${slug}`,
      label: {
        ko: `${name.ko} 오늘의 운세`,
        en: `${name.en} daily horoscope`,
        ja: `${name.ja}の今日の運勢`,
        zh: `${name.zh}今日运势`,
      },
    },
    {
      href: '/blog/zodiac-career-guide',
      label: {
        ko: `${name.ko}에게 맞는 직업 보기`,
        en: `Careers for ${name.en}`,
        ja: `${name.ja}に合う仕事`,
        zh: `${name.zh}适合的职业`,
      },
    },
    {
      href: '/guide/zodiac-compatibility',
      label: {
        ko: `${name.ko} 궁합 가이드`,
        en: `${name.en} compatibility guide`,
        ja: `${name.ja}の相性ガイド`,
        zh: `${name.zh}配对指南`,
      },
    },
    {
      href: '/blog/zodiac-sign-dates',
      label: {
        ko: `${name.ko} 날짜와 경계일`,
        en: `${name.en} dates and cusps`,
        ja: `${name.ja}の日付とカスプ`,
        zh: `${name.zh}日期与交界日`,
      },
    },
  ];
}

export function animalRelated(slug: string, name: Record<Lang, string>): RelatedLink[] {
  return [
    {
      href: '/blog/chinese-zodiac-compatibility',
      label: {
        ko: `${name.ko}띠 궁합 보기`,
        en: `${name.en} compatibility`,
        ja: `${name.ja}年の相性`,
        zh: `${name.zh}年配对`,
      },
    },
    {
      href: '/blog/my-chinese-zodiac-sign',
      label: {
        ko: `${name.ko}띠 해와 설날·입춘 기준`,
        en: `${name.en} years and the Lunar New Year boundary`,
        ja: `${name.ja}年と旧正月・立春の境界`,
        zh: `${name.zh}年与春节、立春的分界`,
      },
    },
    {
      href: '/blog/lunar-calendar-rule',
      label: {
        ko: `${name.ko}띠 해와 음력 윤달`,
        en: `${name.en} years and leap months`,
        ja: `${name.ja}年と閏月`,
        zh: `${name.zh}年与闰月`,
      },
    },
    {
      href: '/chinese-zodiac',
      label: {
        ko: `${name.ko}띠를 포함한 12지 전체 보기`,
        en: `All twelve animal signs, including ${name.en}`,
        ja: `${name.ja}年を含む十二支一覧`,
        zh: `包含${name.zh}年的十二生肖一览`,
      },
    },
  ];
}

// ---------------------------------------------------------------------------
// Tools and auxiliary pages
// ---------------------------------------------------------------------------

export const TOOL_RELATED = {
  cardDraw: [guideLink('tarot-guide'), blogLink('morning-fortune-ritual'), blogLink('barnum-effect-astrology'), tools.home()],
  pastLife: [guideLink('past-life-culture'), blogLink('twin-study-astrology'), blogLink('barnum-effect-astrology'), tools.home()],
  numberGame: [guideLink('numerology'), blogLink('numerology-lucky-numbers'), tools.zodiacMemory(), tools.cardDraw()],
  zodiacMemory: [tools.zodiac(), tools.numberGame(), tools.cardDraw()],
  idol: [tools.zodiac(), blogLink('zodiac-blood-type'), tools.cardDraw(), tools.home()],
} satisfies Record<string, RelatedLink[]>;

export const AUX_RELATED = {
  privacy: [
    { href: '/terms', label: L('이용약관', 'Terms of service', '利用規約', '使用条款') },
    { href: '/contact', label: L('문의하기', 'Contact', 'お問い合わせ', '联系我们') },
  ],
  terms: [
    { href: '/privacy', label: L('개인정보처리방침', 'Privacy policy', 'プライバシーポリシー', '隐私政策') },
    { href: '/contact', label: L('문의하기', 'Contact', 'お問い合わせ', '联系我们') },
  ],
  contact: [
    { href: '/privacy', label: L('개인정보처리방침', 'Privacy policy', 'プライバシーポリシー', '隐私政策') },
    { href: '/terms', label: L('이용약관', 'Terms of service', '利用規約', '使用条款') },
    { href: '/about', label: L('사이트 소개와 편집 기준', 'About and editorial standards', 'サイト紹介と編集基準', '关于与编辑标准') },
  ],
  about: [
    { href: '/privacy', label: L('개인정보처리방침', 'Privacy policy', 'プライバシーポリシー', '隐私政策') },
    { href: '/terms', label: L('이용약관', 'Terms of service', '利用規約', '使用条款') },
    { href: '/contact', label: L('문의하기', 'Contact', 'お問い合わせ', '联系我们') },
  ],
} satisfies Record<string, RelatedLink[]>;
