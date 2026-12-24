'use client';

import React from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/useLang';
import { t } from '@/lib/i18n';
import { siteCopy } from '@/lib/site-copy';
import type { ChineseZodiacEntry } from '@/lib/chinese-zodiac-data';
import { getChineseZodiacDeep } from '@/lib/chinese-zodiac-deep';
import { EditorialMeta } from '@/components/EditorialMeta';
import RelatedLinks from '@/components/RelatedLinks';
import { animalRelated } from '@/lib/internal-links';
import type { Lang } from '@/lib/i18n';

export interface ChineseAnimalKo {
  slug: string;
  name: string;
  emoji: string;
  years: string;
  nextYear: string;
  element: string;
  color: string;
  personality: string;
  love: string;
  money: string;
  career: string;
  compatible: string;
  incompatible: string;
  lucky: { color: string; number: string; direction: string };
  traits: string[];
  weaknesses: string[];
}

const ELEMENT_NAMES: Record<string, Record<Exclude<Lang, 'ko'>, string>> = {
  물: { en: 'Water 💧', zh: '水 💧', ja: '水 💧' },
  땅: { en: 'Earth 🌍', zh: '土 🌍', ja: '土 🌍' },
  나무: { en: 'Wood 🌿', zh: '木 🌿', ja: '木 🌿' },
  불: { en: 'Fire 🔥', zh: '火 🔥', ja: '火 🔥' },
  금: { en: 'Metal ⚙️', zh: '金 ⚙️', ja: '金 ⚙️' },
  흙: { en: 'Earth 🌍', zh: '土 🌍', ja: '土 🌍' },
  '나무/흙': { en: 'Wood/Earth', zh: '木/土', ja: '木/土' },
};

const OTHER_ANIMALS_LABEL: Record<Lang, string> = {
  ko: '다른 띠 보기',
  en: 'Other animals',
  zh: '其他生肖',
  ja: '他の干支',
};

const bgStyle = {
  background: '#101620',
  minHeight: '100vh',
};

export default function ChineseZodiacDetailView({
  data,
  referenceDate,
  localized,
  index,
  otherAnimals,
}: {
  data: ChineseAnimalKo;
  referenceDate: string;
  localized: Record<Lang, ChineseZodiacEntry>;
  index: number;
  otherAnimals: { slug: string; emoji: string; name: Record<Lang, string> }[];
}) {
  const { lang } = useLang();
  const tr = t(lang);
  const copy = siteCopy(lang);
  const isKo = lang === 'ko';
  const entry = localized[lang];
  const unit = lang === 'ja' || lang === 'zh' ? '年' : '';
  const displayName = `${tr.chineseZodiacAnimals[index]}${unit}`;
  const element = isKo ? data.element : ELEMENT_NAMES[data.element]?.[lang as Exclude<Lang, 'ko'>] ?? data.element;
  const deep = isKo ? getChineseZodiacDeep(data.slug, new Date(referenceDate)) : undefined;
  const animalName = otherAnimals.find((a) => a.slug === data.slug)?.name ?? {
    ko: data.name,
    en: data.name,
    ja: data.name,
    zh: data.name,
  };
  const faqStructuredData = deep
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: deep.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null;

  return (
    <div style={bgStyle}>
      <div className="max-w-3xl mx-auto px-6 py-16 text-[#f2f0ea]/80">
        <Link href="/chinese-zodiac" className="text-[#e6ecf5] hover:text-[#e6ecf5] text-sm mb-8 inline-block">
          {tr.backHome}
        </Link>

        {/* 헤더 */}
        <header className="mb-10 text-center">
          <div className="text-7xl mb-4">{data.emoji}</div>
          <h1 className="text-4xl font-bold text-[#f2f0ea] mb-2">{displayName}</h1>
          <div className="flex justify-center gap-3 mt-4 flex-wrap">
            <span className="px-3 py-1 rounded-full text-sm bg-[#101620]/[0.04] border border-white/10 text-[#bdc5d1]">
              🔥 {isKo ? `원소: ${element}` : element}
            </span>
            <span className="px-3 py-1 rounded-full text-sm bg-[#101620]/[0.04] border border-white/10 text-[#bdc5d1]">
              📅 {isKo ? `다음 ${data.name} 해: ${data.nextYear}년` : `${data.nextYear}`}
            </span>
          </div>
          <EditorialMeta lang={lang} contentBasisDate={new Date(new Date(referenceDate).getTime() + 9 * 3600_000).toISOString().slice(0, 10)} sources={[
            { label: 'Hong Kong Observatory — Gregorian–Lunar calendar tables', href: 'https://www.hko.gov.hk/en/gts/time/conversion.htm' },
            { label: 'Hong Kong Observatory — Stems, branches and two-hour periods', href: 'https://www.hko.gov.hk/en/gts/time/stemsandbranches.htm' },
            { label: 'Hong Kong Observatory — Apparent solar time', href: 'https://www.hko.gov.hk/en/gts/time/basicterms-apparentsolartime.htm' },
          ]} />
        </header>

        {/* 해당 연도 */}
        <section className="mb-8 p-6 rounded-2xl bg-[#101620]/[0.04] border border-white/10">
          <h2 className="text-base font-bold text-[#f2f0ea] mb-2">
            📅 {isKo ? `${data.name} 해당 연도` : tr.recentYearsLabel}
          </h2>
          <p className="text-[#bdc5d1] text-sm leading-relaxed">{data.years}</p>
        </section>

        {/* 핵심 특성 */}
        <section className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-green-500/10 border border-green-500/20">
              <h3 className="text-base font-bold text-[#2f6b4a] mb-3">{isKo ? '💪 강점' : tr.strengthsLabel}</h3>
              <ul className="space-y-1">
                {(isKo ? data.traits : entry.traits).map((item) => (
                  <li key={item} className="text-sm text-[#f2f0ea]/72 flex items-center gap-2">
                    <span className="text-[#2f6b4a]">·</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20">
              <h3 className="text-base font-bold text-[#9b3a3a] mb-3">{isKo ? '⚠️ 약점' : tr.weaknessesLabel}</h3>
              <ul className="space-y-1">
                {(isKo ? data.weaknesses : entry.weaknesses.split(/,\s*/)).map((item) => (
                  <li key={item} className="text-sm text-[#f2f0ea]/72 flex items-center gap-2">
                    <span className="text-[#9b3a3a]">·</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 성격 / 연애 / 금전 / 직업 */}
        {[
          { icon: '🌟', title: isKo ? '성격 & 특징' : tr.personalityLabel, content: isKo ? data.personality : entry.personality },
          ...(isKo
            ? [
                { icon: '💕', title: '연애운', content: data.love },
                { icon: '💰', title: '금전운', content: data.money },
                { icon: '💼', title: '직업운', content: data.career },
              ]
            : []),
        ].map(({ icon, title, content }) => (
          <section key={title} className="mb-6 p-6 rounded-2xl bg-[#101620]/[0.04] border border-white/10">
            <h2 className="text-lg font-bold text-[#f2f0ea] mb-3">{icon} {title}</h2>
            <p className="leading-relaxed text-[#f2f0ea]/72">{content}</p>
          </section>
        ))}

        {/* 궁합 & 직업 적성 */}
        <section className="mb-8 p-6 rounded-2xl bg-[#101620]/[0.04] border border-white/10">
          <h2 className="text-lg font-bold text-[#f2f0ea] mb-4">{isKo ? '💞 궁합' : copy.baseCompatible}</h2>
          <div className={`grid gap-4 ${isKo ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
            <div>
              {isKo ? (
                <p className="text-sm text-[#2f6b4a] font-semibold mb-1">✅ 잘 맞는 띠</p>
              ) : (
                <p className="text-sm text-[#2f6b4a] font-semibold mb-1">{tr.compatibleAnimalsLabel}</p>
              )}
              <p className="text-[#f2f0ea]/72 text-sm">{isKo ? data.compatible : entry.compatible}</p>
            </div>
            <div>
              <p className="text-sm text-[#9b3a3a] font-semibold mb-1">{isKo ? '⚠️ 주의할 띠' : tr.careersLabel}</p>
              <p className="text-[#f2f0ea]/72 text-sm">{isKo ? data.incompatible : entry.careers}</p>
            </div>
          </div>
        </section>

        {/* 행운 (한국어 상세에만 존재) */}
        {isKo && (
          <section className="mb-10 p-6 rounded-2xl bg-[#e6ecf5]/10 border border-[#e6ecf5]/25">
            <h2 className="text-lg font-bold text-[#f2f0ea] mb-4">🍀 행운의 상징</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div>
                <p className="text-[#e6ecf5] font-semibold mb-1">행운의 색</p>
                <p className="text-[#bdc5d1]">{data.lucky.color}</p>
              </div>
              <div>
                <p className="text-[#e6ecf5] font-semibold mb-1">행운의 숫자</p>
                <p className="text-[#bdc5d1]">{data.lucky.number}</p>
              </div>
              <div>
                <p className="text-[#e6ecf5] font-semibold mb-1">행운의 방향</p>
                <p className="text-[#bdc5d1]">{data.lucky.direction}</p>
              </div>
            </div>
          </section>
        )}

        {/* 심화 해설 (한국어) — 띠별 고유 본문 */}
        {deep && (
          <>
            {deep.sections.map((section) => (
              <section key={section.title} className="mb-6 p-6 rounded-2xl bg-[#101620]/[0.04] border border-white/10">
                <h2 className="text-lg font-bold text-[#f2f0ea] mb-3">
                  {section.icon} {section.title}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`leading-relaxed text-[#f2f0ea]/72 ${index < section.paragraphs.length - 1 ? 'mb-3' : ''}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {deep.boundaryTable && <div className="my-8 overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <caption className="text-left mb-3 font-semibold">{deep.boundaryTable.caption}</caption>
                <thead><tr>{['기준', '날짜·구간', '판정 시 주의'].map((label) => <th key={label} scope="col" className="border border-white/20 p-3">{label}</th>)}</tr></thead>
                <tbody>{deep.boundaryTable.rows.map(([label, date, note]) => <tr key={label}><th scope="row" className="border border-white/20 p-3">{label}</th><td className="border border-white/20 p-3">{date}</td><td className="border border-white/20 p-3">{note}</td></tr>)}</tbody>
              </table>
              <a className="underline text-sm" href={deep.boundaryTable.source}>공식 연도별 변환표 (홍콩 천문대)</a>
            </div>}
            <section className="mb-6 p-6 rounded-2xl bg-[#101620]/[0.04] border border-white/10">
              <h2 className="text-lg font-bold text-[#f2f0ea] mb-4">❓ 자주 묻는 질문</h2>
              <dl className="space-y-4">
                {deep.faq.map((item) => (
                  <div key={item.q}>
                    <dt className="text-sm font-semibold text-[#e6ecf5] mb-1">{item.q}</dt>
                    <dd className="text-sm leading-relaxed text-[#f2f0ea]/72">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {faqStructuredData && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData).replace(/</g, '\\u003c') }}
              />
            )}
          </>
        )}

        {/* CTA */}
        <div className="text-center p-8 rounded-2xl border border-[rgba(184,199,220,0.14)] bg-[#121722]">
          <p className="text-[#bdc5d1] mb-4 text-sm">
            {isKo ? `오늘 ${data.name}의 운세가 궁금하다면?` : copy.chineseZodiac.ctaTitle}
          </p>
          <Link href="/" className="btn-primary text-sm">
            {tr.chineseZodiacCTA} →
          </Link>
        </div>

        {/* 이 띠와 이어지는 페이지 (P0-4 문맥 내부링크) */}
        <RelatedLinks links={animalRelated(data.slug, animalName)} />

        {/* 다른 띠 보기 */}
        <nav className="mt-10">
          <h3 className="text-sm text-[#9aa3b2] mb-3 font-semibold uppercase tracking-widest">
            {OTHER_ANIMALS_LABEL[lang]}
          </h3>
          <div className="flex flex-wrap gap-2">
            {otherAnimals
              .filter((a) => a.slug !== data.slug)
              .map((a) => (
                <Link
                  key={a.slug}
                  href={`/chinese-zodiac/${a.slug}`}
                  className="px-3 py-1 rounded-full text-xs border border-white/10 text-[#bdc5d1] hover:border-[#3a4a61] hover:text-[#e6ecf5] transition-colors"
                >
                  {a.emoji} {a.name[lang]}{unit}
                </Link>
              ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
