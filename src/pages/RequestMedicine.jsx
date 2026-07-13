import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }

export default function RequestMedicine() {
  const [form, setForm] = useState({ name: '', phone: '', medicine: '', quantity: '1', notes: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleWhatsApp = () => {
    if (!form.name || !form.medicine) return
    const msg = `Hello MediCare Pharmacy! I'd like to request a medicine.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Medicine:* ${form.medicine}\n*Quantity:* ${form.quantity}\n*Notes:* ${form.notes || 'None'}`
    window.open(`https://wa.me/447000000000?text=${encodeURIComponent(msg)}`, '_blank')
    setSubmitted(true)
  }

  const handleEmail = () => {
    if (!form.name || !form.medicine) return
    const subject = `Medicine Request: ${form.medicine}`
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nMedicine: ${form.medicine}\nQuantity: ${form.quantity}\nNotes: ${form.notes || 'None'}`
    window.location.href = `mailto:info@medicare-pharmacy.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-r from-green-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm text-green-200 mb-3">
            <Link to="/" className="hover:text-white">Home</Link> / <span>Request Medicine</span>
          </nav>
          <h1 className="text-4xl font-bold mb-2">Request a Medicine</h1>
          <p className="text-green-100">Fill in the form and we'll confirm availability and arrange delivery or collection.</p>
        </div>
      </section>

      <section className="py-14 bg-white dark:bg-gray-950">
        <div className="max-w-xl mx-auto px-4">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Request Sent!</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">We'll get back to you as soon as possible to confirm your order.</p>
              <button onClick={() => setSubmitted(false)} className="text-green-600 dark:text-green-400 text-sm font-medium hover:underline mr-4">
                Make another request
              </button>
              <Link to="/" className="text-gray-400 text-sm hover:underline">Back to home</Link>
            </motion.div>
          ) : (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 shadow-sm">
                <h2 className="font-bold text-gray-900 dark:text-white text-lg mb-5">Medicine Request Form</h2>
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
                    <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone Number</label>
                    <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="+44 7000 000000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Medicine Name *</label>
                    <input required type="text" value={form.medicine} onChange={e => setForm({ ...form, medicine: e.target.value })}
                      className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="e.g. Paracetamol 500mg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Quantity</label>
                    <input type="number" min="1" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })}
                      className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Additional Notes</label>
                    <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                      className="w-full border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                      placeholder="Any specific strength, brand, or notes..." />
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400">Choose how to send your request:</p>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleWhatsApp}
                      disabled={!form.name || !form.medicine}
                      className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                    >
                      <FaWhatsapp className="text-lg" /> WhatsApp
                    </button>
                    <button
                      onClick={handleEmail}
                      disabled={!form.name || !form.medicine}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                    >
                      <FaEnvelope /> Email
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}
