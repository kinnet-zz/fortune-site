'use client';
import { guideDiagramData } from '@/lib/guide-diagrams';
import type { Lang } from '@/lib/guide-data';

export default function GuideDiagram({ slug, lang }: { slug: string; lang: Lang }) {
  const data = guideDiagramData[slug];
  if (!data || !['ko', 'en', 'ja'].includes(lang)) return null;
  const table = data[lang as 'ko' | 'en' | 'ja'];
  return <div className="overflow-x-auto my-6"><table className="w-full text-sm text-left" aria-label={table.caption}><caption className="text-left text-[#f2f0ea] font-semibold mb-2">{table.caption}</caption><thead><tr>{table.headers.map((header) => <th key={header} scope="col" className="border border-white/20 p-3 text-[#f2f0ea]">{header}</th>)}</tr></thead><tbody>{table.rows.map(([label, value]) => <tr key={label}><th scope="row" className="border border-white/20 p-3 text-[#f2f0ea]">{label}</th><td className="border border-white/20 p-3 text-[#bdc5d1]">{value}</td></tr>)}</tbody></table></div>;
}
