import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTA from '@/components/CTA'
import Process from '@/components/Process'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our craftsmanship, reliability, planning-first approach, experienced crew, safety standards, and insurance-ready operations.',
}

const values = [
  {
    title: 'Craftsmanship',
    description:
      'We take pride in every detail, from cable management to equipment placement. Our setups are clean, organized, and professional. We believe that how we do our work reflects our commitment to excellence.',
  },
  {
    title: 'Reliability',
    description:
      'Show-time reliability is non-negotiable. We build redundancy into every system, test thoroughly, and maintain our equipment to the highest standards. When your event starts, everything works.',
  },
  {
    title: 'Planning First',
    description:
      'We don\'t wing it. Every event begins with thorough planning, site walkthroughs, and detailed technical preparation. This proactive approach prevents problems and ensures smooth execution.',
  },
  {
    title: 'Experienced Crew',
    description:
      'Our technicians have years of experience in live event production. They understand the nuances of different venues, event types, and technical challenges. Experience matters, especially when things don\'t go as planned.',
  },
  {
    title: 'Safety',
    description:
      'Safety is paramount in everything we do. We follow industry best practices, use proper rigging techniques, and ensure all power distribution is safe and compliant. Your event\'s safety is our responsibility.',
  },
  {
    title: 'Insurance Ready',
    description:
      'We carry comprehensive liability insurance and are prepared to work with venues that require certificates of insurance. We understand venue requirements and can provide documentation quickly.',
  },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">About Portland AV Co.</h1>
            <p className="text-body text-xl mb-8">
              We're a team of experienced audio visual professionals dedicated to
              making your events look and sound exceptional. Based in Portland,
              Oregon, we serve the metro area and surrounding regions with
              professional AV production services.
            </p>
            <Link href="/contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/about.jpg"
                alt="Our team at work"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="heading-2 mb-6">Our Story</h2>
              <p className="text-body mb-4">
                Portland AV Co. was founded on a simple principle: events
                deserve professional audio visual production that enhances rather
                than distracts. We saw too many events where poor sound quality,
                technical glitches, or unprofessional setups detracted from the
                experience.
              </p>
              <p className="text-body mb-4">
                We set out to change that by bringing together experienced
                technicians, professional equipment, and a planning-first
                approach. Every event is unique, and we take the time to
                understand your vision, assess your venue, and create a
                technical plan that ensures success.
              </p>
              <p className="text-body">
                Today, we serve weddings, corporate events, conferences, and
                private parties throughout the Portland area. Our commitment to
                reliability, craftsmanship, and clear communication has made us
                a trusted partner for event planners, venues, and clients who
                demand excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">What We Stand For</h2>
            <p className="text-body max-w-2xl mx-auto">
              Our values guide everything we do, from initial consultation to
              final strike.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">{value.title}</h3>
                <p className="text-body">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <Process />

      {/* Team Approach */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Our Approach</h2>
            </div>
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Clear Communication</h3>
                <p className="text-body">
                  We believe in transparent, proactive communication. From the
                  initial consultation through event day, we keep you informed
                  about timelines, requirements, and any considerations. No
                  surprises, no last-minute issues.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Site Walkthroughs</h3>
                <p className="text-body">
                  For most events, we conduct on-site visits to assess the
                  venue, identify power requirements, plan cable runs, and
                  ensure we have everything needed. This step is crucial for
                  preventing problems and ensuring smooth execution.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Redundancy & Testing</h3>
                <p className="text-body">
                  We build redundancy into every system and test everything
                  thoroughly before your event begins. Backup microphones,
                  additional power sources, and spare equipment ensure your event
                  continues smoothly even if something unexpected occurs.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Show-Time Reliability</h3>
                <p className="text-body">
                  When your event starts, everything works. That's our
                  commitment. Our experienced crew monitors systems throughout
                  your event, makes real-time adjustments, and handles any
                  technical needs immediately. You can focus on your event while
                  we ensure flawless execution.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Clean Installations</h3>
                <p className="text-body">
                  Professional cable management and equipment placement mean
                  your venue looks polished. We take pride in clean, organized
                  setups that enhance rather than distract from your event. Our
                  installations are as professional as our service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Let's Work Together"
        description="Ready to experience the difference professional AV production makes? Contact us to discuss your event."
      />
    </>
  )
}

