import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: '개인정보처리방침 | StarFate',
  description: 'StarFate의 생년월일 처리, 얼굴 사진(이미지)의 Google Gemini API 전송·국외 이전, 서버 저장 및 삭제, 접속 로그, 쿠키, Google Analytics 및 AdSense 데이터 처리 방침입니다.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children;
}
