import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { companyConfig } from '@/lib/config'
import CTA from '@/components/CTA'
import ServiceCard from '@/components/ServiceCard'
import PackageCard from '@/components/PackageCard'
import TestimonialCard from '@/components/TestimonialCard'
import Process from '@/components/Process'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Professional audio visual production services in Portland, Oregon. Weddings, corporate events, conferences, and private parties.',
}

// Example testimonials - replace with real ones
const testimonials = [
  {
    quote: 'The team handled everything flawlessly. Our corporate conference ran without a single technical hiccup, and their on-site support was invaluable.',
    author: 'Sarah Chen',
    role: 'Event Coordinator',
    event: 'Corporate Conference 2024',
  },
  {
    quote: 'Our wedding day was perfect, and the audio quality for both ceremony and reception was exceptional. They made sure every guest could hear clearly.',
    author: 'Michael and Jessica',
    role: 'Couple',
    event: 'Wedding Reception',
  },
  {
    quote: 'Professional, reliable, and incredibly easy to work with. They integrated seamlessly with our hotel\'s existing systems and made the hybrid event setup look effortless.',
    author: 'David Martinez',
    role: 'Hotel Events Manager',
    event: 'Hybrid Conference',
  },
  {
    quote: 'The planning process was thorough, and the site walkthrough caught several potential issues before they became problems. Great attention to detail.',
    author: 'Amanda Foster',
    role: 'Corporate Planner',
    event: 'Product Launch',
  },
  {
    quote: 'We\'ve worked with many AV companies, and this team stands out for their communication and reliability. They truly understand event production.',
    author: 'Robert Kim',
    role: 'Production Manager',
    event: 'Annual Gala',
  },
  {
    quote: 'The lighting design transformed our venue, and the audio setup was crystal clear. Our guests were impressed, and we couldn\'t have been happier.',
    author: 'Emily Thompson',
    role: 'Event Host',
    event: 'Private Party',
  },
]

const eventTypes = [
  'Weddings',
  'Corporate Events',
  'Conferences',
  'Private Parties',
  'Hotel Breakouts',
  'Hybrid Events',
]

const services = [
  {
    title: 'Audio Production',
    description: 'Professional sound systems for any venue size, from intimate ceremonies to large receptions and conferences.',
    image: '/images/audio.jpg',
    features: [
      'Wireless microphones',
      'Mixing consoles',
      'Speaker systems',
      'Monitor systems',
    ],
  },
  {
    title: 'Video & Projection',
    description: 'High-quality projection and display solutions for presentations, live feeds, and visual content.',
    image: '/images/video.jpg',
    features: [
      'Projection mapping',
      'LED walls',
      'Live switching',
      'Content management',
    ],
  },
  {
    title: 'Lighting Design',
    description: 'Atmospheric lighting that enhances your event space and creates the perfect mood.',
    image: '/images/lighting.jpg',
    features: [
      'Ambient lighting',
      'Stage lighting',
      'DMX control',
      'Color coordination',
    ],
  },
]

const packages = [
  {
    name: 'Essential',
    price: 'Starting at $1,200',
    description: 'Perfect for smaller events and intimate gatherings.',
    features: [
      'Basic sound system',
      'Wireless microphone',
      'On-site technician',
      '4-hour coverage',
    ],
  },
  {
    name: 'Professional',
    price: 'Starting at $2,500',
    description: 'Comprehensive AV solution for most events.',
    features: [
      'Full sound system',
      'Multiple microphones',
      'Basic lighting',
      'Projection setup',
      'Dedicated technician',
      '8-hour coverage',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 'Starting at $4,500',
    description: 'Complete production package for large-scale events.',
    features: [
      'Full production suite',
      'Advanced lighting design',
      'Multi-camera video',
      'Livestream capabilities',
      'Technical director',
      'Full-day coverage',
    ],
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-1 mb-6">
              Premium Audio Visual Production in Portland
            </h1>
            <p className="text-body text-xl mb-8 max-w-2xl mx-auto">
              Professional AV services for weddings, corporate events, and
              private parties. Experienced crew, reliable equipment, and
              planning-first approach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Request a Quote
              </Link>
              <Link href="/services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar - Event Types */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container-custom">
          <p className="text-center text-sm uppercase tracking-wider text-gray-400 mb-6">
            Trusted for
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {eventTypes.map((type) => (
              <div key={type} className="text-lg font-medium">
                {type}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Our Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              From audio and video to lighting and staging, we provide
              comprehensive AV solutions tailored to your event.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Capabilities */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Why Choose Us</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="heading-3 mb-2">Planning First</h3>
                  <p className="text-body">
                    We conduct thorough site walkthroughs and create detailed
                    technical plans before your event. This proactive approach
                    prevents issues and ensures smooth execution.
                  </p>
                </div>
                <div>
                  <h3 className="heading-3 mb-2">Experienced Crew</h3>
                  <p className="text-body">
                    Our technicians have years of experience in event
                    production. They understand the nuances of live events and
                    can adapt quickly to changing needs.
                  </p>
                </div>
                <div>
                  <h3 className="heading-3 mb-2">Redundancy & Reliability</h3>
                  <p className="text-body">
                    We build redundancy into every system. Backup equipment and
                    thorough testing ensure your event runs flawlessly, even if
                    something unexpected occurs.
                  </p>
                </div>
                <div>
                  <h3 className="heading-3 mb-2">Clean Installations</h3>
                  <p className="text-body">
                    Professional cable management and equipment placement mean
                    your venue looks polished. We take pride in clean, organized
                    setups that enhance rather than distract from your event.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/equipment.jpg"
                alt="Professional AV equipment setup"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Packages Teaser */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Event Packages</h2>
            <p className="text-body max-w-2xl mx-auto">
              We offer flexible packages to suit events of all sizes. All
              packages include professional equipment, experienced technicians,
              and comprehensive support.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} />
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-body mb-4">
              Need something custom? We're happy to create a tailored solution.
            </p>
            <Link href="/contact" className="btn-primary">
              Get Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <Process />

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">What Clients Say</h2>
            <p className="text-body max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to
              say about working with us.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Ready to Get Started?"
        description="Let's discuss your event and create a custom AV solution that exceeds your expectations."
      />
    </>
  )
}

