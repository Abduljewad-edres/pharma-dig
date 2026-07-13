import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'

function PharmacyLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Background circle */}
      <circle cx="18" cy="18" r="18" fill="#16a34a" />
      {/* Mortar bowl */}
      <path d="M10 22 Q10 28 18 28 Q26 28 26 22 Z" fill="white" opacity="0.95" />
      {/* Mortar rim */}
      <rect x="9" y="20" width="18" height="2.5" rx="1.25" fill="white" />
      {/* Pestle handle */}
      <rect x="21" y="10" width="2.5" height="13" rx="1.25" fill="white" transform="rotate(20 22 16)" />
      {/* Pestle ball */}
      <circle cx="24.5" cy="11" r="2" fill="white" opacity="0.9" />
      {/* Snake / caduceus line on bowl */}
      <path d="M15 22.5 Q16.5 20 18 22.5 Q19.5 25 21 22.5" stroke="#16a34a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/medicines', label: 'Find Medicines' },
  { to: '/categories', label: 'Categories' },
  { to: '/health-advice', label: 'Health Advice' },
  { to: '/promotions', label: 'Promotions' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dark, toggle } = useTheme()
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white dark:bg-gray-900 shadow-md' : 'bg-white/95 dark:bg-gray-900/95'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-600 dark:text-green-400">
          <PharmacyLogo />
          MediCare
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                    : 'text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggle}
            className="p-2 rounded-lg text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          {/* Request Medicine CTA */}
          <Link
            to="/request"
            className="hidden sm:inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Request Medicine
          </Link>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800"
          >
            <nav className="px-4 py-3 flex flex-col gap-1">
              {links.map(l => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                        : 'text-gray-600 dark:text-gray-300'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/request"
                className="mt-2 bg-green-600 text-white text-center py-2 rounded-lg text-sm font-medium"
              >
                Request Medicine
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
