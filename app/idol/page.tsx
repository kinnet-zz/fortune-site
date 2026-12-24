export const runtime = 'edge';

import type { Metadata } from 'next';
import IdolClient from '@/components/IdolClient';
import { IdolAgencyInfo } from '@/components/InfoSections';

const ogData = {
  ko: {
    title: 'K-Pop 소속사 테스트 일시 중단 안내 | StarFate',
    description: '얼굴 사진 분석 서비스는 개인정보 보호 기준 정비를 위해 2026년 12월 24일부터 일시 중단 중이며, 현재 사진을 수집하지 않습니다.',
  },
  en: {
    title: 'K-Pop Agency Test Temporarily Paused | StarFate',
    description: 'Face photo analysis has been temporarily paused since December 24, 2026 while we update our privacy safeguards. We are not currently collecting photos.',
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { lang = 'ko' } = await searchParams;
  const isEn = lang === 'en';
  const { title, description } = isEn ? ogData.en : ogData.ko;
  const url = isEn
    ? 'https://starfate.day/idol?lang=en'
    : 'https://starfate.day/idol';

  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: {
      title,
      description,
      type: 'website',
      url,
      siteName: 'StarFate',
      images: [
        {
          url: 'https://starfate.day/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://starfate.day/og-image.png'],
    },
    alternates: {
      canonical: url,
      languages: {
        'ko': 'https://starfate.day/idol',
        'en': 'https://starfate.day/idol?lang=en',
      },
    },
  };
}

const bgStyle = {
  background: 'linear-gradient(160deg, #121722 0%, #121722 100%)',
};

export default function IdolPage() {
  return (
    <div style={bgStyle}>
      <IdolClient />
      <IdolAgencyInfo />
    </div>
  );
}
