import type { Metadata } from 'next'
import '../globals.css'
import { SiteShell } from '@/components/SiteShell'
import { siteMetadata } from '../_meta'

export const metadata: Metadata = siteMetadata('ja')

export default function JaRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="ja">{children}</SiteShell>
}
