import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTA from '@/components/CTA'
import FAQAccordion from '@/components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Corporate Event AV Services',
  description: 'Professional AV services for corporate events, meetings, conferences, panels, and hybrid events in Portland. We integrate with in-house AV or provide complete solutions.',
}

const services = [
  {
    title: 'Meetings & Conferences',
    description: 'Full production support for corporate meetings and conferences. Professional audio, video, and lighting that ensures your message is delivered clearly.',
  },
  {
    title: 'Panels & Presentations',
    description: 'Multi-microphone setups, projection systems, and seamless transitions for panels and presentations. We handle the technical details so speakers can focus on content.',
  },
  {
    title: 'Breakout Rooms',
    description: 'Turnkey AV solutions for hotel breakout rooms and meeting spaces. Quick setup, reliable systems, and easy operation for your attendees.',
  },
  {
    title: 'Hybrid Events',
    description: 'Seamless hybrid production that connects in-person and remote audiences. Multi-camera setups, streaming integration, and interactive engagement tools.',
  },
  {
    title: 'Hotel Integration',
    description: 'We work seamlessly with hotel in-house AV systems or can provide complete replacement solutions. Our team understands venue requirements and technical constraints.',
  },
]

const faqs = [
  {
    question: 'Can you integrate with our hotel\'s existing AV system?',
    answer: 'Yes, we regularly work with hotel in-house AV systems. We can integrate with existing infrastructure, supplement it with additional equipment, or provide complete replacement solutions depending on your needs. We assess the venue during site walkthroughs to determine the best approach.',
  },
  {
    question: 'How do you handle hybrid events?',
    answer: 'We provide complete hybrid event production including multi-camera setups, professional streaming, platform integration, and remote audience engagement tools. Our team handles both the in-person and remote production, ensuring seamless experience for all attendees.',
  },
  {
    question: 'What equipment do you provide for breakout rooms?',
    answer: 'Breakout room setups typically include presentation systems, wireless microphones, audio reinforcement, and video displays. We can also provide video conferencing integration for hybrid breakout sessions. Equipment is tailored to each room\'s size and requirements.',
  },
  {
    question: 'How far in advance do you need for corporate events?',
    answer: 'We recommend at least 2-4 weeks notice for corporate events, though we can often accommodate shorter timelines. For complex events with multiple rooms or hybrid components, more lead time allows for thorough planning and site walkthroughs.',
  },
  {
    question: 'Do you provide technical support during the event?',
    answer: 'Yes, our technicians remain on-site throughout your event to monitor systems, handle transitions, troubleshoot issues, and provide real-time support. We ensure everything runs smoothly so you can focus on your content and attendees.',
  },
  {
    question: 'Can you handle last-minute changes or additions?',
    answer: 'We understand that corporate events can evolve. Our on-site team is equipped to handle reasonable last-minute changes and additions. We build flexibility into our setups and always bring backup equipment to accommodate unexpected needs.',
  },
]

export default function Corporate() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">Corporate Event AV Services</h1>
            <p className="text-body text-xl mb-8">
              Professional audio visual production for corporate meetings,
              conferences, panels, and hybrid events. We integrate seamlessly
              with hotel in-house AV or provide complete solutions. Reliable,
              professional, and built for business.
            </p>
            <Link href="/contact" className="btn-primary">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Corporate Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              Comprehensive AV solutions for business events of all sizes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">{service.title}</h3>
                <p className="text-body">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues & Hotels */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 mb-6">Working with Portland Venues & Hotels</h2>
              <p className="text-body mb-4">
                We have extensive experience working with Portland area venues
                and hotels. Whether you need to integrate with existing in-house
                AV systems or require a complete replacement solution, we
                understand the unique requirements of each venue.
              </p>
              <p className="text-body mb-4">
                Our team is familiar with common hotel AV infrastructure and can
                quickly assess what's available, what needs supplementation, and
                what should be replaced. We work closely with venue staff to
                ensure smooth coordination and compliance with venue policies.
              </p>
              <p className="text-body mb-6">
                For breakout rooms, we provide turnkey solutions that are easy
                to operate and reliable. We understand the fast-paced nature of
                corporate events and design our setups for quick transitions and
                minimal disruption.
              </p>
              <ul className="space-y-2 text-body">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Integration with hotel in-house AV systems</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Complete replacement solutions when needed</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Breakout room AV packages</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Familiarity with Portland venue requirements</span>
                </li>
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/corporate.jpg"
                alt="Corporate event AV setup"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hybrid Events */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="heading-2 mb-4">Hybrid Event Production</h2>
            <p className="text-body">
              We specialize in hybrid events that seamlessly connect in-person
              and remote audiences. Our production approach ensures both
              audiences receive an exceptional experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-3">Multi-Camera Production</h3>
              <p className="text-body">
                Professional multi-camera setups with live switching for engaging remote viewing experiences.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
              <h3 className="heading-3 mb-3">Platform Integration</h3>
              <p className="text-body">
                Seamless integration with Zoom, Teams, Webex, and custom streaming platforms.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-3 mb-3">Remote Engagement</h3>
              <p className="text-body">
                Interactive Q&A, polling, and engagement tools to keep remote attendees connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Frequently Asked Questions</h2>
              <p className="text-body">
                Common questions about our corporate AV services.
              </p>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Ready to Elevate Your Corporate Event?"
        description="Contact us to discuss your corporate AV needs and get a custom quote."
      />
    </>
  )
}

