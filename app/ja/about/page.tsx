import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ACTIVE研究について',
  description: 'ACTIVE研究の詳しい内容を紹介します。この研究では、20年間の追跡調査により、スピード処理トレーニングで認知症のリスクが25%下がることが実証されました。',
}

export default function JaAboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">ACTIVE研究について</h1>
      <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-4">
        <p><strong>ACTIVE（Advanced Cognitive Training for Independent and Vital Elderly）研究</strong>は、認知トレーニングと認知症予防について行われた、世界最大かつ最長の無作為化対照試験（参加者を無作為にグループ分けして効果を比べる試験）です。</p>
        <p>米国国立衛生研究所（NIH）および国立老化研究所（NIA）の資金提供を受け、1998年から65歳以上の高齢者2,802名が参加しました。参加者は、スピード処理の訓練、記憶力の訓練、推論力の訓練、訓練なし（比較用）の4つのグループに無作為に分けられました。</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">主な結果: 認知症のリスクが25%低下</h2>
        <p>20年間追跡した結果、認知症と診断されるリスクが統計的に有意に下がったのは、<strong>ブースターセッション（後日の追加トレーニング）付きのスピード処理トレーニング</strong>だけでした。アルツハイマー病を含む認知症のリスクが25%下がりました。</p>
        <p>記憶力トレーニングと推論力トレーニングには、長期的な予防効果は認められませんでした。また、ブースターセッションを受けなかったスピード処理訓練群にも有意な効果はなく、継続的な訓練の重要性が示されました。</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">なぜスピード処理トレーニングが有効なのか</h2>
        <p>スピード処理トレーニングでは、意識しなくても身につく学習（<strong>暗黙的学習</strong>）が中心になります。この学習には、基底核や大脳皮質の広い範囲が関わります。これらの領域は、アルツハイマー病の初期には比較的損傷を受けにくい部分です。一方、記憶力のトレーニングは海馬を使いますが、海馬はアルツハイマー病で最初に影響を受ける領域です。</p>
        <p>難易度が成績に応じて変わるため、脳には常に適度な負荷がかかります。これにより、脳が変化して成長する力（<strong>神経可塑性</strong>）が引き出され、脳の働きの余力（<strong>認知予備能</strong>）が高まります。</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">このツールについて</h2>
        <p>この無料ツールは、ACTIVE研究で使われたUFOV（有効視野）トレーニングの手法をもとに作った学習用のツールです。医療機器ではなく、治療を目的としたものでもありません。</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">参考文献</h2>
        <ul className="text-xs text-gray-500 space-y-1 list-none pl-0">
          <li>Edwards, J.D., et al. (2026). Impact of cognitive training on claims-based diagnosed dementia over 20 years: evidence from the ACTIVE study. Alzheimer&apos;s &amp; Dementia.</li>
          <li>Johns Hopkins Medicine. Cognitive Speed Training Linked to Lower Dementia Incidence Up To 20 Years Later.</li>
          <li>National Institutes of Health. Cognitive speed training over weeks may delay the diagnosis of dementia over decades.</li>
        </ul>
      </div>
    </div>
  )
}
