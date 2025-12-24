import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTA from '@/components/CTA'

export const metadata: Metadata = {
  title: 'Equipment Rentals',
  description: 'Professional AV equipment rentals in Portland. Audio, video, lighting, and staging equipment available for delivery or full-service installation.',
}

const equipmentCategories = [
  {
    title: 'Audio Equipment',
    description: 'Professional sound systems, microphones, mixers, and speakers for any event size.',
    image: '/images/audio-rental.jpg',
    items: [
      'Wireless microphones',
      'Mixing consoles',
      'Speaker systems',
      'Amplifiers',
      'Audio interfaces',
      'Monitor systems',
    ],
  },
  {
    title: 'Video & Projection',
    description: 'Projectors, LED walls, displays, and video production equipment.',
    image: '/images/video-rental.jpg',
    items: [
      'Projectors',
      'LED walls',
      'Video displays',
      'Switchers',
      'Cameras',
      'Recording equipment',
    ],
  },
  {
    title: 'Lighting Equipment',
    description: 'Professional lighting fixtures, controllers, and accessories.',
    image: '/images/lighting-rental.jpg',
    items: [
      'LED fixtures',
      'Moving lights',
      'DMX controllers',
      'Light stands',
      'Color gels',
      'Lighting trusses',
    ],
  },
  {
    title: 'Staging & Power',
    description: 'Stage platforms, risers, power distribution, and infrastructure.',
    image: '/images/staging-rental.jpg',
    items: [
      'Stage platforms',
      'Risers',
      'Power distribution',
      'Cable management',
      'Rigging equipment',
      'Safety equipment',
    ],
  },
]

export default function Rentals() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">Equipment Rentals</h1>
            <p className="text-body text-xl mb-8">
              Professional AV equipment available for rental. Whether you need
              equipment delivered for your own setup or prefer full-service
              installation and support, we have the gear and expertise to meet
              your needs.
            </p>
            <Link href="/contact" className="btn-primary">
              Request Rental Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Equipment Categories</h2>
            <p className="text-body max-w-2xl mx-auto">
              Professional-grade equipment maintained to the highest standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {equipmentCategories.map((category) => (
              <div
                key={category.title}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="heading-3 mb-3">{category.title}</h3>
                  <p className="text-body mb-6">{category.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {category.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-start text-gray-600"
                      >
                        <svg
                          className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery vs Full Service */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-2 mb-4">Delivery or Full Service</h2>
              <p className="text-body">
                Choose the level of service that works best for your event.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Equipment Delivery</h3>
                <p className="text-body mb-4">
                  We deliver professional equipment to your location. You handle
                  setup and operation, and we provide pickup after your event.
                </p>
                <p className="text-body mb-6">
                  Perfect for experienced event organizers who have their own
                  technical staff or prefer to handle setup themselves.
                </p>
                <ul className="space-y-2 text-body">
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Equipment delivery and pickup</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Basic setup instructions</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Equipment maintenance and testing</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="heading-3 mb-4">Full Service</h3>
                <p className="text-body mb-4">
                  Complete installation, operation, and support. Our experienced
                  crew handles everything from setup to breakdown.
                </p>
                <p className="text-body mb-6">
                  Ideal for events where you want professional expertise and
                  peace of mind. We handle all technical aspects so you can
                  focus on your event.
                </p>
                <ul className="space-y-2 text-body">
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Professional installation and setup</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>On-site technical support</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Complete breakdown and removal</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Need Equipment for Your Event?"
        description="Contact us to discuss your rental needs and get a custom quote."
      />
    </>
  )
}

