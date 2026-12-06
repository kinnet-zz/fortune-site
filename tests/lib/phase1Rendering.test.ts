import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
// Next's server React build provides cache; plain React 18 in Vitest does not.
vi.mock('react', async () => ({ ...(await vi.importActual<typeof import('react')>('react')), cache: (fn: unknown) => fn }));
const state = vi.hoisted(() => ({ lang: 'ko' }));
vi.mock('@/lib/useLang', () => ({ useLang: () => ({ lang: state.lang, setLang: vi.fn() }) }));
vi.mock('@/components/Constellation', () => ({ default: () => null }));
import ZodiacPage from '../../app/zodiac/[sign]/page';
import AnimalPage, { generateMetadata } from '../../app/chinese-zodiac/[animal]/page';
import ZodiacDetailView from '@/components/ZodiacDetailView';
import ChineseZodiacDetailView from '@/components/ChineseZodiacDetailView';

function faqFrom(html: string) {
  return Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
    .flatMap((m) => { const parsed = JSON.parse(m[1]); return Array.isArray(parsed) ? parsed : [parsed]; })
    .filter((item) => item['@type'] === 'FAQPage');
}
describe('visible FAQ and live year integration', () => {
  it('publishes exactly the FAQ visible in each supported language with no fixed server copy', async () => {
    const zodiac = await ZodiacPage({ params: Promise.resolve({ sign: 'aries' }) });
    const animal = await AnimalPage({ params: Promise.resolve({ animal: 'pig' }) });
    const zodiacChildren = React.Children.toArray(zodiac.props.children) as React.ReactElement[];
    const zodiacProps = zodiacChildren.find((node) => node.type === ZodiacDetailView)!.props as React.ComponentProps<typeof ZodiacDetailView>;
    for (const [View, props] of [[ZodiacDetailView, zodiacProps], [ChineseZodiacDetailView, animal.props]] as const) {
      for (const lang of ['ko','en','ja']) {
        state.lang = lang;
        const html = renderToStaticMarkup(React.createElement(View as React.ComponentType<any>, props));
        expect(html).toContain('editorial-meta');
        const faq = faqFrom(html);
        const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
        expect(faq).toHaveLength(lang === 'ko' ? 1 : 0);
        for (const schema of faq) for (const q of schema.mainEntity) {
          const escaped = (text: string) => renderToStaticMarkup(React.createElement('span', null, text)).slice(6, -7);
          expect(visibleHtml).toContain(escaped(q.name));
          expect(visibleHtml).toContain(escaped(q.acceptedAnswer.text));
        }
      }
    }
    state.lang = 'ko';
  });
  it('passes the helper sequence to the animal view and metadata without stale static years', async () => {
    const result = await AnimalPage({ params: Promise.resolve({ animal: 'pig' }) });
    const { getChineseZodiacYears } = await import('@/lib/chinese-zodiac-years');
    const sequence = getChineseZodiacYears('pig', new Date(result.props.referenceDate));
    expect(result.props.data.nextYear).toBe(String(sequence.nextYear));
    expect(result.props.data.years).toBe(sequence.years);
    const metadata = await generateMetadata({ params: Promise.resolve({ animal: 'pig' }) });
    expect(metadata.description).toContain(sequence.years);
  });
});
