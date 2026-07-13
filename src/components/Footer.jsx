import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaClock } from 'react-icons/fa'

function PharmacyLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="18" cy="18" r="18" fill="#16a34a" />
      <path d="M10 22 Q10 28 18 28 Q26 28 26 22 Z" fill="white" opacity="0.95" />
      <rect x="9" y="20" width="18" height="2.5" rx="1.25" fill="white" />
      <rect x="21" y="10" width="2.5" height="13" rx="1.25" fill="white" transform="rotate(20 22 16)" />
      <circle cx="24.5" cy="11" r="2" fill="white" opacity="0.9" />
      <path d="M15 22.5 Q16.5 20 18 22.5 Q19.5 25 21 22.5" stroke="#16a34a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <PharmacyLogo />
            <span className="font-bold text-xl text-white">MediCare</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">Your trusted community pharmacy dedicated to your health and wellbeing.</p>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-400 transition-colors"><FaFacebook size={18} /></a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-pink-400 transition-colors"><FaInstagram size={18} /></a>
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-sky-400 transition-colors"><FaTwitter size={18} /></a>
            <a href="https://wa.me/447000000000" aria-label="WhatsApp" className="text-gray-400 hover:text-green-400 transition-colors"><FaWhatsapp size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/medicines', 'Find Medicines'], ['/health-advice', 'Health Advice'], ['/promotions', 'Promotions'], ['/faq', 'FAQ'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-green-400 transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2"><FaClock className="text-green-400" /> Opening Hours</h3>
          <ul className="space-y-1.5 text-sm">
            <li className="flex justify-between"><span>Mon – Fri</span><span className="text-green-400">8:00 – 20:00</span></li>
            <li className="flex justify-between"><span>Saturday</span><span className="text-green-400">9:00 – 18:00</span></li>
            <li className="flex justify-between"><span>Sunday</span><span className="text-green-400">10:00 – 16:00</span></li>
            <li className="flex justify-between"><span>Bank Holidays</span><span className="text-yellow-400">10:00 – 14:00</span></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-green-400 mt-0.5 shrink-0" />
              <span>JIMMA  city</span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="text-green-400 shrink-0" />
              <a href="tel:+251 996 355 393" className="hover:text-green-400 transition-colors">+251 996 355 393</a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-green-400 shrink-0" />
              <a href="mailto:abduljewadedres@gmail.com" className="hover:text-green-400 transition-colors">abduljewadedres@gmail.com.com</a>
            </li>
            <li>
              <a
                href="https://wa.me+251 996 355 393/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors mt-1"
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} MediCare Pharmacy. All rights reserved.
      </div>
    </footer>
  )
}
