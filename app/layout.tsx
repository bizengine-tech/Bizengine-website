

import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bizengine.in'),

  applicationName: 'Bizengine',

  title: {
    default: 'Digital Marketing Agency in Meerut | Bizengine',
    template: '%s | Bizengine',
  },

  description:
    'Looking for a digital marketing agency in Meerut? Bizengine offers digital marketing, website development, social media management, e-commerce setup and business solutions.',

  openGraph: {
    title: 'Bizengine | Digital Marketing & Business Solutions in Meerut',
    description:
      'Grow your business with Bizengine. Get digital marketing, website development, social media management and e-commerce solutions in Meerut.',
    url: 'https://www.bizengine.in/',
    siteName: 'Bizengine',
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Bizengine | Digital Marketing Agency in Meerut',
    description:
      'Digital marketing, website development, social media management and e-commerce solutions for growing businesses.',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  authors: [
    {
      name: 'Bizengine',
      url: 'https://www.bizengine.in',
    },
  ],

  creator: 'Bizengine',
  publisher: 'Bizengine',

  category: 'Business Services',

  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}


