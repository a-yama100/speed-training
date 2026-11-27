import type { MetadataRoute } from 'next'

// 日本語（ルート）と英語（/en）を対にして載せる
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://speed.phaiworks.com'
  const pages = [
    { ja: '/', en: '/en', freq: 'weekly' as const, priority: [1, 0.9] },
    { ja: '/about', en: '/en/about', freq: 'monthly' as const, priority: [0.8, 0.7] },
  ]
  return pages.flatMap(p => {
    const languages = { ja: base + p.ja, en: base + p.en, 'x-default': base + p.ja }
    return [
      { url: base + p.ja, lastModified: new Date(), changeFrequency: p.freq, priority: p.priority[0], alternates: { languages } },
      { url: base + p.en, lastModified: new Date(), changeFrequency: p.freq, priority: p.priority[1], alternates: { languages } },
    ]
  })
}
