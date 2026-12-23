import JsonLd from '@/src/components/JsonLd'
import { breadcrumbSchema, pageMetadata, site } from '@/src/lib/site'
import { Mail, MapPin, Phone } from 'lucide-react'
import { mapsUrl } from '@/src/lib/site'
import ContactForm from './ContactForm'

export const metadata = pageMetadata('Contact Pixelate in Dubai', `Discuss event production, AVL and design with Pixelate. Call +971 55 557 0449 or find us at ${site.streetAddress}, Dubai.`, '/contact')

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0F1419] px-5 pt-28 pb-20 text-white sm:pt-40 lg:pt-48">
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">Contact Us</h1>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-gray-300">
            Planning an event? Leave your details and our Dubai team will call you back.
          </p>
        </div>
        <ContactForm />
        <address className="grid max-w-sm gap-5 text-gray-300 not-italic lg:self-start">
          <a className="flex gap-4 hover:text-white" href={`tel:${site.phone}`}><Phone size={20} />+971 55 557 0449</a>
          <a className="flex gap-4 hover:text-white" href={`mailto:${site.email}`}><Mail size={20} />{site.email}</a>
          <a className="flex gap-4 hover:text-white" href={mapsUrl}><MapPin className="shrink-0" size={20} />{site.address}</a>
        </address>
      </div>
    </main>
  )
}
