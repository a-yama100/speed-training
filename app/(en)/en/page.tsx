import { HomeContent } from '@/components/HomeContent'
import { homeMetadata } from '../../_meta'

export const metadata = homeMetadata('en')

export default function EnHomePage() {
  return <HomeContent lang="en" />
}
