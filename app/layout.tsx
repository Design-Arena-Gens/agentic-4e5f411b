import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Animal Alphabet Adventure',
  description: 'A fun, interactive alphabet learning experience for kids',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
