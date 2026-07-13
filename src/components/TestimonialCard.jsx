import { FaStar, FaQuoteLeft } from 'react-icons/fa'

export default function TestimonialCard({ testimonial }) {
  const { name, rating, text, avatar, role } = testimonial
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-4">
      <FaQuoteLeft className="text-green-200 dark:text-green-900 text-3xl" />
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{text}</p>
      <div className="flex text-yellow-400 gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-700'} />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">{name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  )
}
