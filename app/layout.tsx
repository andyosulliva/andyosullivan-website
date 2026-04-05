import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: "Andy O'Sullivan | Public Speaking Coach London",
  description:
    "Andy O'Sullivan is a public speaking coach London professionals trust. 5-time bestselling author. 20+ years helping people overcome speaking anxiety at work.",
  metadataBase: new URL('https://www.andyosullivan.com'),
  openGraph: {
    title: "Andy O'Sullivan | Public Speaking Coach London",
    description:
      "Andy O'Sullivan is a public speaking coach London professionals trust. 5-time bestselling author. 20+ years helping people overcome speaking anxiety at work.",
    url: 'https://www.andyosullivan.com',
    siteName: "Andy O'Sullivan",
    locale: 'en_GB',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.andyosullivan.com',
  },
  other: {
    'application/ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: "Andy O'Sullivan",
      jobTitle: 'Public Speaking Coach',
      description:
        '5-time bestselling author and public speaking coach with over 20 years experience helping professionals overcome speaking anxiety in meetings and presentations.',
      url: 'https://www.andyosullivan.com',
      email: 'hello@confidentyou.training',
      sameAs: ['https://www.confidentyou.training'],
      knowsAbout: [
        'Public speaking coaching',
        'Speaking anxiety',
        'Meeting confidence',
        'Presentation anxiety',
        'Fear of public speaking',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Confident You Training',
        url: 'https://www.confidentyou.training',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'London',
        addressCountry: 'GB',
      },
    }),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  )
}
