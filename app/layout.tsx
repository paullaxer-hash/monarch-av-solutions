import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { companyConfig } from '@/lib/config'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: `${companyConfig.name} | ${companyConfig.tagline}`,
    template: `%s | ${companyConfig.name}`,
  },
  description: `Professional audio visual production services in Portland, Oregon. Weddings, corporate events, conferences, and private parties. Full-service AV with experienced crew.`,
  keywords: ['AV production', 'audio visual', 'Portland', 'Oregon', 'wedding AV', 'corporate events', 'conference AV', 'event production'],
  authors: [{ name: companyConfig.name }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://monarchavsolutions.com',
    siteName: companyConfig.name,
    title: `${companyConfig.name} | ${companyConfig.tagline}`,
    description: 'Professional audio visual production services in Portland, Oregon.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: companyConfig.name,
    description: 'Professional audio visual production services',
    address: {
      '@type': 'PostalAddress',
      addressLocality: companyConfig.address.city,
      addressRegion: companyConfig.address.state,
      postalCode: companyConfig.address.zip,
    },
    telephone: companyConfig.phone,
    email: companyConfig.email,
    areaServed: companyConfig.serviceArea,
    priceRange: '$$',
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

