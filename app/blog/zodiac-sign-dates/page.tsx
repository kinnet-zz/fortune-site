import type { Metadata } from 'next';
import BlogArticleView from '@/components/BlogArticleView';
import { getArticle, getArticleContent, relatedArticles } from '@/lib/blog-content';

export const metadata: Metadata = {
  title: '12별자리 날짜와 경계일 총정리 — 생일로 내 별자리 찾기 | StarFate',
  description:
    '3월 21일과 2월 19일 같은 경계일에 태어났다면 별자리가 달라질 수 있습니다. 12별자리 날짜 표, 경계일 처리법, 1월 1일·12월 25일·2월 29일생의 실제 별자리까지.',
  alternates: { canonical: 'https://starfate.day/blog/zodiac-sign-dates' },
  openGraph: {
    title: '12별자리 날짜와 경계일 총정리',
    description: '경계일 출생자의 별자리는 해와 시각에 따라 달라집니다. 12별자리 날짜 표와 대표 사례.',
    type: 'article',
  },
};

export default function Page() {
  const article = getArticle('zodiac-sign-dates');
  const content = getArticleContent('zodiac-sign-dates');
  if (!article || !content) return null;
  return <BlogArticleView article={article} content={content} related={relatedArticles('zodiac-sign-dates')} />;
}
