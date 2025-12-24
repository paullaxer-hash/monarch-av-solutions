import Link from 'next/link'

interface PackageCardProps {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
}

export default function PackageCard({
  name,
  price,
  description,
  features,
  popular = false,
}: PackageCardProps) {
  return (
    <div
      className={`relative bg-white rounded-lg shadow-lg p-8 ${
        popular ? 'ring-2 ring-accent' : ''
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      <h3 className="heading-3 mb-2">{name}</h3>
      <div className="mb-4">
        <span className="text-4xl font-bold text-gray-900">{price}</span>
      </div>
      <p className="text-body mb-6">{description}</p>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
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
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="btn-primary w-full text-center block">
        Request Quote
      </Link>
    </div>
  )
}

