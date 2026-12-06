import type { Metadata } from 'next';
import BlogArticleView from '@/components/BlogArticleView';
import { getArticle, getArticleContent, relatedArticles } from '@/lib/blog-content';

const habitArticle = getArticle('daily-horoscope-habit')!;

export const metadata: Metadata = {
  title: `${habitArticle.title.ko} | StarFate`,
  description: habitArticle.description.ko,
  alternates: { canonical: 'https://starfate.day/blog/daily-horoscope-habit' },
  openGraph: {
    title: habitArticle.title.ko,
    description: habitArticle.description.ko,
    type: 'article',
  },
};

export default function Page() {
  const article = getArticle('daily-horoscope-habit');
  const content = getArticleContent('daily-horoscope-habit');
  if (!article || !content) return null;
  return <BlogArticleView article={article} content={content} related={relatedArticles('daily-horoscope-habit')} />;
}
