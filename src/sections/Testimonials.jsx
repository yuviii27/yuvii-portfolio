import React from 'react'
import { Quote, PlayCircle } from 'lucide-react'

const REVIEWS = [
  {
    quote: "Yuviii delivered a booking system more robust than platforms we'd paid five figures for. The seat mapper alone saved us weeks of manual support.",
    name: 'Founder & CEO',
    project: 'NORS Official (book.norsofficial.com)',
  },
  {
    quote: 'The Discord & Roblox integration just works — real-time, reliable, and the UX feels effortless for our community.',
    name: 'Operations Lead',
    project: 'NORS Official',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-28 max-w-5xl mx-auto">
      <p className="text-sm font-semibold text-amber tracking-wide uppercase mb-3 text-center">Testimonials</p>
      <h2 className="text-3xl md:text-4xl font-serif text-pine text-center mb-14">
        Trusted by founders building real products.
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {REVIEWS.map((r, i) => (
          <div key={i} className="glass-card p-7">
            <Quote className="text-amber mb-4" size={22} />
            <p className="text-pine/80 leading-relaxed mb-5">"{r.quote}"</p>
            <p className="text-sm font-semibold text-pine">{r.name}</p>
            <p className="text-xs text-pine/50">{r.project}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 flex flex-col items-center text-center gap-3">
        <PlayCircle className="text-sage" size={34} />
        <p className="text-pine/70 text-sm max-w-md">
          Video & audio testimonial embeds from live projects (e.g. NORS) go here — drop an
          embed/iframe or video file for each verified client review.
        </p>
      </div>
    </section>
  )
}
