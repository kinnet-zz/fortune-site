import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const { generateContentMock, GoogleGenerativeAIMock } = vi.hoisted(() => {
  const generateContentMock = vi.fn();
  const GoogleGenerativeAIMock = vi.fn(() => ({
    getGenerativeModel: () => ({ generateContent: generateContentMock }),
  }));
  return { generateContentMock, GoogleGenerativeAIMock };
});

vi.mock('@google/generative-ai', () => ({
  GoogleGenerativeAI: GoogleGenerativeAIMock,
}));

import { POST } from '../../app/api/idol/route';
import { IDOL_ANALYSIS_ENABLED } from '../../lib/idolConfig';

// P0-1 (2026-12-24): 얼굴 사진이 동의·고지 없이 Google Gemini로 전송되지 않도록
// 임시 중지 기간에는 /api/idol 요청이 Gemini 호출 전에 차단되어야 한다.
describe('idol face photo API suspension (P0-1)', () => {
  it('blocks every photo analysis request before calling Gemini while paused', async () => {
    expect(IDOL_ANALYSIS_ENABLED).toBe(false);

    const request = new NextRequest('https://starfate.day/api/idol', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: 'aGVsbG8=',
        mimeType: 'image/jpeg',
        lang: 'ko',
        gender: 'female',
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(503);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(await response.json()).toMatchObject({ error: 'IDOL_SUSPENDED' });
    expect(GoogleGenerativeAIMock).not.toHaveBeenCalled();
    expect(generateContentMock).not.toHaveBeenCalled();
  });
});
