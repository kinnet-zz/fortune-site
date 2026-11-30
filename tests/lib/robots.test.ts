import { describe, expect, it } from 'vitest';
import robots, { OG_IMAGE_PATHS } from '../../app/robots';

type Rule = {
  userAgent?: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
};

const SEARCH_CRAWLERS = ['Googlebot', 'Yeti', 'Y!J-BRW', 'bingbot', 'Baiduspider'];

function rules(): Rule[] {
  const value = robots().rules;
  return (Array.isArray(value) ? value : [value]) as Rule[];
}

function group(userAgent: string): Rule {
  const rule = rules().find((entry) => entry.userAgent === userAgent);
  expect(rule, `${userAgent} 그룹이 robots.txt에 없습니다`).toBeDefined();
  return rule as Rule;
}

function list(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

describe('robots.txt 동적 OG 이미지 차단', () => {
  it('Googlebot 등 검색엔진 크롤러는 OG 이미지 경로를 크롤링하지 않는다', () => {
    for (const crawler of SEARCH_CRAWLERS) {
      const rule = group(crawler);
      const disallow = list(rule.disallow);

      expect(disallow).toContain('/opengraph-image');
      expect(disallow).toContain('/*/opengraph-image');
      expect(disallow).toContain('/api/');
      expect(list(rule.allow)).toContain('/');
    }
  });

  it('소셜 미리보기 봇이 따르는 * 그룹은 OG 이미지를 계속 읽을 수 있다', () => {
    const rule = group('*');
    const disallow = list(rule.disallow);

    expect(list(rule.allow)).toContain('/');
    expect(disallow).toEqual(['/api/']);
    for (const path of OG_IMAGE_PATHS) {
      expect(disallow).not.toContain(path);
    }
  });

  it('사이트맵 위치는 그대로 유지한다', () => {
    expect(robots().sitemap).toBe('https://starfate.day/sitemap.xml');
  });
});
