import type { Metadata } from 'next'

export type Lang = 'ja' | 'en'
export type PagePath = '' | '/about'

export const BASE = 'https://speed.phaiworks.com'

// 言語ごとの URL。日本語はルート、英語は /en の下
export function pathFor(lang: Lang, path: PagePath): string {
  if (lang === 'ja') return path || '/'
  return '/en' + path
}

// サイト全体の metadata（ルートレイアウトで使う）
export function siteMetadata(lang: Lang): Metadata {
  if (lang === 'ja') {
    return {
      metadataBase: new URL(BASE),
      title: {
        default: '処理速度トレーニング - ACTIVE研究をもとにした無料の脳トレ',
        template: '%s | 処理速度トレーニング',
      },
      description: 'ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものにすばやく注意を向けて判断する練習ができます。難易度は成績に合わせて自動で調整されます。',
      openGraph: {
        type: 'website',
        locale: 'ja_JP',
        alternateLocale: 'en_US',
        siteName: '処理速度トレーニング',
        title: '処理速度トレーニング - ACTIVE研究をもとにした無料の脳トレ',
        description: 'ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものに注意を向ける力と、判断の速さを鍛えます。',
      },
      icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
      robots: { index: true, follow: true },
      twitter: {
        card: 'summary_large_image',
        title: '処理速度トレーニング - ACTIVE研究をもとにした無料の脳トレ',
        description: 'ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものに注意を向ける力と、判断の速さを鍛えます。',
      },
    }
  }
  return {
    metadataBase: new URL(BASE),
    title: {
      default: 'Speed Processing Training - Cognitive Training Based on the ACTIVE Study',
      template: '%s | Speed Processing Training',
    },
    description: 'Free adaptive speed-of-processing training based on the ACTIVE study. Practice noticing and judging what you see quickly. The difficulty adjusts to how well you do.',
    keywords: ['cognitive training', 'speed of processing', 'ACTIVE study', 'brain training', 'visual attention', 'processing speed', 'cognitive reserve', 'dementia prevention', 'free brain training'],
    openGraph: {
      type: 'website',
      locale: 'en_US',
      alternateLocale: 'ja_JP',
      siteName: 'Speed Processing Training',
      title: 'Speed Processing Training - Free Cognitive Training Based on the ACTIVE Study',
      description: 'Free adaptive speed-of-processing training based on the ACTIVE study. Practice noticing and judging what you see quickly.',
    },
    icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }] },
    robots: { index: true, follow: true },
    twitter: {
      card: 'summary_large_image',
      title: 'Speed Processing Training - Cognitive Training Based on the ACTIVE Study',
      description: 'Free adaptive speed-of-processing training. Practice noticing and judging what you see quickly.',
    },
  }
}

// ページごとの canonical・hreflang・OG の URL
function alternatesFor(lang: Lang, path: PagePath): Metadata['alternates'] {
  return {
    canonical: pathFor(lang, path),
    languages: {
      ja: pathFor('ja', path),
      en: pathFor('en', path),
      'x-default': pathFor('ja', path),
    },
  }
}

export function homeMetadata(lang: Lang): Metadata {
  const site = siteMetadata(lang)
  return {
    alternates: alternatesFor(lang, ''),
    openGraph: { ...site.openGraph, url: pathFor(lang, '') },
  }
}

export function aboutMetadata(lang: Lang): Metadata {
  const site = siteMetadata(lang)
  if (lang === 'ja') {
    return {
      title: 'ACTIVE研究について',
      description: 'ACTIVE研究の内容と結果を紹介します。20年間の追跡調査では、追加のトレーニングも受けた処理速度トレーニングのグループで、認知症と診断されるリスクが、トレーニングなしのグループより25%低かったと報告されています。',
      alternates: alternatesFor(lang, '/about'),
      openGraph: { ...site.openGraph, url: pathFor(lang, '/about'), title: 'ACTIVE研究について | 処理速度トレーニング' },
    }
  }
  return {
    title: 'About the ACTIVE Study Research',
    description: 'About the ACTIVE study and its results. In the 20-year follow-up, the speed-of-processing training group that also received booster sessions had a 25% lower risk of a dementia diagnosis than the no-training group.',
    alternates: alternatesFor(lang, '/about'),
    openGraph: { ...site.openGraph, url: pathFor(lang, '/about'), title: 'About the ACTIVE Study Research | Speed Processing Training' },
  }
}
