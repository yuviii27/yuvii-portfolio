import React, { useState } from 'react'
import { Copy, Check, Send, Mail } from 'lucide-react'

const PROJECT_TYPES = ['Full-Stack Web App', 'UI/UX Dashboard', 'Game Integration', 'Booking / Reservation System', 'Other']
const BUDGETS = ['< $1,000', '$1,000 - $5,000', '$5,000 - $15,000', '$15,000+']

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', projectType: PROJECT_TYPES[0], budget: BUDGETS[0], message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText('contact@yuvii.dev')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project Inquiry: ${form.projectType}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\n${form.message}`
    )
    window.location.href = `mailto:contact@yuvii.dev?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="px-6 py-28 max-w-4xl mx-auto">
      <div className="glass-card p-8 md:p-14 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-pine mb-4">
          Let's build something extraordinary together.
        </h2>
        <p className="text-pine/70 max-w-xl mx-auto mb-8">
          Have a project in mind? Reach out directly or fill in the details below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <button onClick={handleCopy} className="glass-pill flex items-center gap-2 px-6 py-3 font-medium text-pine hover:bg-white/30 transition-colors">
            {copied ? <Check size={16} className="text-sage" /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy Email'}
          </button>
          <a href="mailto:contact@yuvii.dev" className="flex items-center gap-2 bg-pine text-alabaster px-6 py-3 rounded-full font-medium hover:bg-pine/90 transition-colors">
            <Mail size={16} /> Send Direct Email
          </a>
        </div>

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 text-left">
          <input
            required name="name" value={form.name} onChange={handleChange} placeholder="Your Name"
            className="bg-white/40 border border-pine/15 rounded-xl px-4 py-3 text-sm placeholder:text-pine/40 focus:outline-none focus:border-amber"
          />
          <input
            required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email"
            className="bg-white/40 border border-pine/15 rounded-xl px-4 py-3 text-sm placeholder:text-pine/40 focus:outline-none focus:border-amber"
          />
          <select
            name="projectType" value={form.projectType} onChange={handleChange}
            className="bg-white/40 border border-pine/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber"
          >
            {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select
            name="budget" value={form.budget} onChange={handleChange}
            className="bg-white/40 border border-pine/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber"
          >
            {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <textarea
            required name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." rows={4}
            className="sm:col-span-2 bg-white/40 border border-pine/15 rounded-xl px-4 py-3 text-sm placeholder:text-pine/40 focus:outline-none focus:border-amber resize-none"
          />
          <button
            type="submit"
            className="sm:col-span-2 flex items-center justify-center gap-2 bg-pine text-alabaster px-6 py-3.5 rounded-full font-medium hover:bg-pine/90 transition-colors"
          >
            Send Message <Send size={16} />
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-sm font-medium text-sage">Opening your email client to send this message…</p>
        )}
      </div>
    </section>
  )
}
