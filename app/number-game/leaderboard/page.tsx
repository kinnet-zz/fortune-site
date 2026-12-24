export const runtime = 'edge';

import type { Metadata } from 'next';
import LeaderboardClient from '@/components/LeaderboardClient';
import { LeaderboardInfo } from '@/components/InfoSections';

export const metadata: Metadata = {
  title: 'TOP 100 랭킹 🏆 | 숫자 순서 게임 — StarFate',
  description: '숫자 순서 게임 TOP 100 랭킹. 도달한 레벨과 레벨당 평균 시간으로 순위가 정해집니다.',
  alternates: { canonical: '/number-game/leaderboard' },
  // P0-4: the ranking is a live list that changes with every submission and
  // has no standalone search value, so it stays reachable (200) but is left
  // out of the index and the sitemap.
  robots: { index: false, follow: true },
};

export default function LeaderboardPage() {
  return (
    <div style={{ background: '#101620', minHeight: '100vh' }}>
      <LeaderboardClient />
      <LeaderboardInfo />
    </div>
  );
}
