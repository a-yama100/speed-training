"use client"
import SpeedTraining from '@/components/SpeedTraining'

const ALT = 'An older woman doing a short visual attention exercise on a laptop at home'

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-6">
        <p className="text-sm text-blue-600 font-medium mb-1">Based on the ACTIVE Study</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Speed Processing Training</h1>
        {/* eslint-disable-next-line @next/next/no-img-element -- 同じ origin の静的ファイル。next/image の最適化は使わない */}
        <img src="/media/hero.webp" alt={ALT} width={1600} height={679} className="mt-5 mb-5 aspect-[1600/679] w-full rounded-xl object-cover" />
        <p className="text-gray-500 text-sm max-w-lg mx-auto">
          A visual attention exercise based on a study that followed people for 20 years and found a 25% lower risk of dementia. The difficulty adjusts to how well you do.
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
