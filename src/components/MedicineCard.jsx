import { motion } from 'framer-motion'
import { FaCheckCircle, FaExclamationCircle, FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function MedicineCard({ medicine }) {
  const { name, category, description, availability, image } = medicine
  const inStock = availability === 'In Stock'

  const waMessage = encodeURIComponent(`Hello, I'd like to request: ${name}`)

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col"
    >
      <img src={image} alt={name} className="w-full h-40 object-cover" loading="lazy" />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-green-600 dark:text-green-400 mb-1">{category}</span>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">{name}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed flex-1">{description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className={`flex items-center gap-1 text-xs font-medium ${inStock ? 'text-green-600' : 'text-yellow-600'}`}>
            {inStock ? <FaCheckCircle /> : <FaExclamationCircle />}
            {availability}
          </span>
          <a
            href={`https://wa.me/447000000000?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          >
            <FaWhatsapp /> Request
          </a>
        </div>
      </div>
    </motion.div>
  )
}
