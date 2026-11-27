"use client"
import SpeedTraining from '@/components/SpeedTraining'

const ALT = '自宅のテーブルでノートパソコンを使い、目と注意力のトレーニングをする年配の女性'

export default function JaHomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <p className="text-sm text-blue-600 font-medium mb-1">ACTIVE研究に基づく</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">スピード処理トレーニング</h1>
        {/* eslint-disable-next-line @next/next/no-img-element -- 同じ origin の静的ファイル。next/image の最適化は使わない */}
        <img src="/media/hero.webp" alt={ALT} width={1600} height={679} className="mt-5 mb-5 aspect-[1600/679] w-full rounded-xl object-cover" />
        <p className="text-gray-500 text-sm max-w-lg mx-auto">
          20年間の追跡調査で、認知症になるリスクが25%下がったと報告された研究があります。このページは、その研究をもとにした目と注意力のトレーニングです。難易度は成績に合わせて自動で調整されます。
        </p>
      </div>
      <SpeedTraining lang="ja" />
      <div className="mt-10 bg-white rounded-xl border border-gray-200 p-6 text-sm text-gray-600 space-y-3">
        <h2 className="font-bold text-gray-900 text-base">トレーニングの仕組み</h2>
        <p>画面の中央に出た絵を見分けながら、その周りに一瞬だけ出る青い丸の位置も覚えます。こうして、2つのものに同時に注意を向ける力（<strong>分割的注意</strong>）と、見たものをすばやく判断する力（<strong>情報処理速度</strong>）を鍛えます。ACTIVE研究のスピード処理トレーニングと同じ種類の課題です。</p>
        <p>難易度は、回答の結果に応じてその場で変わります。正解すると、絵が表示される時間が短くなり、まぎらわしい丸が増え、青い丸が中央から離れた位置に出るようになります。常に「少し難しい」と感じる程度の負荷で練習できます。</p>
        <p className="text-xs text-gray-400">公開された研究をもとにした無料の学習用ツールです。医療機器ではなく、治療を目的としたものでもありません。健康についてのご相談は、医師などの専門家にしてください。</p>
      </div>
    </div>
  )
}
