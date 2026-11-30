import type { Metadata } from 'next';
import BlogArticleView from '@/components/BlogArticleView';
import { getArticle, getArticleContent, relatedArticles } from '@/lib/blog-content';

export const metadata: Metadata = {
  title: '내 띠 확인하는 법 — 설날 기준과 입춘 기준, 12띠 연도 표 | StarFate',
  description:
    '2000년 1월생은 용띠가 아니고, 1996년 2월 초생은 쥐띠가 아니다. 띠가 바뀌는 진짜 기준과 1~2월 출생자가 자주 틀리는 네 가지 사례, 12띠 연도 표.',
  alternates: { canonical: 'https://starfate.day/blog/my-chinese-zodiac-sign' },
  openGraph: {
    title: '내 띠 확인하는 법 — 설날 기준과 입춘 기준',
    description: '띠는 1월 1일에 바뀌지 않습니다. 설날과 입춘, 두 기준의 차이를 정리했습니다.',
    type: 'article',
  },
};

export default function Page() {
  const article = getArticle('my-chinese-zodiac-sign');
  const content = getArticleContent('my-chinese-zodiac-sign');
  if (!article || !content) return null;
  return <BlogArticleView article={article} content={content} related={relatedArticles('my-chinese-zodiac-sign')} />;
}
