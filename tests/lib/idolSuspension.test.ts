import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/link', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ href, children, ...rest }: { href: string; children?: React.ReactNode }) =>
      ReactModule.createElement('a', { href, ...rest }, children),
  };
});

import IdolClient from '../../components/IdolClient';
import { tIdol } from '../../lib/idol-i18n';

// tsconfig uses `jsx: preserve`; Vitest's classic JSX transform expects a global React.
(globalThis as unknown as { React: typeof React }).React = React;

// P0-1 (2026-12-24): /idol은 URL을 유지하되, 임시 중지 기간에는 사진 업로드·분석 UI를 노출하지 않는다.
describe('idol face photo UI suspension (P0-1)', () => {
  it('shows the pause notice with a privacy link and renders no upload or analyze controls', () => {
    const html = renderToStaticMarkup(React.createElement(IdolClient));
    const tr = tIdol('ko');

    expect(html).toContain(tr.suspendedTitle);
    expect(html).toContain(tr.suspendedDetail);
    expect(html).toContain('href="/privacy"');
    expect(html).not.toContain('type="file"');
    expect(html).not.toContain(tr.analyzeBtn);
    expect(html).not.toContain(tr.uploadBtn);
  });
});
