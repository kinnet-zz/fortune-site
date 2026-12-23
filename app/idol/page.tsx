export const runtime = 'edge';

import type { Metadata } from 'next';
import IdolClient from '@/components/IdolClient';
import { IdolAgencyInfo } from '@/components/InfoSections';

const ogData = {
  ko: {
    title: '나는 어느 소속사 스타일? | SM · JYP · YG · HYBE 소속사 스타일 안내',
    description: 'SM, JYP, YG, HYBE 각 소속사 아이돌의 외모 특성을 소개합니다. (사진 분석 서비스는 개인정보 보호 기준 정비를 위해 일시 중단 중입니다.)',
  },
  en: {
    title: 'Which K-Pop Agency Fits Your Face? | SM · JYP · YG · HYBE',
    description: 'Learn the visual traits of SM, JYP, YG, and HYBE idols. (Photo analysis is temporarily paused while we update our privacy safeguards.)',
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
