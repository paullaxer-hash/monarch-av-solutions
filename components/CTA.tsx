import Link from 'next/link'

interface CTAProps {
  title: string
  description?: string
  primaryText?: string
  primaryHref?: string
  secondaryText?: string
  secondaryHref?: string
  className?: string
}

export default function CTA({
  title,
  description,
  primaryText = 'Request a Quote',
  primaryHref = '/contact',
  secondaryText,
  secondaryHref,
  className = '',
}: CTAProps) {
  return (
    <section className={`bg-gray-900 text-white ${className}`}>
      <div className="container-custom section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-2 text-white mb-6">{title}</h2>
          {description && (
            <p className="text-body text-gray-300 mb-8">{description}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={primaryHref} className="btn-primary bg-white text-gray-900 hover:bg-gray-100">
              {primaryText}
            </Link>
            {secondaryText && secondaryHref && (
              <Link href={secondaryHref} className="btn-secondary border-white text-white hover:bg-white/10">
                {secondaryText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

