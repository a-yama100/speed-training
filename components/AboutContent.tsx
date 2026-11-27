import type { Lang } from '@/app/_meta'

export function AboutContent({ lang }: { lang: Lang }) {
  if (lang === 'ja') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">ACTIVE研究について</h1>
        <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-4">
          <p><strong>ACTIVE（Advanced Cognitive Training for Independent and Vital Elderly）研究</strong>は、高齢者を対象に認知トレーニングの効果を調べた、大規模で長期の無作為化対照試験（参加者を無作為にグループ分けして効果を比べる試験）です。</p>
          <p>米国国立衛生研究所（NIH）および国立老化研究所（NIA）の資金提供を受け、1998年から65歳以上の高齢者2,802名が参加しました。参加者は、処理速度、記憶力、推論力のトレーニングを受ける3つのグループと、トレーニングを受けないグループ（比較用）の4つに、無作為に分けられました。</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">主な結果: 認知症と診断されるリスクが25%低い（追加のトレーニングも受けたグループ）</h2>
          <p>20年間追跡した結果、認知症と診断されるリスクが統計的に有意に下がったのは、<strong>ブースターセッション（後日の追加トレーニング）付きの処理速度トレーニング</strong>だけでした。このグループでは、アルツハイマー病を含む認知症と診断されるリスクが、トレーニングを受けないグループより25%低かったと報告されています。</p>
          <p>記憶力と推論力のトレーニングのグループでは、トレーニングを受けないグループとの統計的に有意な差は認められませんでした。ブースターセッションを受けなかった処理速度トレーニングのグループでも、有意な差はありませんでした。</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">処理速度トレーニングの結果について考えられている理由</h2>
          <p>考えられている理由の1つは、次のようなものです。処理速度トレーニングでは、意識しなくても身につく学習（<strong>暗黙的学習</strong>）が中心になります。この学習には、基底核や大脳皮質の広い範囲が関わります。これらの領域は、アルツハイマー病の初期には比較的損傷を受けにくい部分です。一方、記憶力のトレーニングは海馬を使いますが、海馬はアルツハイマー病で最初に影響を受ける領域です。この説明は仮説で、まだ確かめられてはいません。</p>
          <p>難易度が成績に応じて変わるため、いつも少し難しい課題に取り組めます。こうした負荷が、脳が変化して成長する力（<strong>神経可塑性</strong>）を引き出し、脳の働きの余力（<strong>認知予備能</strong>）を高めるのではないかと考えられています。</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">このツールについて</h2>
          <p>この無料ツールは、ACTIVE研究で使われたUFOV（有効視野）トレーニングの手法をもとに作った学習用のツールです。医療機器ではなく、病気の診断・予防・治療を目的としたものでもありません。このツール自体の効果は確かめていません。</p>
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
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About the Research</h1>
      <div className="prose prose-gray max-w-none text-sm leading-relaxed space-y-4">
        <p>The <strong>ACTIVE (Advanced Cognitive Training for Independent and Vital Elderly) study</strong> is a large, long-term randomized controlled trial (a study that splits people into groups at random and compares the results) of cognitive training in older adults.</p>
        <p>Funded by the U.S. National Institutes of Health (NIH) and the National Institute on Aging (NIA), the study enrolled 2,802 adults aged 65 and older starting in 1998. Participants were randomly assigned to one of four groups: speed-of-processing training, memory training, reasoning training, or a no-training control group.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">Key Finding: 25% Lower Risk of a Dementia Diagnosis (Group With Booster Sessions)</h2>
        <p>After 20 years of follow-up, only one intervention showed a statistically significant reduction in dementia diagnosis: <strong>speed-of-processing training combined with booster sessions</strong> (extra training sessions given later) was linked to a 25% lower risk of a diagnosis of Alzheimer&apos;s disease and related dementias than the no-training group.</p>
        <p>The memory training and reasoning training groups showed no statistically significant difference from the no-training group. The speed training group without booster sessions also showed no significant difference.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">Possible Reasons for the Result</h2>
        <p>One proposed explanation is as follows. Speed training relies mainly on <strong>implicit learning</strong> (skills you pick up without conscious effort). This type of learning uses the basal ganglia and wide areas of the cerebral cortex, which are relatively resistant to early Alzheimer&apos;s damage. Memory training, by contrast, relies on the hippocampus, one of the first areas the disease damages. This explanation is a hypothesis and has not been confirmed.</p>
        <p>Because the difficulty adjusts to your level, the task always stays a little challenging. Researchers think this kind of challenge may draw on <strong>neuroplasticity</strong> (the brain&apos;s ability to change and adapt) and add to <strong>cognitive reserve</strong> (extra capacity that helps the brain cope with damage).</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">About This Tool</h2>
        <p>This free tool is based on the UFOV (Useful Field of View) training method used in the ACTIVE study. It is a learning tool, not a medical device, and it is not intended to diagnose, prevent or treat any disease. We have not tested the effect of this tool itself.</p>
        <h2 className="text-xl font-bold text-gray-900 mt-8">References</h2>
        <ul className="text-xs text-gray-500 space-y-1 list-none pl-0">
          <li>Edwards, J.D., et al. (2026). Impact of cognitive training on claims-based diagnosed dementia over 20 years: evidence from the ACTIVE study. <em>Alzheimer&apos;s &amp; Dementia</em>.</li>
          <li>Johns Hopkins Medicine. Cognitive Speed Training Linked to Lower Dementia Incidence Up To 20 Years Later.</li>
          <li>National Institutes of Health. Cognitive speed training over weeks may delay the diagnosis of dementia over decades.</li>
        </ul>
      </div>
    </div>
  )
}
