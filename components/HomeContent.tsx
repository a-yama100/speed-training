import SpeedTraining from '@/components/SpeedTraining'
import type { Lang } from '@/app/_meta'

// h1 はここで1か所にまとめる
export const HOME_H1: Record<Lang, string> = {
  ja: '処理速度トレーニング',
  en: 'Speed Processing Training',
}

const ALT_JA = '自宅のテーブルでノートパソコンを使い、処理速度トレーニングに取り組む年配の女性'
const ALT_EN = 'An older woman doing a short visual attention exercise on a laptop at home'

export function HomeContent({ lang }: { lang: Lang }) {
  if (lang === 'ja') {
    const ALT = ALT_JA
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center mb-6">
          <p className="text-sm text-blue-600 font-medium mb-1">ACTIVE研究をもとに制作</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{HOME_H1.ja}</h1>
          {/* eslint-disable-next-line @next/next/no-img-element -- 同じ origin の静的ファイル。next/image の最適化は使わない */}
          <img src="/media/hero.webp" alt={ALT} width={1600} height={679} className="mt-5 mb-5 aspect-[1600/679] w-full rounded-xl object-cover" />
          <p className="text-gray-500 text-sm">
            ACTIVE研究の20年間の追跡調査では、追加のトレーニングも受けた処理速度トレーニングのグループで、認知症と診断されるリスクが25%低かったと報告されています。このページでは、その研究をもとにした課題に取り組めます。難易度は成績に合わせて自動で調整されます。このページ自体の効果は確かめていません。
          </p>
        </div>
        <SpeedTraining lang="ja" />
        <div className="mt-10 bg-white rounded-xl border border-gray-200 p-6 text-sm text-gray-600 space-y-3">
          <h2 className="font-bold text-gray-900 text-base">トレーニングの仕組み</h2>
          <p>画面の中央に出た絵を見分けながら、その周りに一瞬だけ出る青い丸の位置も覚えます。こうして、2つのものに同時に注意を向ける力（<strong>分割的注意</strong>）と、見たものをすばやく判断する力（<strong>情報処理速度</strong>）を使う練習です。ACTIVE研究の処理速度トレーニングを参考にした課題です。</p>
          <p>難易度は、回答の結果に応じてその場で変わります。正解すると、絵が表示される時間が短くなり、まぎらわしい丸が増え、青い丸が中央から離れた位置に出るようになります。成績に合わせて、少しずつ難しい課題に取り組めます。</p>
          <p className="text-xs text-gray-400">公開された研究をもとにした無料の学習用ツールです。医療機器ではなく、病気の診断・予防・治療を目的としたものでもありません。このツール自体の効果は確かめていません。健康についてのご相談は、医師などの専門家にしてください。</p>
        </div>
      </div>
    )
  }
  const ALT = ALT_EN
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <p className="text-sm text-blue-600 font-medium mb-1">Based on the ACTIVE Study</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{HOME_H1.en}</h1>
        {/* eslint-disable-next-line @next/next/no-img-element -- 同じ origin の静的ファイル。next/image の最適化は使わない */}
        <img src="/media/hero.webp" alt={ALT} width={1600} height={679} className="mt-5 mb-5 aspect-[1600/679] w-full rounded-xl object-cover" />
        <p className="text-gray-500 text-sm">
          In the 20-year follow-up of the ACTIVE study, the speed-training group that also received booster sessions had a 25% lower risk of a dementia diagnosis. This page offers an exercise based on that study. The difficulty adjusts to how well you do. We have not tested the effect of this page itself.
        </p>
      </div>
      <SpeedTraining lang="en" />
      <div className="mt-10 bg-white rounded-xl border border-gray-200 p-6 text-sm text-gray-600 space-y-3">
        <h2 className="font-bold text-gray-900 text-base">How This Works</h2>
        <p>You identify the object in the center of the screen while also noting where a blue dot flashes around it. This trains your <strong>divided attention</strong> (paying attention to two things at once) and your <strong>processing speed</strong>. It is the same kind of task used in the ACTIVE study&apos;s speed training.</p>
        <p>The difficulty changes as you play. When you answer correctly, the images stay on screen for a shorter time, more distracting circles appear, and the dot moves further from the center. This keeps the task challenging but not too hard.</p>
        <p className="text-xs text-gray-400">This is a free learning tool based on published research. It is not a medical device or a medical treatment. For medical advice, please talk to your doctor.</p>
      </div>
    </div>
  )
}
