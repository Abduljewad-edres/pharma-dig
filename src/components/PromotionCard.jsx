import { motion } from 'framer-motion'

const badgeColors = {
  green: 'bg-green-600',
  blue: 'bg-blue-600',
  pink: 'bg-pink-500',
  yellow: 'bg-yellow-500',
  orange: 'bg-orange-500',
  purple: 'bg-purple-600',
}

export default function PromotionCard({ promo }) {
  const { title, description, badge, badgeColor, image, expires } = promo
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="relative">
        <img src={image} alt={title} className="w-full h-44 object-cover" loading="lazy" />
        <span className={`absolute top-3 left-3 ${badgeColors[badgeColor] || 'bg-green-600'} text-white text-xs font-bold px-2.5 py-1 rounded-full`}>
          {badge}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5 text-sm">{title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-1">{description}</p>
        <p className="text-xs text-gray-400 mt-3">
          Expires: {new Date(expires).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
    </motion.div>
  )
}
