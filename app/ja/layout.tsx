import type { Metadata } from 'next'

// /ja のトップは client component のため、ここで日本語の title・description を付ける
export const metadata: Metadata = {
  title: {
    default: 'スピード処理トレーニング - ACTIVE研究をもとにした無料の脳トレ',
    template: '%s | スピード処理トレーニング',
  },
  description: 'ACTIVE研究をもとにした無料のスピード処理トレーニング。目で見たものに注意を向ける力と、判断の速さを鍛えます。難しさは成績に合わせて自動で変わります。',
  openGraph: {
    locale: 'ja_JP',
    siteName: 'スピード処理トレーニング',
    title: 'スピード処理トレーニング - ACTIVE研究をもとにした無料の脳トレ',
    description: 'ACTIVE研究をもとにした無料のスピード処理トレーニング。目で見たものに注意を向ける力と、判断の速さを鍛えます。',
  },
}

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ja">{children}</div>
}
