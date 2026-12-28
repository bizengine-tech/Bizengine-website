
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bizengine.in'),

  title: {
    default: 'Bizengine | Digital Marketing & Online Business Solutions in Meerut',
    template: '%s | Bizengine',
  },

  description:
    'Bizengine helps businesses grow online with digital marketing, social media management, website designing, e-commerce setup and training in Meerut.',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Bizengine | Complete Online Business Solutions',
    description:
      'Grow your business online with Bizengine. Digital marketing, website designing, social media management and e-commerce solutions in Meerut.',
    url: 'https://bizengine.in',
    siteName: 'Bizengine',
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Bizengine | Complete Online Business Solutions',
    description:
      'Digital marketing, website designing and e-commerce solutions for growing businesses.',
  },

  robots: {
    index: true,
    follow: true,
  },

  generator: 'Next.js',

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

