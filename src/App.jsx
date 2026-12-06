import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Scene from './components/three/Scene.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Work from './sections/Work.jsx'
import Skills from './sections/Skills.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'
import useIsLowPower from './hooks/useIsLowPower.js'

const STATIC_GRADIENTS = {
  day: 'linear-gradient(135deg, #CFE8E0, #F7F5F0)',
  sunset: 'linear-gradient(135deg, #F3B07A, #F7F5F0)',
  night: 'linear-gradient(135deg, #101B2E, #1B3022)',
}

export default function App() {
  const [lightMode, setLightMode] = useState('day')
  const [soundOn, setSoundOn] = useState(false)
  const isLowPower = useIsLowPower()

  return (
    <div className="relative min-h-screen">
      {isLowPower ? (
        <div className="canvas-fixed" style={{ background: STATIC_GRADIENTS[lightMode] }} />
      ) : (
        <Scene lightMode={lightMode} />
      )}

      <Navbar lightMode={lightMode} setLightMode={setLightMode} soundOn={soundOn} setSoundOn={setSoundOn} />

      <main className="content-layer">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
