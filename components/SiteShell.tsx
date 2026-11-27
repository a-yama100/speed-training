import Script from 'next/script'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { jsonLd } from '@/lib/security/escapeHtml'
import { BASE, type Lang } from '@/app/_meta'

const gaId = process.env.NEXT_PUBLIC_GA_ID || ''

// 日本語（ルート）と英語（/en）のルートレイアウトで共通の html・body
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const isJa = lang === 'ja'
  return (
    <html lang={lang}>
      <body className="font-sans antialiased bg-gray-50 text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": isJa ? "処理速度トレーニング" : "Speed Processing Training",
              "url": isJa ? BASE + "/" : BASE + "/en",
              "inLanguage": lang,
              "description": isJa
                ? "ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものにすばやく注意を向けて判断する練習ができます。"
                : "Free adaptive cognitive speed-of-processing training inspired by the ACTIVE study. Train visual attention and processing speed.",
              "applicationCategory": "HealthApplication",
              "operatingSystem": "Web",
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
              "creator": { "@type": "Organization", "name": "PH AI Works", "url": "https://www.phaiworks.com" }
            })
          }}
        />
        <Header lang={lang} />
        <main className="min-h-screen">{children}</main>
        <Footer lang={lang} />
        {gaId && (
          <>
            <Script
              src={"https://www.googletagmanager.com/gtag/js?id=" + gaId}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','" + gaId + "');"}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
