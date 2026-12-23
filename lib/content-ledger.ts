// Content date ledger — the single source of truth for every date a page,
// its structured data (Article.datePublished / dateModified) or sitemap.xml
// shows. A date is only recorded here when the repository history supports it:
//
// - publishedAt: date (JST/UTC+9, matching the repo commit dates) of the first
//   commit that added the article page under app/blog/<slug>/page.tsx.
// - updatedAt: date of the latest commit that touched the article page or the
//   file holding its body under lib/blog-content/.
//
// The old 2025-* dates had no source in the repository (the project's first
// commit is 2026-03-03 and the first article pages appeared 2026-03-27), so
// they were replaced by these recorded dates instead of keeping an unsupported
// claim on the page and in JSON-LD.
//
// To add a date later, read it from `git log --diff-filter=A --format=%ad
// --date=format:%Y-%m-%d -- app/blog/<slug>/page.tsx` and the same command
// without --diff-filter for the page and body file.

export interface ContentDateEntry {
  /** First publication date (ISO YYYY-MM-DD, UTC+9). */
  publishedAt: string;
  /** Last date the page or its body changed (ISO YYYY-MM-DD, UTC+9). */
  updatedAt: string;
  /** Commit the publication date was read from. */
  publishedCommit: string;
  /** Commit the update date was read from. */
  updatedCommit: string;
}

export const BLOG_ARTICLE_LEDGER: Record<string, ContentDateEntry> = {
  'what-is-astrology': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'zodiac-compatibility-guide': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'chinese-vs-western-zodiac': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'how-to-read-daily-fortune': { publishedAt: '2026-03-27', updatedAt: '2026-12-06', publishedCommit: '4b83e4c', updatedCommit: 'b9440c6' },
  'planets-and-zodiac-signs': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'zodiac-career-guide': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'moon-sign-guide': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'rising-sign-guide': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'chinese-zodiac-compatibility': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'numerology-lucky-numbers': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'zodiac-blood-type': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'zodiac-myths-facts': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'chinese-zodiac-2026': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  '2026-yearly-horoscope': { publishedAt: '2026-03-27', updatedAt: '2026-11-23', publishedCommit: '4b83e4c', updatedCommit: '26b0b9d' },
  'barnum-effect-astrology': { publishedAt: '2026-03-28', updatedAt: '2026-11-23', publishedCommit: 'b25be33', updatedCommit: '26b0b9d' },
  'morning-fortune-ritual': { publishedAt: '2026-03-28', updatedAt: '2026-11-23', publishedCommit: 'b25be33', updatedCommit: '26b0b9d' },
  'nasa-ophiuchus-13th-zodiac': { publishedAt: '2026-03-28', updatedAt: '2026-11-23', publishedCommit: 'b25be33', updatedCommit: '26b0b9d' },
  'twin-study-astrology': { publishedAt: '2026-03-28', updatedAt: '2026-11-23', publishedCommit: 'b25be33', updatedCommit: '26b0b9d' },
  'ancient-egypt-astronomy': { publishedAt: '2026-03-28', updatedAt: '2026-11-23', publishedCommit: 'b25be33', updatedCommit: '26b0b9d' },
  'daily-horoscope-habit': { publishedAt: '2026-04-21', updatedAt: '2026-12-06', publishedCommit: 'a9383ed', updatedCommit: 'b9440c6' },
  'zodiac-in-medieval-art': { publishedAt: '2026-11-21', updatedAt: '2026-11-23', publishedCommit: 'd58e507', updatedCommit: '26b0b9d' },
  'lunar-calendar-rule': { publishedAt: '2026-11-21', updatedAt: '2026-11-23', publishedCommit: 'd58e507', updatedCommit: '26b0b9d' },
  'saturn-return-psychology': { publishedAt: '2026-11-21', updatedAt: '2026-11-23', publishedCommit: 'd58e507', updatedCommit: '26b0b9d' },
  'star-name-etymology': { publishedAt: '2026-11-21', updatedAt: '2026-11-23', publishedCommit: 'd58e507', updatedCommit: '26b0b9d' },
  'islamic-astronomy-legacy': { publishedAt: '2026-11-21', updatedAt: '2026-11-23', publishedCommit: 'd58e507', updatedCommit: '26b0b9d' },
  'my-chinese-zodiac-sign': { publishedAt: '2026-11-30', updatedAt: '2026-11-30', publishedCommit: 'e30e7da', updatedCommit: 'e30e7da' },
  'zodiac-sign-dates': { publishedAt: '2026-11-30', updatedAt: '2026-11-30', publishedCommit: 'e30e7da', updatedCommit: 'e30e7da' },
  'saju-terms-guide': { publishedAt: '2026-11-30', updatedAt: '2026-11-30', publishedCommit: 'e30e7da', updatedCommit: 'e30e7da' },
};

/**
 * Date the 24 sign pages (/zodiac/[sign], /chinese-zodiac/[animal]) and the
 * daily-page guidance copy were last revised (P0-3 de-duplication update).
 * Used for EditorialMeta's content basis date and sitemap lastmod.
 */
export const SIGN_CONTENT_BASIS_DATE = '2026-12-24';

/**
 * Daily horoscope ledger rule. Each daily reading is issued for one KST date:
 * datePublished is that date's 00:00+09:00 and dateModified is the generation
 * timestamp stored with the reading, never earlier than the issue instant.
 */
export function dailyIssueInstant(date: string): string {
  return `${date}T00:00:00+09:00`;
}

export function dailyModifiedInstant(date: string, generatedAt?: string): string {
  const issue = dailyIssueInstant(date);
  if (!generatedAt) return issue;
  const generated = Date.parse(generatedAt);
  if (!Number.isFinite(generated)) return issue;
  return generated > Date.parse(issue) ? new Date(generated).toISOString() : issue;
}

/** KST midnight Date for a YYYY-MM-DD ledger date, used for sitemap lastmod. */
export function ledgerDateToSitemapDate(date: string): Date {
  return new Date(`${date}T00:00:00+09:00`);
}
