interface TestimonialCardProps {
  quote: string
  author: string
  role?: string
  event?: string
}

export default function TestimonialCard({
  quote,
  author,
  role,
  event,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 h-full">
      <div className="mb-6">
        <svg
          className="w-12 h-12 text-accent mb-4"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l1.017 2.193c-4.224.859-7.017 3.848-7.017 7.344v7h-3zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l1.017 2.193c-4.224.859-7 3.848-7 7.344v7h-3z" />
        </svg>
      </div>
      <p className="text-body text-gray-700 mb-6 italic">"{quote}"</p>
      <div>
        <p className="font-semibold text-gray-900">{author}</p>
        {role && <p className="text-sm text-gray-600">{role}</p>}
        {event && <p className="text-sm text-gray-500 mt-1">{event}</p>}
      </div>
    </div>
  )
}

