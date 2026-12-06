const BASE_YEAR: Record<string, number> = {
  rat: 2020, ox: 2021, tiger: 2022, rabbit: 2023, dragon: 2024, snake: 2025,
  horse: 2026, goat: 2027, monkey: 2028, rooster: 2029, dog: 2030, pig: 2031,
};

export interface ChineseZodiacYearSequence {
  years: string;
  nextYear: number;
}

/** Calendar-year labels, not a birth-sign boundary calculator. */
export function getChineseZodiacYears(slug: string, referenceDate: Date): ChineseZodiacYearSequence {
  const baseYear = BASE_YEAR[slug];
  if (!Object.prototype.hasOwnProperty.call(BASE_YEAR, slug)) throw new RangeError(`Unknown Chinese zodiac slug: ${slug}`);
  const timestamp = referenceDate.getTime();
  if (!Number.isFinite(timestamp)) throw new RangeError('Invalid reference date');
  // The service's date basis is KST, independent of the build/server timezone.
  const year = new Date(timestamp + 9 * 60 * 60 * 1000).getUTCFullYear();
  const firstYear = baseYear + Math.floor((year - baseYear) / 12) * 12;
  const years = Array.from({ length: 9 }, (_, index) => firstYear - 96 + index * 12);
  const nextYear = firstYear + 12;
  return { years: years.join(', '), nextYear };
}
