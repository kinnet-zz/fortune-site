import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { EditorialMeta } from '../../components/EditorialMeta';
import { isValidEditorialDate } from '../../lib/editorial';

describe('EditorialMeta', () => {
  it('does not display a future supplied update date as a completed edit', () => {
    const html = renderToStaticMarkup(React.createElement(EditorialMeta, { lang: 'ko', updatedAt: '2099-01-01' }));
    expect(html).not.toContain('2099-01-01');
  });
  it('omits unknown modified dates and never stamps today', () => {
    const html = renderToStaticMarkup(React.createElement(EditorialMeta, { lang: 'ko' }));
    expect(html).not.toContain('수정일');
    expect(html).not.toContain('2026-');
    expect(html).toContain('기준일 미등록');
  });

  it('renders supplied publication and update dates accessibly', () => {
    const html = renderToStaticMarkup(React.createElement(EditorialMeta, {
      lang: 'en', publishedAt: '2024-03-05', updatedAt: '2024-04-06',
    }));
    expect(html).toContain('2024-03-05');
    expect(html).toContain('2024-04-06');
    expect(html).toContain('First published');
    expect(html).toContain('Updated');
  });

  it('rejects invalid and future dates relative to an injected reference date', () => {
    expect(isValidEditorialDate('2024-02-30', '2024-12-31')).toBe(false);
    expect(isValidEditorialDate('2025-01-01', '2024-12-31')).toBe(false);
    expect(isValidEditorialDate('2024-12-31', '2024-12-31')).toBe(true);
  });

  it('renders caller-provided source labels and hrefs', () => {
    const html = renderToStaticMarkup(React.createElement(EditorialMeta, {
      lang: 'ja', sources: [{ label: '公的資料', href: 'https://example.org/source' }],
    }));
    expect(html).toContain('公的資料');
    expect(html).toContain('href="https://example.org/source"');
    expect(html).toContain('査読');
  });

  it('localizes the methodology link and entertainment note', () => {
    const ko = renderToStaticMarkup(React.createElement(EditorialMeta, { lang: 'ko' }));
    const ja = renderToStaticMarkup(React.createElement(EditorialMeta, { lang: 'ja' }));
    expect(ko).toContain('href="/about"');
    expect(ko).toContain('방법론');
    expect(ko).toContain('오락');
    expect(ja).toContain('方法');
    expect(ja).toContain('娯楽');
  });
});
