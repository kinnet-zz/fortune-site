'use client';

import React from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/useLang';
import { RELATED_HEADING, type RelatedLink } from '@/lib/internal-links';

/**
 * Contextual "read next" links (P0-4). Rendered inside the page body, below
 * the main content, so a reader connects to the matching tool, guide or sign
 * page from the topic at hand.
 */
export default function RelatedLinks({
  links,
  className = '',
}: {
  links: RelatedLink[];
  className?: string;
}) {
  const { lang } = useLang();
  if (links.length === 0) return null;

  return (
    <nav aria-label={RELATED_HEADING[lang]} className={`mt-10 ${className}`}>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9aa3b2]">
        {RELATED_HEADING[lang]}
      </h2>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex h-full items-center justify-between gap-3 rounded-xl border border-[rgba(184,199,220,0.14)] bg-[#101620] px-4 py-3 text-sm leading-snug text-[#bdc5d1] transition-colors hover:border-[rgba(184,199,220,0.34)] hover:text-[#e6ecf5]"
            >
              <span className="text-keep-all">{link.label[lang] ?? link.label.ko}</span>
              <span aria-hidden="true" className="flex-shrink-0">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
