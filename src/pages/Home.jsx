import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  FaFilePrescription, FaTruck, FaUserMd, FaHeartbeat,
  FaSyringe, FaFlask, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaSearch
} from 'react-icons/fa'
import MedicineCard from '../components/MedicineCard'
import TestimonialCard from '../components/TestimonialCard'
import HealthTipCard from '../components/HealthTipCard'
import medicines from '../data/medicines.json'
import testimonials from '../data/testimonials.json'
import healthTips from '../data/healthTips.json'

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 8000, suffix: '+', label: 'Happy Customers' },
  { value: 5000, suffix: '+', label: 'Medicines' },
  { value: 24, suffix: '/7', label: 'Support' },
]

const heroServices = [
  { icon: FaFilePrescription, label: 'Prescription Medicines', color: 'text-green-600' },
  { icon: FaTruck, label: 'Home Delivery', color: 'text-blue-600' },
  { icon: FaUserMd, label: 'Health Consultation', color: 'text-teal-600' },
  { icon: FaHeartbeat, label: 'Blood Pressure Check', color: 'text-red-500' },
  { icon: FaSyringe, label: 'Vaccination', color: 'text-purple-600' },
  { icon: FaFlask, label: 'Lab Services', color: 'text-yellow-600' },
]

const whyUs = [
  '✔ Certified Pharmacists',
  '✔ Genuine Medicines',
  '✔ Affordable Prices',
  '✔ Fast Delivery',
  '✔ 24/7 Customer Support',
  '✔ Professional Service',
]

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const duration = 1500
    const step = Math.ceil(end / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-teal-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
            <span className="inline-block bg-white/20 backdrop-blur-sm text-sm px-3 py-1 rounded-full mb-4">
              Your Trusted Community Pharmacy
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Your Trusted Pharmacy<br />for Better Health
            </h1>
            <p className="text-green-100 text-lg mb-8 leading-relaxed">
              Quality medicines, expert advice, and compassionate care — all in one place. Serving our community for over 15 years.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/medicines" className="bg-white text-green-700 hover:bg-green-50 font-semibold px-6 py-3 rounded-xl transition-colors">
                🔵 Find Medicines
              </Link>
              <Link to="/request" className="bg-green-500 hover:bg-green-400 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                🟢 Order Now
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:grid grid-cols-2 gap-3"
          >
            {heroServices.map(({ icon: Icon, label, color }) => (
              <div key={label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3 border border-white/20">
                <Icon className={`text-2xl ${color}`} />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-red-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
          <a href="tel:+447000000000" className="flex items-center gap-2 hover:text-red-100 transition-colors">
            <FaPhone /> Call Now: +251 996355393
          </a>
          <span className="hidden sm:block text-red-300">|</span>
          <a href="#contact" className="flex items-center gap-2 hover:text-red-100 transition-colors">
            <FaMapMarkerAlt /> jimma ,merkato
          </a>
          <span className="hidden sm:block text-red-300">|</span>
          <a href="https://wa.me/+251 996 355 393" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-red-100 transition-colors">
            <FaWhatsapp /> WhatsApp Us
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 dark:bg-gray-900 py-14">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Our Services</h2>
            <p className="text-gray-500 dark:text-gray-400">Everything you need for your health, all in one place</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {heroServices.map(({ icon: Icon, label, color }, i) => (
              <motion.div
                key={label}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.07 }}
                className="flex flex-col items-center gap-2 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-md transition-shadow cursor-default"
              >
                <Icon className={`text-3xl ${color}`} />
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">{label}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/services" className="text-green-600 dark:text-green-400 font-medium text-sm hover:underline">
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Medicines */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Medicines</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Popular and frequently requested medicines</p>
            </div>
            <Link to="/medicines" className="hidden sm:block text-green-600 dark:text-green-400 font-medium text-sm hover:underline">
              View all →
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {medicines.slice(0, 8).map((m, i) => (
              <motion.div
                key={m.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.05 }}
              >
                <MedicineCard medicine={m} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6 sm:hidden">
            <Link to="/medicines" className="text-green-600 dark:text-green-400 font-medium text-sm hover:underline">
              View all medicines →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold mb-4">Why Choose MediCare?</h2>
            <p className="text-green-100 mb-6 leading-relaxed">
              We're more than a pharmacy — we're your health partners. Our team of certified pharmacists is here to support you every step of the way.
            </p>
            <Link to="/about" className="bg-white text-green-700 hover:bg-green-50 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors inline-block">
              Learn About Us
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 gap-3">
            {whyUs.map((item, i) => (
              <motion.div
                key={item}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.08 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2.5 text-sm font-medium"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">What Our Customers Say</h2>
            <p className="text-gray-500 dark:text-gray-400">Real stories from people we've helped</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 6).map((t, i) => (
              <motion.div
                key={t.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.08 }}
              >
                <TestimonialCard testimonial={t} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Tips */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Health Tips</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Expert advice for a healthier life</p>
            </div>
            <Link to="/health-advice" className="hidden sm:block text-green-600 dark:text-green-400 font-medium text-sm hover:underline">
              View all →
            </Link>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {healthTips.slice(0, 4).map((tip, i) => (
              <motion.div
                key={tip.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} transition={{ delay: i * 0.08 }}
              >
                <HealthTipCard tip={tip} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours + Quick Contact */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 gap-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Opening Hours</h3>
            <ul className="space-y-2.5 text-sm">
              {[['Mon – Fri', '8:00 AM – 8:00 PM'], ['Saturday', '9:00 AM – 6:00 PM'], ['Sunday', '10:00 AM – 4:00 PM'], ['Bank Holidays', '10:00 AM – 2:00 PM']].map(([day, hrs]) => (
                <li key={day} className="flex justify-between text-gray-700 dark:text-gray-300 border-b border-green-100 dark:border-green-900/40 pb-2">
                  <span>{day}</span>
                  <span className="font-medium text-green-700 dark:text-green-400">{hrs}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}
            className="flex flex-col gap-4 justify-center"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Get in Touch</h3>
            <a href="tel:+252 996 355 393" className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl transition-colors font-medium">
              <FaPhone className="text-xl" /> Call Us Now
            </a>
            <a href="https://wa.me/+251 996 355 393" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white p-4 rounded-xl transition-colors font-medium">
              <FaWhatsapp className="text-xl" /> WhatsApp Message
            </a>
            <Link to="/contact" className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 p-4 rounded-xl transition-colors font-medium">
              <FaMapMarkerAlt className="text-xl text-green-600" /> Find Our Location
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
