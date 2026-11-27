import type { Metadata } from 'next'
import '../globals.css'
import { SiteShell } from '@/components/SiteShell'
import { siteMetadata } from '../_meta'

export const metadata: Metadata = siteMetadata('en')

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="en">{children}</SiteShell>
}
