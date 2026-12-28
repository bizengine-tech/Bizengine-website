
import type { Metadata } from 'next'
import { InnerPage } from '@/components/inner-page'

const SITE_URL = 'https://www.bizengine.in'

export const metadata: Metadata = {
  title: {
    absolute: 'Contact Bizengine | Digital Marketing Agency in Meerut',
  },

  description:
    'Contact Bizengine in Meerut for digital marketing, website development, social media management, e-commerce setup and business consulting. Call or email our team.',

  keywords: [
    'Contact Bizengine',
    'Digital Marketing Agency Meerut Contact',
    'Website Development Meerut',
    'Business Solutions Meerut',
    'Bizengine Meerut',
  ],

  alternates: {
    canonical: `${SITE_URL}/contact`,
  },

  openGraph: {
    title: 'Contact Bizengine | Business Solutions in Meerut',
    description:
      'Get in touch with Bizengine for digital marketing, website development and complete online business solutions in Meerut.',
    url: `${SITE_URL}/contact`,
    siteName: 'Bizengine',
    locale: 'en_IN',
    type: 'website',
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="Ready when you are"
      title="Let’s build"
      accent="what’s next."
      intro="Tell us where you want to go. We’ll help you find the smartest way forward."
      items={[
        {
          title: 'Start with a conversation',
          text: 'Share a little about your business and what you want to improve. No pressure, just a clear next step.',
        },
        {
          title: 'Email us directly',
          text: 'bizengine10@gmail.com — we’ll get back to you with a thoughtful response.',
        },
        {
          title: 'Based in Meerut',
          text: 'Visit BizEngine at Grand Square, Meerut, or message us before stopping by.',
        },
      ]}
      showInquiry
    />
  )
}
