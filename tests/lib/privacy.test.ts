import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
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

import PrivacyPage from '../../app/privacy/page';

// tsconfig uses `jsx: preserve`; Vitest's classic JSX transform expects a global React.
(globalThis as unknown as { React: typeof React }).React = React;

// P0-1 (2026-12-24): /idol 얼굴 사진의 수집·Google Gemini 전송·국외 이전·미저장/삭제·거부권 고지.
describe('privacy policy face photo disclosures (P0-1)', () => {
  it('discloses face photo collection, Google Gemini transfer, retention and refusal in every language', () => {
    const required: Record<string, string[]> = {
      ko: ['얼굴 사진', 'Google Gemini API', '국외', '저장하지 않', '즉시 폐기', '거부', '2026년 12월 24일'],
      en: ['Face photo', 'Google Gemini API', 'International transfer', 'do not store', 'discarded immediately', 'refuse', 'December 24, 2026'],
      zh: ['人脸照片', 'Google Gemini API', '境外', '立即丢弃', '拒绝', '2026年12月24日'],
      ja: ['顔写真', 'Google Gemini API', '国外移転', '保存せず', '直ちに破棄', '拒否', '2026年12月24日'],
    };

    for (const [lang, needles] of Object.entries(required)) {
      state.lang = lang as 'ko' | 'en' | 'zh' | 'ja';
      const html = renderToStaticMarkup(React.createElement(PrivacyPage));
      for (const needle of needles) {
        expect(html, `${lang} privacy policy is missing "${needle}"`).toContain(needle);
      }
    }
  });
});
