import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bellfone-Dash',
  description: 'Unified Google Ads + Meta Ads Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" style={{ backgroundColor: 'hsl(0 0% 5%)', color: 'hsl(0 0% 95%)' }}>
      <body>{children}</body>
    </html>
  )
}
