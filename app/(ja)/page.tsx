import { HomeContent } from '@/components/HomeContent'
import { homeMetadata } from '../_meta'

export const metadata = homeMetadata('ja')

export default function JaHomePage() {
  return <HomeContent lang="ja" />
}
