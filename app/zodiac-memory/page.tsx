export const runtime = 'edge';

import type { Metadata } from 'next';
import ZodiacMemoryClient from '@/components/ZodiacMemoryClient';
import { ZodiacMemoryInfo } from '@/components/InfoSections';

export const metadata: Metadata = {
  title: '별자리 기억 게임 🌟 | StarFate',
  description: '별자리 카드 쌍을 기억하고 모두 맞춰라! 레벨이 오를수록 카드가 늘고 시간이 짧아집니다.',
  alternates: { canonical: '/zodiac-memory' },
  openGraph: {
    title: '별자리 기억 게임 🌟 | StarFate',
    description: '별자리 카드 쌍을 기억하고 모두 맞춰라!',
    type: 'website',
    url: 'https://starfate.day/zodiac-memory',
    siteName: 'StarFate',
    images: [{ url: 'https://starfate.day/og-image.png', width: 1200, height: 630 }],
  },
};

export default function ZodiacMemoryPage() {
  return (
    <div style={{ background: '#101620', minHeight: '100vh' }}>
      <ZodiacMemoryClient />
      <ZodiacMemoryInfo />
    </div>
  );
}
