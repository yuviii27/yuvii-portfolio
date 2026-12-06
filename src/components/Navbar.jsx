import React, { useState } from 'react'
import { Volume2, VolumeX, Sun, Sunset, Moon, Mail } from 'lucide-react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Featured Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

const MODES = [
  { id: 'day', icon: Sun, label: 'Day' },
  { id: 'sunset', icon: Sunset, label: 'Sunset' },
  { id: 'night', icon: Moon, label: 'Night' },
]

export default function Navbar({ lightMode, setLightMode, soundOn, setSoundOn }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl">
      <div className="glass-pill flex items-center justify-between gap-3 px-4 py-2.5 md:px-6">
        <a href="#top" className="font-serif text-lg font-semibold text-pine whitespace-nowrap">
          yuvii<span className="text-amber">.dev</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-pine/80 hover:text-pine transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 bg-white/30 rounded-full p-1">
            {MODES.map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setLightMode(id)}
                aria-label={id}
                className={`p-1.5 rounded-full transition-colors ${
                  lightMode === id ? 'bg-pine text-alabaster' : 'text-pine/60 hover:text-pine'
                }`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>

          <button
            onClick={() => setSoundOn(!soundOn)}
            aria-label="Toggle ambient sound"
            className="p-2 rounded-full text-pine/70 hover:text-pine hover:bg-white/30 transition-colors"
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <a
            href="mailto:contact@yuvii.dev"
            className="hidden sm:flex items-center gap-1.5 bg-pine text-alabaster text-sm font-medium px-4 py-2 rounded-full hover:bg-pine/90 transition-colors"
          >
            <Mail size={14} /> Hire Me
          </a>

          <button
            className="md:hidden p-2 text-pine"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden glass-pill mt-2 flex flex-col gap-1 p-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-sm font-medium text-pine/80 rounded-xl hover:bg-white/30"
            >
              {link.label}
            </a>
          ))}
          <a href="mailto:contact@yuvii.dev" className="px-3 py-2 text-sm font-semibold text-pine">
            Hire Me →
          </a>
        </div>
      )}
    </nav>
  )
}
