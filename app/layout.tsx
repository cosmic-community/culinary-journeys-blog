import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Culinary Journeys Blog - Food Travel Stories from Around the World',
  description: 'Discover authentic food experiences, street food culture, and culinary adventures from passionate food writers exploring the world\'s most delicious destinations.',
  keywords: 'food travel, culinary adventures, street food, food culture, travel blog, food writers',
  authors: [{ name: 'Culinary Journeys Team' }],
  openGraph: {
    title: 'Culinary Journeys Blog - Food Travel Stories',
    description: 'Discover authentic food experiences and culinary adventures from around the world',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Culinary Journeys Blog - Food Travel Stories',
    description: 'Discover authentic food experiences and culinary adventures from around the world',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-white">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}