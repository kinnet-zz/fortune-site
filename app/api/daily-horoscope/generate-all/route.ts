export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';
import { getRequestContext } from '@cloudflare/next-on-pages';
import {
  DAILY_ZODIACS,
  HOROSCOPE_LANGS,
  getTodayKST,
  isHoroscopeLang,
  isValidDailyDate,
  getDailyZodiac,
  type DailyZodiacSlug,
  type HoroscopeLang,
} from '@/lib/dailyHoroscope';
import { getDailyHoroscope, type GenerationAttempt } from '@/lib/dailyHoroscopeServer';

interface GenerationResult {
  lang: HoroscopeLang;
  zodiac: string;
  status: 'ok' | 'error';
  cached?: boolean;
  ai?: boolean;
  error?: string;
  upstreamStatus?: number;
  upstreamCode?: string;
  upstreamMessage?: string;
  model?: string;
  attempts?: GenerationAttempt[];
}

const GENERATION_CONCURRENCY = 1;
// Legacy full-batch clients remain supported without bursts. The daily job
// submits a single sign and owns its 4–8s jitter and failed-only 5min retry.
const JOB_GAP_MS = 5000;
// Cloudflare allows a fixed number of subrequests per Worker invocation, and a
// sign needs three (KV read, model call, KV write). Once the runtime says the
// budget is gone, every further sign and every retry fails the same way, so the
// rest of the run is reported as deferred instead of burning the invocation.
const SUBREQUEST_LIMIT_MARKER = 'Too many subrequests';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// POST /api/daily-horoscope/generate-all
// Authorization: Bearer {CRON_SECRET}
// body: { date?, force?, lang?, langs?, zodiac?: "aries", zodiacs?: ["aries", "taurus"] }
//   lang/langs restrict the run; omitting both generates every offered language.
//   The daily workflow calls this once per sign so each request stays
//   within the edge request budget and a sign that fails can be retried later
//   without regenerating the languages that already succeeded.
export async function POST(request: NextRequest) {
  let secret: string;
  try {
    const { env } = getRequestContext();
    secret = (env as Record<string, string>)['CRON_SECRET'] ?? process.env.CRON_SECRET ?? '';
  } catch {
    secret = process.env.CRON_SECRET ?? '';
  }
  const auth = request.headers.get('Authorization') ?? '';

  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let date: string;
  let force = false;
  let requestedLangs: unknown;
  let requestedZodiacs: unknown;
  try {
    const body = await request.json() as { date?: string; force?: boolean; lang?: unknown; langs?: unknown; zodiac?: unknown; zodiacs?: unknown };
    date = body.date ?? getTodayKST();
    force = body.force === true;
    requestedLangs = body.langs ?? body.lang;
    requestedZodiacs = body.zodiacs !== undefined ? body.zodiacs : body.zodiac;
  } catch {
    date = getTodayKST();
  }

  if (!isValidDailyDate(date)) {
    return NextResponse.json({ error: 'Invalid date' }, { status: 400 });
  }

  const list = requestedLangs === undefined
    ? [...HOROSCOPE_LANGS]
    : (Array.isArray(requestedLangs) ? requestedLangs : [requestedLangs]);

  if (list.length === 0 || !list.every(isHoroscopeLang)) {
    return NextResponse.json({ error: 'Invalid language' }, { status: 400 });
  }

  const langs = Array.from(new Set(list as HoroscopeLang[]));
  const signs = requestedZodiacs === undefined ? DAILY_ZODIACS.map((zodiac) => zodiac.slug)
    : (Array.isArray(requestedZodiacs) ? requestedZodiacs : [requestedZodiacs]);
  if (!signs.length || !signs.every((sign) => typeof sign === 'string' && getDailyZodiac(sign))) {
    return NextResponse.json({ error: 'Invalid zodiac sign' }, { status: 400 });
  }
  const zodiacs = Array.from(new Set(signs as DailyZodiacSlug[]));
  const jobs = langs.flatMap((lang) => zodiacs.map((zodiac) => ({ lang, zodiac })));
  const results: (GenerationResult | null)[] = jobs.map(() => null);
  let budgetExhausted = false;

  const generateAt = async (index: number) => {
    const { lang, zodiac } = jobs[index];
    try {
      const result = await getDailyHoroscope(zodiac, date, {
        force,
        generate: true,
        lang,
      });
      if (result.upstreamMessage && result.upstreamMessage.includes(SUBREQUEST_LIMIT_MARKER)) {
        budgetExhausted = true;
      }
      results[index] = {
        lang,
        zodiac,
        status: result.source === 'ai' ? 'ok' : 'error',
        cached: result.cacheStatus === 'HIT',
        ai: result.source === 'ai',
        model: result.model,
        attempts: result.attempts,
        ...(result.generationError ? { error: result.generationError } : {}),
        ...(result.upstreamStatus ? { upstreamStatus: result.upstreamStatus } : {}),
        ...(result.upstreamCode ? { upstreamCode: result.upstreamCode } : {}),
        ...(result.upstreamMessage ? { upstreamMessage: result.upstreamMessage } : {}),
      };
    } catch {
      results[index] = { lang, zodiac, status: 'error', error: 'internal' };
    }
  };

  // Legacy batch callers are serial and paced too. Scheduled production calls
  // use one sign per request to stay within edge subrequest/wall-time limits.
  const runBatch = async (indexes: number[]) => {
    let cursor = 0;
    const worker = async () => {
      while (cursor < indexes.length) {
        const position = cursor;
        cursor += 1;
        if (position > 0) {
          await sleep(JOB_GAP_MS);
        }
        if (budgetExhausted) {
          const job = jobs[indexes[position]];
          results[indexes[position]] = {
            lang: job.lang,
            zodiac: job.zodiac,
            status: 'error',
            error: 'deferred',
          };
          continue;
        }
        await generateAt(indexes[position]);
      }
    };
    await Promise.all(
      Array.from({ length: Math.min(GENERATION_CONCURRENCY, indexes.length) }, worker),
    );
  };

  for (const lang of langs) {
    const indexes = jobs
      .map((job, index) => (job.lang === lang ? index : -1))
      .filter((index) => index >= 0);
    await runBatch(indexes);
  }


  const settled = results.map((result, index) => result ?? {
    lang: jobs[index].lang,
    zodiac: jobs[index].zodiac,
    status: 'error' as const,
    error: 'internal',
  });
  const ok = settled.filter((r) => r.status === 'ok').length;
  return NextResponse.json({
    date,
    force,
    langs,
    zodiacs,
    total: jobs.length,
    generated: ok,
    failed: jobs.length - ok,
    results: settled,
  });
}
