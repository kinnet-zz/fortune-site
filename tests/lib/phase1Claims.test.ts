import { describe, expect, it } from 'vitest';
import { ZODIAC_DEEP } from '../../lib/zodiac-deep';
import { EXTRA_ARTICLES } from '../../lib/blog-content';
import { dailyHoroscopeHabit } from '../../lib/blog-content/fortune-habit';
import { metadata as habitMetadata } from '../../app/blog/daily-horoscope-habit/page';

// Test the route's actual health strings without exporting or changing route code.
import fs from 'node:fs';
import path from 'node:path';
const zodiacPage = fs.readFileSync(path.join(process.cwd(), 'app/zodiac/[sign]/page.tsx'), 'utf8');
const healthClaims = [...zodiacPage.matchAll(/health:\s*'([^']*)'/g)].map((match) => match[1]);

const narrativeText = (language: 'ko' | 'en' | 'ja') => {
  const article = dailyHoroscopeHabit[language];
  return [article.intro, ...article.sections.flatMap((section) => [section.heading, ...section.blocks.flatMap((block) => {
    if (block.t === 'p' || block.t === 'box') return [block.text];
    if (block.t === 'cards') return block.items.flatMap((item) => [item.title, item.text]);
    if (block.t === 'ul' || block.t === 'ol') return block.items;
    if (block.t === 'image') return [block.alt, block.caption ?? ''];
    return [];
  })])].join(' ');
};

describe('bounded factual content claims', () => {
  it('uses the corrected hypothetical description in route SEO and Open Graph metadata', () => {
    const article = EXTRA_ARTICLES['daily-horoscope-habit'];
    expect(habitMetadata.description).toBe(article.description.ko);
    expect(JSON.stringify(habitMetadata.openGraph)).toContain(article.description.ko);
  });
  it('does not present zodiac signs as predicting medical conditions', () => {
    const text = [
      ...healthClaims,
      ...Object.values(ZODIAC_DEEP).flatMap((sign) => [
        ...sign.sections.flatMap((section) => section.paragraphs),
        ...sign.faq.map((item) => `${item.q} ${item.a}`),
      ]),
    ].join(' ');
    expect(healthClaims).toHaveLength(12);
    expect(text).not.toMatch(/관장하는 별자리|취약할 수 있|질환에 주의|갑상선 문제|과민성 장 증후군|고혈압 증상|림프 순환 장애/);
  });

  it('labels the four-year horoscope narrative as hypothetical in every offered language', () => {
    const article = EXTRA_ARTICLES['daily-horoscope-habit'];
    for (const language of ['ko', 'en', 'ja'] as const) {
      expect(article.title[language]).toMatch(/가상|예시|hypothetical|illustrative|仮想|架空|例示/);
      expect(article.description[language]).toMatch(/가상|예시|hypothetical|illustrative|仮想|架空|例示/);
    }
    expect(article.title.zh).toMatch(/假想|虚构/);
    const text = JSON.stringify(dailyHoroscopeHabit);
    expect(text).not.toMatch(/4년간 하루도 빠짐없이|매일 아침 커피를 내리면서|Four years of daily reading|four years ago|四年間、毎日欠かさず|今でも毎朝/);
  });

  it('contains no first-person lived-experience claims in the narrative in any language', () => {
    expect(narrativeText('ko')).not.toMatch(/\b나는\b|\b내가\b|\b나를\b|\b나의\b|내 삶|내 경험|내 노트/);
    expect(narrativeText('en')).not.toMatch(/\b(?:I|me|my|mine|we|our|ours|us)\b/i);
    expect(narrativeText('ja')).not.toMatch(/私|僕|俺|自分の経験|自分が/);
  });
});