import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

import { SiteFooter, SiteHeader } from '@/components/site-shell'

export const metadata: Metadata = {
  metadataBase: new URL('https://avatar.net.id'),
  title: { default: 'AVATAR — Independent Systems Workshop', template: '%s | AVATAR' },
  description: 'We build the stuff that makes the stuff work. Networks, servers, software, automation—and the weird bits in between.',
  openGraph: { title: 'AVATAR — Independent Systems Workshop', description: 'A little chaos. A lot of engineering.', url: 'https://avatar.net.id', siteName: 'AVATAR', type: 'website' },
  icons: { icon: '/brand/favicon.svg', apple: '/brand/avatar-icon.svg' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#eae7dd',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
