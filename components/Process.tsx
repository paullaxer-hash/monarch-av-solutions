interface ProcessStep {
  title: string
  description: string
}

const steps: ProcessStep[] = [
  {
    title: 'Discover',
    description:
      'We start with a conversation to understand your vision, venue, and requirements. Every event is unique, and we listen carefully to ensure we deliver exactly what you need.',
  },
  {
    title: 'Plan',
    description:
      'Our team conducts site walkthroughs, creates detailed technical plans, and coordinates with your venue. We handle all the logistics so you can focus on your event.',
  },
  {
    title: 'Produce',
    description:
      'On event day, our experienced crew arrives early for load-in and setup. We test everything thoroughly, provide on-site technical support, and ensure flawless execution from start to finish.',
  },
  {
    title: 'Strike',
    description:
      'After your event concludes, we efficiently break down and remove all equipment, leaving your venue exactly as we found it. Clean, professional, and complete.',
  },
]

export default function Process() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Our Process</h2>
          <p className="text-body max-w-2xl mx-auto">
            From initial consultation to final strike, we follow a proven process
            that ensures reliability and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {index + 1}
              </div>
              <h3 className="heading-3 mb-3">{step.title}</h3>
              <p className="text-body">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

