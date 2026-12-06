import React from 'react'
import { Heart, Server, Globe2 } from 'lucide-react'

const STATS = [
  { icon: Heart, value: '100%', label: 'Client Satisfaction' },
  { icon: Server, value: 'Live', label: 'Production Systems' },
  { icon: Globe2, value: 'Full-Stack', label: '& Cross-Platform APIs' },
]

export default function About() {
  return (
    <section id="about" className="px-6 py-28 max-w-5xl mx-auto">
      <div className="glass-card p-8 md:p-14 fade-in-up">
        <p className="text-sm font-semibold text-amber tracking-wide uppercase mb-4">About & Philosophy</p>
        <h2 className="text-3xl md:text-4xl font-serif text-pine max-w-2xl leading-snug">
          Calm, human-centered design — backed by rock-solid backend engineering.
        </h2>
        <p className="mt-6 text-pine/70 max-w-2xl leading-relaxed">
          I believe great software should feel effortless, never robotic. Whether I'm mapping a
          72-berth coach seating system or designing a dashboard interface, my process blends
          intuitive UI/UX with dependable, production-grade architecture — so every experience
          feels as peaceful to use as it was to build.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass-card p-6 flex flex-col items-start gap-3 bg-white/20">
              <Icon className="text-amber" size={22} />
              <div>
                <p className="text-2xl font-serif text-pine">{value}</p>
                <p className="text-sm text-pine/60">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
