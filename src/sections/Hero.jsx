import React, { useState } from 'react'
import { ArrowDown, Copy, Check } from 'lucide-react'

export default function Hero() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText('contact@yuvii.dev')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="top" className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28">
      <div className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 mb-8 fade-in-up">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage/80"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sage"></span>
        </span>
        <span className="text-xs font-medium text-pine/80">Available for US & Global Freelance Projects</span>
      </div>

      <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.1] max-w-4xl text-pine fade-in-up">
        Crafting peaceful, high-performance digital worlds & full-stack web experiences.
      </h1>

      <p className="mt-6 max-w-2xl text-base md:text-lg text-pine/70 fade-in-up">
        Hi, I'm Yuviii — a Full-Stack Developer & UI/UX Designer turning complex booking systems,
        interactive web apps, and game integrations into effortless user experiences.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 fade-in-up">
        <a
          href="#work"
          className="flex items-center gap-2 bg-pine text-alabaster px-7 py-3.5 rounded-full font-medium hover:bg-pine/90 transition-colors shadow-lg"
        >
          Explore My Work <ArrowDown size={16} />
        </a>
        <button
          onClick={handleCopy}
          className="glass-pill flex items-center gap-2 px-7 py-3.5 font-medium text-pine hover:bg-white/30 transition-colors"
        >
          {copied ? <Check size={16} className="text-sage" /> : <Copy size={16} />}
          contact@yuvii.dev
        </button>
      </div>

      {copied && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-pill px-5 py-2.5 text-sm font-medium text-pine z-50 fade-in-up">
          Email copied to clipboard!
        </div>
      )}
    </section>
  )
}
