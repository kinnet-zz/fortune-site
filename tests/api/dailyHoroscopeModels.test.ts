import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { buildFallbackHoroscope } from '../../lib/dailyHoroscope';

const { context } = vi.hoisted(() => ({ context: vi.fn() }));
vi.mock('server-only', () => ({}));
vi.mock('@cloudflare/next-on-pages', () => ({ getRequestContext: context }));
import { getDailyHoroscope, parseRetryAfter } from '../../lib/dailyHoroscopeServer';

const date = '2026-12-05';
function success() {
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({
    ...buildFallbackHoroscope('aries', date), summary: 'AI test content',
  }) }] } }] }));
}
function failure(status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify({ error: { status: status === 429 ? 'RESOURCE_EXHAUSTED' : 'UNAVAILABLE',
    message: 'provider unavailable' } }), { status, headers });
}
let kv: { get: ReturnType<typeof vi.fn>; put: ReturnType<typeof vi.fn> };
beforeEach(() => {
  vi.useFakeTimers();
  kv = { get: vi.fn().mockResolvedValue(null), put: vi.fn().mockResolvedValue(undefined) };
  context.mockReturnValue({ env: { GEMINI_API_KEY: 'test-key', LEADERBOARD_KV: kv } });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); context.mockReset(); });

describe('Gemini model recovery', () => {
  it('falls through 503 then 429 to success with exact per-model diagnostics', async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(failure(503)).mockResolvedValueOnce(failure(429))
      .mockResolvedValueOnce(success());
    vi.stubGlobal('fetch', fetcher);
    const result = await getDailyHoroscope('aries', date, { generate: true });
    expect(result.source).toBe('ai');
    expect(result.model).toBe('gemini-3.5-flash-lite');
    expect(result.attempts?.map((a) => [a.model, a.upstreamStatus])).toEqual([
      ['gemini-3.1-flash-lite', 503], ['gemini-2.5-flash-lite', 429], ['gemini-3.5-flash-lite', undefined],
    ]);
    expect(fetcher.mock.calls.map(([url]) => url.split('/models/')[1].split(':')[0]))
      .toEqual(result.attempts?.map((a) => a.model));
    const stored = JSON.parse(kv.put.mock.calls[0][1]);
    expect(stored._generationModel).toBe('gemini-3.5-flash-lite');
    kv.get.mockResolvedValue(JSON.stringify(stored));
    expect((await getDailyHoroscope('aries', date)).model).toBe('gemini-3.5-flash-lite');
    expect(fetcher).toHaveBeenCalledTimes(3);
  });

  it('honors Retry-After once on the same model, then switches models', async () => {
    const fetcher = vi.fn().mockImplementation(() => Promise.resolve(failure(429, { 'Retry-After': '2' })));
    vi.stubGlobal('fetch', fetcher);
    const pending = getDailyHoroscope('aries', date, { generate: true });
    await vi.advanceTimersByTimeAsync(1999);
    expect(fetcher).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    const result = await pending;
    expect(fetcher).toHaveBeenCalledTimes(4);
    expect(result.source).toBe('fallback');
    expect(result.attempts?.map((a) => a.model)).toEqual([
      'gemini-3.1-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-3.5-flash-lite',
    ]);
    expect(result.upstreamStatus).toBe(429);
    expect(kv.put).toHaveBeenCalledWith('horoscope:fallback:v5:ko:2026-12-05:aries', expect.any(String), { expirationTtl: 300 });
  });

  it('times out a stalled body and recovers on the next model', async () => {
    const fetcher = vi.fn().mockImplementationOnce((_url, options) => Promise.resolve(new Response(new ReadableStream({
      start(controller) {
        options.signal.addEventListener('abort', () => controller.error(new DOMException('aborted', 'AbortError')));
      },
    })))).mockResolvedValueOnce(success());
    vi.stubGlobal('fetch', fetcher);
    const pending = getDailyHoroscope('aries', date, { generate: true });
    await vi.advanceTimersByTimeAsync(25000);
    expect(await pending).toMatchObject({ source: 'ai', model: 'gemini-2.5-flash-lite',
      attempts: [{ model: 'gemini-3.1-flash-lite', error: 'timeout' }, { model: 'gemini-2.5-flash-lite' }] });
  });

  it('does not retry non-retryable 400 responses', async () => {
    const fetcher = vi.fn().mockResolvedValue(failure(400));
    vi.stubGlobal('fetch', fetcher);
    expect(await getDailyHoroscope('aries', date, { generate: true })).toMatchObject({ source: 'fallback', upstreamStatus: 400 });
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it('preserves a non-JSON 503 status and switches models', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response('Unavailable', { status: 503 }))
      .mockResolvedValueOnce(success()));
    expect(await getDailyHoroscope('aries', date, { generate: true })).toMatchObject({
      source: 'ai', model: 'gemini-2.5-flash-lite', attempts: [{ upstreamStatus: 503 }, { model: 'gemini-2.5-flash-lite' }],
    });
  });

  it('bounds a four-call Retry-After chain at 90 seconds', async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(failure(429, { 'Retry-After': '100' }))
      .mockImplementation((_url, options) => new Promise((_resolve, reject) => {
        options.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
      }));
    vi.stubGlobal('fetch', fetcher);
    const start = Date.now();
    const pending = getDailyHoroscope('aries', date, { generate: true });
    await vi.runAllTimersAsync();
    expect(await pending).toMatchObject({ source: 'fallback', generationError: 'timeout', model: 'gemini-3.5-flash-lite' });
    expect(Date.now() - start).toBe(90000);
    expect(fetcher).toHaveBeenCalledTimes(4);
  });

  it('rejects incomplete JSON instead of labeling a normalized template as AI', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '{}' }] } }] }))));
    expect(await getDailyHoroscope('aries', date, { generate: true })).toMatchObject({ source: 'fallback', generationError: 'invalid-response' });
  });

  it('bypasses a cached fallback for generation and AI supersedes the stale fallback', async () => {
    const records = new Map<string, string>([['horoscope:fallback:v5:ko:2026-12-05:aries', JSON.stringify(buildFallbackHoroscope('aries', date))]]);
    kv.get.mockImplementation(async (key) => records.get(key) ?? null);
    kv.put.mockImplementation(async (key, value) => { records.set(key, value); });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(success()));
    expect((await getDailyHoroscope('aries', date)).source).toBe('fallback');
    expect((await getDailyHoroscope('aries', date, { generate: true })).source).toBe('ai');
    expect((await getDailyHoroscope('aries', date)).source).toBe('ai');
    expect(records.has('horoscope:v5:ko:2026-12-05:aries')).toBe(true);
  });

  it('keeps future pre-generated content until the end of the target KST day and refreshes old entries', async () => {
    vi.setSystemTime(new Date('2026-12-04T00:00:00Z'));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(success()));
    await getDailyHoroscope('aries', date, { generate: true });
    expect(kv.put.mock.calls[0][2]).toEqual({ expirationTtl: 140400 });
    kv.get.mockResolvedValue(kv.put.mock.calls[0][1]);
    kv.put.mockClear();
    expect(await getDailyHoroscope('aries', date, { generate: true })).toMatchObject({ source: 'ai', cacheStatus: 'HIT' });
    expect(kv.put.mock.calls[0][2]).toEqual({ expirationTtl: 140400 });
    kv.put.mockRejectedValueOnce(new Error('KV unavailable'));
    expect((await getDailyHoroscope('aries', date, { generate: true })).cacheStatus).toBe('HIT');
  });

  it('handles Retry-After seconds, HTTP dates, cap, past and invalid values', () => {
    const now = Date.parse('2026-12-04T00:00:00Z');
    expect(parseRetryAfter('2', now)).toBe(2000);
    expect(parseRetryAfter('999', now)).toBe(15000);
    expect(parseRetryAfter('Fri, 04 Dec 2026 00:00:05 GMT', now)).toBe(5000);
    expect(parseRetryAfter('Fri, 04 Dec 2026 00:00:00 GMT', now + 1000)).toBe(0);
    expect(parseRetryAfter('nonsense', now)).toBeUndefined();
    expect(parseRetryAfter(null, now)).toBeUndefined();
    expect(parseRetryAfter('', now)).toBeUndefined();
  });
});
