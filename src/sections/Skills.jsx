import React from 'react'

const GROUPS = [
  {
    title: 'Frontend & 3D',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'Framer Motion'],
  },
  {
    title: 'Backend & Integrations',
    tags: ['Node.js', 'REST APIs', 'Real-Time Databases', 'OAuth2 (Discord/Roblox APIs)', 'Lua / HttpService Integration', 'PDF & QR Engines'],
  },
  {
    title: 'Design & UI/UX',
    tags: ['Figma', 'Interactive Prototyping', 'Responsive Design Systems'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28 max-w-5xl mx-auto">
      <p className="text-sm font-semibold text-amber tracking-wide uppercase mb-3 text-center">Natural Ecosystem</p>
      <h2 className="text-3xl md:text-4xl font-serif text-pine text-center mb-14">Skills & Tech Stack</h2>

      <div className="space-y-10">
        {GROUPS.map((group) => (
          <div key={group.title} className="glass-card p-7 md:p-9">
            <h3 className="text-lg font-serif text-pine mb-5">{group.title}</h3>
            <div className="flex flex-wrap gap-3">
              {group.tags.map((tag) => (
                <span key={tag} className="tag-pill">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
