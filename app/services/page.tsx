
import type { Metadata } from 'next'

import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { SiteFooter } from '../../components/site-footer'
import { SiteHeader } from '../../components/site-header'
import { serviceList } from '../../lib/services'

const SITE_URL = 'https://www.bizengine.in'

export const metadata: Metadata = {
  title: {
    absolute: 'Business & Digital Marketing Services in Meerut | Bizengine',
  },
  description:
    'Explore Bizengine services in Meerut, including digital marketing, website development, social media management, B2B business setup, e-commerce and business consulting.',
  keywords: [
    'Business Services in Meerut',
    'Digital Marketing Services Meerut',
    'Website Development Meerut',
    'Social Media Management Meerut',
    'B2B Business Setup Meerut',
    'E-commerce Services Meerut',
    'Business Consulting Meerut',
  ],
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'Business & Digital Marketing Services in Meerut | Bizengine',
    description:
      'Explore digital marketing, website development, social media management, e-commerce and B2B business services from Bizengine.',
    url: `${SITE_URL}/services`,
    siteName: 'Bizengine',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ServicesPage() {
  return (
    <main className="services-page">
      <SiteHeader />

      <section className="services-page-hero">
        <div className="container">
          <span className="section-kicker">Our services</span>

          <h1>
            Business &amp; digital marketing services
            <em> in Meerut.</em>
          </h1>

          <p>
            Explore digital marketing, website development, social media
            management, B2B business setup and business consulting services
            designed to support your business goals.
          </p>
        </div>
      </section>

      <section className="services-page-content">
        <div className="container">
          <div className="services-page-heading">
            <div>
              <span className="section-kicker">Explore what we do</span>
              <h2>
                One team for your <span>next move.</span>
              </h2>
            </div>

            <p>
              Choose a service to see what it includes, who it can help,
              and how to get started.
            </p>
          </div>

          <div className="services-page-grid">
            {serviceList.map((service, index) => (
              <a
                className="services-page-card"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <span className="services-page-card-top">
                  <span>0{index + 1}</span>
                  <ArrowUpRight size={18} />
                </span>

                <span className="services-page-card-icon">
                  <CheckCircle2 size={20} />
                </span>

                <h3>{service.title}</h3>

                <p>{service.shortDescription}</p>

                <span className="services-page-card-link">
                  Explore service <ArrowRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

