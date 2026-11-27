import type { Lang } from '@/app/_meta'

// 今のページの、もう一方の言語の同じパス。日本語はルート、英語は /en の下
export function otherLangPath(lang: Lang, pathname: string): string {
  if (lang === 'ja') return pathname === '/' ? '/en' : '/en' + pathname
  const rest = pathname.replace(/^\/en(?=\/|$)/, '')
  return rest || '/'
}
