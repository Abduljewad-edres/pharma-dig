import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function HealthTipCard({ tip }) {
  const { id, title, excerpt, image, date, category } = tip
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <img src={image} alt={title} className="w-full h-44 object-cover" loading="lazy" />
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full">{category}</span>
          <span className="text-xs text-gray-400">{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm leading-snug">{title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-1">{excerpt}</p>
        <Link
          to={`/health-advice/${id}`}
          className="mt-3 text-green-600 dark:text-green-400 text-xs font-medium hover:underline"
        >
          Read more →
        </Link>
      </div>
    </motion.div>
  )
}
