import Link from 'next/link'
import { companyConfig } from '@/lib/config'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { href: '/services', label: 'All Services' },
      { href: '/weddings', label: 'Weddings' },
      { href: '/corporate', label: 'Corporate Events' },
      { href: '/rentals', label: 'Equipment Rentals' },
    ],
    company: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              {companyConfig.name}
            </h3>
            <p className="text-body text-gray-400 mb-4">
              Professional audio visual production services in Portland, Oregon.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <a
                  href={`tel:${companyConfig.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${companyConfig.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-white font-semibold mb-4">Service Area</h4>
            <p className="text-body text-gray-400">
              {companyConfig.serviceArea}
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-6 inline-block"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} {companyConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

