function validCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function isValidEditorialDate(value?: string, referenceDate?: string): boolean {
  if (!value || !validCalendarDate(value)) return false;
  const limit = referenceDate ?? new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  return validCalendarDate(limit) && value <= limit;
}

export const GUIDE_REFERENCES: Record<string, { label: string; href: string }[]> = {
  'zodiac-compatibility': [{ label: 'Britannica — Zodiac: elements and scientific limits', href: 'https://www.britannica.com/topic/zodiac' }],
  'horoscope-history': [
    { label: 'Britannica — Zodiac: the Babylonian division around 500 BCE', href: 'https://www.britannica.com/topic/zodiac' },
    { label: 'Britannica — Astrology in the Hellenistic period', href: 'https://www.britannica.com/topic/astrology/Astrology-in-the-Hellenistic-period-3rd-century-bce-to-3rd-century-ce' },
  ],
  'tarot-guide': [{ label: 'Britannica — Tarot: history and 78-card deck structure', href: 'https://www.britannica.com/topic/tarot' }],
  numerology: [{ label: 'Britannica — Numerology: a cultural divination practice, not scientific prediction', href: 'https://kids.britannica.com/scholars/article/numerology/56499' }],
  'past-life-culture': [{ label: 'Britannica — Reincarnation: differing religious and philosophical traditions', href: 'https://www.britannica.com/topic/reincarnation' }],
  'fortune-tips': [{ label: 'StarFate — editorial, AI and correction policy (the routine is an editorial example)', href: '/about' }],
};
