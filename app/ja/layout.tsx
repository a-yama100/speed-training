import type { Metadata } from 'next'

// /ja のトップは client component のため、ここで日本語の title・description を付ける
export const metadata: Metadata = {
  title: {
    default: '処理速度トレーニング - ACTIVE研究をもとにした無料の脳トレ',
    template: '%s | 処理速度トレーニング',
  },
  description: 'ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものに注意を向ける力と、判断の速さを鍛えます。難易度は成績に合わせて自動で調整されます。',
  openGraph: {
    locale: 'ja_JP',
    siteName: '処理速度トレーニング',
    title: '処理速度トレーニング - ACTIVE研究をもとにした無料の脳トレ',
    description: 'ACTIVE研究をもとにした、無料で使える処理速度トレーニングです。見たものに注意を向ける力と、判断の速さを鍛えます。',
  },
}

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ja">{children}</div>
}
