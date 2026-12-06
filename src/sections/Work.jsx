import React from 'react'
import { ExternalLink, FileText, Ticket, LayoutDashboard, Rocket } from 'lucide-react'
import TiltCard from '../components/TiltCard.jsx'

export default function Work() {
  return (
    <section id="work" className="px-6 py-28 max-w-6xl mx-auto">
      <p className="text-sm font-semibold text-amber tracking-wide uppercase mb-3 text-center">Featured Work</p>
      <h2 className="text-3xl md:text-4xl font-serif text-pine text-center max-w-2xl mx-auto mb-14">
        Case studies from real, live production systems.
      </h2>

      <TiltCard className="mb-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-sage mb-3">
              <Ticket size={18} />
              <span className="text-xs font-semibold uppercase tracking-wide">Lead Developer & UI/UX Designer</span>
            </div>
            <h3 className="text-2xl font-serif text-pine mb-3">NORS Official Ticket Booking Portal</h3>
            <p className="text-pine/70 leading-relaxed mb-4">
              Engineered a realistic, full-scale transit reservation web application featuring a
              live interactive 72-berth coach seat mapper, dynamic PNR tracking, flexible
              intermediate boarding logic, and instant client-side QR-verified PDF ticket generation.
            </p>
            <p className="text-pine/70 leading-relaxed mb-6">
              <strong className="text-pine">Next-Gen Integration:</strong> Built automated Discord ID
              & Roblox Username account linking with live REST API inventory syncing.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://book.norsofficial.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-pine text-alabaster px-5 py-2.5 rounded-full text-sm font-medium hover:bg-pine/90 transition-colors"
              >
                View Live Portal <ExternalLink size={14} />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 glass-pill px-5 py-2.5 text-sm font-medium text-pine hover:bg-white/30 transition-colors"
              >
                View Architecture Case Study <FileText size={14} />
              </a>
            </div>
          </div>
          <div className="flex-1 min-h-[220px] rounded-2xl bg-gradient-to-br from-sage/30 via-amber/20 to-pine/20 flex items-center justify-center">
            <Ticket size={64} className="text-pine/30" />
          </div>
        </div>
      </TiltCard>

      <div className="grid md:grid-cols-2 gap-6">
        <TiltCard>
          <LayoutDashboard className="text-amber mb-4" size={26} />
          <h4 className="text-xl font-serif text-pine mb-2">Full-Stack Web App</h4>
          <p className="text-pine/60 text-sm leading-relaxed">
            Upcoming case study — a full-stack product with real-time data, authentication, and
            a custom API layer. Details coming soon.
          </p>
          <span className="inline-block mt-4 text-xs font-semibold uppercase tracking-wide text-sage">In Progress</span>
        </TiltCard>
        <TiltCard>
          <Rocket className="text-amber mb-4" size={26} />
          <h4 className="text-xl font-serif text-pine mb-2">Custom UI/UX Dashboard</h4>
          <p className="text-pine/60 text-sm leading-relaxed">
            Upcoming case study — an interactive analytics dashboard with responsive design
            systems and polished micro-interactions. Details coming soon.
          </p>
          <span className="inline-block mt-4 text-xs font-semibold uppercase tracking-wide text-sage">In Progress</span>
        </TiltCard>
      </div>
    </section>
  )
}
