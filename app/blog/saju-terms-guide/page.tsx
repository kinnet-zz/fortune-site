import type { Metadata } from 'next';
import BlogArticleView from '@/components/BlogArticleView';
import { getArticle, getArticleContent, relatedArticles } from '@/lib/blog-content';

export const metadata: Metadata = {
  title: '사주 용어 정리 — 식신, 정관, 용신, 대운이 무슨 말인지 | StarFate',
  description:
    '상담을 받고 나면 남는 말들, 식신·정관·편재·용신·대운·신살. 십신 열 가지 관계표와 함께 각 용어가 실제로 무엇을 가리키는지, 상담 전에 알아두면 좋은 태도까지 정리했습니다.',
  alternates: { canonical: 'https://starfate.day/blog/saju-terms-guide' },
  openGraph: {
    title: '사주 용어 정리 — 식신, 정관, 용신, 대운',
    description: '상담에서 듣는 용어를 미리 알고 가면 질문이 달라집니다.',
    type: 'article',
  },
};

export default function Page() {
  const article = getArticle('saju-terms-guide');
  const content = getArticleContent('saju-terms-guide');
  if (!article || !content) return null;
  return <BlogArticleView article={article} content={content} related={relatedArticles('saju-terms-guide')} />;
}
