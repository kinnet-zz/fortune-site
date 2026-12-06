import React from 'react';
import { isValidEditorialDate } from '../lib/editorial';

export type EditorialMetaProps = {
  lang: 'ko' | 'en' | 'ja' | 'zh';
  publishedAt?: string;
  updatedAt?: string;
  contentBasisDate?: string;
  sources?: { label: string; href: string }[];
};

const copy = {
  ko: { author: 'StarFate 운영자', published: '최초 발행', updated: '수정일', basis: '콘텐츠 기준일', unregistered: '기준일 미등록', sources: '참고 자료', none: '등록된 참고 자료가 없습니다.', peer: '참고 자료 목록은 동료 심사를 의미하지 않습니다.', method: '방법론 및 편집 정책', note: '오락을 위한 콘텐츠이며 의학적·재정적 판단을 대신하지 않습니다.' },
  en: { author: 'StarFate team', published: 'First published', updated: 'Updated', basis: 'Content basis date', unregistered: 'Basis date not recorded', sources: 'References', none: 'No references are registered.', peer: 'A reference list does not imply peer review.', method: 'Methodology and editorial policy', note: 'For entertainment only; not a substitute for medical or financial advice.' },
  ja: { author: 'StarFate 運営チーム', published: '初回公開', updated: '更新日', basis: 'コンテンツ基準日', unregistered: '基準日未登録', sources: '参考資料', none: '登録された参考資料はありません。', peer: '参考資料の掲載は査読を意味しません。', method: '方法と編集方針', note: '娯楽目的のコンテンツであり、医療・金融上の判断に代わるものではありません。' },
} as const;

export function EditorialMeta({ lang, publishedAt, updatedAt, contentBasisDate, sources = [] }: EditorialMetaProps) {
  const text = copy[lang === 'zh' ? 'en' : lang];
  const publication = isValidEditorialDate(publishedAt) ? publishedAt : undefined;
  const update = isValidEditorialDate(updatedAt) ? updatedAt : undefined;
  const basis = isValidEditorialDate(contentBasisDate) ? contentBasisDate : text.unregistered;
  return (
    <aside className="editorial-meta my-6 rounded-xl border border-white/15 p-4 text-left text-xs leading-6 text-[#bdc5d1] [&_a]:underline [&_h3]:text-xs [&_h3]:mt-2" aria-label={text.method}>
      <p>{text.author}</p>
      {publication && <p>{text.published}: <time dateTime={publication}>{publication}</time></p>}
      {update && <p>{text.updated}: <time dateTime={update}>{update}</time></p>}
      <p>{text.basis}: {basis}</p>
      <section>
        <h3>{text.sources}</h3>
        {sources.length ? <ul>{sources.map((source, index) => <li key={`${source.href}-${index}`}><a href={source.href}>{source.label}</a></li>)}</ul> : <p>{text.none}</p>}
        <p>{text.peer}</p>
      </section>
      <p><a href="/about">{text.method}</a></p>
      <p>{text.note}</p>
    </aside>
  );
}
