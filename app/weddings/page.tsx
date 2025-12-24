import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CTA from '@/components/CTA'
import FAQAccordion from '@/components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Wedding AV Services',
  description: 'Professional audio visual services for weddings in Portland. Ceremony audio, reception sound, DJ support, lighting, and timeline coordination.',
}

const services = [
  {
    title: 'Ceremony Audio',
    description: 'Crystal clear audio for your vows and readings. We ensure every guest can hear every word, whether you\'re in a garden, ballroom, or outdoor venue.',
  },
  {
    title: 'Reception Audio',
    description: 'Professional sound systems for speeches, toasts, and music. We work seamlessly with DJs and bands to ensure smooth transitions and perfect sound quality.',
  },
  {
    title: 'DJ & Band Support',
    description: 'We provide technical support for your DJ or live band, handling sound reinforcement, monitor systems, and ensuring everything sounds perfect.',
  },
  {
    title: 'Lighting Design',
    description: 'Atmospheric lighting that enhances your venue and creates the perfect mood. From romantic ambiance to dance floor effects.',
  },
  {
    title: 'Timeline Coordination',
    description: 'We coordinate with your planner and vendors to ensure AV setup and transitions happen seamlessly throughout your wedding day.',
  },
]

const faqs = [
  {
    question: 'How far in advance should we book wedding AV services?',
    answer: 'We recommend booking at least 3-6 months in advance, especially for peak wedding season dates. This ensures availability and allows time for site walkthroughs and detailed planning. However, we can often accommodate shorter timelines depending on our schedule.',
  },
  {
    question: 'Do you provide microphones for the ceremony?',
    answer: 'Yes, we provide wireless microphones for officiants, readers, and couples. We typically use lapel microphones for the couple and handheld or lectern microphones for others. All microphones are tested before the ceremony to ensure perfect sound quality.',
  },
  {
    question: 'Can you work with our DJ or band?',
    answer: 'Absolutely. We work closely with DJs and bands to provide sound reinforcement, monitor systems, and technical support. We coordinate during setup to ensure smooth transitions and optimal sound quality throughout your reception.',
  },
  {
    question: 'What happens if there\'s a technical issue during our wedding?',
    answer: 'Our technicians remain on-site throughout your event to monitor systems and handle any issues immediately. We also build redundancy into our setups with backup equipment, so even if something unexpected occurs, we can resolve it quickly without disrupting your celebration.',
  },
  {
    question: 'Do you handle outdoor weddings?',
    answer: 'Yes, we regularly provide AV services for outdoor weddings. We bring weather-resistant equipment when needed and plan for power requirements. Site walkthroughs are especially important for outdoor venues to ensure proper coverage and sound quality.',
  },
  {
    question: 'What is included in wedding AV packages?',
    answer: 'Packages typically include equipment setup, on-site technical support, sound checks, and breakdown. Specific equipment varies based on your needs, but commonly includes microphones, speakers, mixing equipment, and lighting. We create custom packages based on your venue, guest count, and requirements.',
  },
]

export default function Weddings() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="heading-1 mb-6">Wedding AV Services</h1>
            <p className="text-body text-xl mb-8">
              Your wedding day deserves perfect audio and lighting. We handle
              ceremony sound, reception audio, DJ support, and lighting design
              so you can focus on celebrating. Every detail matters, and we
              ensure your vows, speeches, and music sound exceptional.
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
            <h2 className="heading-2 mb-4">Wedding Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              Comprehensive AV solutions tailored to your wedding day needs.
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

      {/* Image Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/wedding.jpg"
                alt="Wedding AV setup"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="heading-2 mb-6">Your Wedding, Perfectly Heard</h2>
              <p className="text-body mb-4">
                We understand that your wedding day is one of the most important
                days of your life. That's why we approach every wedding with
                meticulous planning and attention to detail.
              </p>
              <p className="text-body mb-4">
                Our team coordinates with your wedding planner, venue, and other
                vendors to ensure seamless execution. We conduct site
                walkthroughs, create detailed timelines, and test everything
                thoroughly before your guests arrive.
              </p>
              <p className="text-body">
                On your wedding day, our technicians remain on-site to monitor
                systems, handle transitions, and ensure everything runs
                flawlessly. You can focus on celebrating while we handle the
                technical details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Our Wedding Process</h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                1
              </div>
              <h3 className="heading-3 mb-3">Initial Consultation</h3>
              <p className="text-body">
                We discuss your vision, venue, guest count, and timeline. We
                answer all your questions and help you understand what's
                possible.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                2
              </div>
              <h3 className="heading-3 mb-3">Site Walkthrough</h3>
              <p className="text-body">
                We visit your venue to assess acoustics, power requirements, and
                layout. This helps us create a detailed technical plan.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                3
              </div>
              <h3 className="heading-3 mb-3">Timeline Coordination</h3>
              <p className="text-body">
                We work with your planner to coordinate setup times, sound
                checks, and transitions throughout your wedding day.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                4
              </div>
              <h3 className="heading-3 mb-3">Wedding Day Execution</h3>
              <p className="text-body">
                Our crew arrives early, sets up everything, conducts sound
                checks, and remains on-site throughout your celebration to ensure
                flawless execution.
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
                Common questions about our wedding AV services.
              </p>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Let's Make Your Wedding Sound Perfect"
        description="Contact us to discuss your wedding AV needs and get a custom quote."
      />
    </>
  )
}

