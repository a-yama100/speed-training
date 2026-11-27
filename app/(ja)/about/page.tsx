import { AboutContent } from '@/components/AboutContent'
import { aboutMetadata } from '../../_meta'

export const metadata = aboutMetadata('ja')

export default function JaAboutPage() {
  return <AboutContent lang="ja" />
}
