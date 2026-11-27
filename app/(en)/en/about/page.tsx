import { AboutContent } from '@/components/AboutContent'
import { aboutMetadata } from '../../../_meta'

export const metadata = aboutMetadata('en')

export default function EnAboutPage() {
  return <AboutContent lang="en" />
}
