import { MetadataRoute } from 'next';

/**
 * 검색엔진 크롤러만 동적 OG 이미지 경로를 크롤링하지 않도록 막는다.
 * 카카오톡·X·페이스북 등 소셜 미리보기 봇은 아래 '*' 그룹을 따르므로
 * 공유 카드 이미지는 그대로 노출된다.
 */
const SEARCH_CRAWLERS = ['Googlebot', 'Yeti', 'Y!J-BRW', 'bingbot', 'Baiduspider'];

/** app/opengraph-image.tsx 가 만드는 /opengraph-image?<hash> 와 하위 세그먼트 경로 */
export const OG_IMAGE_PATHS = ['/opengraph-image', '/*/opengraph-image'];

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots['rules'] = [
    {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    ...SEARCH_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: ['/api/', ...OG_IMAGE_PATHS],
    })),
  ];

  return {
    rules,
    sitemap: 'https://starfate.day/sitemap.xml',
  };
}
