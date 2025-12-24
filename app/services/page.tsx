import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTA from '@/components/CTA'
import ServiceCard from '@/components/ServiceCard'
import WhatToExpect from '@/components/WhatToExpect'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive audio visual services including audio, video, lighting, staging, livestream, and hybrid event solutions.',
}

const services = [
  {
    title: 'Audio Production',
    description: 'Professional sound systems designed for clarity and coverage. From intimate ceremonies to large receptions and conferences, we deliver exceptional audio quality.',
    image: '/images/audio.jpg',
    features: [
      'Wireless and wired microphones',
      'Professional mixing consoles',
      'Speaker systems for any venue size',
      'Monitor systems for performers',
      'Sound reinforcement',
      'Audio recording capabilities',
    ],
  },
  {
    title: 'Video & Projection',
    description: 'High-quality projection and display solutions that bring your content to life. Perfect for presentations, live feeds, and visual storytelling.',
    image: '/images/video.jpg',
    features: [
      'Projection mapping',
      'LED walls and displays',
      'Live video switching',
      'Content management systems',
      'Multiple screen setups',
      'HD and 4K capabilities',
    ],
  },
  {
    title: 'Lighting Design',
    description: 'Atmospheric lighting that transforms your venue and creates the perfect mood for your event. From subtle ambiance to dramatic stage lighting.',
    image: '/images/lighting.jpg',
    features: [
      'Ambient and accent lighting',
      'Stage and performance lighting',
      'DMX control systems',
      'Color coordination',
      'Moving lights',
      'LED fixtures',
    ],
  },
  {
    title: 'Staging & Power',
    description: 'Professional staging solutions and reliable power distribution. We handle all the infrastructure so your event runs smoothly.',
    image: '/images/staging.jpg',
    features: [
      'Stage platforms and risers',
      'Power distribution units',
      'Cable management',
      'Equipment rigging',
      'Safety compliance',
      'Load calculations',
    ],
  },
  {
    title: 'Livestream & Hybrid Events',
    description: 'Seamless hybrid event production that connects in-person and remote audiences. Professional streaming with multi-camera setups.',
    image: '/images/livestream.jpg',
    features: [
      'Multi-camera production',
      'Streaming platform integration',
      'Remote audience engagement',
      'Recording and archiving',
      'Interactive Q&A systems',
      'Platform-specific optimization',
    ],
  },
  {
    title: 'Breakout Rooms & Meetings',
    description: 'Turnkey AV solutions for hotel breakout rooms, meeting spaces, and conference facilities. We integrate with existing systems or provide complete setups.',
    image: '/images/breakout.jpg',
    features: [
      'Room-by-room audio',
      'Presentation systems',
      'Video conferencing integration',
      'Wireless presentation options',
      'Quick setup and strike',
      'Hotel system integration',
    ],
  },
]

const capabilities = [
  {
    title: 'On-Site Technical Support',
    description: 'Our experienced technicians remain on-site throughout your event to monitor systems, make real-time adjustments, and handle any technical needs. You can focus on your event while we ensure everything runs flawlessly.',
  },
  {
    title: 'Site Walkthroughs',
    description: 'We conduct thorough site visits before your event to assess the venue, identify power requirements, plan cable runs, and ensure we have everything needed. This proactive approach prevents surprises on event day.',
  },
  {
    title: 'Equipment Redundancy',
    description: 'We build redundancy into every system. Backup microphones, additional power sources, and spare equipment ensure your event continues smoothly even if something unexpected occurs.',
  },
  {
    title: 'Venue Integration',
    description: 'We work seamlessly with hotel in-house AV systems or can provide complete replacement solutions. Our team understands venue requirements and can navigate complex technical environments.',
  },
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">Complete AV Services</h1>
            <p className="text-body text-xl mb-8">
              From audio and video to lighting and staging, we provide
              comprehensive audio visual solutions for events of all sizes. Our
              experienced crew and professional equipment ensure your event
              looks and sounds exceptional.
            </p>
            <Link href="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">What Sets Us Apart</h2>
            <p className="text-body max-w-2xl mx-auto">
              Beyond equipment, we bring experience, planning, and reliability to
              every event.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((capability) => (
              <div key={capability.title} className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">{capability.title}</h3>
                <p className="text-body">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <WhatToExpect />

      {/* CTA */}
      <CTA
        title="Ready to Discuss Your Event?"
        description="Contact us to learn more about our services and get a custom quote for your event."
      />
    </>
  )
}

