export default function WhatToExpect() {
  const expectations = [
    {
      title: 'Planning Call',
      description:
        'We schedule a detailed consultation to discuss your event timeline, technical requirements, and any special considerations. This call helps us understand your vision and answer all your questions.',
    },
    {
      title: 'Site Walkthrough',
      description:
        'For most events, we conduct an on-site visit to assess the venue, identify power requirements, plan cable runs, and ensure we have everything needed for a smooth setup. This step prevents surprises on event day.',
    },
    {
      title: 'Load-In & Setup',
      description:
        'Our crew arrives with ample time before your event to set up all equipment, run sound checks, and test every component. We build redundancy into our systems to ensure reliability.',
    },
    {
      title: 'On-Site Technical Support',
      description:
        'Throughout your event, our technicians remain on-site to monitor systems, make real-time adjustments, and handle any technical needs. You can focus on your event while we handle the technical details.',
    },
    {
      title: 'Load-Out & Strike',
      description:
        'After your event, we efficiently break down all equipment, pack everything securely, and remove it from the venue. We leave the space clean and ready for the next use.',
    },
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">What to Expect</h2>
          <p className="text-body max-w-2xl mx-auto">
            Working with us means clear communication, thorough planning, and
            professional execution. Here's what you can expect from start to
            finish.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {expectations.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 md:p-8"
            >
              <h3 className="heading-3 mb-3">{item.title}</h3>
              <p className="text-body">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

